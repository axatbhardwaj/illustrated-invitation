# Paint a moving illustration

Use the [gallery](../assets/animations/index.html) as a sketchbook. Download the project and open that file in a browser. Pick the scene closest to the gesture, pause and drag the timeline to study the poses. Keep the source files together. Each WebP opening frame is a still used while the canvas starts.

## Choose a starting point

| Study | Movement to borrow | Editable source |
| --- | --- | --- |
| Lantern garden | Pivot, trailing tassels, wick and floating embers | [lanterns.js](../assets/template/lanterns.js) |
| River at dawn | Layered trees, moving reflections, deer and birds | [dawn.js](../assets/animations/dawn.js) |
| Bhaat, Godh | Keep hands attached as a gift changes ownership | [rituals.js](../assets/template/rituals.js) |
| Haldi, Mehendi | Track a moving cheek or reveal a hand-drawn pattern | [rituals.js](../assets/template/rituals.js) |
| Sagai, Sangeet | Stage a close-up or coordinate a group on a beat | [rituals.js](../assets/template/rituals.js) |
| Ghudchadhi, Aarta | Animate a gait or carry a platter along an ellipse | [procession.js](../assets/template/procession.js) |
| Jaimala, Phere | Connect two characters with flowers or cloth | [procession.js](../assets/template/procession.js) |

For a decorative border or a small insect, study [garden.js](../assets/template/garden.js), [forest.js](../assets/template/forest.js) and their matching [CSS](../assets/template/style.css). Keep the hinge at the wing root. Put flight translation and rotation outside wing scaling so the body stays on its path.

## Plan the picture

1. Write one sentence naming the subject, action and setting. Choose a recognizable opening silhouette. For example, a floating flower turns as a falling petal touches the pond.
2. Sketch the opening, contact, and recovery poses with times in seconds. Mark the anchor points first. Draw the contact point once and derive both the hand and the prop from it.
3. On the 960 × 800 stage, place the focus near (480, 380). Leave room at the sides for leaves and at the top for hanging flowers. Pick a dark and a light value for each material. Verify the silhouette at phone size.
4. Separate the distant landscape, subject, near foliage and small glints. Give the subject the strongest contrast. Let the background move less. Use a short delay for secondary movement such as cloth following a turn.
5. For a loop, use whole cycles over the duration. Inspect the final 100 ms against the first 100 ms. For a narrative gesture, hold a readable pose before the dissolve.

## Draw a new subject in the starter

Work in a fresh copy of the repository. Open [lanterns.js](../assets/template/lanterns.js), vary the lamp positions, enamel and swing amplitudes, then refresh the gallery. To practice replacing the drawing completely, replace the whole file in that copy with this six-second pond study. Keeping the original slot makes every existing caller work.

```js
function paintLanterns(p) {
  function pond(seconds) {
    const phase = p.tau * seconds / 6;
    const y = 598 + 7 * Math.sin(phase);
    for (let i = 0; i < 3; i++) {
      const age = (seconds / 6 + i / 3) % 1;
      p.fade(Math.sin(age * Math.PI) ** 2, () => {
        p.dot(480, 624, 90 + 202 * age, null, '#fff3bb', 3, 18 + 51 * age);
      });
    }
    p.dot(480, y + 23, 137, '#165848', '#94b461', 3, 33);
    p.at(480, y, .06 * Math.sin(phase), 1, () => {
      for (let i = -3; i <= 3; i++) {
        const angle = i * (.37 + .06 * Math.cos(phase));
        p.at(0, 0, angle, 1, () => {
          const pink = p.silk(0, -138, 0, 0, '#fff3bc', '#ef8397', '#891b48');
          p.path('M0 0Q-63 -56 0 -138Q63 -56 0 0Z', pink, '#ffe4ad', 3);
        });
      }
      p.flower(0, -12, 26, p.gold, p.cream);
    });
  }
  return {lanterns: {duration: 6, color: 'grove', frame: pond, loop: true}};
}
```

Open the gallery at `#lanterns`. Update the study title and description when replacing the subject. **Save opening frame** always captures second zero. Copy the PNG to the site's assets folder and point the corresponding literal path in [programme.js](../assets/template/programme.js) to it. Keep every file referenced by the poster registry, even for events omitted from the programme. To retire a scene, remove its registry entry and all event references before deleting the file. Rebuild offline files after editing.

## Drawing contract

- [studio.js](../assets/template/studio.js) owns the canvas transform, scene cache and opening dissolve. Its `makeTheatre(make)` accepts a canvas factory. Call `load(id)`, draw time zero once, then call `draw(canvas, seconds)` with elapsed seconds. It supplies the landscape, foliage and finish around your frame.
- Use `p.at(x, y, radians, scale, draw, scaleY)` for a local coordinate system and `p.fade(alpha, draw)` for grouped transparency. `p.path` accepts a static SVG path string or a Path2D. Use Path2D for changing geometry, since unique strings remain cached until the next scene.
- `p.layer(key, x, y, width, height, draw)` records its first rendering. Cache stationary textures with distinct keys. Keep moving faces, flames and hands outside cached artwork. Reset `p.random(seed)` each frame so particle locations stay stable while age changes.
- For a held gesture use `p.arc(t, start, arrive, release, finish)`. In [portraits.js](../assets/template/portraits.js) the cheek is the actor origin. Use `people.pose(t, x, y, scale, direction, options).face(u, v)` to calculate a moving target, then pass that point and angle to the other actor's `touch`. Check occlusion on both sides of contact.
- [landscape.js](../assets/template/landscape.js) provides saffron, grove, rani, peacock and dawn palettes. Some decorations depend on the frame function's name. Keep a named function when reusing one of those treatments.
- The river is a separate panoramic template. Call `paintDawn(make, width / height)` once per aspect ratio and use its returned function with `(canvas, seconds)`. The gallery uses 960 × 400 and dissolves the last half-second into its first frame. The river is outside the invitation event registry.

## Add a slot without replacing the starter

1. Add another named frame and key to the object returned by `paintLanterns`. Keep helpers inside that factory so [frames.js](../assets/template/frames.js) can serialize them into the worker. A separate factory needs script tags in both HTML files, a spread in `makeTheatre` and an entry in the worker source list.
2. Add a unique lowercase option with a matching `data-file` in [the gallery](../assets/animations/index.html) and describe the action in [gallery.js](../assets/animations/gallery.js). Export filenames derive from option values. Keep the option format used by the existing entries.
3. For an invitation scene, save its opening image, add its literal path to `posters` in `programme.js`, select a paused time in [play.js](../assets/template/play.js), and set an event's `art` in [content.js](../assets/template/content.js). Give the event its own stable ID.
4. Compare the poster to the first painted frame and scrub through the wrap, pause, tab hiding, reduced motion and a rapid section change. Verify the standalone HTML with the original folder unavailable. Keep names and event data out of reusable artwork.
5. For automated checks, update the expected count in [paint.cjs](../tests/paint.cjs) when adding a slot. With Node and `@napi-rs/canvas` available, run `node tests/paint.cjs`. It checks motion, poster similarity, the frame 10 ms before each invitation loop restarts, and worker parity for the starter.
