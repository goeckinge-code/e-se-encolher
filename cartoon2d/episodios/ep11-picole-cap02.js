// Série interativa "O Picolé do Caio" — Capítulo 2: "Guerra de picolé" (42s, estilo 2)
// Abre com o resultado da votação do Cap. 1 (venceu A: pagou o aluguel) + prestação de contas (curtidas/seguidores viram reais).
// Com o dinheiro do público o gás é comprado; no dia seguinte o Bruno abre barraquinha a R$ 2 na frente do Caio. A ou B.
// >>> TROQUE AQUI os números reais do Cap. 1 e renderize de novo (REFAZ=1 ./montar.sh ep11-picole-cap02)
const CURTIDAS = 84, SEGUIDORES = 20;
const FAS = CURTIDAS + SEGUIDORES * 10;          // reais que o público deu
const DEPOIS_GAS = FAS - 110;                    // saldo depois de comprar o botijão
DUR = 42;
LINES = [
  [0.3, 3.0, 'A maioria comentou A. E o Caio pagou o aluguel.'],
  [3.2, 5.8, 'O Seu Valdemar foi embora contando o dinheiro.'],
  [6.0, 9.0, 'Chegou em casa sem gás. A janta foi pão com nada.'],
  [9.2, 13.4, `Mas vocês mandaram ${CURTIDAS} curtidas e ${SEGUIDORES} seguidores: ${FAS} reais!`],
  [13.6, 16.6, 'Gás comprado! Panela no fogo, todo mundo jantou.'],
  [16.8, 19.4, 'No dia seguinte, o Caio voltou pra rua com o isopor.'],
  [19.6, 23.4, 'E deu de cara com o Bruno, vendendo picolé bem na frente dele… a dois reais.'],
  [23.6, 26.6, 'Ninguém mais comprou do Caio.'],
  [26.8, 30.4, 'Dona Zefa: “Ihhh, menino… isso aí é guerra de picolé.”'],
  [30.6, 33.4, 'Cada curtida é um real pro Caio. Cada seguidor, dez.'],
  [33.6, 41.6, 'Comenta: A, o Caio baixa pra um e cinquenta e começa a guerra. B, ele inventa um picolé de sabor maluco… e arrisca tudo.'],
];

const VALDEMAR = { kid: 0, skin: '#e0b08a', shirt: '#4a4a66', sleeveLong: 1, longPants: 1, pants: '#2b2b3d', shorts: '#2b2b3d', shoe: '#1b1730', hair: 'short', hairCol: '#1c1412', mustache: 'fino', pocket: 0 };
const ZEFA = { kid: 0, skin: '#b8774e', shirt: '#f7a6c8', dress: '#f7a6c8', shoe: '#e86fa0', hair: 'curly', hairCol: '#5a3a2a', curlers: 1, pocket: 0 };
const pillY = (y, s, kid = 1) => y - (kid ? 690 : 720) * s;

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

const LIA = { kid: 1, skin: '#9a6440', shirt: '#ff8fb1', dress: '#ff8fb1', shoe: '#e8453c', hair: 'pigtails', hairCol: '#2a1a14', tie: '#ffd23f', pocket: 0 };
const BRUNO = { kid: 1, skin: '#e0a27a', shirt: '#3fae6a', shorts: '#55556e', shoe: '#fff', hair: 'short', hairCol: '#1c1412', pocket: 0, logo: 'B' };
const card = (id, letter, col, l1, l2) => `<g id="${id}"><rect x="-470" y="-250" width="940" height="500" rx="40" fill="${col}" stroke="${OL2}" stroke-width="10"/>
  <circle cx="-380" cy="-160" r="66" fill="#fff" stroke="${OL2}" stroke-width="8"/><text x="-380" y="-130" text-anchor="middle" font-family="Luckiest" font-size="96" fill="${col}">${letter}</text>
  <text x="-290" y="-170" font-family="Poppins" font-weight="800" font-size="44" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">${l1}</text>
  <text x="-290" y="-118" font-family="Poppins" font-weight="800" font-size="44" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">${l2}</text></g>`;
// barraquinha do Bruno
const barraca = id => `<g id="${id}"><rect x="-230" y="-40" width="460" height="230" rx="10" fill="#f5f0e0" stroke="${OL2}" stroke-width="8"/>
  <path d="M-260,-40 L-230,-180 L230,-180 L260,-40 Z" fill="#e8453c" stroke="${OL2}" stroke-width="8"/>${[0, 1, 2, 3].map(i => `<path d="M${-230 + i * 140 + 35},-180 L${-260 + i * 140 + 70},-40 L${-260 + i * 140 + 105},-40 L${-230 + i * 140 + 70},-180 Z" fill="#fff"/>`).join('')}
  <path d="M-260,-40 L-230,-180 L230,-180 L260,-40 Z" fill="none" stroke="${OL2}" stroke-width="8"/>
  <rect x="-170" y="10" width="340" height="120" rx="12" fill="#ffd23f" stroke="${OL2}" stroke-width="7"/><text y="60" text-anchor="middle" font-family="Luckiest" font-size="50" fill="#e8453c">PICOLÉ</text><text y="118" text-anchor="middle" font-family="Luckiest" font-size="56" fill="${OL2}">R$ 2</text></g>`;
const cozinha = (wall, floor) => room2({ wall, floor }) + `${Array.from({ length: 8 }, (_, i) => `<rect x="${-100 + i * 160}" y="700" width="150" height="150" fill="#fff" stroke="#d8d2c0" stroke-width="5"/>`).join('')}`
  + `<rect x="560" y="1000" width="460" height="400" rx="16" fill="#e9e9ef" stroke="${OL2}" stroke-width="9"/><rect x="580" y="960" width="420" height="50" rx="12" fill="#c3c9d6" stroke="${OL2}" stroke-width="7"/>
     ${[680, 900].map(x => `<ellipse cx="${x}" cy="955" rx="70" ry="16" fill="#2b2745"/>`).join('')}<rect x="600" y="1120" width="380" height="220" rx="12" fill="#2b2745" stroke="${OL2}" stroke-width="6"/>`;
const pao = id => `<g id="${id}"><ellipse rx="70" ry="40" fill="#e0a85a" stroke="${OL2}" stroke-width="6"/><path d="M-36,-20 q10,20 0,40 M0,-26 q10,24 0,52 M36,-20 q10,20 0,40" fill="none" stroke="#b07a32" stroke-width="6"/></g>`;
const flame = id => `<g id="${id}">${[0, 1, 2].map(i => `<path d="M${-40 + i * 40},0 q-18,-30 0,-60 q18,30 0,60 Z" fill="${i === 1 ? '#3b8fe0' : '#7fc8f5'}" stroke="${OL2}" stroke-width="4"/>`).join('')}</g>`;
const panela = id => `<g id="${id}"><path d="M-100,-110 L100,-110 L85,0 L-85,0 Z" fill="#8a8fa8" stroke="${OL2}" stroke-width="8"/><rect x="80" y="-90" width="110" height="20" rx="8" fill="${OL2}"/><path class="vap" d="M-40,-130 q-20,-40 0,-80 q20,-40 0,-80 M30,-130 q-20,-40 0,-80 q20,-40 0,-80" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/></g>`;
const SALDO = t => t < 4.6 ? 50 : t < 9.1 ? 0 : t < 13.5 ? Math.round(FAS * clamp((t - 10.6) / 2.2)) : t < 14.6 ? FAS : DEPOIS_GAS;

// 1. gancho: VOCÊS ESCOLHERAM A (B apagado), carimbo VENCEU, título CAP. 2
shot(0, 3.1, () => {
  const k = mk('caio'), v = mk('caio', VALDEMAR);
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#2b2745"/><g id="rays1">${Array.from({ length: 14 }, (_, i) => `<path d="M540,900 L${540 + Math.cos(i * .449) * 1800},${900 + Math.sin(i * .449) * 1800} L${540 + Math.cos(i * .449 + .2) * 1800},${900 + Math.sin(i * .449 + .2) * 1800} Z" fill="#3a3560"/>`).join('')}</g>`
    + titleSvg('ti1', 'CAP. 2', 'VOCÊS ESCOLHERAM')
    + card('cA1', 'A', '#2fae60', 'Pagar o aluguel', 'e ficar sem gás') + `<g id="sA1"><g>${k.svg}</g><g>${v.svg}</g>${noteSvg('nA1', '50', '#f2b8a0', '#a8492a')}</g>`
    + `<g id="cB1">${card('cBx', 'B', '#e8453c', 'Fugir com os picolés', '')}</g>` + `<g transform="translate(830,610) scale(.55)">${stamp('st1', 'VENCEU!', 'A')}</g>`
    + `<g id="votes1" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="10" paint-order="stroke"><text class="va" x="-220" font-size="80" fill="#2fae60">A 68%</text><text class="vb" x="220" font-size="80" fill="#e8453c">B 32%</text></g>`;
  return {
    svg, cam: lt => ({ s: lerp(2.4, 1.0, easeOut(lt / .9)), fx: 540, fy: 820, blur: lt < .7 ? 18 * (1 - lt / .7) : 0 }),
    update(lt) {
      $('rays1').setAttribute('transform', `rotate(${lt * 10},540,900)`);
      showTitle('ti1', lt, .1, 3.1, 540, 220);
      const pa = 1 + (lt > 1.2 ? Math.abs(Math.sin(lt * 6)) * .04 : 0);
      $('cA1').setAttribute('transform', `translate(540,800) scale(${pa})`);
      $('sA1').setAttribute('transform', `translate(540,800) scale(${pa}) translate(-540,-800)`);
      setChar(k.id, { x: 420, y: 1020, scale: .45, t: lt, mouth: 'frown', eyes: 'half', armL: 80, seed: 13 });
      setChar(v.id, { x: 700, y: 1020, scale: .5, t: lt, mouth: 'smug', shades: 1, armR: 70, seed: 14 });
      const n = $('nA1'); n.setAttribute('display', 'inline'); n.setAttribute('transform', `translate(${lerp(500, 620, (Math.sin(lt * 3) + 1) / 2)},840) scale(.6)`);
      $('cB1').setAttribute('transform', `translate(540,1380) scale(.7)`); $('cB1').setAttribute('opacity', lt > 1.2 ? .35 : 1);
      $('votes1').setAttribute('transform', `translate(540,1150) scale(${backOut((lt - .6) / .3)})`);
      showStamp('st1', lt, 1.2, 0, 0, -10);
    }
  };
});

// 2. o Caio entrega os R$ 50 e o Seu Valdemar vai embora contando
shot(3.1, 6.0, () => {
  const k = mk('caio'), v = mk('caio', VALDEMAR);
  const svg = bairro('b2') + `<g>${k.svg}</g><g>${v.svg}</g>` + noteSvg('n2', '50', '#f2b8a0', '#a8492a') + tagSvg('fx2', '-R$ 50', '#e8453c', 90) + pillSvg('p2');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.15], [2.9, 1.0]]), fx: 560, fy: 1150 }),
    update(lt) {
      parallax('b2', 300);
      setChar(k.id, { x: 330, y: 1600, scale: .95, t: lt, mouth: lt > 1.4 ? 'frown' : 'flat', eyes: 'half', armL: lt < 1.4 ? 80 : 20, brow: .5, seed: 1, lookX: 12 });
      const vx = K(lt, [[0, 700], [1.3, 700], [2.9, 1150]]);
      setChar(v.id, { x: vx, y: 1580, scale: 1.1, t: lt, mouth: 'smug', talk: lt > 1.5, shades: 1, armR: lt > 1.0 ? 80 : 15, armL: lt > 1.3 ? 90 : 15, walk: lt > 1.3 ? 1.2 : 0, seed: 2, lookX: -8 });
      const n = $('n2'); n.setAttribute('display', 'inline');
      const nx = lt < 1.0 ? lerp(450, 600, easeOut(lt)) : vx - 90;
      n.setAttribute('transform', `translate(${nx},${lt < 1.0 ? 1220 : 1230 + Math.sin(lt * 12) * 10}) rotate(${lt > 1.3 ? Math.sin(lt * 14) * 12 : -8}) scale(.8)`);
      popTag('fx2', lt, 1.4, 330, 820);
      showPill('p2', lt, 0, 330, pillY(1600, .95) + 20, SALDO(3.1 + lt), .8, SALDO(3.1 + lt) ? '#2fae60' : '#e8453c');
    }
  };
});

// 3. em casa, sem gás: pão com nada
shot(6.0, 9.1, () => {
  const k = mk('caio'), m = mk('mae'), l = mk('caio', LIA);
  const svg = cozinha('#f2e2b0', '#b88a5a') + botijao('bot3', 1)
    + `<rect x="-100" y="1300" width="700" height="40" rx="10" fill="#a8693f" stroke="${OL2}" stroke-width="8"/><rect x="0" y="1340" width="30" height="300" fill="#7a4a2a"/><rect x="480" y="1340" width="30" height="300" fill="#7a4a2a"/>`
    + `<g>${m.svg}</g><g>${k.svg}</g><g>${l.svg}</g>` + pao('pa3') + pao('pb3') + pao('pc3') + tagSvg('fx3', 'PÃO COM NADA', '#fff', 80) + pillSvg('p3');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.1, 1.12]]), fx: 420, fy: 1150 }),
    update(lt) {
      $('bot3').setAttribute('transform', `translate(840,1420) scale(.7) rotate(${Math.sin(lt * 2) * 2})`);
      setChar(m.id, { x: 120, y: 1640, scale: .95, t: lt, mouth: 'flat', eyes: 'half', brow: .4, armR: 60, seed: 3, lookX: 10 });
      setChar(k.id, { x: 330, y: 1650, scale: .85, t: lt, mouth: lt > 1.6 ? 'talk' : 'flat', talk: lt > 1.0 && lt < 2.0, eyes: 'half', armR: 70, seed: 4 });
      setChar(l.id, { x: 520, y: 1660, scale: .65, t: lt, mouth: lt > 1.6 ? 'frown' : 'o', eyes: lt > 1.6 ? 'open' : 'wide', armL: 70, seed: 5, lookX: -10 });
      [['pa3', 200, 1330], ['pb3', 410, 1360], ['pc3', 590, 1440]].forEach(([id, x, y], i) => $(id).setAttribute('transform', `translate(${x},${y - Math.abs(Math.sin(lt * 3 + i)) * 8}) scale(${i === 2 ? .55 : .7})`));
      popTag('fx3', lt, 1.2, 420, 640, 1.8);
      showPill('p3', lt, 0, 330, pillY(1650, .85) + 20, 0, .75, '#e8453c');
    }
  };
});

// 4. prestação de contas: curtidas + seguidores viram reais
shot(9.1, 13.5, () => {
  const k = mk('caio');
  let hs = ''; for (let i = 0; i < 12; i++) hs += heartSvg('h4' + i);
  let cs = ''; for (let i = 0; i < 8; i++) cs += coinSvg('k4' + i);
  const row = (id, icon, l, r) => `<g id="${id}"><rect x="-430" y="-80" width="860" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-330,0) scale(.9)">${icon}</g><text x="-230" y="22" font-family="Poppins" font-weight="800" font-size="54" fill="${OL2}">${l}</text><text x="400" y="24" text-anchor="end" font-family="Luckiest" font-size="68" fill="#2fae60">${r}</text></g>`;
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#ffd23f"/><g id="rays4">${Array.from({ length: 14 }, (_, i) => `<path d="M540,960 L${540 + Math.cos(i * .449) * 1800},${960 + Math.sin(i * .449) * 1800} L${540 + Math.cos(i * .449 + .2) * 1800},${960 + Math.sin(i * .449 + .2) * 1800} Z" fill="#ffe680"/>`).join('')}</g>`
    + `<g id="t4" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="14" paint-order="stroke"><text font-size="96" fill="#fff">VOCÊS MANDARAM</text></g>`
    + row('r4a', heart, `${CURTIDAS} curtidas`, `R$ ${CURTIDAS}`) + row('r4b', plus, `${SEGUIDORES} seguidores`, `R$ ${SEGUIDORES * 10}`)
    + `<g id="tot4"><rect x="-300" y="-80" width="600" height="160" rx="40" fill="#2fae60" stroke="${OL2}" stroke-width="10"/><text y="30" text-anchor="middle" font-family="Luckiest" font-size="96" fill="#fff" stroke="${OL2}" stroke-width="10" paint-order="stroke">= R$ ${FAS}</text></g>`
    + `<g>${k.svg}</g>` + hs + cs + pillSvg('p4');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [4.4, 1.05]]), fx: 540, fy: 960 }),
    update(lt) {
      $('rays4').setAttribute('transform', `rotate(${lt * 12},540,960)`);
      $('t4').setAttribute('transform', `translate(540,260) scale(${backOut(lt / .3)})`);
      $('r4a').setAttribute('transform', `translate(540,470) scale(${backOut((lt - .3) / .3)})`);
      $('r4b').setAttribute('transform', `translate(540,670) scale(${backOut((lt - .9) / .3)})`);
      $('tot4').setAttribute('transform', `translate(540,880) scale(${backOut((lt - 1.6) / .3) * (1 + (lt > 2 ? Math.abs(Math.sin(lt * 5)) * .05 : 0))})`);
      floatHearts('h4', 12, lt, .3, 540, 1300, 700, 1.8);
      for (let i = 0; i < 8; i++) flyCoin('k4' + i, lt, 1.9 + i * .28, i % 2 ? 1000 : 80, 900, 540, pillY(1640, .95) + 20, .55, 0);
      const v = SALDO(9.1 + lt), rich = v >= FAS;
      setChar(k.id, { x: 540, y: 1640, scale: .95, t: lt, mouth: rich ? 'O' : 'smile', eyes: rich ? 'money' : 'wide', hop: rich ? 3 : 0, armL: rich ? 150 : 40, armR: rich ? 150 : 40, seed: 6 });
      showPill('p4', lt, 0, 540, pillY(1640, .95) + 20, v, .85, v ? '#2fae60' : '#e8453c');
    }
  };
});

// 5. gás comprado! chama acende, panela no fogo, família janta (-R$ 110)
shot(13.5, 16.7, () => {
  const k = mk('caio'), m = mk('mae'), l = mk('caio', LIA);
  const svg = cozinha('#f2e2b0', '#b88a5a') + botijao('bot5') + `<g id="cheio5" transform="translate(840,1180) rotate(-10)"><rect x="-120" y="-40" width="240" height="80" rx="10" fill="#2fae60" stroke="#fff" stroke-width="8"/><text y="24" text-anchor="middle" font-family="Luckiest" font-size="60" fill="#fff">CHEIO</text></g>`
    + flame('fl5') + panela('pn5') + `<g>${m.svg}</g><g>${k.svg}</g><g>${l.svg}</g>` + tagSvg('fx5', '-R$ 110', '#e8453c', 90) + metaSvg('m5') + pillSvg('p5');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.12], [3.2, 1.0]]), fx: 540, fy: 1100 }),
    update(lt) {
      $('bot5').setAttribute('transform', `translate(840,1440) scale(${backOut(lt / .3) * .7})`);
      $('cheio5').setAttribute('opacity', lt > .3 ? 1 : 0);
      const on = lt > .8;
      $('fl5').setAttribute('transform', `translate(680,955) scale(${on ? backOut((lt - .8) / .3) : 0},${on ? 1 + Math.sin(lt * 25) * .12 : 0})`);
      $('pn5').setAttribute('transform', 'translate(690,950)'); $('pn5').querySelector('.vap').setAttribute('opacity', lt > 1.4 ? .8 : 0);
      $('pn5').querySelector('.vap').setAttribute('transform', `translate(0,${-((lt * 40) % 40)})`);
      setChar(m.id, { x: 470, y: 1640, scale: .95, t: lt, mouth: 'smile', eyes: lt > 1.4 ? 'happy' : 'open', armL: lt > 1.0 ? 60 + Math.sin(lt * 8) * 15 : 20, seed: 7, lookX: 12 });
      setChar(k.id, { x: 250, y: 1660, scale: .85, t: lt, mouth: 'smile', talk: lt > 1.6, eyes: 'happy', hop: lt > 1.2 ? 2 : 0, armL: 130, seed: 8 });
      setChar(l.id, { x: 80, y: 1670, scale: .65, t: lt, mouth: 'smile', eyes: 'happy', hop: 2.5, armL: 140, armR: 140, seed: 9 });
      popTag('fx5', lt, 1.0, 250, 760);
      showMeta('m5', lt, 0, 540, 240, 110, 1);
      const v = SALDO(13.5 + lt); showPill('p5', lt, 0, 250, pillY(1660, .85) + 20, v, .75, '#2fae60');
    }
  };
});

// 6. no dia seguinte, de volta pra rua (DIA 2)
shot(16.7, 19.6, () => {
  const k = mk('caio');
  const svg = bairro('b6') + `<g>${k.svg}</g>` + isopor('iso6') + `<path id="strap6" fill="none" stroke="${OL2}" stroke-width="10"/>` + pillSvg('p6') + titleSvg('ti6', 'DIA 2', 'DE VOLTA PRA RUA');
  return {
    svg, cam: lt => ({ s: 1.1, fx: 540, fy: 1200 }),
    update(lt) {
      parallax('b6', lt * 280 + 600);
      setChar(k.id, { x: 520, y: 1580, scale: 1.0, t: lt, mouth: 'smile', talk: lt > .4 && lt < 2.4, walk: 1.4, armL: 30, seed: 10 });
      const bob = Math.abs(Math.cos(lt * 1.4 * Math.PI * 2)) * 10;
      $('iso6').setAttribute('transform', `translate(650,${1290 - bob})`);
      $('strap6').setAttribute('d', `M600,${1160 - bob} L650,${1220 - bob}`);
      showPill('p6', lt, 0, 520, pillY(1580, 1) + 20, DEPOIS_GAS, .85, '#2fae60');
      showTitle('ti6', lt, .1, 2.9, 540, 230);
    }
  };
});

// 7. o Bruno montou barraquinha a R$ 2 e a fila é dele
shot(19.6, 23.5, () => {
  const b = mk('caio', BRUNO), buyers = [mk('n1'), mk('cida'), mk('caio', { kid: 1, skin: '#8a5636', shirt: '#f5c531', shorts: '#3b5bb5', shoe: '#e8453c', hair: 'curly', hairCol: '#1c1412', pocket: 0 })];
  let cs = ''; for (let i = 0; i < 6; i++) cs += coinSvg('k7' + i);
  const svg = bairro('b7') + `<g>${b.svg}</g>` + barraca('bar7') + buyers.map(x => `<g>${x.svg}</g>`).join('') + [0, 1, 2].map(i => picole('pc7' + i, ['#ff8fb1', '#7fc8f5', '#9be36b'][i])).join('') + cs + bubbleSvg('bb7', 'Só dois reais!', 470, 54) + tagSvg('fx7', 'R$ 2?!', '#ffd23f', 110);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.25], [1.2, 1.0], [3.9, 1.06]]), fx: 540, fy: 1150 }),
    update(lt) {
      parallax('b7', 1500);
      setChar(b.id, { x: 330, y: 1460, scale: .9, t: lt, mouth: 'smug', talk: lt > .6 && lt < 2.6, eyes: 'happy', armL: 120 + Math.sin(lt * 8) * 20, seed: 11, lookX: 10 });
      $('bar7').setAttribute('transform', 'translate(330,1440)');
      const bx = [700, 860, 1000];
      buyers.forEach((x, i) => setChar(x.id, { x: bx[i] + Math.sin(lt * 2 + i) * 12, y: 1620, scale: i === 2 ? .72 : .8, t: lt + i, mouth: 'smile', eyes: 'happy', armL: 100, seed: 12 + i, lookX: -12 }));
      [0, 1, 2].forEach(i => $('pc7' + i).setAttribute('transform', `translate(${bx[i] - 90},${1150 + (i === 2 ? 90 : 0) + Math.sin(lt * 3 + i) * 6}) scale(.8) rotate(-10)`));
      for (let i = 0; i < 6; i++) flyCoin('k7' + i, lt, .5 + i * .5, bx[i % 3] - 60, 1200, 330, 1380, .45, 150);
      showBubble('bb7', lt, .4, 2.8, 330, 620);
      popTag('fx7', lt, 2.6, 560, 520, 1.3);
    }
  };
});

// 8. o Caio sozinho: ninguém compra
shot(23.5, 26.7, () => {
  const k = mk('caio'), p1 = mk('n2'), p2 = mk('n1');
  const svg = bairro('b8') + `<g>${p1.svg}</g><g>${p2.svg}</g><g>${k.svg}</g>` + isopor('iso8') + tagSvg('fx8', 'R$ 0', '#e8453c', 110) + `<g id="fly8" stroke="${OL2}" stroke-width="5" fill="none"><circle r="10" fill="${OL2}"/><path d="M0,0 q-20,-20 -30,0 M0,0 q20,-20 30,0"/></g>` + pillSvg('p8');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.2, 1.35]]), fx: 520, fy: 1150 }),
    update(lt) {
      parallax('b8', 1300);
      setChar(k.id, { x: 520, y: 1600, scale: 1.0, t: lt, mouth: 'frown', eyes: 'half', brow: .7, armL: 20, armR: 10, sweat: 1, seed: 14, lookX: Math.sin(lt * 2) * 14 });
      $('iso8').setAttribute('transform', 'translate(700,1460) scale(.85)');
      setChar(p1.id, { x: lerp(-150, 1250, clamp(lt / 2.4)), y: 1640, scale: .85, t: lt, walk: 1.5, mouth: 'flat', seed: 15 });
      setChar(p2.id, { x: lerp(1250, -150, clamp((lt - .6) / 2.4)), y: 1660, scale: .9, t: lt, walk: 1.5, flip: 1, mouth: 'flat', seed: 16 });
      $('fly8').setAttribute('transform', `translate(${520 + Math.sin(lt * 4) * 120},${880 + Math.cos(lt * 6) * 40}) scale(1,${Math.abs(Math.sin(lt * 40))})`);
      popTag('fx8', lt, 1.4, 820, 760, 1.6);
      showPill('p8', lt, 0, 520, pillY(1600, 1) + 20, DEPOIS_GAS, .85, '#2fae60');
    }
  };
});

// 9. Dona Zefa: "Ihhh, menino… guerra de picolé."
shot(26.7, 30.5, () => {
  const k = mk('caio'), z = mk('caio', ZEFA), b = mk('caio', BRUNO);
  const svg = bairro('b9', { houses: [[-60, 700, 1050, '#f8d77a', { flat: 1, door: false, winX: 160, winY: 320, winW: 360, winH: 300, flowers: 1, shutter: '#e86f6f' }], [640, 520, 800, '#a8dcc0', { doorX: 160, winX: 60, win2: [300, 60] }]], poles: [-200, 1200], trees: [1100] })
    + `<clipPath id="win9"><rect x="100" y="700" width="360" height="300"/></clipPath><g clip-path="url(#win9)"><rect x="100" y="700" width="360" height="300" fill="#7a6a5a"/><g>${z.svg}</g></g>`
    + `<g>${b.svg}</g><g>${k.svg}</g>` + isopor('iso9') + bubbleSvg('bb9', 'Ihhh, menino…', 440, 54) + bubbleSvg('bc9', 'GUERRA DE PICOLÉ!', 560, 50) + `<g id="vs9"><text text-anchor="middle" font-family="Luckiest" font-size="130" fill="#ffd23f" stroke="${OL2}" stroke-width="14" paint-order="stroke">VS</text></g>`;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.8, 1.1]]), fx: 540, fy: 1050 }),
    update(lt) {
      setChar(z.id, { x: 280, y: 1330, scale: .95, t: lt, mouth: 'O', talk: lt > .2 && lt < 3.4, eyes: 'wide', brow: .8, armL: lt > 1.4 ? 110 : 40, seed: 17, lookX: 12, lookY: 10 });
      setChar(k.id, { x: 380, y: 1640, scale: .9, t: lt, mouth: lt > 2 ? 'flat' : 'O', eyes: 'wide', brow: lt > 2 ? -.8 : .5, mad: lt > 2, seed: 18, lookX: 14 });
      setChar(b.id, { x: 800, y: 1640, scale: .9, t: lt, flip: 1, mouth: 'smug', eyes: 'half', brow: -.8, armL: 30, seed: 19, lookX: -14 });
      $('iso9').setAttribute('transform', 'translate(200,1500) scale(.7)');
      showBubble('bb9', lt, .2, 1.9, 360, 560);
      showBubble('bc9', lt, 1.9, 3.8, 540, 560);
      $('vs9').setAttribute('transform', `translate(590,${1060 + Math.sin(lt * 8) * 6}) scale(${backOut((lt - 2.2) / .3)}) rotate(${Math.sin(lt * 10) * 5})`);
    }
  };
});

// 10. AGORA É COM VOCÊ
shot(30.5, 33.5, () => {
  const k = mk('caio');
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#ffd23f"/><g id="rays10">${Array.from({ length: 14 }, (_, i) => `<path d="M540,960 L${540 + Math.cos(i * .449) * 1800},${960 + Math.sin(i * .449) * 1800} L${540 + Math.cos(i * .449 + .2) * 1800},${960 + Math.sin(i * .449 + .2) * 1800} Z" fill="#ffe680"/>`).join('')}</g>`
    + `<g id="t10" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="14" paint-order="stroke"><text y="0" font-size="96" fill="#fff">AGORA É</text><text y="104" font-size="120" fill="#e8453c">COM VOCÊ</text></g>`
    + `<g id="r10a"><rect x="-420" y="-80" width="840" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-320,0) scale(.9)">${heart}</g><text x="-210" y="22" font-family="Poppins" font-weight="800" font-size="56" fill="${OL2}">1 curtida</text><text x="380" y="24" text-anchor="end" font-family="Luckiest" font-size="72" fill="#2fae60">= R$ 1</text></g>`
    + `<g id="r10b"><rect x="-420" y="-80" width="840" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-320,0) scale(.9)">${plus}</g><text x="-210" y="22" font-family="Poppins" font-weight="800" font-size="56" fill="${OL2}">1 seguidor</text><text x="380" y="24" text-anchor="end" font-family="Luckiest" font-size="72" fill="#2fae60">= R$ 10</text></g>`
    + `<g>${k.svg}</g>`;
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 960 }),
    update(lt) {
      $('rays10').setAttribute('transform', `rotate(${lt * 12},540,960)`);
      $('t10').setAttribute('transform', `translate(540,300) scale(${backOut(lt / .35)})`);
      $('r10a').setAttribute('transform', `translate(540,700) scale(${backOut((lt - .4) / .3)})`);
      $('r10b').setAttribute('transform', `translate(540,900) scale(${backOut((lt - 1.4) / .3)})`);
      setChar(k.id, { x: 540, y: 1600, scale: .95, t: lt, mouth: 'smile', talk: 1, eyes: 'open', armL: 150 + Math.sin(lt * 10) * 10, armR: 20, seed: 20 });
    }
  };
});

// 11. A ou B? A: baixa pra R$ 1,50 (guerra) · B: sabor maluco (arrisca tudo)
shot(33.5, 42.0, () => {
  const kA = mk('caio'), bA = mk('caio', BRUNO), kB = mk('caio');
  const crazy = `<g id="crazy"><rect x="-8" y="10" width="16" height="50" rx="6" fill="#e8c48a" stroke="${OL2}" stroke-width="5"/><rect x="-34" y="-80" width="68" height="100" rx="28" fill="#9be36b" stroke="${OL2}" stroke-width="6"/>
    <rect x="-34" y="-80" width="68" height="34" rx="16" fill="#e8453c"/><rect x="-34" y="-50" width="68" height="20" fill="#ffd23f"/><rect x="-34" y="-30" width="68" height="20" fill="#3b8fe0"/><rect x="-34" y="-80" width="68" height="100" rx="28" fill="none" stroke="${OL2}" stroke-width="6"/>
    <path d="M10,-95 q20,-30 40,-10" fill="none" stroke="#2fae60" stroke-width="8" stroke-linecap="round"/></g>`;
  const priceTag = (id, txt, col) => `<g id="${id}"><rect x="-110" y="-44" width="220" height="88" rx="14" fill="${col}" stroke="${OL2}" stroke-width="6"/><text y="20" text-anchor="middle" font-family="Luckiest" font-size="54" fill="#fff" stroke="${OL2}" stroke-width="6" paint-order="stroke">${txt}</text></g>`;
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#2b2745"/>`
    + `<g id="ttl11" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="12" paint-order="stroke"><text font-size="86" fill="#ffd23f">COMENTA: A ou B?</text></g>`
    + card('cA', 'A', '#2fae60', 'Baixa pra R$ 1,50', 'e começa a guerra') + `<g id="sA"><g>${kA.svg}</g><g>${bA.svg}</g>${priceTag('tA1', 'R$ 1,50', '#2fae60')}${priceTag('tA2', 'R$ 2', '#e8453c')}</g>`
    + card('cB', 'B', '#e8453c', 'Picolé de sabor maluco', '…e arrisca tudo!') + `<g id="sB"><g>${kB.svg}</g>${crazy}<g id="qB"><text text-anchor="middle" font-family="Luckiest" font-size="120" fill="#ffd23f" stroke="${OL2}" stroke-width="10" paint-order="stroke">?</text></g></g>`
    + `<g id="melt">${picole('pm', '#ff8fb1')}<ellipse id="drip" cx="0" cy="80" rx="20" ry="8" fill="#ff8fb1"/></g>` + `<g id="arrow11"><path d="M-30,0 L30,0 L30,60 L60,60 L0,120 L-60,60 L-30,60 Z" fill="#ffd23f" stroke="${OL2}" stroke-width="7"/></g>`;
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 960 }),
    update(lt) {
      $('ttl11').setAttribute('transform', `translate(540,190) scale(${backOut(lt / .35)})`);
      const pa = backOut((lt - .3) / .35), pb = backOut((lt - 3.6) / .35);
      const blinkA = lt > 6.8 ? 1 + Math.abs(Math.sin(lt * 6)) * .04 : 1, blinkB = lt > 6.8 ? 1 + Math.abs(Math.cos(lt * 6)) * .04 : 1;
      $('cA').setAttribute('transform', `translate(540,600) scale(${pa * blinkA})`);
      $('cB').setAttribute('transform', `translate(540,1190) scale(${pb * blinkB})`);
      $('sA').setAttribute('transform', `translate(540,600) scale(${pa}) translate(-540,-600)`);
      setChar(kA.id, { x: 400, y: 820, scale: .45, t: lt, mouth: 'shout', mad: 1, brow: -1, armL: 110 + Math.sin(lt * 9) * 15, seed: 21 });
      setChar(bA.id, { x: 720, y: 820, scale: .45, t: lt, flip: 1, mouth: 'shout', mad: 1, brow: -1, armL: 110 + Math.cos(lt * 9) * 15, seed: 22 });
      $('tA1').setAttribute('transform', `translate(220,${700 + Math.sin(lt * 8) * 8}) scale(.8) rotate(-6)`);
      $('tA2').setAttribute('transform', `translate(880,${700 + Math.cos(lt * 8) * 8}) scale(.8) rotate(6)`);
      $('sB').setAttribute('transform', `translate(540,1190) scale(${pb}) translate(-540,-1190)`);
      setChar(kB.id, { x: 440, y: 1410, scale: .45, t: lt, mouth: 'smile', eyes: 'wide', brow: .6, armR: 120, sweat: 1, seed: 23 });
      $('crazy').setAttribute('transform', `translate(600,${1170 + Math.sin(lt * 4) * 8}) rotate(${Math.sin(lt * 5) * 10}) scale(1.1)`);
      $('qB').setAttribute('transform', `translate(780,${1200 + Math.sin(lt * 5) * 10})`);
      const melt = clamp(lt / 8.5);
      $('melt').setAttribute('transform', `translate(920,1580) scale(1.4,${1.4 * (1 - melt * .5)})`);
      $('drip').setAttribute('cy', 80 + melt * 60); $('drip').setAttribute('rx', 20 + melt * 40);
      $('arrow11').setAttribute('transform', `translate(540,${1540 + Math.abs(Math.sin(lt * 4)) * 20}) scale(${backOut((lt - 6.6) / .3)})`);
    }
  };
});
