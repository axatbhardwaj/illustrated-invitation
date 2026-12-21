// One painter at a time. All clocks and scrub positions are in seconds.
(() => {
  const notes = {
    lanterns: 'Follow the brass lamp from its hinge to the silk tassels. Each joint trails the one above it.',
    dawn: 'Two deer stand on the riverbank. Watch the flock lift off as lamps drift through the reflections.',
    bhaat: 'A gift passes between two pairs of hands. A wash of gold carries the scene from day into evening.',
    mehendi: 'A henna pattern grows across the palm, following the curves of the hand.',
    haldi: 'The couple take turns applying turmeric. Their hands follow the tilt of each other’s face.',
    sagai: 'Watch the ring catch the light as the box opens.',
    godh: 'A gift changes hands before the seated figure bows for a blessing.',
    sangeet: 'Four dancers step in time. Their hands meet on the beat as sparks rise on both sides.',
    ghudchadhi: 'A decorated horse carries the groom. Watch the weight move between the hooves.',
    aarta: 'A small flame traces a circle. Both hands follow the same brass platter.',
    jaimala: 'The couple bow to exchange garlands. Watch the flowers follow the arc of their hands.',
    phere: 'The couple walk around a sacred fire. The cloth connecting them follows their turns.'
  };
  const get = id => document.getElementById(id);
  const canvas = document.querySelector('canvas');
  const picker = get('picker');
  const slider = document.querySelector('input');
  const motion = get('motion');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const make = (width, height) => Object.assign(document.createElement('canvas'), {width, height});
  const theatre = makeTheatre(make);
  const single = document.body.dataset.scene;
  const opening = make(960, 800);
  let draw, duration, current, previous, request;
  let playing = !preference.matches;

  function render(t) {
    current = t;
    draw(canvas, t);
    slider.value = t;
    get('time').textContent = t.toFixed(1) + ' / ' + duration + ' s';
  }

  function tick(now) {
    const delta = now - previous;
    if (delta >= 1000 / 30 - 1) {
      previous = now;
      render((current + Math.min(100, delta) / 1000) % duration);
    }
    request = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(request);
    motion.textContent = playing ? 'Pause' : 'Play';
    previous = performance.now();
    if (playing && !document.hidden) request = requestAnimationFrame(tick);
  }

  function show() {
    const requested = single || location.hash.slice(1);
    picker.value = Array.from(picker.options).some(o => o.value === requested) ? requested : 'lanterns';
    const id = picker.value;
    const option = picker.selectedOptions[0];
    document.title = get('title').textContent = option.text;
    get('description').textContent = notes[id];
    get('source').textContent = 'Painter · ' + option.dataset.file + '.js';
    if (id === 'dawn') {
      duration = 12;
      canvas.height = 400;
      const river = paintDawn(make, canvas.width / canvas.height);
      draw = (target, t) => {
        river(target, t);
        // Dissolve the last half-second of the drifting reflections.
        if (t > duration - .5) {
          const ctx = target.getContext('2d');
          ctx.save();
          ctx.resetTransform();
          ctx.globalAlpha = (t - duration + .5) * 2;
          ctx.drawImage(opening, 0, 0);
          ctx.restore();
        }
      };
    } else {
      duration = theatre.scores[id].duration;
      canvas.height = 800;
      theatre.load(id);
      draw = theatre.draw;
    }
    slider.max = duration;
    render(0);
    opening.height = canvas.height;
    opening.getContext('2d').drawImage(canvas, 0, 0);
    sync();
  }

  picker.onchange = () => { location.hash = picker.value; };
  motion.onclick = () => { playing = !playing; sync(); };
  slider.oninput = () => {
    playing = false;
    sync();
    const t = Number(slider.value);
    render(t);
  };
  get('poster').onclick = () => {
    const link = document.createElement('a');
    link.href = opening.toDataURL('image/png');
    link.download = 'opening-' + picker.value + '.png';
    link.click();
  };
  preference.addEventListener('change', e => { if (e.matches) { playing = false; sync(); } });
  document.addEventListener('visibilitychange', sync);
  if (!single) window.addEventListener('hashchange', show);
  show();
})();
