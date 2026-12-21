// Each lamp hangs from (x, 0). Drop measures the distance to its flame.
function paintLanterns(p, people, scenery) {
 const {sin, cos} = Math;
 const {tau, at, fade, silk, halo, glow, dot, path, line, bead, star, gold, cream, ink} = p;
 const duration = 8;
 const lamps = [
  {x: 238, drop: 325, size: .48, swings: 3, offset: 1.2},
  {x: 722, drop: 287, size: .48, swings: 3, offset: 2.4},
  {x: 480, drop: 366, size: 1, swings: 2, offset: 0}
 ];
 const bronze = '#78351e', enamel = '#10444a', ruby = '#c52149';
 const brass = () => silk(-126, 0, 126, 0, bronze, gold, '#b75c22', cream, '#da8a32', bronze);

 // Use the same pierced border upside down along the foot of the lamp.
 function border() {
  path('M-132 -114H132L122 -84H-122Z', brass(), ink, 4);
  path('M-125 -108H125L119 -90H-119Z', enamel, bronze, 2);
  for (let x = -108; x <= 108; x += 18) {
   at(x, -99, 0, 1, () => path('M-7 0L0 -6L7 0L0 6Z', cream, gold));
  }
  line([-126,-112,126,-112], cream, 2);
 }

 function crown() {
  dot(0, -199, 16, null, ink, 9);
  dot(0, -199, 16, null, gold, 4);
  path('M-119 -114C-82 -135 -94 -164 0 -188C94 -164 82 -135 119 -114Z',
       brass(), ink, 5);
  for (const side of [-1, 1]) {
   at(0, 0, 0, side, () => {
    path('M15 -179Q71 -158 87 -121Q47 -123 15 -179Z', enamel, bronze, 2);
    path('M34 -161Q56 -151 70 -131Q49 -138 34 -161Z', gold);
    for (let i = 0; i < 5; i++) dot(14 + i*7, -124 - i*4, 2.5, cream);
   }, 1);
  }
  path('M0 -181Q-34 -145 0 -122Q34 -145 0 -181Z', ruby, gold, 3);
  star(0, -149, 14);
  bead(0, -186, 9, enamel);
  border();
 }

 function flame(phase) {
  // Only the tip dances. The wick stays planted in its oil cup.
  const flicker = sin(7*phase) + .4*sin(13*phase);
  glow(0, 0, 105, '#ffb22f', .55 + .09*flicker);
  at(0, 31, .09*flicker, 1, () => {
   path('M0 0C-46 -15 4 -48 -4 -84C29 -48 35 -9 0 0Z', '#ff831a');
   path('M0 0Q-24 -11 2 -57Q23 -11 0 0Z', '#ffffe6');
  }, 1 + .07*flicker);
  path('M-40 29Q0 41 40 29Q0 83 -40 29Z', bronze, gold, 3);
  path('M-26 39Q0 51 26 39', null, cream, 2);
  bead(0, 56, 6, ruby);
 }

 function chamber(phase) {
  path('M-120 -92H120V92H-120Z', enamel, ink, 6);
  // One pointed arch makes three panes. Compress the two turned faces.
  const arch = 'M-53 77V-18Q-53 -44 -30 -51Q-12 -57 0 -77Q12 -57 30 -51Q53 -44 53 -18V77Z';
  for (const x of [-91, 0, 91]) {
   at(x, 0, 0, x ? .39 : 1, () => {
    const glass = x ? silk(0,-75,0,77,'#df552c',gold,'#f16a25')
                    : halo(0,0,101,'#fffde0','#ffda65','#fb7629');
    path(arch, glass, brass(), 6);
    if (x) {
     for (const y of [-12, 21, 54]) star(0, y, 15, 0, cream);
    } else flame(phase);
   }, 1);
  }
  for (const x of [-118, -63, 63, 118]) {
   line([x,-89,x,89], bronze, 10);
   line([x-2,-89,x-2,89], gold, 4);
   for (const y of [-70, 0, 70]) bead(x, y, 6, ruby);
  }
  for (const x of [-43, 43]) star(x, -65, 10);
 }

 function tassel(x, y, size, beat, swing) {
  // Cancel the body's tilt, then let the cord and silk trail in turn.
  at(x, y, .15*sin(beat - .6) - swing, size, () => {
   line([0,0,0,45], ink, 6);
   line([0,0,0,45], gold, 3);
   bead(0, 12, 8, enamel);
   bead(0, 30, 11, ruby);
   at(0, 45, .11*sin(beat - 1.2), 1, () => {
    path('M-7 0Q-9 49 -24 80Q0 95 24 80Q9 49 7 0Z',
         silk(-22,0,22,0,'#721333',ruby,'#ff7461',ruby,'#721333'), ink, 3);
    for (let i = -2; i <= 2; i++) line([i*3,11,i*9,85-i*i], '#ffb36b', 1.6);
    dot(0, 4, 12, gold, bronze, 2, 7);
    line([-9,12,9,12], cream, 3);
   });
  });
 }

 function hang(lamp, phase) {
  const {x, drop, size, swings, offset} = lamp;
  const beat = swings*phase + offset;
  const swing = .075*sin(beat);
  at(x, 0, swing, 1, () => {
   const cord = drop - 215*size;
   line([0,0,0,cord], ink, 6*size);
   line([0,0,0,cord], gold, 3*size);
   for (let y = cord; y > 0; y -= 18*size) bead(0, y, 4*size, gold);
   at(0, drop, 0, size, () => {
    glow(0, 0, 260, '#ff9a32', .52 + .08*cos(4*phase + offset));
    chamber(phase + offset);
    crown();
    at(0, 0, 0, 1, border, -1);
    path('M-108 115Q-28 130 0 171Q28 130 108 115Z', brass(), ink, 4);
    bead(0, 137, 13, enamel);
    star(0, 137, 8);
    tassel(-106, 115, .65, beat + .2, swing);
    tassel(106, 115, .65, beat - .2, swing);
    tassel(0, 167, 1, beat, swing);
   });
  });
 }

 function lanterns(t) {
  const phase = tau*t/duration;
  // Replay the same seeds on every frame. Fade at both ends of each rise.
  const random = p.random(73);
  for (let i = 0; i < 36; i++) {
   const age = (t/duration + random()) % 1;
   const x = 145 + random()*670 + 26*sin(phase + i);
   const y = 705 - age*525;
   fade(sin(age*tau/2)**2, () => {
    glow(x, y, 13, '#ffba44', .6);
    dot(x, y, 2, cream, null, 0, 4, .6*sin(phase + i));
   });
  }
  for (const lamp of lamps) hang(lamp, phase);
 }

 return {lanterns: {duration, color: 'peacock', frame: lanterns, loop: true}};
}
