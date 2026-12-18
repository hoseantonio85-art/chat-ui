// Adapted from by-lia/norm-stories, variant 1. Keep the drawer styles isolated from chat.
(()=>{
const bell=document.querySelector('.home-bell');
const host=document.createElement('div');
document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{font-family:Inter,"SB Sans Text",Arial,sans-serif;color:#252a31;--purple:#f1ecfc;--blue:#1677ff;--green:#23cba0;--muted:#75808f;--ease:cubic-bezier(.22,.75,.22,1)}
*{box-sizing:border-box}
body{margin:0;background:#e4e4e4;overflow:hidden}
button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:2px solid #1683ff;outline-offset:3px}
button:disabled{cursor:default}
 .shade{position:fixed;inset:0;background:rgba(38,42,49,.24);opacity:0;pointer-events:none;transition:opacity .3s}
.shade.on{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:16px;right:16px;bottom:16px;width:min(552px,calc(100vw - 32px));border-radius:24px 6px 6px 24px;background:#fff;box-shadow:0 18px 34px #21242a26;display:flex;flex-direction:column;overflow:hidden;transform:translateX(calc(100% + 28px));opacity:0;transition:transform .35s var(--ease),opacity .24s;z-index:3}
.drawer.on{transform:translateX(0);opacity:1}
.drawer[hidden]{display:none}
.drawer-inner{display:flex;flex-direction:column;min-height:0;height:100%}
.header{flex:none;padding:26px 28px 20px;position:relative;z-index:1}
.headrow{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:38px;position:relative}
.headrow h1{font-size:26px;line-height:1.2;font-weight:650;letter-spacing:-.3px;margin:0;flex:0 0 auto}
.close{width:38px;height:38px;border-radius:50%;background:#eef0f3;color:#697380;display:grid;place-items:center;flex:none;transition:background .2s}
.close:hover{background:#e2e5eb}
.close svg{width:19px;height:19px}
.list{overflow:auto;overscroll-behavior:contain;padding:0 28px 28px;scrollbar-width:thin;scrollbar-color:#dfe2e7 transparent;flex:1;min-height:0}
.notice{padding:21px 21px 19px;border:1px solid #dcdfe5;border-radius:16px;margin-bottom:14px}
.date{display:inline-block;font-size:11px;background:#eef0f2;border-radius:20px;padding:3px 8px;line-height:1.15;margin-bottom:14px}
.notice h2{font-size:15px;line-height:1.4;margin:0 0 6px;font-weight:650;display:flex;gap:7px;align-items:baseline}
.dot{width:7px;height:7px;background:#1677ff;border-radius:50%;flex:none;align-self:center}
.notice p{font-size:13px;line-height:1.43;color:#6d7888;white-space:pre-line;margin:0 0 6px}
.notice .more{padding:3px 0;color:#1677ff;display:flex;align-items:center;gap:3px;font-size:11px}
.notice .more svg{width:10px;height:10px}
.notice:not(.expanded) p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.notice.expanded .more svg{transform:rotate(180deg)}

.chevron{width:18px;height:18px;flex:none}

/* Full-screen story viewer */
.viewer{position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:9;background:#252a31a3;backdrop-filter:blur(3px)}
.viewer.on{display:flex}
.story-frame{position:relative;height:min(83vh,790px);aspect-ratio:9/14;max-width:85vw;padding:9px;border-radius:25px;background:linear-gradient(145deg,#f3eafd,#dcecff);box-shadow:0 20px 70px #0003}
.story-page{height:100%;border-radius:19px;overflow:hidden;background:linear-gradient(145deg,#e1f1fc,#fff 44%,#f0eafa);position:relative;display:flex;flex-direction:column;justify-content:center;padding:10%;color:#252a31}
.story-page.source{padding:0;background:#fff}
.story-page img{width:100%;height:100%;object-fit:fill}
.story-page h2{color:#25c99b;font-size:clamp(23px,3.8vh,38px);line-height:1.12;letter-spacing:-.6px;margin:15px 0}
.story-page p{font-size:clamp(13px,1.9vh,18px);line-height:1.45;color:#6d7888;margin:0}
.story-page .hero-art{width:75%;margin:0 auto 20px;display:grid;place-items:center;filter:drop-shadow(0 15px 15px #8b87b42e)}
.story-page .hero-art svg{width:100%;height:auto}
.story-page .story-note{margin-top:24px;padding:17px;border-radius:16px;background:#fff;box-shadow:0 7px 24px #797f9920;font-size:13px;line-height:1.5}
.progress{position:absolute;top:20px;left:21px;right:21px;display:flex;gap:4px;z-index:3}
.progress button{height:3px;flex:1;background:#8494a644;border-radius:4px;padding:0}
.progress button.done{background:#27cba0}
.viewer-close{position:absolute;top:29px;right:22px;width:31px;height:31px;border-radius:50%;background:#fffD;display:grid;place-items:center;z-index:4;color:#65707c}
.viewer-close svg{width:18px}
.viewer-arrow{position:absolute;top:50%;transform:translateY(-50%);border-radius:50%;width:50px;height:50px;background:#ffffff18;color:#fff;display:grid;place-items:center}
.viewer-arrow:hover{background:#ffffff35}
.viewer-arrow:disabled{opacity:.3}
.viewer-arrow svg{width:26px;height:26px}
.prev{right:calc(50% + min(26.7vh,42.5vw) + 35px)}
.next{left:calc(50% + min(26.7vh,42.5vw) + 35px)}
.story-meta{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);font-size:12px;color:#fff;white-space:nowrap}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}

@media(max-width:720px){.screen{width:100vw;max-height:none}
.drawer{top:8px;right:8px;bottom:8px;width:calc(100vw - 16px);border-radius:22px 8px 8px 22px}
.header{padding:20px 19px 16px}
.headrow h1{font-size:23px}
.list{padding:0 19px 20px}
.viewer-arrow{width:34px;height:34px;z-index:4}
.prev{left:2px;right:auto}
.next{right:2px;left:auto}
.story-frame{height:min(78vh,790px);max-width:86vw}
.notice{padding:16px}
.notice h2{font-size:14px}
}

@media(max-width:370px){.headrow h1{font-size:20px}
.header.compact .round-story{left:calc(100% - 113px + var(--i)*13px)}
.header.compact .round-toggle{right:40px;width:70px}
.round-story .rlabel{font-size:9px}
.control button{padding:8px 10px}
}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}
}


/* Variant 1 — editorial story covers */
@property --norm-ring-angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }

@keyframes norm-ring-orbit { to { --norm-ring-angle: 360deg; }
 }

.norm-art-panel{display:none}

.drawer.v1 .norm-art-panel{display:block;position:relative;margin-top:22px;height:76px;border:0;border-radius:20px;background:#f8f9fb;overflow:hidden;transition:height .42s var(--ease)}

.drawer.v1 .norm-art-panel.open{height:216px}

.norm-art-toggle{position:absolute;top:0;left:0;width:100%;height:76px;display:flex;align-items:center;gap:12px;padding:0 15px;z-index:3;text-align:left;transition:height .42s var(--ease)}

.norm-art-labels{margin-left:108px;display:flex;flex-direction:column;gap:4px;transition:margin .42s var(--ease)}

.norm-art-labels strong{font-size:15px;font-weight:650;line-height:1.15}

.norm-art-labels small{font-size:12px;font-weight:550;line-height:1.2;color:#77818e}

.norm-art-labels small.has-new{background:linear-gradient(100deg,#008a76,#5174bf 65%,#8963b6);background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent}

.norm-art-toggle .chevron{margin-left:auto;color:#8a93a0;transition:transform .42s var(--ease)}

.norm-art-panel.open .norm-art-toggle{height:50px}

.norm-art-panel.open .norm-art-labels{margin-left:0;flex-direction:row;align-items:baseline;gap:10px}

.norm-art-panel.open .norm-art-toggle .chevron{transform:rotate(180deg)}

.norm-art-covers{position:absolute;inset:0;pointer-events:none}

.norm-cover{position:absolute;left:calc(16px + var(--i)*23px);top:15px;width:35px;height:44px;transform:rotate(var(--rot));border:1.5px solid white;border-radius:9px;background:var(--art-bg);box-shadow:0 2px 6px #435d7b16;overflow:hidden;text-align:center;padding:0;isolation:isolate;transition:left .42s var(--ease),top .42s var(--ease),width .42s var(--ease),height .42s var(--ease),transform .42s var(--ease),border-radius .42s var(--ease),box-shadow .22s,opacity .22s}

.norm-cover:nth-child(1){--art-bg:linear-gradient(155deg,#d9eee8,#edf7ef 65%,#dcecef);--label-ink:#365e56}

.norm-cover:nth-child(2){--art-bg:linear-gradient(155deg,#dce8f8,#eef3fb 70%,#e0e9f4);--label-ink:#405c83}

.norm-cover:nth-child(3){--art-bg:linear-gradient(155deg,#e7dff5,#f4effa 68%,#e7e4f6);--label-ink:#665681}

.norm-cover:nth-child(4){--art-bg:linear-gradient(155deg,#e6efdf,#f5f7e9 65%,#e2efe9);--label-ink:#4e6d58}

.norm-cover.new{border-color:#69c9b5}

.norm-cover-title{position:absolute;left:8px;right:8px;bottom:10px;height:29px;min-height:0;padding:0 2px;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:9px;background:rgba(255,255,255,.62);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:inset 0 1px 0 #fffffff0,0 1px 3px #344c7010;color:var(--label-ink);font-size:12px;font-weight:620;line-height:1;letter-spacing:-.22px;white-space:nowrap;overflow:hidden;opacity:0;transform:translateY(4px);transition:opacity .18s,transform .35s var(--ease);z-index:2}

.norm-cover-figure{position:absolute;left:0;right:0;top:0;height:100%;display:flex;align-items:center;justify-content:center;transition:height .42s var(--ease),top .42s var(--ease)}

.norm-cover-figure svg{display:block;width:100%;height:100%;overflow:visible;transition:transform .35s var(--ease)}

.norm-art-panel:not(.open) .norm-cover:nth-child(4){opacity:0}

.norm-art-panel.open .norm-cover{pointer-events:auto;left:calc(12px + var(--i)*(25% - 4px));top:53px;width:calc(25% - 12px);height:150px;transform:none;border-radius:16px;border:0;background:transparent;box-shadow:none}

.norm-art-panel.open .norm-cover::before{content:'';position:absolute;inset:0;border-radius:inherit;background:var(--art-bg);z-index:-1}

.norm-art-panel.open .norm-cover.new::after{content:'';position:absolute;inset:0;border-radius:16px;border:2.5px solid #26b5a2;pointer-events:none;z-index:4}

@supports ((mask-composite:exclude) or (-webkit-mask-composite:xor)){
 .norm-art-panel.open .norm-cover.new::after{border:0;padding:2.5px;background:conic-gradient(from var(--norm-ring-angle),#10af93 0deg,#23bdad 50deg,#37a5e8 112deg,#8864df 176deg,#a67ae8 220deg,#159fcf 268deg,#19b6a4 302deg,#d9fffa 320deg,#fff 327deg,#91e8d8 335deg,#10af93 348deg,#10af93 360deg);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;animation:norm-ring-orbit 6.5s linear infinite}

 .norm-art-panel.open .norm-cover.new:nth-child(2)::after{animation-delay:-2.3s}

}

.norm-art-panel.open .norm-cover-title{opacity:1;transform:none;transition-delay:.13s}

.norm-art-panel.open .norm-cover-figure{height:calc(100% - 42px);top:4px}


.norm-cover:focus-visible{outline-offset:1px}

@media(max-width:720px){.drawer.v1 .norm-art-panel{margin-top:18px}
.drawer.v1 .norm-art-panel.open{height:186px}
.norm-art-panel.open .norm-cover{height:126px;left:calc(8px + var(--i)*(25% - 2.5px));width:calc(25% - 8.5px);top:50px;border-radius:13px}
.norm-art-panel.open .norm-cover::before{border-radius:inherit;inset:0}
.norm-art-panel.open .norm-cover.new::after{border-radius:13px}
.norm-cover-title{font-size:10px;left:6px;right:6px;bottom:8px;height:26px;min-height:0;padding:0 1px;border-radius:7px}
.norm-art-panel.open .norm-cover-figure{height:calc(100% - 37px)}
.norm-art-labels{margin-left:100px}
.norm-art-panel.open .norm-art-labels{gap:7px}
.norm-art-labels small{font-size:11px}
}

@media(max-width:420px){.norm-cover-title{font-size:9px;left:5px;right:5px;letter-spacing:-.3px}
}

@media(max-width:370px){.norm-cover-title{font-size:8.5px;left:4px;right:4px;letter-spacing:-.35px}
.norm-art-panel.open .norm-art-labels strong{font-size:14px}
.norm-art-panel.open .norm-art-labels small{font-size:10px}
}

@media(prefers-reduced-motion:reduce){.norm-art-panel.open .norm-cover.new::after{animation:none!important}
}



/* No idle illustration motion. Each cover owns its own clipped, one-shot highlight. */
@keyframes norm-shine-pass{from{transform:translateX(-110%)}
to{transform:translateX(110%)}
}

.norm-cover-shine{display:none;pointer-events:none}

.norm-art-panel.open .norm-cover-shine{display:block;position:absolute;inset:0;overflow:hidden;border-radius:inherit;z-index:1;contain:paint}

.norm-cover-shine::after{content:'';position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 42%,#ffffff45 49%,transparent 56%);transform:translateX(-110%);pointer-events:none}

.norm-art-panel.open .norm-cover.is-hovered .norm-cover-shine::after{animation:norm-shine-pass 1.5s cubic-bezier(.25,.5,.5,1) 1 forwards}

.norm-art-panel.open .norm-cover .norm-cover-figure{perspective:260px}

.norm-art-panel.open .norm-cover .norm-cover-figure svg{transform:translate3d(0,0,0);transition:transform .5s var(--ease);transform-origin:center}

.norm-art-panel.open .norm-cover.is-hovered .norm-cover-figure svg{transform:translate3d(var(--px,0px),calc(var(--py,0px) - 2px),0) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(1.04);transition:transform .32s var(--ease)}

.norm-art-panel.open .norm-cover .norm-cover-title{transition-delay:calc(.12s + var(--i)*35ms)}

.norm-art-panel.open .nc-star,.norm-art-panel.open .nc-orbit,.norm-art-panel.open .nc-book,.norm-art-panel.open .nc-service-front,.norm-art-panel.open .nc-module{transform-box:fill-box;transform-origin:center;transition:translate .5s var(--ease),rotate .5s var(--ease),scale .5s var(--ease),opacity .5s}

.norm-art-panel.open .norm-cover.is-hovered .nc-star{scale:1.13}

.norm-art-panel.open .norm-cover.is-hovered .nc-orbit{rotate:3deg}

.norm-art-panel.open .norm-cover.is-hovered .nc-service-front{translate:3px -3px}

.norm-art-panel.open .norm-cover.is-hovered .nc-module{translate:var(--dx,1px) var(--dy,-1px)}

.norm-art-panel.open .norm-cover.is-hovered .nc-book{rotate:3deg}

@media(max-width:420px){.norm-art-panel:not(.open) .norm-art-labels strong{font-size:13px}
.norm-art-panel.open .norm-art-labels strong{font-size:13px}
.norm-art-panel.open .norm-art-labels{gap:7px}
.norm-art-panel.open .norm-art-labels small{font-size:10px}
}

@media(prefers-reduced-motion:reduce){.norm-art-panel.open .norm-cover *,.norm-art-panel.open .norm-cover *::after{animation:none!important;transition:none!important}
.norm-art-panel.open .norm-cover .norm-cover-figure svg{transform:none!important}
.norm-cover-shine{display:none!important}
}




dialog{background:transparent;color:inherit;border:0;padding:0;max-width:none;max-height:none;width:100%;height:100%;overflow:hidden}
dialog::backdrop{background:transparent}
</style><dialog aria-label="Уведомления"><div class="shade" id="shade"></div>
<aside class="drawer v1" id="drawer" aria-label="Уведомления" inert><div class="drawer-inner"><header class="header" id="header"><div class="headrow"><h1>Уведомления</h1><button class="close" style="margin-left:auto" id="settings" aria-label="Настроить уведомления" title="Настроить уведомления"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></svg></button><button class="close" id="close" aria-label="Закрыть уведомления"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="norm-art-panel" id="normArtPanel"><div class="norm-art-covers" id="normArtCovers"></div><button class="norm-art-toggle" id="normArtToggle" aria-expanded="false" aria-controls="normArtCovers"><span class="norm-art-labels"><strong>Важное от Норма</strong><small id="normArtNew">2 новые истории</small></span><svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5 5 5-5"/></svg></button></div></header><section class="list" id="list" aria-label="Список уведомлений"></section></div></aside>
<div class="viewer" id="viewer" role="dialog" aria-modal="true" aria-label="Просмотр историй"><button class="viewer-arrow prev" id="prev" aria-label="Предыдущая история"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 5-7 7 7 7"/></svg></button><div class="story-frame"><div class="story-page" id="storyPage"></div><div class="progress" id="progress"></div><button class="viewer-close" id="viewerClose" aria-label="Закрыть историю"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><button class="viewer-arrow next" id="next" aria-label="Следующая история"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></button><div class="story-meta" id="storyMeta"></div></div>
</dialog>`;
const dialog=root.querySelector('dialog');

const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];const drawer=$('#drawer'),list=$('#list'),viewer=$('#viewer');
const chevron='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const art=(type,id)=>{let shapes=[`<path d="M33 8Q37 25 54 32Q37 37 33 55Q28 37 11 32Q28 25 33 8" fill="url(#g${id})" stroke="white" stroke-opacity=".8"/><path d="M51 4l2.5 6.5 6.5 2.5-6.5 2.5L51 22l-2.5-6.5L42 13l6.5-2.5z" fill="white"/>`,`<rect x="12" y="12" width="34" height="42" rx="8" fill="#fff" opacity=".8" transform="rotate(-13 29 33)"/><rect x="22" y="10" width="34" height="43" rx="8" fill="url(#g${id})" stroke="white" transform="rotate(10 39 32)"/><g stroke="#fff" stroke-width="2.5" stroke-linecap="round" transform="rotate(10 39 32)"><path d="M30 22h18m-18 7h15m-15 7h11"/></g>`,`<path d="M20 49 47 20" stroke="url(#g${id})" stroke-width="10" stroke-linecap="round"/><path d="M21 5l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM49 32l3.5 8.5 8.5 3.5-8.5 3.5L49 56l-3.5-8.5L37 44l8.5-3.5z" fill="white"/>`,`<path d="M8 26 33 13l25 13-25 13z" fill="url(#g${id})" stroke="white"/><path d="M17 33v14q16 12 32 0V33l-16 8z" fill="#fff" opacity=".88"/><path d="M57 27v18" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`];let colors=['#27cba0','#85a8e8','#ab8ee3','#ddbb67'];return `<svg class="art" viewBox="0 0 66 66" aria-hidden="true"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="${colors[type]}"/></linearGradient></defs>${shapes[type]}</svg>`};
const stories=[{name:'Что нового',round:'Что нового',cover:'linear-gradient(145deg,#e8fbf2,#9fe6d0)',pages:[['Обновленная карточка риска','Теперь информация о риске представлена в том же формате, что и в «Ромашке»','Быстрее находите риски с установленным лимитом или без меры'],['Все важное под рукой','Следите за изменениями сервиса в историях','Новые возможности Норма в одном месте']]},{name:'Сервисы',round:'Сервисы',cover:'linear-gradient(145deg,#edf4ff,#b6cef7)',pages:[['С чего начать?','Выберите агента из списка или зарегистрируйте нового',''],['Управление рисками','Переходите к нужному сервису из главной страницы','Все инструменты в едином пространстве']]},{name:'Норм Хаб',round:'Норм Хаб',cover:'linear-gradient(145deg,#f7efff,#d5bff4)',pages:[['Норм Хаб','Откройте каталог инструментов для работы с рисками','Плагины, навыки и руководства']]},{name:'Обучение',round:'Обучение',cover:'linear-gradient(145deg,#fff9e9,#f0dfb0)',pages:[['Начните знакомство с Нормом','Используйте виртуального помощника и готовые навыки','В поле ввода на главной странице можно выбрать навык']]}];
let open=false,v1expanded=false,unread=new Set([0,1]),cat=0,page=0,lastFocus=null;const storyImg='./stories-services.png';

function normCoverArt(i,prefix='nc'){
 const id=prefix+i;
 const palettes=[['#d7f8bd','#50c9ad','#658fd8'],['#f5f9ff','#a9c5e9','#648bc3'],['#f1e7ff','#bda8e2','#917bc4'],['#f5f9db','#b6d7a7','#76a99b']];
 const [light,mid,dark]=palettes[i];
 const defs='<defs><linearGradient id="'+id+'body" x1="0" y1="0" x2=".95" y2="1"><stop stop-color="'+light+'"/><stop offset=".48" stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient><linearGradient id="'+id+'soft" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="'+mid+'"/></linearGradient><linearGradient id="'+id+'rim" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".8"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="'+id+'halo"><stop stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><filter id="'+id+'shadow" x="-35%" y="-35%" width="170%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="'+dark+'" flood-opacity=".28"/></filter></defs>';
 const body='url(#'+id+'body)',soft='url(#'+id+'soft)',rim='url(#'+id+'rim)',shadow='url(#'+id+'shadow)';
 const diamond='M0 -30Q7 -30 12 -23L28 -7Q35 0 28 7L12 23Q0 35 -12 23L-28 7Q-35 0 -28 -7L-12 -23Q-6 -30 0 -30Z';
 const figures=[
 '<ellipse class="nc-orbit" cx="57" cy="48" rx="39" ry="15" transform="rotate(-27 57 48)" fill="none" stroke="'+dark+'" stroke-opacity=".36" stroke-width="2"/><g transform="translate(52 43) rotate(-17) scale(.86)" filter="'+shadow+'"><path d="'+diamond+'" fill="'+body+'"/><path d="M-25 -7 -10 -23Q0 -32 10 -23" fill="none" stroke="'+rim+'" stroke-width="3" stroke-linecap="round"/><g transform="translate(3 1)"><rect x="-11" y="-7" width="5.5" height="11" rx="2.75" fill="#fff"/><rect x="4" y="-7" width="5.5" height="11" rx="2.75" fill="#fff"/></g></g><path class="nc-star" d="M79 19Q81 27 89 29Q81 31 79 39Q77 31 69 29Q77 27 79 19Z" fill="#fff8d8" stroke="#fff" stroke-width=".7"/><path d="M25 67Q46 77 80 46" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2.2" stroke-linecap="round"/>',
 '<g filter="'+shadow+'"><rect x="23" y="23" width="53" height="42" rx="13" transform="rotate(-17 49 44)" fill="'+body+'"/><g class="nc-service-front"><rect x="35" y="32" width="50" height="42" rx="12" transform="rotate(13 60 53)" fill="'+soft+'"/><path d="M50 46h18M50 53h12" stroke="'+dark+'" stroke-width="2.6" stroke-linecap="round" opacity=".65"/></g></g>',
 '<g transform="translate(52 45) rotate(-12)" filter="'+shadow+'"><rect class="nc-module" style="--dx:-2px;--dy:-2px" x="-28" y="-27" width="26" height="26" rx="10" fill="'+soft+'"/><rect class="nc-module" style="--dx:2px;--dy:-2px" x="3" y="-27" width="26" height="26" rx="10" fill="'+body+'"/><rect class="nc-module" style="--dx:-2px;--dy:2px" x="-28" y="4" width="26" height="26" rx="10" fill="'+body+'"/><path class="nc-module" style="--dx:2px;--dy:2px" d="M16 3Q19 13 29 16Q19 19 16 29Q13 19 3 16Q13 13 16 3Z" fill="'+soft+'"/></g>',
 '<g class="nc-book" transform="translate(52 48) rotate(-8)" filter="'+shadow+'"><path d="M0 -15Q-14 -27 -33 -20V18Q-15 12 0 24Q15 12 33 18V-20Q14 -27 0 -15Z" fill="'+body+'"/><path d="M0 -17Q-14 -29 -31 -23V13Q-15 7 0 20Q15 7 31 13V-23Q14 -29 0 -17Z" fill="'+soft+'"/><path d="M0 -15V19" stroke="'+dark+'" stroke-opacity=".48" stroke-width="1.5"/><path d="M10 -12Q18 -16 23 -15" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>'
 ];
 return '<svg viewBox="0 0 104 94" aria-hidden="true">'+defs+'<ellipse cx="52" cy="45" rx="46" ry="42" fill="url(#'+id+'halo)"/>'+figures[i]+'</svg>';
}
function renderNormCovers(){
 const titles=['Что нового','Сервисы','Норм Хаб','Обучение'];
 $('#normArtCovers').innerHTML=stories.map((s,i)=>'<button class="norm-cover '+(unread.has(i)?'new':'')+'" data-cat="'+i+'" style="--i:'+i+';--rot:'+((i-1)*10)+'deg" aria-label="'+titles[i]+(unread.has(i)?', новая история':'')+'"><span class="norm-cover-title">'+titles[i]+'</span><span class="norm-cover-figure">'+normCoverArt(i)+'</span><span class="norm-cover-shine" aria-hidden="true"></span></button>').join('');
 $$('.norm-cover').forEach(el=>{
  const clear=()=>{el.classList.remove('is-hovered');['--px','--py','--rx','--ry'].forEach(k=>el.style.removeProperty(k))};
  const enabled=e=>e.pointerType!=='touch'&&v1expanded&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.addEventListener('pointerenter',e=>{if(!enabled(e))return;$$('.norm-cover.is-hovered').forEach(other=>{if(other!==el){other.classList.remove('is-hovered');['--px','--py','--rx','--ry'].forEach(k=>other.style.removeProperty(k))}});el.classList.add('is-hovered')});
  el.addEventListener('pointermove',e=>{if(!enabled(e)||!el.classList.contains('is-hovered'))return;const rect=el.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;el.style.setProperty('--px',(x*5)+'px');el.style.setProperty('--py',(y*4)+'px');el.style.setProperty('--rx',(-y*8)+'deg');el.style.setProperty('--ry',(x*8)+'deg')});
  el.addEventListener('pointerleave',clear);el.addEventListener('pointercancel',clear);
 });
}

function renderStories(){
 const titles=['Что нового','Сервисы','Норм Хаб','Обучение'];
 renderNormCovers();$$('[data-cat]').forEach(e=>e.onclick=()=>openStory(+e.dataset.cat));sync();
}
const notifications=[['Обновленная карточка риска','Уважаемые коллеги!\nВ разделе «Риски» обновлено отображение карточки риска в общем списке. Информация теперь представлена в том же формате, что и в «Ромашке». Это помогает быстрее находить риск с установленным лимитом или риск без меры.\nЧто изменилось:\n·      числовые поля заменены на суммарные значения Факта, Лимита и Прогноза — по аналогии с «Ромашкой»;\n·      добавлено количество «Мер», привязанных к риску со статусами, отличными от «Удалена» и «Отклонена».'],['Финансовый анализ на данных отчетности','По найденной информации: критическое финансовое состояние, невозможность погашения краткосрочных обязательств в приемлемые сроки, формирование активов в основном за счет привлеченных средств, наличие просроченной кредиторской или дебиторской задолженности.По найденной информации: критическое финансовое состояние, невозможность погашения краткосрочных обязательств в приемлемые сроки, формирование активов в основном за счет привлеченных средств, наличие просроченной кредиторской или дебиторской задолженности.'],['Финансовый анализ на данных отчетности','По найденной информации: критическое финансовое состояние, невозможность погашения краткосрочных обязательств в приемлемые сроки, формирование активов в основном за счет привлеченных средств.'],['Обновленная карточка риска','В разделе «Риски» обновлено отображение карточки риска в общем списке. Информация теперь представлена в новом формате.']];
const demoNews=[
 ['Подборка полезных инструментов','В демонстрационной подборке собраны инструменты для повседневной работы с рисками. Откройте каталог, чтобы познакомиться с возможностями сервиса.'],
 ['Работа с отчетами','В этом примере показано уведомление о подготовке отчетов. Подробности можно раскрыть прямо в списке уведомлений.'],
 ['Новые материалы для обучения','В демонстрационном разделе обучения доступны материалы для знакомства с интерфейсом и основными сценариями работы.'],
 ['Рекомендации по работе с рисками','Пример информационного сообщения о рекомендациях и возможностях виртуального помощника Норм.'],
 ['Навигация по сервисам','Познакомьтесь с возможностями перехода между инструментами и разделами платформы в демонстрационном сценарии.'],
 ['Полезные советы','Пример новости с краткими советами по работе с интерфейсом. Подробный текст доступен при раскрытии карточки.'],
 ['Обзор возможностей Норма','В демонстрационной карточке представлены основные направления работы виртуального помощника и сервисов платформы.'],
 ['Материалы базы знаний','Пример уведомления о подборке справочных материалов для самостоятельного знакомства с инструментами.'],
 ['Знакомство с Норм Хабом','Демонстрационное сообщение о каталоге инструментов, навыков и руководств.'],
 ['Подсказки для ежедневной работы','Пример дополнительной новости для просмотра ленты и проверки поведения адаптивного хедера.']
];
function syncDemoNews(){
 if(list.querySelector('[data-demo-news]'))return;
 list.insertAdjacentHTML('beforeend',demoNews.map(n=>`<article class="notice" data-demo-news><time class="date">Пример новости</time><h2>${n[0]}</h2><p>${n[1]}</p><button class="more" aria-expanded="false"><span>Раскрыть</span>${chevron}</button></article>`).join(''));
 list.querySelectorAll('[data-demo-news] .more').forEach(b=>b.onclick=()=>{let x=b.closest('.notice').classList.toggle('expanded');b.setAttribute('aria-expanded',x);b.firstElementChild.textContent=x?'Скрыть':'Раскрыть';});
}
function renderNotices(){list.innerHTML=notifications.map((n,i)=>`<article class="notice ${i<2?'expanded':''}"><time class="date">07.08.2026</time><h2>${i<2?'<span class="dot"></span>':''}${n[0]}</h2><p>${n[1]}</p><button class="more" aria-expanded="${i<2}"><span>${i<2?'Скрыть':'Раскрыть'}</span>${chevron}</button></article>`).join('');$$('.more').forEach(b=>b.onclick=()=>{let x=b.closest('.notice').classList.toggle('expanded');b.setAttribute('aria-expanded',x);b.firstElementChild.textContent=x?'Скрыть':'Раскрыть';});}
function sync(){bell.setAttribute('aria-expanded',String(open));bell.classList.toggle('has-stories',unread.size>0);bell.setAttribute('aria-label',unread.size?'Открыть уведомления, новых историй: '+unread.size:'Открыть уведомления');$('#normArtPanel').classList.toggle('open',v1expanded);$('#normArtToggle').setAttribute('aria-expanded',v1expanded);if(!open||!v1expanded)$$('.norm-cover.is-hovered').forEach(b=>{b.classList.remove('is-hovered');['--px','--py','--rx','--ry'].forEach(k=>b.style.removeProperty(k))});$('#normArtNew').textContent=unread.size===0?'Все просмотрено':unread.size===1?'1 новая история':unread.size+' новые истории';$('#normArtNew').classList.toggle('has-new',unread.size>0);$$('.norm-cover').forEach(b=>{b.tabIndex=v1expanded?0:-1;b.setAttribute('aria-label',b.querySelector('.norm-cover-title').textContent+(unread.has(+b.dataset.cat)?', новая история':''))});}
let v1ScrollAnchor=0,v1AutoCollapsed=false;
let v1PullDistance=0,v1LastWheel=0,v1TouchTop=null;
function show(){
 dialog.showModal();
 drawer.getBoundingClientRect();
 v1AutoCollapsed=false;v1ScrollAnchor=0;v1PullDistance=0;v1LastWheel=0;v1TouchTop=null;syncDemoNews();open=true;drawer.inert=false;drawer.classList.add('on');$('#shade').classList.add('on');$('#close').focus();list.scrollTop=0;sync();}
function hide(){open=false;drawer.inert=true;drawer.classList.remove('on');$('#shade').classList.remove('on');dialog.close();sync();}
bell.addEventListener('click',show);
$('#close').onclick=hide;
$('#shade').onclick=hide;
$('#settings').onclick=()=>{hide();bell.dispatchEvent(new Event('notification-settings'))};
dialog.oncancel=e=>{e.preventDefault();viewer.classList.contains('on')?closeStory():hide()};
list.addEventListener('scroll',()=>{
 if(!open||viewer.classList.contains('on'))return;
 const y=Math.max(0,list.scrollTop);

  if(v1expanded){
   if(y<v1ScrollAnchor)v1ScrollAnchor=y;
   if(y-v1ScrollAnchor>=24){v1AutoCollapsed=true;v1expanded=false;v1ScrollAnchor=y;v1PullDistance=0;sync();}
  }else if(v1AutoCollapsed&&y<=2){v1AutoCollapsed=false;v1expanded=true;v1ScrollAnchor=0;sync();}
},{passive:true});
// Pull down past the start of the news feed to reveal the compact story panel.
function canPullV1(){return open&&!v1expanded&&!viewer.classList.contains('on')}
function revealV1(){if(!canPullV1())return;v1AutoCollapsed=false;v1PullDistance=0;v1TouchTop=null;v1ScrollAnchor=Math.max(0,list.scrollTop);v1expanded=true;sync();}
list.addEventListener('wheel',e=>{
 if(!canPullV1()||list.scrollTop>2||e.deltaY>=0||Math.abs(e.deltaX)>Math.abs(e.deltaY)){v1PullDistance=0;return;}
 if(e.timeStamp-v1LastWheel>300)v1PullDistance=0;
 v1LastWheel=e.timeStamp;
 v1PullDistance+=-e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?list.clientHeight:1);
 if(v1PullDistance>=64)revealV1();
},{passive:true});
list.addEventListener('touchstart',e=>{v1TouchTop=canPullV1()&&list.scrollTop<=2&&e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
list.addEventListener('touchmove',e=>{
 if(!canPullV1()||e.touches.length!==1||list.scrollTop>2){v1TouchTop=null;return;}
 const y=e.touches[0].clientY;
 if(v1TouchTop===null||y<v1TouchTop)v1TouchTop=y;
 if(y-v1TouchTop>=64)revealV1();
},{passive:true});
list.addEventListener('touchend',()=>{v1TouchTop=null},{passive:true});
list.addEventListener('touchcancel',()=>{v1TouchTop=null},{passive:true});
$('#normArtToggle').onclick=()=>{v1AutoCollapsed=false;v1PullDistance=0;v1TouchTop=null;v1ScrollAnchor=Math.max(0,list.scrollTop);v1expanded=!v1expanded;sync()};
function openStory(i){if(!v1expanded)return;lastFocus=root.activeElement;cat=i;page=0;viewer.classList.add('on');drawer.inert=true;renderPage();$('#viewerClose').focus();}
function renderPage(){let s=stories[cat],p=s.pages[page];let original=cat===1&&page===0;$('#storyPage').classList.toggle('source',original);$('#storyPage').innerHTML=original?`<img src="${storyImg}" alt="С чего начать? Выбери агента из списка или зарегистрируй нового">`:`<div class="hero-art">${art(cat,'big')}</div><h2>${p[0]}</h2><p>${p[1]}</p>${p[2]?`<div class="story-note">${p[2]}</div>`:''}`;$('#progress').innerHTML=s.pages.map((_,i)=>`<button class="${i<=page?'done':''}" data-page="${i}" aria-label="Страница ${i+1}"></button>`).join('');$$('[data-page]').forEach(b=>b.onclick=()=>{page=+b.dataset.page;renderPage()});$('#prev').disabled=cat===0&&page===0;$('#next').setAttribute('aria-label',cat===stories.length-1&&page===s.pages.length-1?'Завершить просмотр':'Следующая история');$('#storyMeta').textContent=`${s.name} · ${page+1} из ${s.pages.length}`;if(page===s.pages.length-1){unread.delete(cat);$$(`[data-cat="${cat}"]`).forEach(b=>b.classList.remove('new'));sync();}}
function forward(){if(page<stories[cat].pages.length-1){page++;renderPage()}else if(cat<stories.length-1){cat++;page=0;renderPage()}else closeStory()};function back(){if(page>0){page--;renderPage()}else if(cat>0){cat--;page=stories[cat].pages.length-1;renderPage()}}
function closeStory(){if(!viewer.classList.contains('on'))return;viewer.classList.remove('on');drawer.inert=!open;lastFocus?.focus();}$('#next').onclick=forward;$('#prev').onclick=back;$('#viewerClose').onclick=closeStory;viewer.onclick=e=>{if(e.target===viewer)closeStory()};dialog.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')e.preventDefault();if(viewer.classList.contains('on')){if(e.key==='Escape')closeStory();if(e.key==='ArrowRight')forward();if(e.key==='ArrowLeft')back()}else if(e.key==='Escape'&&open)hide()});let start=0;$('#storyPage').addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true});$('#storyPage').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-start;if(dx>45)back();if(dx< -45)forward()},{passive:true});renderStories();renderNotices();

})();