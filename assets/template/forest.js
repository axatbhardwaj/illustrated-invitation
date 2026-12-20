// The three plates stay independent so wide paper can open the valley
// without stretching the elephant and her calf.
;(() => {
  if (typeof document === 'undefined') return;
  const paper = document.querySelector('.sheet[data-page=welcome] > .stationery');
  if (!paper || paper.querySelector('.forest')) return;

  const repeat = (n, draw) => Array.from({length: n}, (_, i) => draw(i)).join('');
  const place = (id, x, y, angle = 0, scale = 1) =>
    `<use href="#forest-${id}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"/>`;
  const group = (id, poses) => poses.map(pose => place(id, ...pose)).join('');
  const wash = (id, ...colors) =>
    `<linearGradient id="forest-${id}" x2="24%" y2="100%">${repeat(colors.length,
      i => `<stop offset="${i / (colors.length - 1)}" stop-color="#${colors[i]}"/>`)}
    </linearGradient>`;
  const plate = (name, width, height, paint, fit = 'none') =>
    `<svg class="${name}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"
      preserveAspectRatio="${fit}" stroke-linecap="round" stroke-linejoin="round">${paint}</svg>`;

  function leaf(id, dark, light) {
    return `<g id="forest-${id}">
      <path d="M0 0C-17 8 -17 29 -6 46Q-2 51 -2 58C0 49 18 42 13 19Q11 5 0 0" fill="#${dark}" stroke="#7e6531"/>
      <path d="M0 0C-17 8 -17 29 -6 46L-2 55Q4 24 0 0" fill="#${light}"/>
      <path d="M0 -3Q4 20 -2 53M0 9L-8 12M1 14L9 12M1 15Q-7 17 -11 22M1 21Q8 19 12 16M1 22Q-7 24 -11 30M1 28Q10 25 13 21M1 29Q-7 32 -9 36M0 35Q10 30 13 27M0 36L-7 42M0 42L10 34" stroke="#f4d692" stroke-width=".75" fill="none" opacity=".8"/>
    </g>`;
  }

  function marigold(id, shade, mid, light) {
    return `<g id="forest-${id}">
      <path d="M0 -10Q4 -14 6 -9Q12 -10 10 -4Q15 0 10 5Q11 10 6 9Q4 14 -1 11Q-6 14 -8 9Q-14 8 -11 3Q-15 -1 -10 -4Q-11 -10 -6 -9Q-3 -14 0 -10" fill="#${shade}"/>
      <path d="M-9 4Q-13 0 -8 -2Q-10 -8 -5 -7Q-2 -13 1 -8Q5 -11 7 -6Q12 -5 8 -1Q12 4 6 5Q4 10 -1 6Q-6 10 -6 5" fill="#${mid}"/>
      <path d="M-8 -3Q-8 -7 -4 -6Q-1 -11 1 -6M-6 1Q-5 -3 -2 -2Q1 -6 4 -3M-3 3Q1 0 4 2M7 -4L8 -2" stroke="#${light}" fill="none" stroke-width="2"/>
    </g>`;
  }

  // Set blooms along each bowed thread. Leave room for a second,
  // finer string of pearls and five little gilt ghungroos.
  function swag(x, width, drop, n) {
    const bow = t => Math.round(34 + drop * 4 * t * (1 - t));
    const at = i => Math.round(x + width * i / n);
    return `<path d="M${x} 34q${width/2} ${drop*2 + 64} ${width} 0" stroke="#ae762e" fill="none"/>
      <path d="M${x} 34q${width/2} ${drop*2 + 64} ${width} 0" stroke="#ddb55b" stroke-dasharray=".1 8" stroke-width="5" fill="none"/>
      ${repeat(5, i => place('bell', at((i+1)*n/6), bow((i+1)/6), 0, i === 2 ? 1 : .65))}
      ${repeat(n+1, i => place(i%8 < 2 ? 'rose' : i%2 ? 'orange' : 'yellow',
        at(i), bow(i/n), i*37, i%3 ? .94 : 1.1))}`;
  }

  const canopy = plate('canopy', 1000, 360, `
    <defs>
      ${wash('brass','a85b23','ffdf81','c37c25','fff0af','9c4b26')}
      ${leaf('sal','2d5947','668151')}${leaf('shoot','8e813d','bfb755')}
      ${leaf('jade','173f39','356457')}
      ${marigold('orange','bf4f20','f28a23','ffd56a')}
      ${marigold('yellow','d4851e','ffbf2a','fff299')}
      ${marigold('rose','902d37','ce463b','ffa15c')}
      <g id="forest-bell">
        <path d="M0 0V58" stroke="#af7029" stroke-width="2"/>
        <circle cy="21" r="4" fill="url(#forest-brass)"/>
        <circle cy="59" r="4" fill="#b15b25"/>
        <path d="M0 36C-10 38 -6 49 -11 51L-12 55Q0 59 12 55L11 51C6 49 10 38 0 36" fill="url(#forest-brass)" stroke="#a96022"/>
        <path d="M-8 50Q0 53 8 50M-5 46L-3 41" fill="none" stroke="#fff1a7" stroke-width="2"/>
      </g>
      <g id="forest-twig">
        <path d="M0 0Q35 16 79 60M8 5L49 8M38 27L39 49M60 42L83 38" stroke="#76502e" stroke-width="2" fill="none"/>
        ${group('sal',[[11,7,30,.96],[39,48,20,.89],[77,58,-33],[48,8,-66,.83]])}
        ${group('shoot',[[28,20,-7,.88],[81,38,-80,.73],[56,41,-9,.82]])}
        ${group('jade',[[12,8,-62,.92],[49,8,-100,.72],[75,57,9,.87]])}
      </g>
      <g id="forest-bough">
        ${group('twig', [[-12,44,17,1.35],[16,-6,-11,1.19],[101,-25,-14,.9]])}
        ${place('bell',74,42,0,1.2)}
        ${group('orange',[[58,42],[87,40]])}${place('rose',72,49,0,1.1)}
      </g>
      <g id="forest-crown">
        <path d="M-25 168Q9 116 95 87Q146 76 226 -18L195 -15Q140 67 86 74Q16 85 -25 126" fill="#664729"/>
        <path d="M0 114Q50 77 104 78M81 86Q152 62 180 19" fill="none" stroke="#dcac65" stroke-width="2"/>
        ${group('twig',[[12,98,37,1.3],[70,77,11,1.06],[119,57,-4],[186,0,-12],[270,-27,-25,.89],[335,-40,-16,.77]])}
        ${group('twig',[[-17,142,54],[18,87,8,.95],[88,15,-26,1.1],[167,-14,-30,1.15],[-21,27,-8,1.12]])}
      </g>
      <g id="forest-parakeet">
        <path d="M-8 -1Q15 -16 25 -37Q27 -25 17 -14L23 -18Q18 0 2 4" fill="#83a154"/>
        <path d="M-3 -1Q9 7 47 12L9 12L27 17Q-5 11 -13 5Q-24 0 -16 -6Q-9 -10 -3 -1" fill="#28725d"/>
        <path d="M-10 4Q0 12 17 10L45 12Q8 5 -10 4" fill="#a2bc55"/>
        <path d="M-11 0Q-22 -15 -45 -19Q-34 -8 -26 -7L-37 -9Q-26 1 -12 3L-23 3Q-10 10 1 4" fill="#395d58"/>
        <path d="M-10 0Q-16 -10 -35 -16L-17 -5L-28 -8Q-15 1 -10 0" fill="#85a749"/>
        <path d="M-19 -3Q-25 -5 -26 2L-19 0" fill="#ca5031"/>
        <circle cx="-16" cy="-4" r="1.45" fill="#242a2d" stroke="#ffe888"/>
      </g>
    </defs>
    <g opacity=".18">${group('twig',[[1,196,30,1.3],[303,0,-38],[566,-5,-28]])}
      <use href="#forest-twig" transform="translate(997 187) scale(-1.3 1.3) rotate(23)"/>
    </g>
    <g class="flower-strings">
      ${swag(22,278,153,24)}${swag(300,400,104,26)}${swag(700,278,153,24)}
    </g>
    ${place('crown',0,0)}<use href="#forest-crown" transform="translate(1000 0) scale(-1 1)"/>
    ${repeat(2, i => `<g transform="translate(${i ? 700 : 300} 31)">
      ${group('sal',[[0,5,-36,.86],[0,9,36,.86]])}
      ${place('bell',0,57,0,1.1)}${repeat(4, j => place(j%2 ? 'orange' : 'yellow',0,13+j*14,22*j,.84))}
      ${place('rose',0,1,0,1.58)}
    </g>`)}
    <g class="wisps" fill="none" stroke="#c79246" opacity=".56">
      <path d="M142 259Q168 255 216 255Q218 241 246 243C251 217 295 214 312 232Q340 224 349 245L435 250Q385 254 290 254M235 248Q245 238 261 245Q272 223 297 235M309 260H380M391 260H398"/>
      <path d="M205 274L345 273Q325 276 264 278M185 274H197M755 274H822M705 273Q735 272 750 266Q772 247 795 259Q804 251 819 258L850 260"/>
    </g>
    <g class="flight-path">
      <g class="flock">${group('parakeet',[[600,251,-9,.92],[684,223,13,.63],[644,293,12,.49]])}</g>
    </g>`);

  // Vary the stipples and ridgelines, but keep the same impression on each visit.
  let seed = 1427;
  const roll = n => {
    seed = seed * 16807 % 2147483647;
    return Math.floor(seed / 2147483647 * n);
  };
  function ridge(y, color, amplitude, phase) {
    return `<path fill="#${color}" d="M-5 215${repeat(203, i => {
      const crest = Math.sin(i / 17 + phase) + .42*Math.cos(i/8) + .16*Math.sin(i/3);
      return 'L' + (i*5-5) + ' ' + Math.round(y - amplitude*crest - roll(6));
    })}V215Z"/>`;
  }
  function foliage(id, dark, green, light) {
    return `<g id="forest-${id}">
      ${repeat(3, j => `<path fill="#${[dark,green,light][j]}" d="${repeat(35, () => {
        const x = roll(64)-32, y = roll(20) - j*7 + Math.round(x*x/85);
        const r = 11-j*3 + roll(4);
        return `M${x} ${y}q${-r} ${-r} 0 ${-r}q${r} -5 ${r} 3q4 ${r} ${-r} ${r}Z`;
      })}"/>`)}
      <path d="${repeat(48, () => `M${roll(54)-27} ${roll(19)-10}l${roll(4)+1} -2`)}"
        fill="none" stroke="#fdd374" stroke-width="1.3" opacity=".76"/>
    </g>`;
  }
  const valley = plate('valley', 1000, 380, `
    <defs>
      <radialGradient id="forest-glow" cx="62%" cy="100%" r="94%">
        <stop stop-color="#ffb940"/><stop offset=".39" stop-color="#ffd88a" stop-opacity=".85"/>
        <stop offset="1" stop-color="#ffd694" stop-opacity="0"/>
      </radialGradient>
      ${wash('river','fff7cc','f3cd85','91c2a8','438484','226066')}
      ${wash('meadow','83844b','d7b24e','e0b15a','71854b','204936')}
      ${wash('bark','bb7d37','754626','382f24','67512c')}
      ${wash('bank','d9b560','93a354','3d694b','163f36')}
      ${foliage('sal-top','1d4c42','476442','879544')}
      ${foliage('silk-top','495d3e','8d7533','d88a32')}
      <g id="forest-tree">
        <path d="M-22 4C-8 -7 -12 -43 -8 -71Q-12 -97 -41 -118L-62 -157L-38 -125L-41 -158L-34 -126L-12 -107Q-22 -131 -18 -183L-4 -197Q-22 -159 -3 -119L4 -145L28 -177L10 -142L3 -103Q42 -135 51 -159L47 -135L68 -154L27 -104Q5 -81 6 -58Q6 -4 20 2Q3 -1 -22 4" fill="url(#forest-bark)" stroke="#4f3923"/>
        <path d="M-3 -8Q-4 -84 -17 -100M-8 -17L-5 -54M1 -51Q-4 -80 20 -103L38 -123M-8 -111Q-18 -143 -15 -157M-13 -100L-37 -121" fill="none" stroke="#d7a250" stroke-width="1.6"/>
        ${group('sal-top',[[-52,-151,1,.93],[60,-152,10,.89],[-13,-172,10,1.3],[27,-184,3],[57,-175,18,.74],[-24,-202,-6,1.08],[-62,-181,-15,.82],[4,-151,5,.82],[-39,-148,-14,.59],[39,-136,-8,.6]])}
      </g>
      <g id="forest-bloom">
      <path d="M0 0Q-1 -13 -10 -28M-4 -14L4 -35M-9 -24Q-6 -29 -4 -36" stroke="#51612c" fill="none" stroke-width="1.6"/>
      <path d="M1 0Q-2 -18 -21 -20Q-11 -7 -3 -5M-3 -5Q-4 -23 12 -22Q5 -17 -3 -5" fill="#809645" stroke="#d4b852"/>
      <path d="M-10 -25Q-23 -29 -16 -34Q-15 -39 -9 -34Q-2 -38 -3 -31Q-3 -26 -10 -25M2 -30Q-3 -41 7 -39Q13 -34 2 -30" fill="#d14f30" stroke="#8c4226"/>
      <path d="M-14 -31L-9 -29L-7 -32M4 -34L6 -35" stroke="#ffcd5b" fill="none" stroke-width="2.1"/>
    </g>
    <g id="forest-kans">
        <path d="M0 0Q-16 -23 -25 -21Q-12 -21 -3 -7Q-11 -30 -19 -36Q-5 -29 1 -11L5 -47L5 -9Q8 -22 26 -31L7 -7Q18 -18 25 -15L7 1Z" fill="#285443"/>
        <path d="M3 0Q-2 -36 -15 -48M4 -2Q8 -39 19 -56M2 -1Q2 -52 -5 -64" fill="none" stroke="#d59e41" stroke-width="1.6"/>
        <path d="M-12 -42Q-21 -48 -25 -59Q-16 -57 -12 -42M-4 -55Q-11 -64 -10 -78Q-2 -68 -4 -55M15 -48Q16 -62 28 -69Q24 -54 15 -48" fill="#ffdd86" stroke="#bb802e"/>
      </g>
      <g id="forest-shore">
        <path d="M0 271Q82 321 166 335L274 380H0Z" fill="url(#forest-bank)"/>
        <path d="M0 336Q116 376 227 357L292 380H0Z" fill="#2f5843"/>
        ${group('kans',[[28,315,9,1.34],[123,351,-8,1.1],[167,368,6,.86]])}
        ${group('bloom',[[53,333,0,1.35],[70,342,22],[143,358,5,1.16]])}
      </g>
    </defs>
    <rect width="1000" height="203" fill="url(#forest-glow)"/>
    <g class="sun-disc" fill="#fff6c1" stroke="#f3b350">
      <circle cx="620" cy="111" r="52" stroke-width="1.5"/>
      <circle cx="620" cy="111" r="58" fill="none" stroke-dasharray="1 5"/>
    </g>
    <path d="M381 87Q471 82 546 87L635 89L506 92M650 78L723 73L833 74L746 79M331 70L419 67L507 69" fill="#fff9dc"/>
    ${ridge(130,'efc58d',22,.5)}
    ${ridge(151,'d19b78',16,-1.7)}
    ${ridge(170,'a68763',14,1.6)}
    <path d="M0 177Q207 149 439 167Q549 183 718 168Q831 156 1000 165V203H0" fill="#ffe9b7" opacity=".52"/>
    ${ridge(184,'84946b',13,.4)}
    ${ridge(201,'496d57',6,1)}
    <path fill="url(#forest-river)" d="M0 203H1000V380H0Z"/>
    <path fill="#ffe890" opacity=".75" d="${repeat(103, () => {
      const y = roll(174), r = 12 + roll(38);
      return `M${584+roll(54)+roll(y)} ${y+204}l${r} 1l${-r-18} 1Z`;
    })}"/>
    <path fill="#fffad5" opacity=".86" d="${repeat(95, () =>
      `M${437+roll(463)} ${205+roll(175)}l${roll(22)+3} 1l-30 .7Z`)}"/>
    <path d="M0 192L573 203C701 216 300 222 555 245C877 271 537 311 557 326Q553 345 666 380H0" fill="url(#forest-meadow)" stroke="#ffc96b" stroke-width="3"/>
    <path d="M1000 187L638 204Q502 209 795 229C998 244 758 277 763 304Q816 341 857 380H1000" fill="url(#forest-bank)" stroke="#ffe199" stroke-width="3"/>
    <path d="M687 213L806 217Q753 217 737 221M569 251Q739 272 613 286Q640 270 569 251M892 259Q808 295 839 299" fill="#936236" opacity=".65"/>
    <path d="M25 242Q357 220 438 218Q282 221 221 232L272 232L200 238L270 247L28 265M827 237L714 211Q864 227 978 226L956 266" fill="#6b6d38" opacity=".44"/>
    ${repeat(2, j => repeat(19, i => {
      const x = j ? 1020-i*18 : i*23, k = (20-i)/14;
      return `<g opacity="${.56+roll(40)/100}">${place('tree',x,210+roll(9),roll(10)-5,k*(.13+roll(41)/100))}</g>`;
    }))}
    ${group('tree',[[210,250,-2,.63],[132,246,6,.83],[47,276,-6,1.16],[820,246,4,.52],[911,267,-3,.88],[979,273,5,1.09]])}
    ${group('silk-top',[[31,143,12,.87],[189,216,2,.81],[131,239,0,.94],[932,182,0,1.27],[857,234,-7,1.21]])}
    ${group('sal-top',[[19,249,0,1.53],[115,254,5,.84],[900,267,-8,1.12],[999,282,3,1.56]])}
    ${repeat(3, j => `<path fill="#${['fff09d','d19836','546e3c'][j]}" opacity=".75" d="${repeat(113, () =>
      `M${roll(520)} ${260+roll(107)}l-5 -${roll(6)}l6 2l${roll(4)} -${roll(6)}Z`)}"/>`)}
    <path d="M0 357Q218 378 340 353Q506 333 620 380H0M832 358Q884 327 1000 316V380H832" fill="#2f5843"/>
    <path fill="#9d753b" d="M836 265q9 -15 20 1l26 7l-59 -1ZM804 284q9 -15 29 1l10 4h-42Z"/>
    <path fill="#f3c97e" d="M836 265q9 -15 20 1l-14 -3ZM804 284q9 -15 29 1l-20 -5Z"/>
    ${group('kans',[[29,371,9,1.4],[191,362,0,1.08],[206,366,11,.73],[391,381,-21,.64],[427,383,10,.83],[469,380,30,.63],[858,351,-20,1.13],[892,350,2,.86],[960,343,-8,1.28]])}
    ${group('bloom',[[155,362,0,1.3],[192,377,29],[217,361,16,.91],[375,374,24,1.19],[420,379,-7,.89],[459,377,11,1.07],[876,349,-7,1.3],[920,331,11,.95]])}`);

  // Asian elephants have small folded ears and a double-domed forehead.
  // The calf has a shorter back and reaches up with its trunk.
  function eye(x, y, scale) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M-8 -3Q-3 -9 5 -4M-6 3Q0 8 4 3" fill="none" stroke="#573f42"/>
      <path d="M-6 0Q0 -5 5 0Q0 5 -6 0" fill="#ffcd91" stroke="#402c31"/>
      <circle r="3" fill="#251e26"/><circle cx="1" cy="-1" r="1.1" fill="#fff5c3"/>
    </g>`;
  }
  const herd = plate('herd', 320, 174, `
    <defs>
      ${wash('hide','f3bf80','ab8c7c','756570','4e4c59','655660')}
      ${wash('ear','c48561','8d6a64','665159','483f48')}
      ${wash('flank','7c6971','544d5b','373342','57404a')}
      ${wash('calf','ffcc86','b78c73','816770','524a5b','705663')}
      <g id="forest-toes" fill="#c6a389" stroke="#5d4241" stroke-width=".76">
        <path d="M0 0Q-1 -5 3 -5Q6 -4 5 0L1 1ZM6 0Q5 -6 9 -5Q12 -4 11 0ZM12 -1Q12 -8 16 -4L17 -2Z"/>
      </g>
    </defs>
    <path d="M12 159L33 156L46 158L65 151L116 147L161 157L155 160L209 161L236 152L283 155L288 165L185 168L206 165L137 163L51 167Z" fill="#4a4829" opacity=".49"/>
    <g stroke="#49373b" stroke-width="1.45" fill="url(#forest-flank)">
      <path d="M38 57L37 96Q52 117 61 127L63 147Q60 154 65 155Q75 158 88 153Q89 149 82 144L79 118Q77 106 75 82Z"/>
      <path d="M98 72L102 104Q107 119 100 137L96 145Q98 152 116 152L118 147Q113 139 118 130L131 107L140 77Z"/>
      <path d="M31 35C14 47 16 84 7 93Q4 97 5 109Q13 105 13 95C23 72 16 59 33 44Z"/>
      <path fill="url(#forest-hide)" d="M25 51C25 28 44 18 61 14Q77 8 99 15Q119 22 136 21
        Q154 5 166 10Q178 4 186 17Q194 23 191 32Q199 39 198 61
        C199 87 189 112 201 115Q206 115 205 109Q208 106 211 109Q213 129 199 125
        C179 121 184 88 177 72Q168 81 158 71L153 85Q147 94 145 113Q141 127 147 144
        L154 152Q155 161 128 160Q122 158 123 149Q125 134 121 117L118 100
        Q87 110 64 97Q57 114 47 126Q43 140 50 151L56 156Q54 164 30 161Q24 159 26 148
        L27 119Q35 105 30 87Q24 69 25 51Z"/>
      <path d="M110 32Q125 18 141 21Q160 20 163 38Q163 60 146 79L136 75Q134 70 127 70L115 52Z" stroke="none" opacity=".74"/>
      <path d="M108 38Q118 15 145 16C164 17 166 35 159 50L149 66Q149 74 139 71Q132 63 124 64Q112 57 108 38" fill="url(#forest-ear)"/>
    </g>
    <path d="M35 32Q57 13 75 16Q85 13 104 20Q64 15 51 31Q43 30 35 43
      M108 37Q120 14 146 17Q160 19 161 34Q155 18 135 22Q124 22 108 37
      M151 18Q155 9 166 11Q181 5 188 23Q180 12 168 17Q160 13 151 18
      M191 35Q199 45 196 70L193 54M196 105Q198 116 204 116Q198 120 196 105" fill="#f3bf80"/>
    <path d="M115 40Q124 22 145 23Q159 24 158 39Q151 26 141 30Q126 28 115 40M114 43Q123 59 134 58Q144 68 149 60Q145 72 138 66Q131 60 124 61Z" fill="#d69272"/>
    <g fill="none" stroke="#48333c" stroke-width="1.1" opacity=".74">
      <path d="M45 42Q66 25 91 33M54 43Q68 35 80 37M30 59Q28 78 35 88M54 82Q61 92 55 107M59 79Q65 86 65 97M70 91Q78 96 87 95M85 99Q109 101 114 91M103 61Q102 79 116 94M101 76Q103 88 111 92M109 65Q109 74 115 80"/>
      <path d="M137 98Q131 110 143 118M126 117Q129 121 138 121M124 138Q131 145 142 140M126 144Q133 148 140 145M28 119Q33 124 43 122M31 126L39 127M29 142Q34 145 43 143M30 148L38 149"/>
      <path d="M119 49Q128 37 143 40M128 53Q137 43 145 45M144 63Q151 54 151 42M166 23Q176 18 185 25M170 27Q178 23 185 28M163 49Q165 57 175 59M166 63L173 65"/>
      <path d="M185 44L194 42M186 49L196 47M186 56L196 55M184 62L194 62M184 69L193 68M186 75L193 74M186 82L193 81M188 89L193 89M188 96L193 95M190 104L194 102M191 111L195 109M195 118L198 115M201 122L203 119"/>
    </g>
    <path fill="#f5ba88" d="${repeat(48, () => `M${161+roll(20)} ${48+roll(13)}a.81 .81 0 1 1 1 1Z`)}"/>
    ${eye(174,38,1)}${group('toes',[[35,160],[134,158],[70,154,0,.79],[102,151,0,.78]])}
    <g stroke="#4c3941" stroke-width="1.4">
      <path d="M221 101Q208 102 205 112L199 118Q205 119 208 114Q211 107 219 106" fill="#55454b"/>
      <path d="M226 115L234 143L240 155Q247 158 251 154L248 146L247 124L264 129L269 149Q268 156 276 157L283 154L277 126" fill="url(#forest-flank)"/>
      <path d="M215 121Q210 98 227 91Q236 86 254 90Q261 83 269 84Q280 80 286 94
        Q289 100 288 110C292 124 307 122 309 104L315 101Q319 119 304 128
        Q293 134 282 122L275 124Q271 132 268 141L268 154Q279 164 258 163Q255 162 256 156L254 137
        Q243 140 234 135L226 152L232 160Q230 165 216 163Q211 162 213 155L218 138Z" fill="url(#forest-calf)"/>
      <path d="M244 103Q250 85 265 90Q276 94 270 106L264 119Q247 118 244 103" fill="url(#forest-ear)"/>
    </g>
    <path d="M219 101Q228 86 252 92Q235 91 219 101M245 104Q253 86 266 92Q252 94 245 104M249 109Q258 116 264 113Q262 120 249 109M267 86Q278 80 285 95Q277 86 267 86" fill="#f7be86"/>
    <path d="M220 125L224 137M232 129Q235 132 234 135M247 121L252 130M216 151L223 152M257 152H265M279 113L285 112M288 115L284 118M293 121L291 124M300 122L301 127M305 120L308 123M309 114L313 115" fill="none" stroke="#573b40"/>
    ${eye(279,102,.77)}${group('toes',[[221,163,0,.59],[262,162,0,.62]])}`, 'xMidYMid meet');

  paper.insertAdjacentHTML('afterbegin', `<div class="forest" aria-hidden="true">${canopy}${valley}${herd}</div>`);

  // Reuse only the corners. Cloning the whole valley would also instance
  // every stippled tree and reflection behind each chapter's mask.
  const corners = id => `<use href="#forest-${id}"/>
    <use href="#forest-${id}" transform="translate(1000 0) scale(-1 1)"/>`;
  const edges = plate('canopy', 1000, 360, corners('bough')) +
    plate('valley', 1000, 380, corners('shore'));
  const papers = document.querySelectorAll('.sheet:not([data-page=invitation],[data-page=welcome]) > .stationery');
  for (const margin of papers) {
    margin.insertAdjacentHTML('afterbegin', `<div class="forest" aria-hidden="true">${edges}</div>`);
  }
})();
