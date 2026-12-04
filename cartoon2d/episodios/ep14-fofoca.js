// Episódio 14 (estilo 2, motor novo): "Na minha cidade, cada fofoca custa cinco reais."
// E o dinheiro vai pra pessoa de quem você falou. O Caio conta que o Bruno dorme de ursinho… a fofoca corre o bairro
// e o Bruno fica rico. Final: o Bruno na praça gritando os próprios segredos pra ver se alguém espalha.
DUR = 30;
LINES = [
  [0.3, 2.8, 'Na minha cidade, cada fofoca custa cinco reais.'],
  [3.0, 5.2, 'E o dinheiro vai pra pessoa de quem você falou.'],
  [5.4, 7.8, 'Eu sou o Caio. E eu sei um segredo do Bruno.'],
  [8.0, 10.2, 'Contei pra Ana: “Ele dorme de ursinho.”'],
  [10.4, 11.8, 'Menos cinco.'],
  [12.0, 14.2, 'A Ana contou pra Dona Cida.'],
  [14.4, 15.8, 'Menos cinco.'],
  [16.0, 18.6, 'A Dona Cida contou pro bairro inteiro.'],
  [18.8, 21.4, 'Menos cinco, menos cinco, menos cinco…'],
  [21.6, 24.0, 'No fim do dia, o Bruno tava rico.'],
  [24.2, 26.8, 'Hoje ele tá na praça, gritando os próprios segredos…'],
  [27.0, 29.8, '…pra ver se alguém espalha.'],
];

const ANA = { kid: 1, skin: '#d9a27a', shirt: '#7fc8a9', dress: '#7fc8a9', shoe: '#e86fa0', hair: 'bun', hairCol: '#3a2418', pocket: 0 };
const BRUNO = { kid: 1, skin: '#e0a27a', shirt: '#3fae6a', shorts: '#55556e', shoe: '#fff', hair: 'short', hairCol: '#1c1412', pocket: 0, logo: 'B' };
const pillY = (y, s, kid = 1) => y - (kid ? 690 : 720) * s;
// saldo do Bruno ao longo do vídeo
const BR = t => t < 4.2 ? 0 : t < 15.0 ? 5 : t < 19.0 ? 10 : t < 21.6 ? Math.min(235, 10 + 5 * Math.floor((t - 19) / 2.4 * 45)) : 235;
const CA = t => t < 10.6 ? 20 : 15;

// ursinho (origem: onde a mão segura)
const ursinho = id => `<g id="${id}" display="none"><g transform="translate(0,-40)">${[-1, 1].map(s => `<circle cx="${s * 30}" cy="-62" r="18" fill="#b07a4a" stroke="${OL2}" stroke-width="5"/><circle cx="${s * 30}" cy="-62" r="8" fill="#e0b08a"/>`).join('')}
  <ellipse cx="0" cy="20" rx="44" ry="50" fill="#b07a4a" stroke="${OL2}" stroke-width="6"/><circle cx="0" cy="-36" r="40" fill="#b07a4a" stroke="${OL2}" stroke-width="6"/><ellipse cx="0" cy="-24" rx="18" ry="13" fill="#e0b08a"/>
  <circle cx="-14" cy="-44" r="5" fill="${OL2}"/><circle cx="14" cy="-44" r="5" fill="${OL2}"/><ellipse cx="0" cy="-30" rx="6" ry="4" fill="${OL2}"/><path d="M-12,4 Q0,14 12,4" fill="none" stroke="#e8453c" stroke-width="8"/><ellipse cx="0" cy="26" rx="22" ry="26" fill="#e0b08a"/></g></g>`;
// megafone (origem: na alça)
const megafone = id => `<g id="${id}" display="none"><rect x="-10" y="-6" width="22" height="40" rx="6" fill="#2b2745" stroke="${OL2}" stroke-width="5"/><path d="M-30,-30 L40,-30 L120,-80 L120,40 L40,-6 L-30,-6 Z" fill="#e8453c" stroke="${OL2}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="120" cy="-20" rx="14" ry="60" fill="#ff8a7a" stroke="${OL2}" stroke-width="6"/></g>`;
const galinha = id => `<g id="${id}"><path d="M-20,0 l-10,30 M10,0 l10,30" stroke="#f5a623" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="-40" rx="60" ry="46" fill="#fff" stroke="${OL2}" stroke-width="6"/><path d="M-60,-50 q-30,-30 -10,-50 q10,20 20,30 Z" fill="#fff" stroke="${OL2}" stroke-width="5"/>
  <g class="hd"><circle cx="46" cy="-92" r="30" fill="#fff" stroke="${OL2}" stroke-width="6"/><path d="M36,-120 q6,-20 14,-4 q8,-18 14,2 Z" fill="#e8453c" stroke="${OL2}" stroke-width="4"/><path d="M74,-94 l22,6 l-22,8 Z" fill="#f5a623" stroke="${OL2}" stroke-width="4"/><circle cx="56" cy="-98" r="5" fill="${OL2}"/><path d="M66,-80 q4,14 -6,16" fill="#e8453c" stroke="${OL2}" stroke-width="3"/></g>
  <path d="M-20,-40 q20,20 40,0" fill="none" stroke="#d8d8e0" stroke-width="6"/></g>`;
const psst = id => `<g id="${id}" display="none" font-family="Luckiest" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke"><text font-size="64">psst…</text></g>`;
// moeda que sai de quem fofocou e vai até o Bruno (fora da tela ou dentro)
function coinsTo(prefix, n, lt, t0, x0, y0, x1, y1, gap = .12) { for (let i = 0; i < n; i++) flyCoin(prefix + i, lt, t0 + i * gap, x0, y0, x1, y1, .7, 220); }
const rays = (id, c1, c2) => `<rect x="-300" y="-300" width="1700" height="2600" fill="${c1}"/><g id="${id}">${Array.from({ length: 14 }, (_, i) => `<path d="M540,960 L${540 + Math.cos(i * .449) * 1900},${960 + Math.sin(i * .449) * 1900} L${540 + Math.cos(i * .449 + .2) * 1900},${960 + Math.sin(i * .449 + .2) * 1900} Z" fill="${c2}"/>`).join('')}</g>`;

// 1. gancho: close no cochicho, "FOFOCA = -R$ 5", zoom-out borrado
shot(0, 3.0, () => {
  const k = mk('caio'), a = mk('caio', ANA);
  let cs = ''; for (let i = 0; i < 3; i++) cs += coinSvg('k1' + i);
  const svg = bairro('b1') + `<g>${a.svg}</g><g>${k.svg}</g>` + psst('ps1') + cs + tagSvg('fx1', '-R$ 5', '#e8453c', 110) + titleSvg('ti1', 'FOFOCA', 'CUSTA R$ 5') + pillSvg('p1');
  return {
    svg, cam: lt => ({ s: lerp(2.6, 1.05, easeOut((lt - .4) / 1.0)), fx: 600, fy: 1000, blur: lt > .4 && lt < 1.1 ? 18 * (1 - (lt - .4) / .7) : 0 }),
    update(lt) {
      parallax('b1', 200);
      setChar(k.id, { x: 470, y: 1620, scale: 1.0, t: lt, mouth: 'smug', talk: 1, eyes: 'half', brow: -.3, lean: 10, armL: 95, elbowL: 120, seed: 1, lookX: 14 });
      setChar(a.id, { x: 720, y: 1620, scale: 1.0, t: lt, flip: 1, mouth: lt > 1.4 ? 'O' : 'smile', eyes: lt > 1.4 ? 'wide' : 'open', brow: lt > 1.4 ? 1 : 0, armL: lt > 1.4 ? 70 : 15, elbowL: lt > 1.4 ? 130 : 15, seed: 2, lookX: 10 });
      const ps = $('ps1'); ps.setAttribute('display', lt < 2.2 ? 'inline' : 'none'); ps.setAttribute('transform', `translate(560,${790 - lt * 20}) rotate(-6)`);
      popTag('fx1', lt, 1.3, 470, 760, 1.6);
      coinsTo('k1', 3, lt, 1.4, 470, 1000, 1250, 700);
      showTitle('ti1', lt, 1.0, 3.0, 540, 230);
      showPill('p1', lt, 0, 470, pillY(1620, 1) + 20, CA(lt + 10.6 * (lt > 1.3)), .85, lt > 1.3 ? '#e8453c' : OL2);
    }
  };
});

// 2. o dinheiro vai pra pessoa de quem você falou: a moeda cai no Bruno
shot(3.0, 5.4, () => {
  const b = mk('caio', BRUNO);
  let cs = ''; for (let i = 0; i < 3; i++) cs += coinSvg('k2' + i);
  const svg = bairro('b2') + `<g>${b.svg}</g>` + cs + tagSvg('fx2', '+R$ 5', '#2fae60', 110) + pillSvg('p2');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [2.4, 1.15]]), fx: 540, fy: 1150 }),
    update(lt) {
      parallax('b2', 900);
      const got = lt > 1.2;
      setChar(b.id, { x: 540, y: 1620, scale: 1.0, t: lt, mouth: got ? 'O' : 'smile', eyes: got ? 'money' : 'open', brow: got ? 1 : 0, armL: got ? 120 : 20, elbowL: got ? 10 : 20, armR: got ? 120 : 20, elbowR: got ? 10 : 20, hop: got ? 3 : 0, seed: 3, lookX: -10, lookY: -10 });
      coinsTo('k2', 1, lt, .5, -150, 500, 540, pillY(1620, 1) + 30);
      popTag('fx2', lt, 1.2, 540, 760, 1.2);
      showPill('p2', lt, 0, 540, pillY(1620, 1) + 20, BR(3 + lt), .85, got ? '#2fae60' : OL2);
    }
  };
});

// 3. "Eu sou o Caio. E eu sei um segredo do Bruno." (andando, pensamento com o ursinho)
shot(5.4, 8.0, () => {
  const k = mk('caio');
  const svg = bairro('b3') + `<g>${k.svg}</g>` + `<g id="th3"><circle cx="-80" cy="120" r="14" fill="#fff" stroke="${OL2}" stroke-width="5"/><circle cx="-50" cy="80" r="22" fill="#fff" stroke="${OL2}" stroke-width="5"/>
    <ellipse cx="40" cy="-20" rx="150" ry="110" fill="#fff" stroke="${OL2}" stroke-width="7"/><g id="th3b"></g><text x="110" y="-60" font-family="Luckiest" font-size="60" fill="#e8453c" stroke="${OL2}" stroke-width="6" paint-order="stroke">B</text></g>` + ursinho('u3') + pillSvg('p3');
  return {
    svg, cam: lt => ({ s: 1.1, fx: 540, fy: 1150 }),
    update(lt) {
      parallax('b3', 1200 + lt * 260);
      setChar(k.id, { x: 480, y: 1600, scale: 1.0, t: lt, mouth: 'smug', talk: lt < 1.4, eyes: lt > 1.4 ? 'half' : 'open', brow: lt > 1.4 ? -.4 : 0, walk: 1.4, seed: 4 });
      $('th3').setAttribute('transform', `translate(700,${760 + Math.sin(lt * 3) * 6}) scale(${backOut((lt - 1.2) / .3)})`);
      const u = $('u3'); u.setAttribute('display', lt > 1.3 ? 'inline' : 'none'); u.setAttribute('transform', `translate(735,${800 + Math.sin(lt * 3) * 6}) scale(${backOut((lt - 1.3) / .3) * 1.1}) rotate(${Math.sin(lt * 4) * 8})`);
      showPill('p3', lt, 0, 480, pillY(1600, 1) + 20, 20, .85);
    }
  };
});

// 4. close: o Caio cochicha pra Ana "Ele dorme de ursinho!"
shot(8.0, 10.4, () => {
  const k = mk('caio'), a = mk('caio', ANA);
  const svg = bairro('b4') + `<g>${a.svg}</g><g>${k.svg}</g>` + bubbleSvg('bb4', 'Ele dorme de ursinho!', 600, 50) + ursinho('u4') + psst('ps4');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.35], [2.4, 1.5]]), fx: 600, fy: 980 }),
    update(lt) {
      parallax('b4', 400);
      setChar(k.id, { x: 470, y: 1620, scale: 1.0, t: lt, mouth: 'smug', talk: lt > .4, eyes: 'half', brow: -.3, lean: 12, armL: 95, elbowL: 125, seed: 5, lookX: 14 });
      setChar(a.id, { x: 700, y: 1620, scale: 1.0, t: lt, flip: 1, mouth: lt > 1.6 ? 'O' : 'smile', eyes: lt > 1.6 ? 'wide' : 'open', brow: lt > 1.6 ? 1 : 0, armL: lt > 1.6 ? 60 : 15, elbowL: lt > 1.6 ? 140 : 15, tilt: -8, seed: 6, lookX: 10 });
      showBubble('bb4', lt, .4, 2.4, 560, 500);
      const u = $('u4'); u.setAttribute('display', lt > 1.0 ? 'inline' : 'none'); u.setAttribute('transform', `translate(860,${640 + Math.sin(lt * 5) * 6}) scale(${backOut((lt - 1.0) / .3) * .9}) rotate(12)`);
      const ps = $('ps4'); ps.setAttribute('display', lt < .5 ? 'inline' : 'none'); ps.setAttribute('transform', 'translate(560,780)');
    }
  };
});

// 5. MENOS CINCO: a moeda sai do Caio
shot(10.4, 12.0, () => {
  const k = mk('caio');
  let cs = ''; for (let i = 0; i < 1; i++) cs += coinSvg('k5' + i);
  const svg = bairro('b5') + `<g>${k.svg}</g>` + cs + tagSvg('fx5', '-R$ 5', '#e8453c', 130) + pillSvg('p5');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.7], [1.6, 1.55]]), fx: 520, fy: 900 }),
    update(lt) {
      parallax('b5', 500);
      setChar(k.id, { x: 480, y: 1620, scale: 1.0, t: lt, mouth: lt > .3 ? 'O' : 'smug', eyes: lt > .3 ? 'wide' : 'half', brow: lt > .3 ? 1 : 0, sweat: lt > .5, squash: lt > .2 && lt < .35 ? -.05 : 0, seed: 7, lookX: 14, lookY: -10 });
      coinsTo('k5', 1, lt, .2, 480, pillY(1620, 1) + 20, 1200, 500);
      popTag('fx5', lt, .2, 480, 650, 1.4);
      showPill('p5', lt, 0, 480, pillY(1620, 1) + 20, CA(10.4 + lt), .85, lt > .2 ? '#e8453c' : OL2);
    }
  };
});

// 6. a Ana contou pra Dona Cida (cochicho), -R$ 5 da Ana
shot(12.0, 14.4, () => {
  const a = mk('caio', ANA), c = mk('cida');
  let cs = ''; for (let i = 0; i < 1; i++) cs += coinSvg('k6' + i);
  const svg = bairro('b6') + `<g>${c.svg}</g><g>${a.svg}</g>` + psst('ps6') + cs + tagSvg('fx6', '-R$ 5', '#e8453c', 100) + ursinho('u6');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [2.4, 1.18]]), fx: 560, fy: 1150 }),
    update(lt) {
      parallax('b6', 1500);
      setChar(a.id, { x: 420, y: 1620, scale: .9, t: lt, mouth: 'smug', talk: lt < 1.6, eyes: 'half', lean: 12, armL: 95, elbowL: 125, seed: 8, lookX: 14 });
      setChar(c.id, { x: 680, y: 1610, scale: 1.0, t: lt, flip: 1, mouth: lt > .9 ? 'O' : 'smile', eyes: lt > .9 ? 'wide' : 'open', brow: lt > .9 ? 1 : 0, armL: lt > .9 ? 75 : 15, elbowL: lt > .9 ? 140 : 15, seed: 9, lookX: 10 });
      const ps = $('ps6'); ps.setAttribute('display', lt < 1.0 ? 'inline' : 'none'); ps.setAttribute('transform', 'translate(480,800) rotate(-6)');
      const u = $('u6'); u.setAttribute('display', lt > .9 ? 'inline' : 'none'); u.setAttribute('transform', `translate(830,${700 + Math.sin(lt * 5) * 6}) scale(${backOut((lt - .9) / .3) * .7})`);
      coinsTo('k6', 1, lt, 1.4, 420, 900, 1250, 500);
      popTag('fx6', lt, 1.4, 420, 760, 1.0);
    }
  };
});

// 7. a moeda atravessa o bairro e cai no Bruno
shot(14.4, 16.0, () => {
  const b = mk('caio', BRUNO);
  let cs = ''; for (let i = 0; i < 2; i++) cs += coinSvg('k7' + i);
  const svg = bairro('b7') + `<g>${b.svg}</g>` + cs + tagSvg('fx7', '+R$ 5', '#2fae60', 110) + pillSvg('p7');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.2], [1.6, 1.05]]), fx: 540, fy: 1150 }),
    update(lt) {
      parallax('b7', 900 + lt * 60);
      setChar(b.id, { x: 600, y: 1620, scale: 1.0, t: lt, mouth: 'smile', eyes: lt > .6 ? 'money' : 'happy', armL: 120, elbowL: 10, armR: 30, hop: lt > .6 ? 3 : 0, seed: 10, lookX: -10, lookY: -10 });
      coinsTo('k7', 1, lt, 0, -150, 600, 600, pillY(1620, 1) + 30);
      popTag('fx7', lt, .6, 600, 760, 1.0);
      showPill('p7', lt, 0, 600, pillY(1620, 1) + 20, BR(14.4 + lt), .85, '#2fae60');
    }
  };
});

// 8. a Dona Cida contou pro bairro inteiro (cochicho em corrente, câmera passeia)
shot(16.0, 18.8, () => {
  const c = mk('cida'), ppl = [mk('jair'), mk('n1'), mk('n2'), mk('avo'), mk('caio', { kid: 1, skin: '#8a5636', shirt: '#f5c531', shorts: '#3b5bb5', shoe: '#e8453c', hair: 'curly', hairCol: '#1c1412', pocket: 0 })];
  let ps = ''; for (let i = 0; i < 6; i++) ps += psst('ps8' + i);
  const svg = bairro('b8') + `<g id="w8"><g>${c.svg}</g>${ppl.map(p => `<g>${p.svg}</g>`).join('')}${ps}</g>`;
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 1100 }),
    update(lt) {
      const cam = K(lt, [[0, 0], [2.8, 900]]);
      parallax('b8', 300 + cam); $('w8').setAttribute('transform', `translate(${-cam},0)`);
      const xs = [250, 520, 790, 1060, 1330, 1600], wave = lt * 2.4;
      setChar(c.id, { x: xs[0], y: 1620, scale: .95, t: lt, mouth: 'smug', talk: 1, eyes: 'half', lean: 10, armL: 95, elbowL: 125, seed: 11, lookX: 14 });
      ppl.forEach((p, i) => {
        const heard = wave > i + .6, telling = wave > i + 1.1;
        setChar(p.id, { x: xs[i + 1], y: 1620 + (i % 2) * 10, scale: i === 4 ? .75 : .9, t: lt + i, mouth: telling ? 'smug' : heard ? 'O' : 'flat', talk: telling, eyes: heard && !telling ? 'wide' : telling ? 'half' : 'open', brow: heard && !telling ? 1 : 0, lean: telling ? 10 : 0, armL: telling ? 95 : 15, elbowL: telling ? 125 : 15, seed: 12 + i, lookX: 12 });
      });
      for (let i = 0; i < 6; i++) { const e = $('ps8' + i), on = wave > i + .2 && wave < i + 1.0; e.setAttribute('display', on ? 'inline' : 'none'); e.setAttribute('transform', `translate(${xs[i] + 40},${780 - (wave - i) * 30}) rotate(-6) scale(.8)`); }
    }
  };
});

// 9. menos cinco, menos cinco… chuva de moedas no Bruno
shot(18.8, 21.6, () => {
  const b = mk('caio', BRUNO);
  let cs = ''; for (let i = 0; i < 24; i++) cs += coinSvg('k9' + i);
  let tg = ''; for (let i = 0; i < 6; i++) tg += tagSvg('t9' + i, '-5', '#e8453c', 80);
  const svg = bairro('b9') + tg + `<g>${b.svg}</g>` + cs + pillSvg('p9');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [2.8, 1.12]]), fx: 540, fy: 1150, tx: Math.sin(lt * 40) * 3 }),
    update(lt) {
      parallax('b9', 1100);
      setChar(b.id, { x: 540, y: 1620, scale: 1.0, t: lt, mouth: 'O', eyes: 'money', brow: 1, armL: 150, elbowL: -10, armR: 150, elbowR: -10, hop: 4, seed: 18 });
      for (let i = 0; i < 24; i++) { const sx = i % 2 ? -150 + (i * 97) % 300 : 1230 - (i * 61) % 300; flyCoin('k9' + i, lt, i * .1, sx, 300 + (i * 53) % 500, 540 + ((i * 37) % 120 - 60), pillY(1620, 1) + 40, .6, 160); }
      for (let i = 0; i < 6; i++) popTag('t9' + i, lt, .15 + i * .4, [240, 840, 300, 790, 260, 830][i], [700, 640, 1000, 950, 520, 820][i], .8);
      showPill('p9', lt, 0, 540, pillY(1620, 1) + 20, BR(18.8 + lt), .85, '#2fae60');
    }
  };
});

// 10. no fim do dia o Bruno tava rico (sentado num monte de moedas, cartão de SALDO)
shot(21.6, 24.2, () => {
  const b = mk('caio', { ...BRUNO, sit: 1 });
  const pile = `<g id="pile10">${Array.from({ length: 40 }, (_, i) => { const r = Math.floor(i / 10), x = (i % 10) * 64 - 290 + r * 30, y = -r * 46; return x < 290 - r * 30 ? `<ellipse cx="${x}" cy="${y}" rx="40" ry="18" fill="#f7c948" stroke="${OL2}" stroke-width="5"/>` : ''; }).join('')}</g>`;
  let sp = ''; for (let i = 0; i < 5; i++) sp += `<g id="sp10${i}">${sparkle(0, 0, 1)}</g>`;
  const svg = rays('r10', '#ffd23f', '#ffe680') + pile + `<g>${b.svg}</g>` + sp + cardSvg('cd10', 520) + `<g id="sh10" display="none"></g>`;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.15], [2.6, 1.0]]), fx: 540, fy: 1000 }),
    update(lt) {
      $('r10').setAttribute('transform', `rotate(${lt * 14},540,960)`);
      $('pile10').setAttribute('transform', 'translate(540,1640)');
      setChar(b.id, { x: 540, y: 1480, scale: 1.0, t: lt, mouth: 'smug', eyes: 'happy', shades: lt > 1.0, armL: 60, elbowL: 120, armR: 60, elbowR: 120, tilt: 6, seed: 19 });
      for (let i = 0; i < 5; i++) { const p = (lt * 1.3 + i / 5) % 1; $('sp10' + i).setAttribute('transform', `translate(${200 + i * 170},${1200 - (i % 2) * 300 - p * 80}) scale(${Math.sin(p * Math.PI) * 1.3})`); }
      showCard('cd10', lt, .3, 540, 420, 235, '#2fae60', 1.2);
    }
  };
});

// 11. hoje: o Bruno na praça, de megafone, gritando o próprio segredo
shot(24.2, 27.0, () => {
  const b = mk('caio', BRUNO), p1 = mk('n1'), p2 = mk('cida');
  const svg = bairro('b11') + `<g>${p1.svg}</g><g>${p2.svg}</g><g>${b.svg}</g>` + megafone('mg11') + bubbleSvg('bb11', 'EU TENHO MEDO DE GALINHA!', 820, 46) + `<g id="lines11">${[0, 1, 2].map(i => `<path d="M0,${i * 50 - 50} q40,-14 80,0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>`;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [2.8, 1.1]]), fx: 520, fy: 1150 }),
    update(lt) {
      parallax('b11', 2000);
      setChar(b.id, { x: 360, y: 1620, scale: 1.0, t: lt, mouth: 'shout', talk: 1, eyes: 'open', brow: .8, lean: -4, armL: 80, elbowL: 50, seed: 20, lookX: 14 });
      hold('mg11', b.id, 'L', { s: .9, rot: -10 });
      showBubble('bb11', lt, .3, 2.8, 540, 500);
      $('lines11').setAttribute('transform', `translate(${640 + (lt * 200) % 60},1000)`);
      // as pessoas passam reto, nem olham
      setChar(p1.id, { x: lerp(1250, -200, clamp(lt / 2.8)), y: 1650, scale: .9, t: lt, walk: 1.4, flip: 1, mouth: 'flat', eyes: 'half', seed: 21 });
      setChar(p2.id, { x: lerp(-200, 1250, clamp((lt - .5) / 2.6)), y: 1660, scale: .9, t: lt, walk: 1.3, mouth: 'flat', eyes: 'half', seed: 22 });
    }
  };
});

// 12. ninguém espalha… e aí aparece uma galinha (piada final)
shot(27.0, 30.0, () => {
  const b = mk('caio', BRUNO), k = mk('caio');
  const svg = bairro('b12') + `<g>${k.svg}</g><g>${b.svg}</g>` + megafone('mg12') + galinha('gl12') + tagSvg('fx12', 'CÓ!', '#fff', 90) + tagSvg('fx12b', 'AAAH!', '#e8453c', 110) + pillSvg('p12');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.2], [3, 1.05]]), fx: 540, fy: 1150 }),
    update(lt) {
      parallax('b12', 2100);
      const scared = lt > 1.6;
      setChar(k.id, { x: 260, y: 1630, scale: .9, t: lt, mouth: scared ? 'smile' : 'flat', eyes: scared ? 'happy' : 'half', armL: 30, elbowL: 130, tilt: scared ? 8 : 0, seed: 23, lookX: 14 });
      setChar(b.id, { x: 560, y: scared ? 1620 - Math.abs(Math.sin((lt - 1.6) * 6)) * 90 : 1620, scale: 1.0, t: lt, mouth: scared ? 'shout' : 'frown', eyes: scared ? 'wide' : 'half', brow: scared ? 1 : .4, sweat: scared,
        armL: scared ? 150 : 40, elbowL: scared ? 0 : 60, armR: scared ? 150 : 15, elbowR: scared ? 0 : 15, seed: 24, lookX: scared ? 14 : -6 });
      hold('mg12', b.id, 'L', { s: .9, rot: scared ? -60 : 40 });
      $('gl12').setAttribute('transform', `translate(${K(lt, [[0, 1300], [1.5, 860]])},${1660 - Math.abs(Math.sin(lt * 7)) * 10}) scale(1.4)`);
      $('gl12').querySelector('.hd').setAttribute('transform', `rotate(${Math.sin(lt * 9) * 10},46,-92)`);
      popTag('fx12', lt, 1.4, 900, 1250, 1.0);
      popTag('fx12b', lt, 1.7, 560, 760, 1.3);
      showPill('p12', lt, 0, 560, pillY(1620, 1) + 20, 235, .8, '#2fae60');
    }
  };
});
