// Made by scripts/card-page.mjs in the app. Do not edit here.
'use strict';

// Each scene is a 400x500 SVG. The top 130 units stay calm because the title sits there.
const drawScene = (() => {
  // Seeded, so a scene looks the same for the sender and the recipient.
  const seeded = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const dot = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const box = (x, y, w, h, fill, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;

  function snow() {
    const rand = seeded(7);
    return times(55, () => {
      const seconds = 7 + rand() * 9;
      return dot(rand() * 400, rand() * 500, 1 + rand() * 2.4, '#fff',
        `class="flake" style="--t:${seconds}s;--d:${-rand() * seconds}s;--x:${rand() * 50 - 25}px"`);
    });
  }

  function pine(x, y, s, fill) {
    return times(3, (i) => {
      const top = y - s * (2.1 - i * 0.55), half = s * (0.36 + i * 0.16);
      return shape(`M${x} ${top}L${x + half} ${top + s}H${x - half}Z`, fill) +
        shape(`M${x} ${top}l${half * 0.42} ${s * 0.42}l${-half * 0.3} ${-s * 0.08}l${-half * 0.2} ${s * 0.1}l${-half * 0.34} ${-s * 0.02}Z`, '#f4f8fc');
    }) + box(x - s * 0.07, y, s * 0.14, s * 0.2, '#4a3330');
  }

  const litWindow = (x, y, w, h, i) =>
    box(x, y, w, h, '#ffc65c', `class="glow" style="--d:${-i * 1.3}s"`) +
    `<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="#7a3b2a" stroke-width="1.5"/>`;

  const house = (x, y, w, h, wall, i) =>
    box(x + w * 0.68, y - h * 0.72, w * 0.13, h * 0.5, '#6b2f2a') +
    box(x, y, w, h, wall) +
    shape(`M${x} ${y + 1}h${w}L${x + w / 2} ${y - h * 0.75}Z`, wall) +
    `<path d="M${x - 6} ${y + 3}L${x + w / 2} ${y - h * 0.8}L${x + w + 6} ${y + 3}" fill="none" stroke="#f4f8fc" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>` +
    litWindow(x + w * 0.14, y + h * 0.22, w * 0.24, h * 0.36, i) +
    litWindow(x + w * 0.62, y + h * 0.22, w * 0.24, h * 0.36, i + 1) +
    shape(`M${x + w * 0.41} ${y + h}v${-h * 0.5}a${w * 0.09} ${w * 0.09} 0 0 1 ${w * 0.18} 0v${h * 0.5}Z`, '#4a2320');

  function village() {
    const rand = seeded(3);
    return box(0, 0, 400, 500, '#16305a') +
      shape('M0 215Q200 150 400 215V500H0Z', '#1f4173') +
      times(45, () => dot(rand() * 400, rand() * 250, 0.6 + rand() * 1.1, '#dbe8ff')) +
      dot(318, 178, 46, '#2b5188') + dot(318, 178, 31, '#ffe9b8') +
      shape('M0 300Q90 235 190 285T400 265V500H0Z', '#54799f') +
      pine(40, 312, 34, '#1d4a4c') + pine(76, 318, 26, '#235657') + pine(352, 306, 36, '#1d4a4c') + pine(386, 312, 28, '#235657') +
      shape('M0 345Q120 290 240 325T400 315V500H0Z', '#9dbad6') +
      box(183, 250, 32, 140, '#d9c3a5') + shape('M179 252h40L199 178Z', '#f4f8fc') +
      `<path d="M199 180v-18M193 168h12" stroke="#ffc65c" stroke-width="3"/>` +
      litWindow(192, 270, 14, 22, 2) +
      house(95, 322, 78, 54, '#b4483c', 0) + house(222, 318, 86, 72, '#d98a4b', 3) +
      house(312, 346, 66, 46, '#8c3b4a', 5) + house(22, 354, 62, 44, '#c96f4a', 4) +
      shape('M0 392Q110 350 215 382T400 372V500H0Z', '#dfeaf5') +
      shape('M0 445Q150 400 270 432T400 425V500H0Z', '#f8fbff') +
      pine(48, 452, 52, '#173f42') + pine(350, 446, 58, '#173f42') + pine(302, 462, 36, '#235657') +
      snow();
  }

  function tree() {
    const colours = ['#ffc65c', '#fff5ef', '#e8604c', '#8fc7d8'];
    let i = 0;
    const tiers = [[392, 138, 120], [334, 112, 105], [278, 85, 92], [224, 58, 76]].map(([base, half, height], t) => {
      const sag = half * 0.2;
      const at = (f) => [200 + half * 0.68 * f, base - height * 0.36 + sag * (1 - f * f)];
      const baubles = 6 - t;
      return shape(`M200 ${base - height}L${200 + half} ${base}Q200 ${base + 26} ${200 - half} ${base}Z`, t % 2 ? '#2c7a5d' : '#1f5f49') +
        `<path d="M${at(-1)}Q200 ${base - height * 0.36 + sag * 2} ${at(1)}" fill="none" stroke="#f0d59a" stroke-width="2"/>` +
        times(baubles, (n) => {
          const [x, y] = at(-0.86 + (1.72 * n) / (baubles - 1));
          return dot(x, y + 6, 6.5, colours[i % 4], `class="glow" style="--d:${-(i++ * 0.7)}s"`);
        });
    }).join('');
    const star = times(10, (n) => {
      const r = n % 2 ? 8 : 20, a = (Math.PI * n) / 5 - Math.PI / 2;
      return `${n ? 'L' : 'M'}${200 + r * Math.cos(a)} ${146 + r * Math.sin(a)}`;
    });
    const gift = (x, y, w, h, fill, ribbon) =>
      box(x, y, w, h, fill, 'rx="2"') + box(x + w / 2 - 4, y, 8, h, ribbon) +
      `<path d="M${x + w / 2} ${y}c-18 -20 -26 2 0 0c26 2 18 -20 0 0" fill="none" stroke="${ribbon}" stroke-width="4"/>`;
    return box(0, 0, 400, 500, '#a62639') + dot(200, 290, 172, '#b53346') +
      shape('M0 438Q200 398 400 438V500H0Z', '#fff5ef') +
      box(186, 390, 28, 50, '#5a3026') + tiers +
      `<g class="glow">${shape(`${star}Z`, '#ffc65c')}</g>` +
      gift(82, 418, 54, 42, '#1f5f49', '#ffc65c') + gift(128, 434, 40, 32, '#ffc65c', '#a62639') +
      gift(238, 426, 60, 40, '#8fc7d8', '#fff5ef') + gift(290, 408, 36, 54, '#e8604c', '#fff5ef') +
      snow();
  }

  function midnight() {
    const rand = seeded(11);
    const burst = (x, y, r, fill, delay) =>
      `<g class="burst" style="--d:${-delay}s;transform-origin:${x}px ${y}px">` +
      times(20, (n) => {
        const a = (Math.PI * n) / 10, reach = n % 2 ? r : r * 0.72, c = Math.cos(a), s = Math.sin(a);
        return `<path d="M${x + c * r * 0.2} ${y + s * r * 0.2}L${x + c * reach * 0.86} ${y + s * reach * 0.86}" stroke="${fill}" stroke-width="2" stroke-linecap="round"/>` +
          dot(x + c * reach, y + s * reach, 2.4, '#fff3d6');
      }) + '</g>';
    const building = (x, w, h, fill) => box(x, 470 - h, w, h, fill) +
      times(Math.floor(w / 13) * Math.floor(h / 18), (n) => {
        const columns = Math.floor(w / 13);
        return rand() < 0.45 ? '' : box(x + 5 + (n % columns) * 13, 478 - h + Math.floor(n / columns) * 18, 6, 9, '#f2b84b', `opacity="${0.45 + rand() * 0.55}"`);
      });
    return box(0, 0, 400, 500, '#1b1230') + shape('M0 290Q200 215 400 290V500H0Z', '#2c1c4d') +
      times(40, () => dot(rand() * 400, rand() * 300, 0.5 + rand(), '#d8c8f5')) +
      burst(95, 205, 62, '#f2b84b', 0.4) + burst(305, 190, 72, '#ef6f8e', 1.7) + burst(205, 170, 46, '#7fd1c7', 2.9) +
      burst(40, 295, 38, '#c79bff', 3.6) + burst(362, 290, 42, '#f2b84b', 4.3) +
      building(-4, 58, 95, '#3b2866') + building(60, 46, 140, '#46307a') + building(112, 44, 90, '#3b2866') +
      building(246, 50, 110, '#46307a') + building(302, 42, 155, '#3b2866') + building(350, 56, 85, '#46307a') +
      box(170, 290, 60, 180, '#5b4094') + shape('M164 292h72L200 222Z', '#f2b84b') +
      dot(200, 325, 23, '#fff3d6') + `<circle cx="200" cy="325" r="23" fill="none" stroke="#f2b84b" stroke-width="4"/>` +
      '<path d="M200 326v-12M200 326v-17" stroke="#1b1230" stroke-width="3" stroke-linecap="round"/>' +
      shape('M188 470v-50a12 12 0 0 1 24 0v50Z', '#1b1230') +
      box(0, 468, 400, 32, '#120b22');
  }

  const line = (d, stroke, width, extra = '') =>
    `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const oval = (x, y, rx, ry, fill, extra = '') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const at = (x, y, s, inner, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">${inner}</g>`;
  const mirrored = (inner) => inner + `<g transform="translate(400) scale(-1 1)">${inner}</g>`;

  const mirrored0 = (inner) => inner + `<g transform="scale(-1 1)">${inner}</g>`;

  const confetti = (rand) => times(60, (n) => {
    const seconds = 8 + rand() * 8, x = rand() * 400, y = rand() * 500;
    return box(x, y, 5, 9, ['#f2b84b', '#ef6f8e', '#fff3d6', '#7fd1c7'][n % 4],
      `rx="1" class="flake" style="--t:${seconds}s;--d:${-rand() * seconds}s;--x:${rand() * 60 - 30}px;rotate:${rand() * 180}deg;transform-box:fill-box;transform-origin:center"`);
  });

  // Petals and hearts drift down like confetti, but slowly and few.
  const drifting = (rand, path, fills, count) => times(count, (n) => {
    const seconds = 14 + rand() * 10;
    return `<g class="flake" style="--t:${seconds}s;--d:${-rand() * seconds}s;--x:${rand() * 80 - 40}px">${
      at(rand() * 400, rand() * 500, 0.7 + rand() * 0.7, `<g transform="rotate(${rand() * 70 - 35})">${shape(path, fills[n % fills.length])}</g>`)}</g>`;
  });
  const petals = (rand) => drifting(rand, 'M0 -8C7 -5 7 5 0 8C-5 4 -5 -4 0 -8Z', ['#f6c9d2', '#eea9b8', '#fbe3e3'], 16);
  const hearts = (rand) => drifting(rand, 'M0 7C-12 -2 -7 -10 0 -4C7 -10 12 -2 0 7Z', ['#e5566d', '#f08a9b', '#f9c2cb'], 18);

  function snowman() {
    return box(0, 0, 400, 500, '#17505c') + shape('M0 330Q110 260 230 310T400 290V500H0Z', '#2b7380') +
      pine(52, 372, 56, '#123f45') + pine(112, 356, 34, '#1b555b') + pine(346, 368, 62, '#123f45') + pine(290, 352, 30, '#1b555b') +
      shape('M0 400Q200 350 400 400V500H0Z', '#f4fafb') +
      line('M152 308L92 268M110 280L104 256M110 280L88 288', '#5a3a2c', 6) + line('M248 308L308 262M290 276L314 284M290 276L294 250', '#5a3a2c', 6) +
      oval(200, 462, 92, 10, '#cfe2e8') + dot(200, 398, 68, '#fff') + dot(200, 308, 51, '#fff') + dot(200, 230, 38, '#fff') +
      shape('M200 330A68 68 0 0 1 200 466A68 68 0 0 0 246 398A68 68 0 0 0 200 330Z', '#dcebf0') +
      dot(187, 224, 4.5, '#1c2733') + dot(213, 224, 4.5, '#1c2733') + shape('M198 231L236 239L199 244Z', '#ef8a3c') +
      line('M184 248Q199 260 214 250', '#1c2733', 3) + times(3, (i) => dot(200, 296 + i * 22, 4.5, '#1c2733')) +
      line('M168 264Q200 282 232 264', '#c93f45', 17) + line('M221 272L232 326', '#c93f45', 17) + line('M213 318L246 312', '#fff3d6', 4) +
      box(172, 152, 56, 48, '#1c2733', 'rx="3"') + box(172, 184, 56, 12, '#c93f45') + box(153, 195, 94, 9, '#1c2733', 'rx="4"') +
      snow();
  }

  function reindeer() {
    const antler = line('M184 288C176 246 136 252 122 178M170 258Q154 240 152 204M139 236Q112 236 100 206', '#e0bd92', 10);
    return box(0, 0, 400, 500, '#1d3557') + dot(200, 302, 150, '#2b4a75') + dot(200, 302, 122, '#f6dfb2') +
      mirrored(pine(34, 420, 78, '#122a3c') + pine(92, 440, 50, '#1b3d4c')) +
      shape('M0 442Q200 408 400 442V500H0Z', '#f1f6fb') +
      shape('M150 500Q146 420 166 380H234Q254 420 250 500Z', '#8a5433') +
      mirrored(antler + shape('M160 312Q118 284 96 304Q112 338 160 334Z', '#8a5433') + shape('M152 316Q124 300 110 308Q124 326 152 326Z', '#d9a58a')) +
      shape('M200 276C246 276 256 312 246 350C240 392 228 414 200 414C172 414 160 392 154 350C144 312 154 276 200 276Z', '#a0643d') +
      oval(200, 386, 33, 27, '#d8ab82') +
      mirrored(dot(178, 332, 7, '#24150f') + dot(180.5, 329.5, 2.2, '#fff')) +
      dot(200, 374, 25, '#ef4b4b', 'opacity=".3" class="glow"') + dot(200, 374, 14, '#e03a3e') + dot(195, 369, 4, '#ffb3ad') +
      line('M190 400Q200 407 210 400', '#5a3323', 3) +
      line('M158 430Q200 452 242 430', '#2c7a5d', 22) + line('M230 440L240 490', '#2c7a5d', 20) + dot(200, 456, 11, '#ffc65c') + dot(200, 460, 2.5, '#6b4310') +
      snow();
  }

  function fireside() {
    const flame = (x, w, h, fill, d) => shape(`M${x} ${440 - h}C${x + w * 0.2} ${440 - h * 0.6} ${x + w} ${440 - h * 0.5} ${x + w * 0.7} 440H${x - w * 0.7}C${x - w} ${440 - h * 0.5} ${x - w * 0.3} ${440 - h * 0.5} ${x} ${440 - h}Z`, fill)
      .replace('/>', ` class="glow" style="--d:${d}s"/>`);
    const stocking = (x, fill, trim) => at(x, 256, 1,
      shape('M4 8H34V52Q36 60 46 64Q60 70 54 82Q50 90 34 88H18Q4 88 4 72Z', fill) + shape('M46 64Q60 70 54 82Q50 90 40 88Q36 74 46 64Z', trim) + box(0, 0, 38, 16, '#fff5ef', 'rx="5"'));
    const candle = (x, h) => box(x - 5, 234 - h, 10, h, '#fff5ef') + oval(x, 225 - h, 4, 8, '#ffc65c', 'class="glow"');
    return box(0, 0, 400, 500, '#4b2138') + times(10, (i) => box(i * 42, 0, 14, 450, '#552842')) +
      box(58, 250, 284, 198, '#a9573f') +
      times(9, (r) => line(`M58 ${270 + r * 22}H342`, '#8b4332', 2) + times(7 - (r % 2), (c) => line(`M${80 + c * 42 + (r % 2) * 20} ${250 + r * 22}v20`, '#8b4332', 2))) +
      shape('M130 448V352Q130 296 200 296T270 352V448Z', '#23101a') +
      flame(200, 46, 112, '#e8602c', 0) + flame(176, 26, 70, '#f28a34', -1.2) + flame(226, 26, 78, '#f28a34', -2.1) + flame(200, 26, 64, '#ffd166', -3) +
      line('M158 438L242 428M158 428L242 438', '#6e4029', 13) +
      box(40, 234, 320, 22, '#6f4230', 'rx="3"') + box(40, 234, 320, 6, '#8a5640', 'rx="3"') +
      stocking(72, '#c93f45', '#2c7a5d') + stocking(282, '#2c7a5d', '#c93f45') +
      candle(70, 34) + candle(92, 22) + candle(330, 34) + candle(308, 22) +
      pine(200, 226, 30, '#2c7a5d') + dot(200, 163, 5, '#ffc65c') +
      box(0, 448, 400, 52, '#2c121f') + oval(200, 474, 130, 17, '#c93f45') + oval(200, 474, 108, 11, '#f0d59a');
  }

  function wreath() {
    const rand = seeded(5);
    const greens = ['#1f5f49', '#2c7a5d', '#3f9470', '#174a39'];
    const leaves = times(150, (n) => {
      const a = (n * Math.PI * 2) / 50 + rand() * 0.1, r = [104, 72, 88][Math.floor(n / 50)] + rand() * 8;
      const x = 200 + r * Math.cos(a), y = 290 + r * Math.sin(a);
      return oval(x, y, 18, 6.5, greens[n % 4], `transform="rotate(${(a * 180) / Math.PI + 55 + rand() * 40} ${x} ${y})"`);
    });
    const berries = times(9, (n) => {
      const a = (n * Math.PI * 2) / 9 - 1.9, x = 200 + 89 * Math.cos(a), y = 290 + 89 * Math.sin(a);
      return dot(x - 6, y, 6, '#e0484c') + dot(x + 6, y + 1, 6, '#c93f45') + dot(x, y - 8, 6, '#ee6a62');
    });
    const panel = (x, y, w, h) => box(x, y, w, h, '#1d4468', 'rx="3"') + box(x + 7, y + 7, w - 14, h - 14, '#2a5a86', 'rx="2"');
    return box(0, 0, 400, 500, '#16314d') + box(30, 0, 340, 480, '#e9eef2') + box(46, 0, 308, 480, '#244f78') +
      panel(66, 20, 128, 120) + panel(206, 20, 128, 120) + panel(66, 156, 128, 190) + panel(206, 156, 128, 190) + panel(66, 362, 128, 100) + panel(206, 362, 128, 100) +
      dot(332, 354, 10, '#f2b84b') + dot(329, 351, 3, '#ffe6ad') +
      `<circle cx="200" cy="290" r="89" fill="none" stroke="#1f5f49" stroke-width="34"/>` + leaves + berries +
      times(12, (n) => dot(200 + 89 * Math.cos(n * 0.5236 + 0.2), 290 + 89 * Math.sin(n * 0.5236 + 0.2), 3.5, '#ffe08a', `class="glow" style="--d:${-n * 0.6}s"`)) +
      shape('M194 384L166 442L186 436L198 450L204 390Z', '#b3303a') + shape('M206 384L234 442L214 436L202 450L196 390Z', '#b3303a') +
      shape('M200 380C170 342 130 352 138 382C142 408 176 404 200 380Z', '#d4434a') + shape('M200 380C230 342 270 352 262 382C258 408 224 404 200 380Z', '#d4434a') +
      dot(200, 380, 12, '#ee6a62') +
      shape('M0 478Q100 456 200 474T400 466V500H0Z', '#f4f8fc') + snow();
  }

  function globe() {
    const rand = seeded(9);
    return box(0, 0, 400, 500, '#54284f') + dot(200, 290, 168, '#633260') +
      dot(200, 280, 122, '#79b4cf') + shape('M82 310Q140 262 200 290T318 310A122 122 0 0 1 82 310Z', '#a9d2e2') +
      pine(128, 338, 34, '#1f5f49') + pine(274, 338, 40, '#1f5f49') + pine(246, 334, 24, '#2c7a5d') +
      house(158, 300, 70, 46, '#c24a42', 0) +
      shape('M91 335Q200 312 309 335A122 122 0 0 1 91 335Z', '#f8fbff') +
      times(42, () => {
        const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 112;
        return dot(200 + r * Math.cos(a), 280 + r * Math.sin(a), 1.4 + rand() * 2, '#fff', `class="drift" style="--d:${-rand() * 8}s"`);
      }) +
      line('M108 248Q122 202 164 180', '#e6f5fb', 8, 'opacity=".75"') + dot(102, 268, 4, '#e6f5fb', 'opacity=".75"') +
      shape('M112 388H288L312 446H88Z', '#8a4a2f') + box(104, 380, 192, 16, '#a9603d', 'rx="8"') + box(80, 440, 240, 18, '#6f3823', 'rx="6"') +
      box(160, 408, 80, 22, '#f2b84b', 'rx="3"') + times(3, (i) => dot(180 + i * 20, 419, 3.5, '#8a4a2f')) +
      shape('M0 462Q200 444 400 462V500H0Z', '#f3e6f1');
  }

  function sleigh() {
    const rand = seeded(13);
    const dark = '#221a35';
    const deer = (x, y) => at(x, y, 1,
      oval(0, 0, 19, 9, dark) + line('M14 -4L25 -19', dark, 8) + oval(31, -22, 9, 5, dark) +
      line('M27 -26L22 -40M24 -33L15 -37M29 -27L33 -40M31 -34L38 -38', dark, 2) + line('M13 5L28 12M9 6L20 18M-13 5L-27 14M-10 6L-19 20', dark, 3) + line('M-18 -3L-25 -8', dark, 4));
    const roof = (x, w, h) => shape(`M${x} 500V${450 - h}L${x + w / 2} ${415 - h}L${x + w} ${450 - h}V500Z`, dark) +
      box(x + w * 0.7, 408 - h, 14, 34, dark) + box(x + w * 0.7 - 2, 405 - h, 18, 6, '#f4f8fc', 'rx="2"') +
      line(`M${x} ${450 - h}L${x + w / 2} ${415 - h}L${x + w} ${450 - h}`, '#f4f8fc', 8) + litWindow(x + w / 2 - 9, 452 - h, 18, 22, x / 60);
    return box(0, 0, 400, 500, '#24407a') + dot(200, 280, 148, '#2f4f8f') + dot(200, 280, 118, '#ffe9b8') +
      dot(160, 330, 15, '#f6d99a') + dot(250, 345, 10, '#f6d99a') + dot(240, 205, 13, '#f6d99a') +
      times(50, () => dot(rand() * 400, rand() * 330, 0.6 + rand(), '#dbe8ff')) +
      `<g class="drift">${at(200, 282, 1.05,
        line('M-74 -8L120 -8', '#6b4310', 1.6) + deer(0, 0) + deer(50, 0) + deer(100, 0) +
        shape('M-136 -30Q-124 -34 -122 -14H-84Q-78 -14 -76 -26L-68 -24Q-70 8 -84 8H-116Q-134 4 -136 -30Z', '#b3303a') +
        line('M-128 18H-76Q-62 18 -62 6M-114 8V18M-86 8V18', '#8a5a14', 3.5) +
        dot(-120, -30, 14, '#6f4230') + oval(-97, -26, 12, 15, '#d4434a') + line('M-92 -28L-76 -18', '#d4434a', 6) + dot(-95, -45, 7.5, '#f0c3a2') +
        shape('M-101 -42Q-94 -26 -86 -42Z', '#fff') + shape('M-104 -47Q-98 -64 -84 -50Z', '#d4434a') + line('M-103 -48L-86 -50', '#fff', 4) + dot(-108, -54, 3.5, '#fff'), -10)}</g>` +
      roof(-20, 110, 10) + roof(88, 90, -6) + roof(182, 104, 6) + roof(290, 124, -2) + snow();
  }

  function gingerbread() {
    const dough = '#b9743c';
    const limbs = 'M200 300L118 282M200 300L282 282M200 340L158 432M200 340L242 432';
    const cane = (x, y, turn) => at(x, y, 1, line('M0 80V0Q0 -26 24 -26T48 0', '#fff5ef', 17) +
      `<path d="M0 80V0Q0 -26 24 -26T48 0" fill="none" stroke="#d4434a" stroke-width="17" stroke-dasharray="10 13"/>`, turn);
    const mint = (x, y, r) => dot(x, y, r, '#fff5ef') + times(6, (n) => {
      const a = (n * Math.PI) / 3, b = a + 0.5;
      return shape(`M${x} ${y}L${x + r * Math.cos(a)} ${y + r * Math.sin(a)}A${r} ${r} 0 0 1 ${x + r * Math.cos(b)} ${y + r * Math.sin(b)}Z`, '#d4434a');
    }) + dot(x, y, r * 0.22, '#fff5ef');
    const icing = (d) => line(d, '#fff5ef', 5);
    return box(0, 0, 400, 500, '#8c2f52') + times(70, (n) => dot((n % 7) * 64 + (Math.floor(n / 7) % 2) * 32, Math.floor(n / 7) * 56 + 8, 3, '#a34468')) +
      dot(200, 318, 166, '#f3cfc4') + dot(200, 318, 150, '#fff5ef') +
      `<g transform="translate(5 7)">${line(limbs, '#e3c3b3', 56) + line('M200 290V340', '#e3c3b3', 86) + dot(200, 218, 50, '#e3c3b3')}</g>` +
      line(limbs, dough, 56) + line('M200 290V340', dough, 86) + dot(200, 218, 50, dough) +
      dot(182, 212, 5.5, '#4a2513') + dot(218, 212, 5.5, '#4a2513') + icing('M178 232Q200 252 222 232') + dot(168, 228, 6, '#e08a6a') + dot(232, 228, 6, '#e08a6a') +
      icing('M166 188q6 -8 12 -4t11 -5t11 2t11 -2t11 5t12 4') +
      mirrored(icing('M112 260q8 8 0 16t2 16t-2 14') + icing('M138 414q9 -5 14 4t14 3t14 8')) +
      shape('M200 266L174 254V280ZM200 266L226 254V280Z', '#2c7a5d') + dot(200, 266, 6, '#3f9470') +
      dot(200, 298, 7, '#d4434a') + dot(200, 324, 7, '#ffc65c') + dot(200, 350, 7, '#d4434a') +
      cane(26, 408, -14) + cane(330, 400, 12) + mint(58, 196, 22) + mint(346, 186, 18);
  }

  function penguins() {
    const penguin = (x, y, s, wool) => at(x, y, s,
      oval(-16, 2, 15, 6, '#f2a03d') + oval(16, 2, 15, 6, '#f2a03d') +
      shape('M-38 -78Q-66 -50 -56 -22Q-42 -34 -34 -46Z', '#131f33') + shape('M38 -78Q66 -50 56 -22Q42 -34 34 -46Z', '#131f33') +
      shape('M0 -152C42 -152 46 -110 46 -62C46 -16 30 0 0 0C-30 0 -46 -16 -46 -62C-46 -110 -42 -152 0 -152Z', '#1c2c47') +
      shape('M0 -88C30 -88 34 -62 33 -44C32 -14 20 -5 0 -5C-20 -5 -32 -14 -33 -44C-34 -62 -30 -88 0 -88Z', '#f7fafc') +
      oval(-12, -116, 16, 19, '#f7fafc') + oval(12, -116, 16, 19, '#f7fafc') +
      dot(-12, -118, 4, '#131f33') + dot(12, -118, 4, '#131f33') + shape('M-9 -110H9L0 -98Z', '#f2a03d') +
      line('M-36 -88Q0 -72 36 -88', wool, 13) + line('M22 -80L28 -48', wool, 12) +
      shape('M-35 -134Q-32 -172 0 -172T35 -134Z', wool) + line('M-34 -134Q0 -144 34 -134', '#fff5ef', 10) + dot(0, -174, 9, '#fff5ef'));
    const aurora = (y, fill, d) => `<path d="M-20 ${y}Q80 ${y - 70} 190 ${y - 10}T420 ${y - 50}V${y + 40}Q300 ${y + 10} 190 ${y + 70}T-20 ${y + 80}Z" fill="${fill}" opacity=".55" class="glow" style="--d:${d}s"/>`;
    const rand = seeded(17);
    return box(0, 0, 400, 500, '#0e2a4a') + times(45, () => dot(rand() * 400, rand() * 280, 0.6 + rand(), '#dbe8ff')) +
      aurora(170, '#1e6f78', 0) + aurora(215, '#2f9482', -2) +
      shape('M0 360L50 290L90 330L130 300L180 360ZM230 360L290 280L330 325L360 300L400 350V360Z', '#8fbfd6') + shape('M50 290L90 330L60 345ZM290 280L330 325L300 345Z', '#c3dfeb') +
      box(0, 355, 400, 60, '#1b4c73') + shape('M0 410Q200 365 400 410V500H0Z', '#eef6fb') +
      oval(140, 452, 62, 9, '#cfe1ec') + oval(262, 452, 62, 9, '#cfe1ec') + oval(202, 474, 38, 7, '#cfe1ec') +
      penguin(140, 448, 1.15, '#d4434a') + penguin(262, 448, 1.08, '#2f9482') + penguin(202, 472, 0.6, '#f2b84b') + snow();
  }

  function champagne() {
    const rand = seeded(21);
    const flute = (x, turn) => at(x, 440, 1,
      line('M0 -8V-92', '#d7ece6', 6) + oval(0, -4, 34, 6, '#d7ece6') +
      `<path d="M-30 -226H30Q34 -100 0 -90Q-34 -100 -30 -226Z" fill="#d7ece6" opacity=".35"/>` +
      shape('M-31 -192H31Q30 -102 0 -95Q-30 -102 -31 -192Z', '#f2b84b') + oval(0, -192, 31, 5, '#ffe6ad') +
      times(9, (n) => dot(-16 + rand() * 32, -112 - n * 8, 1.5 + rand() * 1.8, '#fff3d6', `class="glow" style="--d:${-n * 0.5}s"`)) +
      line('M-21 -214Q-23 -150 -13 -116', '#fff', 4, 'opacity=".6"'), turn);
    return box(0, 0, 400, 500, '#0d3b38') + dot(200, 280, 160, '#134a46') +
      `<g class="glow">${times(13, (n) => {
        const a = Math.PI + (n * Math.PI) / 12, r = n % 2 ? 64 : 48;
        return line(`M${200 + 24 * Math.cos(a)} ${208 + 24 * Math.sin(a)}L${200 + r * Math.cos(a)} ${208 + r * Math.sin(a)}`, '#f2b84b', 3);
      })}</g>` +
      flute(122, 15) + flute(278, -15) +
      box(0, 446, 400, 54, '#f2b84b') + box(0, 446, 400, 6, '#ffe6ad') +
      confetti(rand);
  }

  function lanterns() {
    const rand = seeded(27);
    const lantern = (x, y, s, d) => `<g class="drift" style="--d:${-d}s">${at(x, y, s,
      dot(0, 0, 44, '#ffb454', 'opacity=".16"') + shape('M-20 -24Q0 -36 20 -24L15 24H-15Z', '#f58b3c') + shape('M-11 -27Q0 -32 11 -27L8 24H-8Z', '#ffc45f') +
      box(-15, 22, 30, 5, '#a64a2a', 'rx="2"') + oval(0, 14, 6, 9, '#fff0c2'))}</g>`;
    return box(0, 0, 400, 500, '#2c1e4a') + shape('M0 170Q200 120 400 170V500H0Z', '#46295f') + shape('M0 265Q200 225 400 265V500H0Z', '#6d3868') +
      times(45, () => dot(rand() * 400, rand() * 220, 0.5 + rand(), '#f0dcff')) +
      shape('M0 385L70 300L120 345L190 280L262 352L320 305L400 375V400H0Z', '#35204f') + shape('M0 400L60 358L150 388L240 350L330 385L400 360V400Z', '#241640') +
      box(0, 396, 400, 104, '#3b2558') +
      times(16, (n) => line(`M${30 + rand() * 320} ${408 + n * 5.5}h${12 + rand() * 40}`, '#f5a04c', 2.5, `opacity="${0.25 + rand() * 0.5}" class="glow" style="--d:${-n * 0.4}s"`)) +
      lantern(112, 232, 1.35, 0) + lantern(288, 198, 1.1, 2) + lantern(206, 300, 1.6, 4) + lantern(326, 312, 1, 5) + lantern(52, 322, 0.85, 3) +
      lantern(200, 178, 0.6, 1) + lantern(40, 178, 0.5, 6) + lantern(362, 244, 0.5, 4.5) + lantern(146, 344, 0.5, 2.5) + lantern(264, 264, 0.45, 3.5) +
      shape('M0 500V470Q60 452 130 478T400 474V500Z', '#1a0f30');
  }

  function robin() {
    const rand = seeded(31);
    const holly = (x, y, turn) => at(x, y, 1, mirrored0(shape('M0 0Q10 -20 26 -16Q30 -26 46 -22Q42 -8 48 2Q34 2 28 10Q14 2 0 0Z', '#2c7a5d') + line('M4 -2L40 -14', '#1c5842', 2)) +
      dot(-6, 4, 7, '#d4434a') + dot(7, 5, 7, '#c93f45') + dot(0, -6, 7, '#ee6a62'), turn);
    return box(0, 0, 400, 500, '#24384f') + dot(200, 290, 150, '#30495f') + times(40, () => dot(rand() * 400, rand() * 460, 1 + rand() * 1.6, '#47627a')) +
      line('M-10 420Q120 385 230 408T410 380', '#5a3a2c', 20) + line('M300 396Q340 360 372 300M336 362L312 322', '#5a3a2c', 10) + line('M60 404Q40 360 46 320', '#5a3a2c', 8) +
      line('M-10 410Q120 375 230 398T410 370', '#f4f8fc', 9) + line('M302 388Q338 354 368 298', '#f4f8fc', 4) +
      shape('M268 330L346 376L330 392L250 362Z', '#6a4632') +
      line('M186 372V402M214 372V402', '#d98a3c', 5) + line('M176 403H196M204 403H224', '#d98a3c', 5) +
      oval(204, 306, 78, 74, '#8a5d42') + oval(184, 336, 52, 42, '#f7efe2') +
      shape('M128 282Q124 232 172 222Q222 226 222 280Q214 330 166 330Q132 318 128 282Z', '#e2552f') +
      shape('M232 280Q290 290 284 350Q240 352 222 312Z', '#6a4632') + line('M240 304Q262 312 272 334', '#8a5d42', 4) +
      dot(166, 254, 8, '#1c1512') + dot(163, 251, 2.6, '#fff') + shape('M130 262L98 274L132 282Z', '#f2b84b') +
      shape('M142 228Q158 170 216 182L238 200Q210 200 214 232Z', '#c93f45') + line('M138 232Q176 212 218 236', '#fff5ef', 14) + dot(240, 204, 11, '#fff5ef') +
      holly(86, 396, -8) + holly(318, 392, 10) + snow();
  }

  function baubles() {
    const bauble = (x, y, r, fill, light, art, d) => `<g class="sway" style="--d:${-d}s;transform-origin:${x}px 0">` +
      line(`M${x} 0V${y - r - 10}`, '#f0d59a', 2) + box(x - 8, y - r - 12, 16, 14, '#f2b84b', 'rx="2"') +
      dot(x, y, r, fill) + art + shape(`M${x - r * 0.72} ${y - r * 0.2}Q${x - r * 0.62} ${y - r * 0.68} ${x - r * 0.16} ${y - r * 0.76}Q${x - r * 0.5} ${y - r * 0.5} ${x - r * 0.72} ${y - r * 0.2}Z`, light) + '</g>';
    const zig = (x, y, w, n, colour) => line(`M${x - w} ${y}${times(n, (i) => `L${x - w + ((i + 0.5) * 2 * w) / n} ${y - 12}L${x - w + ((i + 1) * 2 * w) / n} ${y}`)}`, colour, 4);
    const flake = (x, y, r) => times(6, (n) => `<g transform="rotate(${n * 60} ${x} ${y})">${line(`M${x} ${y}V${y - r}M${x} ${y - r * 0.6}l-8 -8M${x} ${y - r * 0.6}l8 -8`, '#fff5ef', 4)}</g>`);
    const rand = seeded(33);
    return box(0, 0, 400, 500, '#3a1f4d') + dot(200, 300, 175, '#472a5c') +
      times(30, (n) => dot(rand() * 400, 130 + rand() * 370, 2 + rand() * 4, '#f2b84b', `opacity="${0.15 + rand() * 0.35}" class="glow" style="--d:${-n * 0.3}s"`)) +
      bauble(326, 392, 48, '#e58aa0', '#fbd0d8', times(6, (n) => dot(290 + n * 14.5, 394 + (n % 2) * 10, 5, '#fff5ef')), 3.2) +
      bauble(92, 420, 40, '#5b84c4', '#b4cdf0', zig(92, 426, 36, 4, '#ffe6ad'), 4) +
      bauble(318, 218, 42, '#2f9482', '#8fd9c8', zig(318, 224, 38, 5, '#fff5ef'), 1) +
      bauble(86, 250, 48, '#f2b84b', '#ffe6ad', line('M42 240Q86 258 130 240M42 262Q86 280 130 262', '#b5532a', 4), 2.4) +
      bauble(204, 318, 74, '#c93f45', '#f08a80', flake(204, 322, 46), 0);
  }

  function candles() {
    const candle = (x, y, w, h, d) => `<g class="glow" style="--d:${-d}s">${dot(x, y - 26, 54, '#ffb454', 'opacity=".16"') + dot(x, y - 26, 32, '#ffc878', 'opacity=".25"')}</g>` +
      box(x - w / 2, y, w, h, '#fbeede') + box(x + w * 0.18, y, w * 0.32, h, '#ead3bd') + oval(x, y, w / 2, 7, '#fff8ec') +
      shape(`M${x - w / 2} ${y}q4 ${30} 9 26q4 -2 3 -24Z`, '#fff8ec') + line(`M${x} ${y}v-9`, '#3a2320', 3) +
      `<g class="flame" style="--d:${-d}s;transform-origin:${x}px ${y - 6}px">${shape(`M${x} ${y - 52}Q${x + 17} ${y - 24} ${x} ${y - 5}Q${x - 17} ${y - 24} ${x} ${y - 52}Z`, '#ffab3d') + shape(`M${x} ${y - 34}Q${x + 8} ${y - 18} ${x} ${y - 7}Q${x - 8} ${y - 18} ${x} ${y - 34}Z`, '#fff0c2')}</g>`;
    const sprig = (x, y, turn, s) => at(x, y, s, line('M0 0H92', '#5a3a2c', 4) + times(13, (n) => line(`M${6 + n * 7} 0l12 -${20 - n}M${6 + n * 7} 0l12 ${20 - n}`, n % 2 ? '#2c7a5d' : '#3f9470', 5)), turn);
    const cone = (x, y) => oval(x, y, 15, 20, '#7a4a30') + times(3, (n) => line(`M${x - 12} ${y - 8 + n * 9}q12 9 24 0`, '#a9704a', 3));
    return box(0, 0, 400, 500, '#4a1822') + shape('M0 500V300A200 190 0 0 1 400 300V500Z', '#5d202c') +
      candle(200, 218, 56, 220, 0) + candle(128, 284, 50, 156, 1.6) + candle(272, 262, 50, 178, 2.7) +
      box(0, 430, 400, 70, '#34101a') + box(0, 430, 400, 5, '#7d3340') +
      sprig(196, 440, 172, 1.7) + sprig(204, 440, 8, 1.7) + sprig(180, 448, 196, 1.2) + sprig(220, 448, -16, 1.2) +
      cone(150, 440) + cone(252, 442) + dot(194, 442, 9, '#d4434a') + dot(211, 446, 9, '#c93f45') + dot(202, 432, 9, '#ee6a62');
  }

  function bells() {
    const bell = (x, y, s, turn, d) => `<g class="sway" style="--d:${-d}s;transform-origin:200px 190px">${at(x, y, s,
      dot(0, 108, 15, '#b5751c') + shape('M0 -8C44 -8 48 40 54 70Q58 90 74 102H-74Q-58 90 -54 70C-48 40 -44 -8 0 -8Z', '#f2b84b') +
      shape('M0 -8C44 -8 48 40 54 70Q58 90 74 102H30Q36 40 0 -8Z', '#d9962f') + oval(0, 102, 74, 9, '#ffd98a') +
      line('M-44 66Q0 80 46 66', '#fff0c2', 5) + line('M-34 20Q-40 40 -42 54', '#fff0c2', 5) + dot(0, -12, 9, '#d9962f'), turn)}</g>`;
    const rand = seeded(37);
    return box(0, 0, 400, 500, '#12402f') + dot(200, 305, 165, '#1a513d') +
      times(26, (n) => at(rand() * 400, 140 + rand() * 350, 0.5 + rand() * 0.6, `<g class="glow" style="--d:${-n * 0.4}s">${shape('M0 -10L2.5 -2.5L10 0L2.5 2.5L0 10L-2.5 2.5L-10 0L-2.5 -2.5Z', '#f0d59a')}</g>`)) +
      bell(140, 236, 1.12, 18, 0) + bell(262, 240, 1.12, -18, 4) +
      mirrored(shape('M196 208L120 178Q104 214 122 246Z', '#c93f45') + shape('M196 208L136 190Q128 212 138 232Z', '#a62e38') + shape('M192 212L160 330L182 318L192 334L206 216Z', '#d4434a')) +
      dot(200, 208, 18, '#ee6a62');
  }

  function mittens() {
    const mitten = (x, turn, d) => `<g class="sway" style="--d:${-d}s;transform-origin:${x}px 178px">${at(x, 190, 1.15,
      shape('M-40 40V118Q-40 164 0 164T40 118V108Q70 104 70 76Q68 58 52 66L40 76V40Z', '#c93f45') +
      box(-40, 72, 80, 24, '#fff5ef') + times(4, (n) => shape(`M${-40 + n * 20} 84l10 -10l10 10l-10 10Z`, '#2f7f8a')) +
      times(6, (n) => `<g transform="rotate(${n * 60} 0 124)">${line('M0 124V106M0 112l-5 -5M0 112l5 -5', '#fff5ef', 3)}</g>`) +
      box(-46, 0, 92, 42, '#fff5ef', 'rx="10"') + times(8, (n) => line(`M${-36 + n * 10.4} 7V35`, '#e3d2c6', 3)), turn) +
      box(x - 6, 164, 12, 34, '#b9743c', 'rx="3"')}</g>`;
    return box(0, 0, 400, 500, '#1c4a66') + shape('M0 350Q110 290 220 340T400 320V500H0Z', '#2a6280') +
      pine(40, 410, 60, '#143a50') + pine(366, 404, 66, '#143a50') + pine(206, 392, 34, '#1b4a5f') +
      shape('M0 440Q200 400 400 440V500H0Z', '#f1f7fb') +
      line('M-10 150Q200 212 410 150', '#e9dcc5', 4) + mitten(124, 6, 0) + `<g transform="translate(400) scale(-1 1)">${mitten(124, 6, 3)}</g>` + snow();
  }

  function gifts() {
    const gift = (x, y, w, h, fill, band, pattern) => box(x, y, w, h, fill) + pattern + box(x + w / 2 - 9, y, 18, h, band) + box(x - 6, y, w + 12, 20, fill) + box(x - 6, y + 17, w + 12, 5, '#0002') + box(x + w / 2 - 9, y, 18, 20, band);
    const spots = (x, y, w, h, colour) => times(Math.floor(w / 26) * Math.floor(h / 26), (n) => {
      const c = Math.floor(w / 26);
      return dot(x + 14 + (n % c) * 26, y + 38 + Math.floor(n / c) * 26 - 8, 4, colour);
    });
    const stripes = (x, y, w, h, colour) => times(Math.floor(w / 24), (n) => box(x + 6 + n * 24, y, 8, h, colour));
    const rand = seeded(41);
    return box(0, 0, 400, 500, '#1f4b52') + dot(200, 300, 170, '#2a5c63') +
      times(24, (n) => at(rand() * 400, rand() * 400, 0.4 + rand() * 0.6, `<g class="glow" style="--d:${-n * 0.5}s">${shape('M0 -10L2.5 -2.5L10 0L2.5 2.5L0 10L-2.5 2.5L-10 0L-2.5 -2.5Z', '#8fc0c0')}</g>`)) +
      box(0, 446, 400, 54, '#16373d') + oval(200, 452, 170, 12, '#0f2a2f') +
      gift(88, 350, 224, 100, '#c93f45', '#ffe6ad', spots(88, 350, 224, 78, '#ee8a80')) +
      gift(122, 258, 160, 92, '#f4ead8', '#2c7a5d', stripes(122, 258, 160, 92, '#e3cfae')) +
      gift(154, 188, 104, 70, '#f2b84b', '#c93f45', '') +
      `<g transform="translate(6 0)">${shape('M200 188C164 140 120 158 134 182C146 202 178 196 200 188Z', '#d4434a') + shape('M200 188C236 140 280 158 266 182C254 202 222 196 200 188Z', '#d4434a') + shape('M194 186C176 162 152 166 156 178C162 190 180 188 194 186Z', '#a62e38') + shape('M206 186C224 162 248 166 244 178C238 190 220 188 206 186Z', '#a62e38') + dot(200, 186, 11, '#ee6a62')}</g>` +
      gift(296, 392, 70, 58, '#8fc7d8', '#fff5ef', '') + gift(36, 400, 64, 50, '#2c7a5d', '#f2b84b', '') + snow();
  }

  function angel() {
    const wing = times(5, (n) => `<g transform="rotate(${-n * 17} 176 282)">${shape('M180 290Q110 250 70 196Q84 278 172 306Z', n % 2 ? '#dbe6f5' : '#f7faff')}</g>`);
    const rand = seeded(43);
    return box(0, 0, 400, 500, '#27336b') + dot(200, 290, 160, '#323f7d') +
      times(46, (n) => dot(rand() * 400, rand() * 440, 0.8 + rand() * 1.5, '#ffe9b8', `class="glow" style="--d:${-n * 0.3}s"`)) +
      `<g class="drift">${mirrored(wing)}` +
      shape('M200 250Q232 254 240 300L276 430Q200 456 124 430L160 300Q168 254 200 250Z', '#fff5ef') + shape('M200 250Q232 254 240 300L276 430Q250 440 226 443Q224 330 200 250Z', '#efdccf') +
      line('M132 412Q200 434 268 412', '#f2b84b', 5) + times(7, (n) => dot(146 + n * 18, 402 + Math.sin((n * Math.PI) / 6) * 13, 3.5, '#f2b84b')) +
      line('M164 296Q168 330 194 330M236 296Q232 330 206 330', '#fff5ef', 20) + line('M162 312Q172 340 194 338M238 312Q228 340 206 338', '#e3cabb', 3) + dot(200, 328, 12, '#f0c3a2') +
      dot(200, 216, 38, '#8a5433') + dot(200, 224, 30, '#f0c3a2') + shape('M168 220Q172 188 200 190T232 220Q214 214 206 200Q196 216 168 220Z', '#8a5433') +
      line('M184 227q5 5 10 0M206 227q5 5 10 0', '#4a2a1c', 3) + line('M192 240q8 6 16 0', '#b5532a', 3) + dot(180, 236, 5, '#ee9a86') + dot(220, 236, 5, '#ee9a86') +
      `<ellipse cx="200" cy="168" rx="32" ry="9" fill="none" stroke="#ffc65c" stroke-width="6" class="glow"/></g>` +
      shape('M-10 500V470Q30 440 70 462Q100 430 150 458Q200 432 250 458Q300 430 332 462Q372 440 410 470V500Z', '#e8eefb');
  }

  function bear() {
    return box(0, 0, 400, 500, '#2b5a4e') + dot(200, 300, 158, '#376b5d') + mirrored(pine(30, 440, 74, '#1b4238') + pine(92, 452, 44, '#235347')) +
      shape('M0 452Q200 420 400 452V500H0Z', '#eef6f3') +
      shape('M84 500Q84 400 150 384H250Q316 400 316 500Z', '#e9eef0') +
      mirrored(dot(122, 222, 30, '#f7fafb') + dot(122, 224, 17, '#e7b9b0')) +
      shape('M200 196C276 196 300 252 296 304C292 362 252 388 200 388C148 388 108 362 104 304C100 252 124 196 200 196Z', '#fbfdfd') +
      oval(200, 338, 48, 36, '#e6edf0') + mirrored(dot(160, 288, 9, '#22303a') + dot(163, 285, 3, '#fff') + dot(134, 322, 13, '#f3c6bd')) +
      shape('M180 318Q200 306 220 318Q216 336 200 340Q184 336 180 318Z', '#22303a') + line('M200 340V350M200 350Q190 362 180 354M200 350Q210 362 220 354', '#22303a', 4) +
      shape('M112 240Q116 168 200 164T288 240Z', '#d4434a') + times(6, (n) => line(`M${140 + n * 24} ${226 - Math.sin(((n + 0.5) * Math.PI) / 6) * 8}V${208 - Math.sin(((n + 0.5) * Math.PI) / 6) * 26}`, '#e8746c', 5)) +
      line('M114 240Q200 214 286 240', '#fff5ef', 24) + dot(200, 158, 19, '#fff5ef') +
      line('M122 396Q200 432 278 396', '#d4434a', 30) + line('M250 412L262 486', '#d4434a', 28) + line('M244 452L272 448M246 470L275 466', '#fff5ef', 6) +
      snow();
  }

  function balloons() {
    const rand = seeded(47);
    const balloon = (x, y, s, fill, light, d) => `<g class="drift" style="--d:${-d}s">${line(`M${x} ${y + 52 * s}Q${x + 14} ${(y + 470) / 2} 200 470`, '#c9b7e0', 1.6) +
      shape(`M${x} ${y - 48 * s}C${x + 46 * s} ${y - 48 * s} ${x + 46 * s} ${y + 14 * s} ${x} ${y + 48 * s}C${x - 46 * s} ${y + 14 * s} ${x - 46 * s} ${y - 48 * s} ${x} ${y - 48 * s}Z`, fill) +
      shape(`M${x - 6 * s} ${y + 54 * s}L${x} ${y + 45 * s}L${x + 6 * s} ${y + 54 * s}Z`, fill) + line(`M${x - 20 * s} ${y - 8 * s}Q${x - 20 * s} ${y - 26 * s} ${x - 8 * s} ${y - 34 * s}`, light, 5 * s)}</g>`;
    return box(0, 0, 400, 500, '#2a1a4f') + dot(200, 300, 170, '#38256a') +
      balloon(120, 232, 1, '#ef6f8e', '#fbc4d0', 0) + balloon(282, 226, 1.05, '#7fd1c7', '#d5f5f0', 2) + balloon(200, 196, 1.1, '#f2b84b', '#ffe6ad', 4) +
      balloon(82, 314, 0.9, '#8f7be8', '#d3c9ff', 1) + balloon(322, 318, 0.9, '#f2b84b', '#ffe6ad', 3) + balloon(160, 300, 1.05, '#7fd1c7', '#d5f5f0', 5) + balloon(242, 302, 1.05, '#ef6f8e', '#fbc4d0', 6) +
      shape('M168 462H232V500H168Z', '#f2b84b') + box(194, 462, 12, 38, '#ef6f8e') + box(160, 452, 80, 16, '#ffc96a', 'rx="3"') +
      confetti(rand);
  }

  function sunrise() {
    const rand = seeded(53);
    const bird = (x, y, s, d) => `<g class="drift" style="--d:${-d}s">${at(x, y, s, line('M-16 -6Q-8 -12 0 0Q8 -12 16 -6', '#4b2a4f', 4))}</g>`;
    return box(0, 0, 400, 500, '#45305f') + shape('M0 140Q200 100 400 140V500H0Z', '#6b3d6c') + shape('M0 190Q200 150 400 190V500H0Z', '#a0516e') + shape('M0 240Q200 200 400 240V500H0Z', '#d8735f') + shape('M0 290Q200 250 400 290V500H0Z', '#f09a5b') +
      times(24, () => dot(rand() * 400, rand() * 130, 0.6 + rand(), '#f3dcff')) +
      `<g class="glow">${times(15, (n) => {
        const a = Math.PI + (n * Math.PI) / 14;
        return line(`M${200 + 88 * Math.cos(a)} ${348 + 88 * Math.sin(a)}L${200 + (n % 2 ? 112 : 128) * Math.cos(a)} ${348 + (n % 2 ? 112 : 128) * Math.sin(a)}`, '#ffd98a', 5);
      })}</g>` + dot(200, 348, 74, '#ffe08a') +
      shape('M0 372L64 306L112 350L168 300L214 356L270 312L328 358L372 320L400 344V500H0Z', '#7a4468') + shape('M64 306L84 325L66 332L50 321ZM168 300L186 322L166 326L150 316ZM270 312L288 326L270 332L254 325ZM372 320L384 330L370 336L358 332Z', '#ffe2cf') +
      shape('M0 404Q100 360 210 396T400 384V500H0Z', '#f6d9d6') + shape('M0 446Q160 410 280 440T400 432V500H0Z', '#fff3ee') +
      pine(46, 440, 50, '#4b2a4f') + pine(92, 446, 32, '#613560') + pine(352, 438, 56, '#4b2a4f') + pine(304, 446, 30, '#613560') +
      bird(128, 232, 1, 0) + bird(160, 250, 0.7, 2) + bird(280, 222, 0.85, 4);
  }

  // These pictures are drawn by a local image model (art/), then moved by these layers.
  function painted(name, small) {
    if (small) return `<image href="painted/${name}-small.webp" width="400" height="500"/>`;
    const rand = seeded(61);
    const fireworks = times(26, (n) => at(rand() * 380 + 10, 30 + rand() * 250, 0.5 + rand() * 0.9,
      `<g class="spark" style="--d:${-n * 0.37}s">${shape('M0 -10L2 -2L10 0L2 2L0 10L-2 2L-10 0L-2 -2Z', ['#ffe6ad', '#fff', '#ffc2d0'][n % 3])}</g>`));
    const steam = times(7, (n) => dot(185 + n * 6, 250, 16 + n * 2, '#fff', `class="steam" style="--d:${-n * 1.1}s"`));
    const embers = times(26, (n) => dot(170 + rand() * 60, 360, 1 + rand() * 1.8, '#ffb454', `class="ember" style="--d:${-n * 0.23}s;--x:${rand() * 120 - 60}px"`));
    const over = { snow: snow(), sparks: fireworks, both: snow() + fireworks, steam, embers, confetti: confetti(rand), petals: petals(rand), hearts: hearts(rand), none: '' }[CARDS[name].painted];
    return `<g class="breathe"><image href="painted/${name}.webp" width="400" height="500"/>` +
      times(3, (n) => `<image href="painted/${name}-light${n}.webp" width="400" height="500" class="lights" style="--d:${-n * 1.7}s;--t:${3.1 + n * 0.8}s"/>`) +
      `</g>${over}${CARDS[name].light ? '' : '<rect width="400" height="170" fill="url(#shade)"/>'}` +
      '<defs><linearGradient id="shade" x2="0" y2="1"><stop stop-opacity=".5"/><stop offset="1" stop-opacity="0"/></linearGradient></defs>';
  }

  const draw = { village, tree, midnight, snowman, reindeer, fireside, wreath, globe, sleigh, gingerbread, penguins, champagne, lanterns, robin, baubles, candles, bells, mittens, gifts, angel, bear, balloons, sunrise };
  return (name, small) => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${CARDS[name].painted ? painted(name, small) : draw[name]()}</svg>`;
})();
