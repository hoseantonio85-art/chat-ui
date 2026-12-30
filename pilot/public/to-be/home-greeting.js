/* One entrance per page visit, when the home screen is actually uncovered. */
(() => {
  const title = document.getElementById('home-greeting');
  const scrim = document.getElementById('scrim');
  if (!title || !scrim || !window.gsap) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let started = false;
  const observer = new MutationObserver(playWhenHome);
  observer.observe(scrim, { attributes: true, attributeFilter: ['hidden'] });

  function playWhenHome() {
    if (started || !scrim.hidden) return;
    started = true;
    observer.disconnect();
    if (motion.matches) {
      title.dataset.greetingMotion = 'reduced';
      return;
    }

    // Keep the original text, its spaces, natural line wrapping and green span.
    const originalLabel = title.getAttribute('aria-label');
    title.setAttribute('aria-label', title.textContent);
    const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const words = [];
    for (const node of nodes) {
      const fragment = document.createDocumentFragment();
      for (const token of node.textContent.split(/(\s+)/)) {
        if (!token) continue;
        if (/^\s+$/.test(token)) {
          fragment.append(document.createTextNode(token));
          continue;
        }
        // The existing CSS colors spans green, so use a neutral inline wrapper.
        const word = document.createElement('i');
        word.style.cssText = 'display:inline-block;font-style:normal';
        word.textContent = token;
        fragment.append(word);
        words.push(word);
      }
      node.replaceWith(fragment);
    }

    title.dataset.greetingMotion = 'running';
    let tween;
    function finish() {
      for (const word of words) word.replaceWith(document.createTextNode(word.textContent));
      title.normalize();
      if (originalLabel === null) title.removeAttribute('aria-label');
      else title.setAttribute('aria-label', originalLabel);
      motion.removeEventListener('change', reduce);
      title.dataset.greetingMotion = 'complete';
    }
    function reduce(event) {
      if (event.matches && tween) tween.progress(1);
    }
    motion.addEventListener('change', reduce);
    tween = gsap.fromTo(words,
      { opacity: 0, y: 17 },
      { opacity: 1, y: 0, duration: 0.64, stagger: 0.095,
        ease: 'power3.out', onComplete: finish }
    );
  }
  playWhenHome();
})();
