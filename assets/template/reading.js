(() => {
  const dialog = $('#contents');
  const rail = $('#rail');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const cinema = projectWedding();
  let active, frame, timer, still = preference.matches;
  const audio = invitation.music ? new Audio() : null;

  function controls() {
    document.body.classList.toggle('still', still);
    $('#motion').textContent = still ? '▷' : 'Ⅱ';
    const action = still ? ['Play animation','एनिमेशन चलाएँ'] : ['Pause animation','एनिमेशन रोकें'];
    $('#motion').setAttribute('aria-label',label(action));
    $('#motion').title = label(action);
    $('#music').hidden = !audio;
    if (audio) {
      $('#music').setAttribute('aria-pressed',String(!audio.paused));
      $('#music').setAttribute('aria-label',label(['Music','संगीत']));
      $('#music').title = label(['Music','संगीत']);
    }
  }
  if (audio) {
    audio.preload = 'none';
    audio.loop = true;
    audio.src = invitation.music;
    audio.onplay = audio.onpause = controls;
    $('#music').onclick = async () => {
      if (!audio.paused) return audio.pause();
      try { await audio.play(); $('#music').textContent = '♫'; }
      catch { $('#music').textContent = label(['Retry','फिर चलाएँ']); }
    };
  }
  function motion(value) {
    still = value;
    controls();
    cinema.pause(still);
  }
  motion(still);
  preference.addEventListener('change',e=>motion(e.matches));
  $('#motion').onclick = () => motion(!still);
  $('#print').onclick = () => window.print();
  $('#menu').onclick = () => {
    dialog.showModal();
    dialog.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});
  };
  dialog.addEventListener('click',event => {
    if (event.target.closest('a')) dialog.close();
  });

  // Let the browser own wheel, touch, fragment history and zoom.
  const currentLabel = document.createTextNode('');
  $('#current').append(currentLabel);
  function mark(section) {
    if (active === section) return;
    active?.parentElement.classList.remove('is-near');
    active = section;
    section.parentElement.classList.add('is-near');
    currentLabel.data = label(pages.get(section.id));
    $('#menu').setAttribute('aria-label',label(['Menu','मेन्यू']) + ' · ' + currentLabel.data);
    for (const nav of navs) {
      nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
      const link = nav.querySelector('a[href="#'+section.id+'"]');
      link.setAttribute('aria-current','location');
      if (nav === rail && rail.clientHeight) {
        const top = link.offsetTop, end = top + link.offsetHeight;
        if (top < rail.scrollTop) rail.scrollTop = top;
        if (end > rail.scrollTop + rail.clientHeight) rail.scrollTop = end - rail.clientHeight;
      }
    }
  }
  function position() {
    frame = 0;
    const mid = innerHeight * .45;
    mark(sections.find(section => section.getBoundingClientRect().bottom > mid) || sections.at(-1));
  }
  function settle() {
    clearTimeout(timer);
    timer = 0;
    if (frame) cancelAnimationFrame(frame);
    position();
    const sheet = active.parentElement;
    cinema.show(sheet.dataset.ritual || '',sheet.querySelector('canvas'));
    cinema.scrolling(false);
    document.title = names() + ' · ' + label(pages.get(active.id));
  }
  function scrolling() {
    if (!timer) cinema.scrolling(true);
    if (!frame) frame = requestAnimationFrame(position);
    clearTimeout(timer);
    timer = setTimeout(settle,160);
  }
  addEventListener('scroll', scrolling,{passive:true});
  addEventListener('resize',scrolling);
  const destination = () => sections.find(section => '#' + section.id === location.hash);
  function jump(target) {
    target.scrollIntoView({block:'start'});
    if (!dialog.open) target.focus({preventScroll:true});
    settle();
  }
  addEventListener('hashchange',() => { if (destination()) jump(destination()); });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = sections.find(section => '#' + section.id === link.hash);
    if (target && link.hash === location.hash) {
      event.preventDefault();
      jump(target);
    }
  });
  $('#language').onclick = () => {
    position();
    const target = active, offset = target.getBoundingClientRect().top;
    language = language === 'en' ? 'hi' : 'en';
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    url.hash = target.id;
    // Some local file viewers forbid changing a query string.
    if (location.protocol !== 'file:') history.replaceState(null,'',url);
    render();
    controls();
    active = null;
    scrollBy(0,target.getBoundingClientRect().top - offset);
    settle();
  };
  const initial = destination();
  if (initial) jump(initial);
  else settle();
  const start = scrollY;
  document.fonts.ready.then(() => {
    if (initial && destination() === initial && Math.abs(scrollY-start)<2) jump(initial);
    else settle();
  });
})();
