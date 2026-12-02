// Série interativa "O Picolé do Caio" — Capítulo 1: "O gás acabou" (40s, estilo 2)
// Meta do dia: R$ 110 pro botijão. Caio vende picolé, junta R$ 50… e o Seu Valdemar cobra R$ 50 de aluguel.
// Fim com cartão "AGORA É COM VOCÊ" (curtida = R$ 1, seguidor = R$ 10) e escolha A ou B.
DUR = 40;
LINES = [
  [0.3, 3.2, 'O gás acabou. E o Caio tem um dia pra conseguir cento e dez reais.'],
  [3.4, 5.8, 'Ele tem vinte reais. O botijão custa cento e dez.'],
  [6.0, 9.6, 'Então ele pegou a caixa de picolé e foi pra rua. Três reais cada.'],
  [9.8, 14.6, 'Calor de quarenta graus. Vendeu um, dois… dez! Cinquenta reais!'],
  [14.8, 18.8, 'Aí a Dona Zefa gritou da janela: “Ihhh, menino… o Seu Valdemar tá te procurando.”'],
  [19.0, 24.0, 'Seu Valdemar, o cobrador do aluguel: “Dia cinco, hein, Caio! Ou me paga cinquenta agora, ou amanhã o portão tá trancado.”'],
  [24.2, 27.8, 'Cinquenta reais. Exatamente o que ele ganhou. E o gás?'],
  [28.0, 31.4, 'Cada curtida é um real pro Caio. Cada seguidor, dez.'],
  [31.6, 39.6, 'Comenta: A, o Caio paga o aluguel e fica sem gás. B, ele sai correndo com os picolés… e o Seu Valdemar vai atrás.'],
];

const VALDEMAR = { kid: 0, skin: '#e0b08a', shirt: '#4a4a66', sleeveLong: 1, longPants: 1, pants: '#2b2b3d', shorts: '#2b2b3d', shoe: '#1b1730', hair: 'short', hairCol: '#1c1412', mustache: 'fino', pocket: 0 };
const ZEFA = { kid: 0, skin: '#b8774e', shirt: '#f7a6c8', dress: '#f7a6c8', shoe: '#e86fa0', hair: 'curly', hairCol: '#5a3a2a', curlers: 1, pocket: 0 };
const pillY = (y, s, kid = 1) => y - (kid ? 690 : 720) * s;
const SALDO = t => t < 10.4 ? 20 : t < 14.2 ? Math.min(50, 20 + 3 * Math.floor((t - 10.4) / .38 + 1)) : 50;

// ------------------------------------------------------------------ peças desta série
const botijao = (id, vazio = 0) => `<g id="${id}"><ellipse cx="0" cy="-10" rx="110" ry="130" fill="#d94a3a" stroke="${OL2}" stroke-width="8"/><path d="M-110,-10 Q0,30 110,-10" fill="none" stroke="#a8332a" stroke-width="8"/>
  <rect x="-50" y="-170" width="100" height="40" rx="10" fill="#d94a3a" stroke="${OL2}" stroke-width="7"/><rect x="-22" y="-205" width="44" height="40" rx="8" fill="#a9b0bf" stroke="${OL2}" stroke-width="6"/>
  <rect x="-90" y="110" width="180" height="26" rx="8" fill="#a8332a" stroke="${OL2}" stroke-width="6"/><path d="M-60,-80 Q-80,-10 -60,60" fill="none" stroke="#ff9a8a" stroke-width="12" stroke-linecap="round" opacity=".7"/>
  ${vazio ? `<g transform="rotate(-14)"><rect x="-120" y="-40" width="240" height="80" rx="10" fill="none" stroke="#fff" stroke-width="10"/><text y="26" text-anchor="middle" font-family="Luckiest" font-size="66" fill="#fff">VAZIO</text></g>` : ''}</g>`;
const isopor = id => `<g id="${id}"><rect x="-90" y="-70" width="180" height="140" rx="14" fill="#3b8fe0" stroke="${OL2}" stroke-width="7"/><rect x="-96" y="-84" width="192" height="30" rx="10" fill="#fff" stroke="${OL2}" stroke-width="6"/>
  <rect x="-62" y="-30" width="124" height="70" rx="8" fill="#fff" stroke="${OL2}" stroke-width="5"/><text y="0" text-anchor="middle" font-family="Luckiest" font-size="30" fill="#e8453c">PICOLÉ</text><text y="34" text-anchor="middle" font-family="Luckiest" font-size="32" fill="${OL2}">R$ 3</text></g>`;
const picole = (id, col = '#ff8fb1') => `<g id="${id}"><rect x="-8" y="10" width="16" height="50" rx="6" fill="#e8c48a" stroke="${OL2}" stroke-width="5"/><rect x="-30" y="-70" width="60" height="90" rx="26" fill="${col}" stroke="${OL2}" stroke-width="6"/><path d="M-16,-50 l0,40" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/></g>`;
// barra da meta (topo)
const metaSvg = id => `<g id="${id}" display="none"><rect x="-400" y="-60" width="800" height="120" rx="30" fill="#fff" stroke="${OL2}" stroke-width="8"/>
  <text x="-370" y="-12" font-family="Poppins" font-weight="800" font-size="30" fill="#8a86a0">META DO GÁS</text><text class="v" x="370" y="-12" text-anchor="end" font-family="Poppins" font-weight="800" font-size="32" fill="${OL2}">R$ 20 / R$ 110</text>
  <rect x="-370" y="8" width="740" height="32" rx="16" fill="#e4e4ee" stroke="${OL2}" stroke-width="5"/><rect class="b" x="-370" y="8" width="0" height="32" rx="16" fill="#2fae60"/></g>`;
function showMeta(id, lt, t0, x, y, v, s = 1) {
  const el = $(id); if (lt < t0) { el.setAttribute('display', 'none'); return; }
  el.setAttribute('display', 'inline'); el.setAttribute('transform', `translate(${x},${y}) scale(${backOut((lt - t0) / .3) * s})`);
  el.querySelector('.v').textContent = `R$ ${v} / R$ 110`; el.querySelector('.b').setAttribute('width', 740 * Math.min(1, v / 110));
}
const stamp = (id, l1, l2) => `<g id="${id}" display="none"><rect x="-300" y="-90" width="600" height="180" rx="16" fill="rgba(255,255,255,.9)" stroke="#e8453c" stroke-width="12"/>
  <text y="-14" text-anchor="middle" font-family="Luckiest" font-size="60" fill="#e8453c">${l1}</text><text y="62" text-anchor="middle" font-family="Luckiest" font-size="72" fill="#e8453c">${l2}</text></g>`;
function showStamp(id, lt, t0, x, y, rot = -8) { const el = $(id); if (lt < t0) { el.setAttribute('display', 'none'); return; } const p = clamp((lt - t0) / .18); el.setAttribute('display', 'inline'); el.setAttribute('transform', `translate(${x},${y}) rotate(${rot}) scale(${lerp(2.2, 1, p)})`); el.setAttribute('opacity', p); }
const heart = `<path d="M0,40 C-80,-10 -55,-80 0,-40 C55,-80 80,-10 0,40 Z" fill="#ff4d6d" stroke="${OL2}" stroke-width="8"/>`;
const plus = `<circle r="56" fill="#3b8fe0" stroke="${OL2}" stroke-width="8"/><path d="M-26,0 L26,0 M0,-26 L0,26" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`;
const chat = `<path d="M-60,-44 Q-60,-60 -44,-60 L44,-60 Q60,-60 60,-44 L60,20 Q60,36 44,36 L-10,36 L-36,60 L-30,36 L-44,36 Q-60,36 -60,20 Z" fill="#fff" stroke="${OL2}" stroke-width="8"/><circle cx="-24" cy="-12" r="8" fill="${OL2}"/><circle cx="0" cy="-12" r="8" fill="${OL2}"/><circle cx="24" cy="-12" r="8" fill="${OL2}"/>`;

// 1. gancho: a chama do fogão faz PUF e apaga; botijão VAZIO; DIA 1 · META R$ 110
shot(0, 3.3, () => {
  const svg = room2({ wall: '#f2e2b0', floor: '#b88a5a' }) + `${Array.from({ length: 8 }, (_, i) => `<rect x="${-100 + i * 160}" y="700" width="150" height="150" fill="#fff" stroke="#d8d2c0" stroke-width="5"/>`).join('')}`
    + `<rect x="200" y="1000" width="560" height="400" rx="16" fill="#e9e9ef" stroke="${OL2}" stroke-width="9"/><rect x="230" y="960" width="500" height="50" rx="12" fill="#c3c9d6" stroke="${OL2}" stroke-width="7"/>
       ${[340, 620].map(x => `<ellipse cx="${x}" cy="955" rx="80" ry="18" fill="#2b2745"/>`).join('')}<rect x="250" y="1120" width="460" height="220" rx="12" fill="#2b2745" stroke="${OL2}" stroke-width="6"/>
       <g id="pan"><path d="M240,840 L440,840 L425,950 L255,950 Z" fill="#8a8fa8" stroke="${OL2}" stroke-width="8"/><rect x="420" y="860" width="110" height="20" rx="8" fill="${OL2}"/></g>`
    + `<g id="flame">${[0, 1, 2].map(i => `<path d="M${300 + i * 40},950 q-18,-30 0,-60 q18,30 0,60 Z" fill="${i === 1 ? '#3b8fe0' : '#7fc8f5'}" stroke="${OL2}" stroke-width="4"/>`).join('')}</g>`
    + botijao('bot1', 1) + `<g id="puff">${[0, 1, 2, 3].map(() => `<circle class="pf" r="30" fill="#e4e4ee" stroke="${OL2}" stroke-width="5"/>`).join('')}</g>` + tagSvg('fx1', 'PUF!', '#fff', 120) + titleSvg('ti1', 'DIA 1', 'META R$ 110');
  return {
    svg, cam: lt => ({ s: lerp(3.0, 1.0, easeOut((lt - .9) / 1.0)), fx: 340, fy: 920, blur: lt > .9 && lt < 1.6 ? 20 * (1 - (lt - .9) / .7) : 0 }),
    update(lt) {
      const off = lt > .8;
      $('flame').setAttribute('opacity', off ? 0 : 1); $('flame').setAttribute('transform', `translate(340,950) scale(1,${1 + Math.sin(lt * 25) * .12}) translate(-340,-950)`);
      $('puff').querySelectorAll('.pf').forEach((c, i) => { const p = clamp((lt - .8) / .7); c.setAttribute('display', p > 0 && p < 1 ? 'inline' : 'none'); c.setAttribute('cx', 340 + (i - 1.5) * 60 * (1 + p)); c.setAttribute('cy', 920 - p * 120); c.setAttribute('opacity', 1 - p); });
      $('bot1').setAttribute('transform', `translate(880,1290) scale(${off ? backOut((lt - 1.2) / .3) * .9 : 0})`);
      popTag('fx1', lt, .8, 340, 820, .9);
      showTitle('ti1', lt, 1.4, 3.3, 540, 230);
    }
  };
});

// 2. R$ 20 x botijão R$ 110 (barra da meta)
shot(3.3, 6.0, () => {
  const k = mk('caio');
  const svg = room2({ wall: '#cfe6c8', floor: '#c98a52' }) + `<rect x="80" y="420" width="300" height="300" fill="#cdeeff" stroke="${OL2}" stroke-width="8"/><path d="M230,420 L230,720 M80,570 L380,570" stroke="${OL2}" stroke-width="6"/>`
    + `<g>${k.svg}</g>` + botijao('bot2') + `<g id="tag2"><rect x="-110" y="-46" width="220" height="92" rx="14" fill="#ffd23f" stroke="${OL2}" stroke-width="7"/><text y="20" text-anchor="middle" font-family="Luckiest" font-size="56" fill="#e8453c">R$ 110</text></g>` + pillSvg('p2') + metaSvg('m2');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.1], [2.7, 1.2]]), fx: 560, fy: 1150 }),
    update(lt) {
      setChar(k.id, { x: 340, y: 1560, scale: 1.0, t: lt, mouth: lt > 1.3 ? 'frown' : 'flat', eyes: lt > 1.3 ? 'wide' : 'open', brow: .6, sweat: lt > 1.6, seed: 1, lookX: 12 });
      $('bot2').setAttribute('transform', 'translate(800,1420) scale(.9)');
      $('tag2').setAttribute('transform', `translate(800,1150) scale(${backOut((lt - 1.0) / .3)}) rotate(${Math.sin(lt * 4) * 4})`);
      showPill('p2', lt, .1, 340, pillY(1560, 1) + 20, 20, .85);
      showMeta('m2', lt, .4, 540, 240, 20, 1);
    }
  };
});

// 3. sai pra rua com a caixa de picolé (andando, paralaxe)
shot(6.0, 9.7, () => {
  const k = mk('caio');
  const svg = bairro('b3') + `<g>${k.svg}</g>` + isopor('iso3') + `<path id="strap3" fill="none" stroke="${OL2}" stroke-width="10"/>` + pillSvg('p3') + metaSvg('m3');
  return {
    svg, cam: lt => ({ s: 1.1, fx: 540, fy: 1200 }),
    update(lt) {
      parallax('b3', lt * 280);
      setChar(k.id, { x: 520, y: 1580, scale: 1.0, t: lt, mouth: 'smile', talk: lt > 1.2 && lt < 3.4, walk: 1.4, armL: 30, seed: 2 });
      const bob = Math.abs(Math.cos(lt * 1.4 * Math.PI * 2)) * 10;
      $('iso3').setAttribute('transform', `translate(650,${1290 - bob})`);
      $('strap3').setAttribute('d', `M${520 + 80},${1580 - 420 - bob} L650,${1220 - bob}`);
      showPill('p3', lt, .1, 520, pillY(1580, 1) + 20, 20, .85);
      showMeta('m3', lt, 0, 540, 240, 20, 1);
    }
  };
});

// 4. calor de 40°: vende um, dois… dez! (R$ 50)
shot(9.7, 14.7, () => {
  const k = mk('caio'), buyers = [mk('n1'), mk('cida'), mk('caio', { kid: 1, skin: '#8a5636', shirt: '#f5c531', shorts: '#3b5bb5', shoe: '#e8453c', hair: 'curly', hairCol: '#1c1412', pocket: 0 })];
  let coins = ''; for (let i = 0; i < 10; i++) coins += coinSvg('k4' + i);
  const sun = `<g id="sun4"><circle r="110" fill="#ffd23f" stroke="${OL2}" stroke-width="8"/>${Array.from({ length: 10 }, (_, i) => `<rect x="-10" y="-190" width="20" height="50" rx="10" fill="#ffd23f" stroke="${OL2}" stroke-width="5" transform="rotate(${i * 36})"/>`).join('')}</g>`;
  const thermo = `<g id="th4"><rect x="-26" y="-160" width="52" height="220" rx="26" fill="#fff" stroke="${OL2}" stroke-width="7"/><circle cx="0" cy="80" r="44" fill="#e8453c" stroke="${OL2}" stroke-width="7"/><rect class="lv" x="-12" y="-130" width="24" height="200" rx="12" fill="#e8453c"/><text x="70" y="-90" font-family="Luckiest" font-size="72" fill="#e8453c" stroke="${OL2}" stroke-width="8" paint-order="stroke">40°</text></g>`;
  const svg = bairro('b4') + sun + thermo + buyers.map(b => `<g>${b.svg}</g>`).join('') + `<g>${k.svg}</g>` + isopor('iso4') + [0, 1, 2].map(i => picole('pc4' + i, ['#ff8fb1', '#7fc8f5', '#9be36b'][i])).join('') + coins + pillSvg('p4') + metaSvg('m4') + bigNum('cnt4', '1', 150, '#ffd23f');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [5, 1.08]]), fx: 560, fy: 1150 }),
    update(lt) {
      parallax('b4', 1100);
      $('sun4').setAttribute('transform', `translate(880,330) rotate(${lt * 30}) scale(${1 + Math.sin(lt * 6) * .05})`);
      $('th4').setAttribute('transform', 'translate(150,560)');
      const t = 9.7 + lt, v = SALDO(t), n = Math.round((v - 20) / 3);
      setChar(k.id, { x: 330, y: 1580, scale: .95, t: lt, mouth: 'smile', talk: 1, eyes: n >= 10 ? 'money' : 'happy', armL: 60 + Math.abs(Math.sin(lt * 6)) * 40, hop: n >= 10 ? 3 : 0, sweat: 1, seed: 3 });
      $('iso4').setAttribute('transform', 'translate(470,1450) scale(.85)');
      const bx = [880, 700, 1000];
      buyers.forEach((b, i) => setChar(b.id, { x: bx[i] + Math.sin(lt * 2 + i) * 20, y: 1580, scale: i === 2 ? .75 : .8, t: lt + i, mouth: 'smile', eyes: 'happy', sweat: 1, armR: 100, armL: 20, seed: 4 + i, lookX: -10 }));
      [0, 1, 2].forEach(i => $('pc4' + i).setAttribute('transform', `translate(${bx[i] - 90},${1110 + (i === 2 ? 90 : 0) + Math.sin(lt * 3 + i) * 6}) scale(.8) rotate(-10)`));
      for (let i = 0; i < 10; i++) flyCoin('k4' + i, lt, .7 + i * .38, bx[i % 3] - 80, 1150, 330, 900, .4, 120);
      showPill('p4', lt, 0, 330, pillY(1580, .95) + 20, v, .85, v >= 50 ? '#2fae60' : OL2);
      showMeta('m4', lt, 0, 540, 240, v, 1);
      if (n > 0) showPop('cnt4', lt, .7, 760, 700, 1, n >= 10 ? 'DEZ!' : String(n)); else showPop('cnt4', lt, 99, 0, 0);
    }
  };
});

// 5. a Dona Zefa grita da janela
shot(14.7, 18.9, () => {
  const k = mk('caio'), z = mk('caio', ZEFA);
  const svg = bairro('b5', { houses: [[-60, 700, 1050, '#f8d77a', { flat: 1, door: false, winX: 160, winY: 320, winW: 360, winH: 300, flowers: 1, shutter: '#e86f6f' }], [640, 520, 800, '#a8dcc0', { doorX: 160, winX: 60, win2: [300, 60] }]], poles: [-200, 1200], trees: [1100] })
    + `<clipPath id="win5"><rect x="100" y="700" width="360" height="300"/></clipPath><g clip-path="url(#win5)"><rect x="100" y="700" width="360" height="300" fill="#7a6a5a"/><g>${z.svg}</g></g>`
    + `<g>${k.svg}</g>` + isopor('iso5') + bubbleSvg('b5', 'Ihhh, menino…', 440, 54) + pillSvg('p5');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [4.2, 1.1]]), fx: 520, fy: 1000 }),
    update(lt) {
      setChar(z.id, { x: 280, y: 1330, scale: .95, t: lt, mouth: 'O', talk: lt > .3 && lt < 3.6, eyes: 'wide', brow: .8, armL: lt > 1.6 ? 110 : 40, armR: 30, seed: 7, lookX: 12, lookY: 10 });
      setChar(k.id, { x: 700, y: 1600, scale: .95, t: lt, mouth: lt > 2 ? 'O' : 'smile', eyes: lt > 2 ? 'wide' : 'open', brow: lt > 2 ? 1 : 0, seed: 8, lookX: -14, lookY: -12 });
      $('iso5').setAttribute('transform', 'translate(850,1460) scale(.8)');
      showBubble('b5', lt, .2, 4.2, 360, 560);
      showPill('p5', lt, 0, 700, pillY(1600, .95) + 20, 50, .8, '#2fae60');
    }
  };
});

// 6. Seu Valdemar, o cobrador: "Dia cinco, hein, Caio!" — ALUGUEL ATRASADO R$ 50
shot(18.9, 24.1, () => {
  const k = mk('caio'), v = mk('caio', VALDEMAR);
  const svg = bairro('b6') + `<g>${k.svg}</g><g>${v.svg}</g>`
    + `<g id="note6"><rect x="-70" y="-90" width="140" height="180" rx="10" fill="#2b2745" stroke="${OL2}" stroke-width="6"/><rect x="-56" y="-76" width="112" height="152" rx="6" fill="#fff"/>${[0, 1, 2, 3].map(i => `<path d="M-44,${-50 + i * 34} L44,${-50 + i * 34}" stroke="#9fc6ef" stroke-width="5"/>`).join('')}</g>`
    + bubbleSvg('b6', 'Dia cinco, hein, Caio!', 560, 50) + stamp('st6', 'ALUGUEL ATRASADO', 'R$ 50') + pillSvg('p6');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [5, 1.12]]), fx: 600, fy: 1100 }),
    update(lt) {
      parallax('b6', 400);
      const vx = K(lt, [[0, 1250], [1.3, 780]]);
      setChar(v.id, { x: vx, y: 1580, scale: 1.12, t: lt, mouth: lt > 1.5 ? 'smug' : 'flat', talk: lt > 1.5 && lt < 4.6, shades: 1, brow: -.6, armR: lt > 1.3 ? 70 : 15, walk: lt < 1.3 ? 1.3 : 0, seed: 9, lookX: -10 });
      $('note6').setAttribute('transform', `translate(${vx - 150},1180) rotate(-12) scale(${lt > 1.3 ? backOut((lt - 1.3) / .3) : 0})`);
      setChar(k.id, { x: 300, y: 1600, scale: .95, t: lt, mouth: lt > 2.5 ? 'O' : 'flat', eyes: 'wide', brow: 1, sweat: lt > 2, squash: lt > 3.4 && lt < 3.6 ? -.05 : 0, seed: 10, lookX: 12 });
      showBubble('b6', lt, 1.6, 5.2, 640, 660);
      showStamp('st6', lt, 3.4, 540, 400);
      showPill('p6', lt, 0, 300, pillY(1600, .95) + 20, 50, .8, '#2fae60');
    }
  };
});

// 7. R$ 50: o aluguel de um lado, o gás do outro. E agora?
shot(24.1, 27.9, () => {
  const k = mk('caio');
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#2b2745"/><rect x="-300" y="-300" width="840" height="2600" fill="#3a3560"/>`
    + `<g id="left7"><rect x="-200" y="-60" width="400" height="120" rx="20" fill="#e8453c" stroke="#fff" stroke-width="8"/><text y="20" text-anchor="middle" font-family="Luckiest" font-size="52" fill="#fff">ALUGUEL R$ 50</text></g>`
    + `<g id="right7"><rect x="-200" y="-60" width="400" height="120" rx="20" fill="#3b8fe0" stroke="#fff" stroke-width="8"/><text y="20" text-anchor="middle" font-family="Luckiest" font-size="52" fill="#fff">GÁS R$ 110</text></g>`
    + `<g>${k.svg}</g>` + botijao('bot7') + `<g id="q7"><text text-anchor="middle" font-family="Luckiest" font-size="200" fill="#ffd23f" stroke="${OL2}" stroke-width="12" paint-order="stroke">?</text></g>` + pillSvg('p7');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.8, 1.15]]), fx: 540, fy: 1050 }),
    update(lt) {
      $('left7').setAttribute('transform', `translate(270,${560 + Math.sin(lt * 3) * 8}) scale(${backOut((lt - .2) / .3) * .9})`);
      $('right7').setAttribute('transform', `translate(810,${560 + Math.cos(lt * 3) * 8}) scale(${backOut((lt - .5) / .3) * .9})`);
      $('bot7').setAttribute('transform', `translate(840,1300) scale(${backOut((lt - .5) / .3) * .6})`);
      setChar(k.id, { x: 470, y: 1560, scale: 1.05, t: lt, mouth: 'frown', eyes: 'open', brow: .8, sweat: 1, lookX: Math.sin(lt * 3) * 14, armL: 40, armR: 40, seed: 11 });
      $('q7').setAttribute('transform', `translate(540,${360 + Math.sin(lt * 5) * 10}) scale(${backOut((lt - 1.6) / .3)})`);
      showPill('p7', lt, 0, 470, pillY(1560, 1.05) + 20, 50, .85, '#2fae60');
    }
  };
});

// 8. AGORA É COM VOCÊ: curtida = R$ 1, seguidor = R$ 10
shot(27.9, 31.5, () => {
  const k = mk('caio');
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#ffd23f"/><g id="rays8">${Array.from({ length: 14 }, (_, i) => `<path d="M540,960 L${540 + Math.cos(i * .449) * 1800},${960 + Math.sin(i * .449) * 1800} L${540 + Math.cos(i * .449 + .2) * 1800},${960 + Math.sin(i * .449 + .2) * 1800} Z" fill="#ffe680"/>`).join('')}</g>`
    + `<g id="t8" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="14" paint-order="stroke"><text y="0" font-size="96" fill="#fff">AGORA É</text><text y="104" font-size="120" fill="#e8453c">COM VOCÊ</text></g>`
    + `<g id="r8a"><rect x="-420" y="-80" width="840" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-320,0) scale(.9)">${heart}</g><text x="-210" y="22" font-family="Poppins" font-weight="800" font-size="56" fill="${OL2}">1 curtida</text><text x="380" y="24" text-anchor="end" font-family="Luckiest" font-size="72" fill="#2fae60">= R$ 1</text></g>`
    + `<g id="r8b"><rect x="-420" y="-80" width="840" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-320,0) scale(.9)">${plus}</g><text x="-210" y="22" font-family="Poppins" font-weight="800" font-size="56" fill="${OL2}">1 seguidor</text><text x="380" y="24" text-anchor="end" font-family="Luckiest" font-size="72" fill="#2fae60">= R$ 10</text></g>`
    + `<g>${k.svg}</g>`;
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 960 }),
    update(lt) {
      $('rays8').setAttribute('transform', `rotate(${lt * 12},540,960)`);
      $('t8').setAttribute('transform', `translate(540,300) scale(${backOut(lt / .35)})`);
      $('r8a').setAttribute('transform', `translate(540,700) scale(${backOut((lt - .5) / .3)})`);
      $('r8b').setAttribute('transform', `translate(540,900) scale(${backOut((lt - 1.6) / .3)})`);
      setChar(k.id, { x: 540, y: 1600, scale: .95, t: lt, mouth: 'smile', talk: 1, eyes: 'open', armL: 150 + Math.sin(lt * 10) * 10, armR: 20, seed: 12 });
    }
  };
});

// 9. A ou B? (cartões com mini-cenas; picolé derretendo como relógio)
shot(31.5, 40.0, () => {
  const kA = mk('caio'), vA = mk('caio', VALDEMAR), kB = mk('caio'), vB = mk('caio', VALDEMAR);
  const card = (id, letter, col, l1, l2) => `<g id="${id}"><rect x="-470" y="-250" width="940" height="500" rx="40" fill="${col}" stroke="${OL2}" stroke-width="10"/>
    <circle cx="-380" cy="-160" r="66" fill="#fff" stroke="${OL2}" stroke-width="8"/><text x="-380" y="-130" text-anchor="middle" font-family="Luckiest" font-size="96" fill="${col}">${letter}</text>
    <text x="-290" y="-170" font-family="Poppins" font-weight="800" font-size="44" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">${l1}</text>
    <text x="-290" y="-118" font-family="Poppins" font-weight="800" font-size="44" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">${l2}</text></g>`;
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#2b2745"/>`
    + `<g id="ttl9" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="12" paint-order="stroke"><text font-size="86" fill="#ffd23f">COMENTA: A ou B?</text></g>`
    + card('cA', 'A', '#2fae60', 'Paga o aluguel', 'e fica sem gás') + `<g id="sA"><g>${kA.svg}</g><g>${vA.svg}</g>${noteSvg('nA', '50', '#f2b8a0', '#a8492a')}</g>`
    + card('cB', 'B', '#e8453c', 'Sai correndo com os picolés', '…e o Valdemar vai atrás!') + `<g id="sB"><g>${vB.svg}</g><g>${kB.svg}</g>${isopor('isoB')}</g>`
    + `<g id="melt">${picole('pm', '#ff8fb1')}<ellipse id="drip" cx="0" cy="80" rx="20" ry="8" fill="#ff8fb1"/></g>` + `<g id="arrow9"><path d="M-30,0 L30,0 L30,60 L60,60 L0,120 L-60,60 L-30,60 Z" fill="#ffd23f" stroke="${OL2}" stroke-width="7"/></g>`;
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 960 }),
    update(lt) {
      $('ttl9').setAttribute('transform', `translate(540,190) scale(${backOut(lt / .35)})`);
      const pa = backOut((lt - .3) / .35), pb = backOut((lt - 3.2) / .35);
      const blinkA = lt > 6.8 ? 1 + Math.abs(Math.sin(lt * 6)) * .04 : 1, blinkB = lt > 6.8 ? 1 + Math.abs(Math.cos(lt * 6)) * .04 : 1;
      $('cA').setAttribute('transform', `translate(540,600) scale(${pa * blinkA})`);
      $('cB').setAttribute('transform', `translate(540,1190) scale(${pb * blinkB})`);
      // A: Caio entrega o dinheiro pro Valdemar
      $('sA').setAttribute('transform', `translate(540,600) scale(${pa}) translate(-540,-600)`);
      setChar(kA.id, { x: 420, y: 820, scale: .45, t: lt, mouth: 'frown', eyes: 'half', armL: 80, seed: 13 });
      setChar(vA.id, { x: 700, y: 820, scale: .5, t: lt, mouth: 'smug', shades: 1, armR: 70, seed: 14 });
      const nA = $('nA'); nA.setAttribute('display', 'inline'); nA.setAttribute('transform', `translate(${lerp(500, 620, (Math.sin(lt * 2) + 1) / 2)},640) scale(.6)`);
      // B: Caio correndo com o isopor e o Valdemar atrás (loop)
      $('sB').setAttribute('transform', `translate(540,1190) scale(${pb}) translate(-540,-1190)`);
      const rx = 260 + ((lt * 260) % 560);
      setChar(kB.id, { x: rx + 180, y: 1410, scale: .45, t: lt, mouth: 'O', eyes: 'wide', brow: 1, walk: 3.2, lean: 12, armL: 120, sweat: 1, seed: 15 });
      setChar(vB.id, { x: rx - 60, y: 1410, scale: .5, t: lt, mouth: 'shout', shades: 1, brow: -1, mad: 1, walk: 3, lean: 12, armR: 120, seed: 16 });
      $('isoB').setAttribute('transform', `translate(${rx + 250},1260) scale(.45)`);
      // picolé derretendo (relógio) + seta pros comentários
      const melt = clamp(lt / 8);
      $('melt').setAttribute('transform', `translate(920,${1580}) scale(${1.4},${1.4 * (1 - melt * .5)})`);
      $('drip').setAttribute('cy', 80 + melt * 60); $('drip').setAttribute('rx', 20 + melt * 40);
      $('arrow9').setAttribute('transform', `translate(540,${1540 + Math.abs(Math.sin(lt * 4)) * 20}) scale(${backOut((lt - 6.6) / .3)})`);
    }
  };
});
