// Optional artwork check. Run with Node and @napi-rs/canvas available.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createCanvas, Path2D, loadImage} = require('@napi-rs/canvas');

const assets = path.join(__dirname, '../assets');
const read = file => fs.readFileSync(path.join(assets, file), 'utf8');
const gallery = read('animations/index.html');
const ids = [...gallery.matchAll(/<option value="([^"]+)"/g)].map(m => m[1]);
const scripts = [...gallery.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const painters = scripts.filter(src => src !== 'gallery.js').map(src => read('animations/' + src));
const context = vm.createContext({createCanvas, Path2D});
vm.runInContext(painters.join('\n'), context);
const theatre = context.makeTheatre(createCanvas);
const canvas = createCanvas(960, 800);

function pixels(surface) {
  return surface.getContext('2d').getImageData(0, 0, surface.width, surface.height).data;
}

function difference(a, b) {
  let total = 0;
  for (let i = 0; i < a.length; i += 4) {
    for (let channel = i; channel < i + 3; channel++) total += Math.abs(a[channel] - b[channel]);
  }
  return total / (a.length * .75);
}

async function check() {
  const keys = Object.keys(theatre.scores);
  assert.deepEqual(ids.slice().sort(), [...keys, 'dawn'].sort());
  assert.equal(keys.length, 11);
  const registry = read('template/programme.js').split('const $ =')[0];
  const posters = vm.runInNewContext(registry + '\nposters');
  assert.deepEqual(Object.keys(posters).sort(), keys.slice().sort());

  for (const id of keys) {
    theatre.load(id);
    theatre.draw(canvas, 0);
    const opening = pixels(canvas);
    const image = await loadImage(path.join(assets, 'template', posters[id]));
    assert.equal(image.width, 960);
    assert.equal(image.height, 800);
    const poster = createCanvas(960, 800);
    poster.getContext('2d').drawImage(image, 0, 0);
    const error = difference(opening, pixels(poster));
    assert.ok(error < 7, id + ' poster mismatch ' + error);
    const duration = theatre.scores[id].duration;
    theatre.draw(canvas, duration * .37);
    const motion = difference(opening, pixels(canvas));
    assert.ok(motion > 1, id + ' looks static');
    // At exactly duration the clock wraps to zero, hiding a broken join.
    theatre.draw(canvas, duration - .01);
    const seam = difference(opening, pixels(canvas));
    assert.ok(seam < 3, id + ' abrupt loop transition ' + seam);
    console.log(id, 'poster error', error.toFixed(2), 'motion', motion.toFixed(2));
  }
  const river = context.paintDawn(createCanvas, 2.4);
  const panorama = createCanvas(960, 400);
  river(panorama, 0);
  const start = pixels(panorama);
  river(panorama, 3.5);
  assert.ok(difference(start, pixels(panorama)) > .5);
  console.log('dawn moves');

  // Capture the serialized worker programme and paint a frame in isolation.
  let script;
  class BufferCanvas {
    constructor(w, h) {
      const surface = createCanvas(w, h);
      surface.transferToImageBitmap = () => surface;
      return surface;
    }
  }
  const browser = vm.createContext({
    Worker: class {}, OffscreenCanvas: BufferCanvas, Blob: class {constructor(parts) { script = parts[0]; }},
    URL: {createObjectURL: () => 'local', revokeObjectURL: () => {}}
  });
  const html = read('template/index.html');
  const files = [...html.matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1]);
  for (const name of files.slice(0, files.indexOf('frames.js') + 1)) {
    vm.runInContext(read('template/' + name), browser);
  }
  browser.filmWorker();
  const worker = {postMessage: frame => { worker.frame = frame; }};
  vm.runInNewContext(script, {self: worker, Path2D, OffscreenCanvas: BufferCanvas});
  worker.onmessage({data: {id: 'lanterns', seconds: 1.5, width: 960}});
  theatre.load('lanterns');
  theatre.draw(canvas, 0);
  theatre.draw(canvas, 1.5);
  assert.ok(difference(pixels(worker.frame), pixels(canvas)) < .1);
  console.log('worker matches the lantern painter');
}
check().catch(error => { console.error(error); process.exitCode = 1; });
