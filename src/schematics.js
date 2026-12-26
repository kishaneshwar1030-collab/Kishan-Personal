const frame = (inner, label) => `
<svg class="schematic" viewBox="0 0 640 420" role="img" aria-label="${label}">
  <rect width="640" height="420" fill="none"/>
  <g class="schematic-grid" stroke="currentColor" stroke-opacity="0.12">
    ${Array.from({ length: 15 }, (_, i) => `<line x1="${40 + i * 40}" y1="20" x2="${40 + i * 40}" y2="400"/>`).join("")}
    ${Array.from({ length: 9 }, (_, i) => `<line x1="20" y1="${40 + i * 40}" x2="620" y2="${40 + i * 40}"/>`).join("")}
  </g>
  <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square">${inner}</g>
  <g class="schematic-marks" fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="10">
    <text x="24" y="28">${label}</text>
    <text x="520" y="404">KE / ASU</text>
  </g>
</svg>`;

export const schematics = {
  lightworks: frame(
    `
    <rect x="86" y="118" width="210" height="150"/>
    <rect x="108" y="140" width="166" height="106"/>
    <circle cx="191" cy="193" r="28"/>
    <path d="M191 165v56M163 193h56"/>
    <text x="118" y="292" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">FURNACE 1200°C CLASS</text>
    <line x1="296" y1="193" x2="548" y2="193"/>
    <rect x="318" y="176" width="196" height="34"/>
    <circle cx="338" cy="193" r="10"/>
    <circle cx="494" cy="193" r="10"/>
    <path d="M338 168v50M494 168v50"/>
    <g transform="translate(392 248)">
      <circle cx="0" cy="0" r="34"/>
      <circle cx="0" cy="0" r="14"/>
      <circle cx="78" cy="0" r="18"/>
      <circle cx="78" cy="0" r="7"/>
      <path d="M34 0h26"/>
    </g>
    <text x="360" y="312" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">5:1 TRANSMISSION</text>
    <path d="M318 176 L318 132 L514 132 L514 176"/>
    <text x="330" y="124" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">THRUST BEARING / LEAD SCREW</text>
    <path d="M86 330h462"/>
    <path d="M86 324v12M548 324v12"/>
    <text x="250" y="352" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">TRAVEL AXIS · 0.005 mm/s</text>
    `,
    "DWG 01  LIGHTWORKS FURNACE"
  ),
  rocketry: frame(
    `
    <path d="M320 46 L356 118 L356 292 L338 338 L302 338 L284 292 L284 118 Z"/>
    <path d="M284 118 H356"/>
    <path d="M284 168 H356"/>
    <path d="M284 248 H356"/>
    <path d="M302 338 L284 372 H356 L338 338"/>
    <path d="M284 268 L214 338 L248 338 L284 300"/>
    <path d="M356 268 L426 338 L392 338 L356 300"/>
    <circle cx="320" cy="198" r="16"/>
    <path d="M320 70v28"/>
    <text x="372" y="92" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">NOSE</text>
    <text x="372" y="176" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">FIBERGLASS TUBE</text>
    <text x="372" y="318" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">FINS / L1</text>
    <path d="M168 46v326"/>
    <path d="M160 46h16M160 372h16"/>
    <text x="96" y="214" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">4000 FT</text>
    <text x="430" y="214" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">234 m/s</text>
    `,
    "DWG 02  L1 AIRFRAME"
  ),
  enable: frame(
    `
    <path d="M168 86 h92 v48 h-28 v78 h64 v-40 h86 v40 h40 v92 h-86 v-36 h-64 v78 h-92 v-78 h28 v-86 h-40 z"/>
    <circle cx="214" cy="110" r="10"/>
    <circle cx="250" cy="268" r="8"/>
    <circle cx="338" cy="192" r="8"/>
    <circle cx="430" cy="250" r="8"/>
    <path d="M482 172 h54 v28 h-22 v70 h22 v28 h-54 v-28 h18 v-70 h-18 z"/>
    <text x="168" y="372" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">ARM / WRIST JOINT / HAND INTERFACE</text>
    <path d="M430 192 H482"/>
    <text x="448" y="160" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">JOINT</text>
    <rect x="86" y="78" width="36" height="36"/>
    <text x="86" y="132" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">FMEA</text>
    `,
    "DWG 03  PROSTHETIC ARM"
  ),
  solar: frame(
    `
    <rect x="92" y="168" width="456" height="118"/>
    <path d="M92 168 L148 108 H492 L548 168"/>
    <rect x="168" y="124" width="304" height="36"/>
    <path d="M184 124v36M216 124v36M248 124v36M280 124v36M312 124v36M344 124v36M376 124v36M408 124v36M440 124v36"/>
    <circle cx="168" cy="306" r="28"/>
    <circle cx="472" cy="306" r="28"/>
    <circle cx="168" cy="306" r="10"/>
    <circle cx="472" cy="306" r="10"/>
    <rect x="248" y="196" width="52" height="36"/>
    <circle cx="274" cy="214" r="8"/>
    <path d="M548 196 h36 v28 h-36"/>
    <text x="548" y="186" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">RAMP</text>
    <text x="168" y="92" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">SOLAR ARRAY</text>
    <text x="248" y="250" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">RGB</text>
    <text x="92" y="372" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">WOOD CHASSIS · 5 SEATS · BRAKE LED</text>
    `,
    "DWG 04  SOLAR VEHICLE"
  ),
  helmet: frame(
    `
    <path d="M168 214 C168 118 248 78 320 78 C392 78 472 118 472 214 V268 H168 Z"/>
    <path d="M168 268 H472 V292 H168 Z"/>
    <path d="M214 214 H426"/>
    <circle cx="320" cy="168" r="18"/>
    <rect x="292" y="300" width="56" height="28"/>
    <circle cx="248" cy="314" r="10"/>
    <path d="M392 300 h48 v28 h-48 z"/>
    <path d="M404 314 h24"/>
    <text x="236" y="352" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">PRESSURE</text>
    <text x="300" y="352" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">MCU</text>
    <text x="392" y="352" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">LED / SPKR</text>
    <path d="M320 186 V300"/>
    <path d="M248 314 H292"/>
    <path d="M348 314 H392"/>
    <text x="168" y="392" fill="currentColor" stroke="none" font-size="11" font-family="IBM Plex Mono, monospace">WEAR DETECT · TONE + LIGHT</text>
    `,
    "DWG 05  HELMET CIRCUIT"
  ),
};
