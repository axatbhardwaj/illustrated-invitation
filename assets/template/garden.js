// Two marginal paintings. The letter reuses the same birds at the foot of the page.
if (typeof document !== 'undefined') {
  for (const page of ['invitation', 'welcome']) {
    const paper = document.querySelector(`.sheet[data-page=${page}] > .stationery`);
    if (!paper || paper.querySelector('.garden')) continue;
    const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
    const wash = (name, ...colors) =>
      `<linearGradient id="garden-${name}" x2="60%" y2="100%">${repeat(colors.length,
        i => `<stop offset="${i / (colors.length - 1)}" stop-color="#${colors[i]}"/>`)}</linearGradient>`;
    const scatter = (name, poses) => poses.map(([x, y, angle, scale = 1]) =>
      `<use href="#garden-${name}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"/>`).join('');

    function jasmine(id) {
      return `
        <g id="garden-${id}">
          <path d="M0 0Q8 -12 4 -39M1 -3Q-11 -7 -12 -18M5 -17Q22 -22 22 -32" fill="none" stroke="#996130" stroke-width="2"/>
          ${repeat(5, i => `
            <g transform="translate(${i % 2 ? 3 : 5} ${-6 - i*6}) rotate(${[117,-67,53,-44,4][i]})">
              <path d="M0 0Q-16 -8 2 -28C2 -20 17 -8 0 0Z" fill="${i%2 ? '#307061' : '#67904c'}" stroke="#3b5841"/>
              <path d="M0 0Q-3 -8 2 -24M0 -7L5 -13M0 -11L-5 -16" stroke="#e9c576" fill="none"/>
            </g>`)}
          ${repeat(3, j => `
            <g transform="${['translate(-12 -18)','translate(21 -31) scale(.8)','translate(1 -33) scale(1.23)'][j]}">
              ${repeat(5, i => `<path transform="rotate(${i*72+j*27})" d="M0 1C-11 -9 -1 -13 0 -11C6 -14 9 -5 0 1" fill="${j ? '#fbb0a0' : '#fff4d8'}" stroke="#b7404b"/>`)}
              <circle r="5" fill="#c33d47"/><circle r="2.7" fill="#ffdb72"/>
            </g>`)}
        </g>`;
    }

    // Stagger the ocelli along the outer curve first, then overlap towards the shoulder.
    const plumes = [
      [63,334,66,.96],[94,326,59,1.08],[128,313,45],[166,291,39],[195,261,24],[212,228,8,.92],
      [78,304,58,.92],[111,296,49],[143,278,34],[173,253,27],[193,222,10],[203,190,-19,.93],
      [99,273,54],[127,254,36,.95],[151,231,20],[171,207,6,.96],[177,176,-21,.89],
      [118,224,29,.84],[137,201,14,.91],[153,179,-5,.87],[144,153,-28,.83]
    ];
    const peacock = `<svg class="peacock" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 370">
      <defs>
        ${wash('indigo','0088ae','13499c','172c69','0a2245')}
        ${wash('crown','187fac','124888','0e669f')}
        ${wash('jade','62bea3','007978','075266','092a4d')}
        ${wash('gilt','fff0a0','e6a544','a25127')}
        ${jasmine('champa')}
        <g id="garden-plume" stroke-linejoin="round">
          <path d="M-5 -43Q-23 -18 -14 4L-20 -1Q-11 20 0 30Q17 15 18 -5L14 0Q19 -21 -5 -43" fill="url(#garden-jade)" stroke="#073b4b" stroke-width="1.5"/>
          <path d="M-4 -38Q-17 -12 0 22Q20 -9 -4 -38" fill="#259575"/>
          <path d="M0 29L0 9M-8 12Q-5 25 -8 30M10 15L5 29M-14 -17Q-14 3 -2 17M-9 -24L-7 -13M13 -14Q15 1 4 14M15 3L6 15M-14 8L-5 18" fill="none" stroke="#91be71"/>
          <path d="M-2 -18C-26 8 -3 19 8 9Q18 -1 -2 -18Z" fill="url(#garden-gilt)" stroke="#ffe296" stroke-width="1.3"/>
          <path d="M-2 -10C-18 7 3 17 7 4Q9 -5 -2 -10" fill="#43d2c2"/>
          <path d="M-5 0Q-6 -7 0 -5C10 -2 4 11 -3 6Q-8 4 -5 0" fill="#17265d"/>
          <circle cx="2" cy="-2" r="1.5" fill="#fff5c3"/>
        </g>
      </defs>
      <g stroke-linecap="round" stroke-linejoin="round">
        <path d="M83 146L89 169L82 190M114 147L116 169L108 188" fill="none" stroke="#653327" stroke-width="6"/>
        <path d="M81 148L87 169L80 190M112 149L114 169L106 188" fill="none" stroke="#e2a454" stroke-width="2"/>
        <path d="M227 146C193 185 90 215 26 180C98 199 184 173 223 134" fill="#76442b"/>
        <path d="M224 136Q150 206 36 183M219 150Q161 189 103 193" fill="none" stroke="#d49252" stroke-width="2"/>
        <path d="M68 196Q69 186 83 189Q90 187 91 196M77 196Q79 188 85 189M97 196Q98 186 109 188Q114 186 118 193M105 195L109 188" fill="none" stroke="#b17033" stroke-width="3"/>
        ${scatter('champa',[[40,186,-21,.83],[61,191,-137,.87],[211,146,-25,1.05],[210,147,-5,.7]])}
        <g class="train">
          <path d="M178 138Q310 267 60 359M154 148C220 250 87 266 26 342M183 150Q288 296 120 334M195 230Q172 269 46 323" fill="none" stroke="#367660" stroke-width="1.7"/>
          <path d="M175 152Q316 235 116 341M163 220Q42 288 33 325M165 249Q74 289 21 353" fill="none" stroke="#e9b957" stroke-width="1.4"/>
          <path d="M128 118C232 129 265 299 55 344C73 282 177 239 115 147" fill="#0b4855"/>
          ${scatter('plume', plumes)}
        </g>
        <path d="M60 59C82 72 26 84 39 127C49 162 95 179 158 151C144 123 135 100 90 103C62 101 107 69 83 44Z" fill="url(#garden-indigo)" stroke="#112c58" stroke-width="2"/>
        <path d="M64 63C75 77 19 112 57 143C30 100 89 90 76 63" fill="#37aec1" opacity=".8"/>
        ${repeat(4, i => `<path d="M${51+i*3} ${110+i*9}q4 7 9 2m4 -2q5 7 9 1" fill="none" stroke="#4aa5b7" stroke-width="1.7"/>`)}
        <path d="M58 79Q65 89 77 83" fill="none" stroke="#ffe294" stroke-dasharray=".1 4.1" stroke-width="2.8"/>
        <g class="glance">
          ${repeat(6, i => `<g transform="translate(68 38) rotate(${-23+i*12})">
            <path d="M0 0L0 -26" stroke="#14476b" stroke-width="1.7"/>
            <path d="M0 -22Q-10 -31 0 -34Q10 -31 0 -22" fill="#087475" stroke="#113b61"/>
            <circle cy="-30" r="1.8" fill="#f3be56"/>
          </g>`)}
          <path d="M39 54C36 29 73 18 84 44Q94 59 82 73Q76 78 68 67Q56 60 42 61Z" fill="url(#garden-crown)"/>
          <path d="M42 53Q22 52 16 70Q29 62 45 60" fill="url(#garden-gilt)" stroke="#81452a" stroke-width="1.4"/>
          <path d="M23 65L40 58" stroke="#713e2b"/>
          <path d="M38 52C51 32 64 43 75 37Q64 48 60 49Q66 53 73 51Q65 62 43 58Z" fill="#fff2cd"/>
          <g class="blink"><circle cx="53" cy="50" r="6.8" fill="#17112a"/><circle cx="51" cy="47" r="2.3" fill="white"/></g>
          <path d="M46 51Q52 42 62 47" fill="none" stroke="#17254c" stroke-width="1.9"/>
        </g>
        <path d="M66 107Q66 97 71 96Q65 95 65 88Q64 95 58 96Q64 98 66 107M73 135L76 141L81 144L76 146L73 153L71 146L66 144L71 141" fill="#ffda86"/>
        <path d="M78 104C96 70 157 91 190 162C137 151 87 173 78 104" fill="url(#garden-jade)" stroke="#133f56" stroke-width="2"/>
        ${repeat(5, i => `<path d="M${83+i*3} ${112+i*7}Q124 ${75+i*14} ${181-i*11} ${154+i}Q${116+i*6} 161 ${83+i*3} ${112+i*7}" fill="url(#garden-gilt)" stroke="#8f4926" stroke-width="1.5"/>`)}
        <path d="M131 127Q143 132 159 150M137 124Q156 133 171 149M108 138Q126 147 142 152" fill="none" stroke="#f8cb6a" stroke-width="1.8"/>
        <path d="M76 109C78 79 135 85 157 119Q149 126 142 122Q137 131 127 129Q124 139 112 135Q106 146 95 137Q81 135 76 109" fill="url(#garden-jade)" stroke="#edc16c" stroke-width="1.8"/>
        ${repeat(4, i => `<path d="M${82+i*4} ${107+i*8}q6 8 11 0q7 6 11 -2q7 5 11 -2q6 3 9 -1" fill="none" stroke="#7bcd9b" stroke-width="1.6"/>`)}
      </g>
    </svg>`;

    function parrot(mate) {
      const coat = mate ? 'parakeet' : 'mango';
      return `<g transform="${mate ? 'translate(161 65) scale(-.91 .91)' : 'translate(90 59)'}">
        <path d="M-21 1Q-39 49 -68 82Q-43 76 -32 63L-42 80Q-13 69 1 36" fill="url(#garden-${coat})" stroke="#154949" stroke-width="2"/>
        <path d="M-56 74L-17 36M-34 74L-4 36" fill="none" stroke="#ffc65d" stroke-width="1.6"/>
        <path d="M-10 45L-13 58L-19 64M-13 58L-8 64M5 46L4 58L-2 65M4 58L10 64" fill="none" stroke="#8f492f" stroke-width="3"/>
        <path d="M-21 -10C-56 35 -17 65 7 52Q34 42 21 -3" fill="url(#garden-${coat})" stroke="#34513b" stroke-width="1.6"/>
        <path d="M-5 8C-13 29 -6 48 9 50Q32 37 19 0" fill="#ffdd80"/>
        ${repeat(3, i => `<path d="M4 ${20+i*7}q4 5 7 0m3 -1q3 3 6 -1" fill="none" stroke="#ef9b54" stroke-width="1.7"/>`)}
        <path d="M-13 4Q-33 0 -41 53Q-8 49 -7 18Q-7 9 -13 4" fill="url(#garden-${coat})" stroke="#21524d" stroke-width="1.6"/>
        <path d="M-34 46Q-21 37 -17 27M-30 34Q-22 26 -20 20M-24 13Q-18 17 -16 12M-29 21Q-19 27 -12 18" fill="none" stroke="#e9dd88" stroke-width="1.9"/>
        <g class="${mate ? 'answer' : 'nuzzle'}">
          <path d="M-17 7C-39 -20 3 -45 21 -17Q34 1 18 15Q4 22 -17 7" fill="url(#garden-peach)" stroke="#af662b" stroke-width="1.2"/>
          <path d="M19 -5Q34 -9 36 4L29 13Q29 5 20 6" fill="#a63726" stroke="#742733" stroke-width="1.4"/>
          <path d="M21 -4Q32 -8 34 3L29 0" fill="#fa8153"/>
          <circle cx="7" cy="-7" r="7.5" fill="#ffefc5"/>
          <g class="blink"><circle cx="8" cy="-7" r="5.7" fill="#30202a"/><circle cx="9" cy="-9" r="2" fill="white"/></g>
          <path d="M3 -6Q6 -12 13 -9" fill="none" stroke="#4e2c29" stroke-width="1.5"/>
          <path d="M-9 0l-3 3M-5 2l-3 4M-1 4l-3 3" stroke="#ffe2a5" stroke-width="2"/>
        </g>
      </g>`;
    }
    const lovebirds = `<svg class="lovebirds" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 175">
      <defs>
        ${wash('mango','eeca48','79a342','005f53','073c4a')}
        ${wash('parakeet','96d1a9','169792','136586','223056')}
        ${wash('peach','fff592','ffbd48','e24c32','ffba64')}
        ${jasmine('malli')}
      </defs>
      <g stroke-linecap="round" stroke-linejoin="round">
        <path d="M0 79C55 111 135 137 224 91C183 129 75 145 0 98" fill="#693b26"/>
        <path d="M0 86Q101 144 205 105M2 94Q33 115 82 120" stroke="#da9e56" fill="none" stroke-width="2.5"/>
        <path d="M23 97Q4 38 55 27M135 121Q188 126 197 77" stroke="#905a30" stroke-width="3.5" fill="none"/>
        ${scatter('malli',[[25,87,9,.83],[30,43,35,.76],[45,112,-178,.97],[201,103,23,.9],[188,111,135,.79]])}
        <g transform="translate(24 58) rotate(24)">
          <circle cy="-4" r="3" fill="#331b28"/>
          <ellipse rx="4" ry="5" fill="#dd4634" stroke="#331b28"/>
          <path d="M0 -4V5M-2 0V1M2 1V2" stroke="#331b28" stroke-width="1.5"/>
        </g>
        ${parrot(false)}${parrot(true)}
      </g>
    </svg>`;

    function butterfly(kind, color) {
      return `<svg class="${kind}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 60">
        <g transform="translate(35 31)" stroke="#452d36" stroke-linecap="round">
          ${repeat(2, i => `<g transform="scale(${i ? 1 : -1} 1)">
            <g class="wing">
              <path d="M0 4C20 -14 36 12 21 17Q18 19 21 25L16 20Q5 26 0 4" fill="${color}" stroke-width="3"/>
              <path d="M0 5C43 5 25 -15 32 -25C13 -27 6 -19 0 5" fill="${color}" stroke-width="3"/>
              <path d="M0 5L25 -21M0 5L27 -9M1 6L20 16M2 6L12 19M0 -4Q4 -22 9 -27" fill="none" stroke-width="1.7"/>
              <path d="M14 -10L19 -15M18 -6L24 -9M17 7L20 9" fill="none" stroke="#fff1ba" stroke-width="4"/>
            </g>
          </g>`)}
          <path d="M0 -7L0 15" stroke-width="4"/><circle cy="-7" r="3" fill="#49232e"/>
        </g>
      </svg>`;
    }

    paper.insertAdjacentHTML('beforeend', `<div class="garden" aria-hidden="true">
      ${peacock}${lovebirds}${butterfly('saffron', '#f4a32b')}${butterfly('sky', '#60c6bc')}
    </div>`.replaceAll('garden-', `garden-${page}-`));
  }
}
