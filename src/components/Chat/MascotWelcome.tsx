import React, { createContext, useEffect, useRef, useState } from 'react';
import { ChatLogoSVG } from '@/components/ChatLogoSVG';

// Disabled by default: only the experimental pilot opts in.
export const MascotExperimentContext = createContext(false);
const moduleUrl = 'https://hoseantonio85-art.github.io/norm-mascot/lib/norm-mascot.js';
let loading: Promise<unknown> | undefined;
function loadMascot() {
  if (!loading) loading = import(/* @vite-ignore */ moduleUrl).catch(error => {
    loading = undefined;
    throw error;
  });
  return loading;
}

export function MascotWelcome() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let disposed = false;
    let element: HTMLElement | undefined;
    const onReady = () => { if (!disposed) setReady(true); };
    const onError = () => { if (!disposed) setReady(false); };
    void loadMascot().then(() => {
      if (disposed || !host.current) return;
      element = document.createElement('norm-mascot');
      element.setAttribute('size', '150');
      element.addEventListener('mascot-ready', onReady);
      element.addEventListener('mascot-error', onError);
      host.current.appendChild(element);
    }).catch(onError);
    return () => {
      disposed = true;
      element?.removeEventListener('mascot-ready', onReady);
      element?.removeEventListener('mascot-error', onError);
      element?.remove();
    };
  }, []);
  return <div style={{flex:'1 0 auto', display:'grid', placeContent:'center', justifyItems:'center', gap:12, textAlign:'center', padding:'16px 0'}}>
    <div style={{width:150,height:150,position:'relative'}} aria-hidden="true">
      {!ready && <div style={{position:'absolute',inset:0,display:'grid',placeItems:'center'}}><ChatLogoSVG className="" /></div>}
      <div ref={host} style={{width:150,height:150}} />
    </div>
    <div style={{fontSize:24,fontWeight:600,lineHeight:1.3}}>Чем могу помочь?</div>
  </div>;
}
