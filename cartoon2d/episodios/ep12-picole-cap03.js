// Série interativa "O Picolé do Caio" — Capítulo 3: "O Picolé Maluco" (48s, estilo 2 + motor novo: cotovelo, hold(), andar novo, céu vivo)
// Abre com o resultado (venceu B: picolé de sabor maluco) + prestação de contas do Cap. 2.
// Manga com pimenta vira febre, o isopor é pequeno demais. A: compra freezer velho (R$ 300) · B: vira sócio do Bruno.
// >>> números reais do capítulo anterior (troque e rode REFAZ=1 ./montar.sh ep12-picole-cap03)
const CURTIDAS = 45, SEGUIDORES = 10;
const FAS = CURTIDAS + SEGUIDORES * 10;          // R$ que o público deu
const ANTES = 174;                               // saldo no fim do Cap. 2
const S1 = ANTES + FAS, S2 = S1 - 60, S3 = S2 + 150, FREEZER = 300;
DUR = 48;
LINES = [
  [0.3, 3.0, 'Vocês escolheram B: o picolé maluco!'],
  [3.2, 7.0, `E o capítulo dois deu ${CURTIDAS} curtidas e ${SEGUIDORES} seguidores: mais ${FAS} reais!`],
  [7.2, 10.2, 'O Caio gastou sessenta reais em manga… e pimenta.'],
  [10.4, 13.4, 'A Lia provou primeiro. Saiu fumaça da orelha!'],
  [13.6, 16.4, 'Nasceu o Picolé Maluco. Cinco reais.'],
  [16.6, 20.2, 'O Seu Jair mordeu, ficou vermelho… e gritou: “Quero mais!”'],
  [20.4, 23.8, 'Virou febre! E a barraca do Bruno ficou vazia.'],
  [24.0, 27.0, 'Trinta picolés: cento e cinquenta reais!'],
  [27.2, 30.6, 'Mas o isopor era pequeno. Acabou tudo… e a fila continuou.'],
  [30.8, 34.6, 'Dona Zefa: “Ihhh, menino… tem um freezer velho ali por trezentos reais.”'],
  [34.8, 38.0, 'E o Bruno: “Ou me ensina a receita e a gente vira sócio.”'],
  [38.2, 40.6, 'Cada curtida é um real. Cada seguidor, dez.'],
  [40.8, 47.6, `Comenta: A, o Caio compra o freezer e fica com ${S3 - FREEZER} reais. B, vira sócio do Bruno e divide o lucro.`],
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
const KID2 = { kid: 1, skin: '#8a5636', shirt: '#f5c531', shorts: '#3b5bb5', shoe: '#e8453c', hair: 'curly', hairCol: '#1c1412', pocket: 0 };
const SALDO = t => t < 4.6 ? ANTES : t < 6.4 ? Math.round(lerp(ANTES, S1, (t - 4.6) / 1.8)) : t < 8.6 ? S1 : t < 24.4 ? S2 : t < 26.6 ? S2 + 5 * Math.floor((t - 24.4) / 2.2 * 30) : S3;
const rays = (id, c1, c2) => `<rect x="-300" y="-300" width="1700" height="2600" fill="${c1}"/><g id="${id}">${Array.from({ length: 14 }, (_, i) => `<path d="M540,960 L${540 + Math.cos(i * .449) * 1900},${960 + Math.sin(i * .449) * 1900} L${540 + Math.cos(i * .449 + .2) * 1900},${960 + Math.sin(i * .449 + .2) * 1900} Z" fill="${c2}"/>`).join('')}</g>`;
const card = (id, letter, col, l1, l2) => `<g id="${id}"><rect x="-470" y="-250" width="940" height="500" rx="40" fill="${col}" stroke="${OL2}" stroke-width="10"/>
  <circle cx="-380" cy="-160" r="66" fill="#fff" stroke="${OL2}" stroke-width="8"/><text x="-380" y="-130" text-anchor="middle" font-family="Luckiest" font-size="96" fill="${col}">${letter}</text>
  <text x="-290" y="-170" font-family="Poppins" font-weight="800" font-size="44" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">${l1}</text>
  <text x="-290" y="-118" font-family="Poppins" font-weight="800" font-size="44" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">${l2}</text></g>`;
// picolé maluco (manga com pimenta): origem no meio do palito, onde a mão segura
const maluco = (id, s = 1) => `<g id="${id}" display="none"><g transform="scale(${s})"><rect x="-9" y="-30" width="18" height="56" rx="7" fill="#e8c48a" stroke="${OL2}" stroke-width="5"/>
  <rect x="-34" y="-128" width="68" height="104" rx="28" fill="#ffa62b" stroke="${OL2}" stroke-width="6"/><path d="M-34,-60 Q-14,-48 0,-62 Q16,-76 34,-62 L34,-50 Q34,-24 6,-24 L-6,-24 Q-34,-24 -34,-50 Z" fill="#ff7a1a"/>
  ${[[-16, -104], [12, -90], [-8, -70], [18, -112], [14, -50]].map(([x, y]) => `<path d="M${x - 6},${y} q6,-8 12,0 q-6,8 -12,0 Z" fill="#e8453c" stroke="${OL2}" stroke-width="2"/>`).join('')}
  <rect x="-34" y="-128" width="68" height="104" rx="28" fill="none" stroke="${OL2}" stroke-width="6"/><path d="M-18,-110 l0,40" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>
  <g transform="translate(16,-128) rotate(30)"><path d="M0,0 Q-6,-34 10,-58 Q20,-30 8,0 Z" fill="#e8453c" stroke="${OL2}" stroke-width="4"/><path d="M2,-2 q-4,-10 4,-14" fill="none" stroke="#2fae60" stroke-width="6" stroke-linecap="round"/></g></g></g>`;
// sacola de feira: origem na alça
const sacola = id => `<g id="${id}" display="none"><path d="M-26,0 Q0,-36 26,0" fill="none" stroke="#e9e9ef" stroke-width="9"/><path d="M-26,0 Q0,-36 26,0" fill="none" stroke="${OL2}" stroke-width="3"/>
  <circle cx="-14" cy="16" r="24" fill="#ffa62b" stroke="${OL2}" stroke-width="5"/><circle cx="16" cy="12" r="22" fill="#ffc23c" stroke="${OL2}" stroke-width="5"/><path d="M4,10 q14,-30 30,-26 q-6,20 -30,26 Z" fill="#e8453c" stroke="${OL2}" stroke-width="4"/>
  <path d="M-46,10 L46,10 L38,120 Q0,132 -38,120 Z" fill="rgba(240,240,250,.92)" stroke="${OL2}" stroke-width="6"/><path d="M-30,40 q30,14 60,0" fill="none" stroke="#c9cbd8" stroke-width="5"/></g>`;
// placa nova
const placa = (id, l1, l2) => `<g id="${id}" display="none"><rect x="-6" y="-10" width="12" height="70" fill="#a8613a" stroke="${OL2}" stroke-width="5"/><g transform="translate(0,-90)"><rect x="-120" y="-70" width="240" height="140" rx="14" fill="#fff" stroke="${OL2}" stroke-width="7"/>
  <text y="-12" text-anchor="middle" font-family="Luckiest" font-size="40" fill="#ff7a1a">${l1}</text><text y="46" text-anchor="middle" font-family="Luckiest" font-size="54" fill="#e8453c">${l2}</text></g></g>`;
const isoporM = id => isopor(id).replace('>PICOLÉ<', '>MALUCO<').replace('>R$ 3<', '>R$ 5<');
const isoporAberto = id => `<g id="${id}"><rect x="-150" y="-110" width="300" height="220" rx="20" fill="#3b8fe0" stroke="${OL2}" stroke-width="9"/><rect x="-120" y="-90" width="240" height="60" rx="10" fill="#cfe8fa" stroke="${OL2}" stroke-width="6"/>
  <path d="M-160,-110 L160,-110 L190,-300 L-130,-300 Z" fill="#fff" stroke="${OL2}" stroke-width="8"/><rect x="-80" y="-10" width="160" height="90" rx="10" fill="#fff" stroke="${OL2}" stroke-width="6"/><text y="34" text-anchor="middle" font-family="Luckiest" font-size="38" fill="#ff7a1a">MALUCO</text><text y="72" text-anchor="middle" font-family="Luckiest" font-size="34" fill="${OL2}">R$ 5</text></g>`;
const freezer = id => `<g id="${id}"><rect x="-210" y="-260" width="420" height="260" rx="20" fill="#f2f2f0" stroke="${OL2}" stroke-width="9"/><rect x="-220" y="-300" width="440" height="60" rx="16" fill="#e4e4e8" stroke="${OL2}" stroke-width="8"/>
  <rect x="-40" y="-252" width="80" height="18" rx="8" fill="#a9b0bf" stroke="${OL2}" stroke-width="5"/>${[[-160, -180, 30], [120, -60, 22], [150, -200, 16], [-120, -40, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c98a52" opacity=".75"/>`).join('')}
  <rect x="-180" y="-12" width="40" height="20" fill="${OL2}"/><rect x="140" y="-12" width="40" height="20" fill="${OL2}"/>
  <g transform="translate(90,-150) rotate(8)"><rect x="-110" y="-60" width="220" height="120" rx="10" fill="#ffd23f" stroke="${OL2}" stroke-width="6"/><text y="-8" text-anchor="middle" font-family="Luckiest" font-size="32" fill="${OL2}">VENDE-SE</text><text y="42" text-anchor="middle" font-family="Luckiest" font-size="50" fill="#e8453c">R$ ${FREEZER}</text></g></g>`;
const fly = id => `<g id="${id}"><circle r="9" fill="${OL2}"/><ellipse class="wg" cx="0" cy="-12" rx="14" ry="7" fill="rgba(255,255,255,.8)" stroke="${OL2}" stroke-width="3"/></g>`;
const puffs = (id, n = 4) => `<g id="${id}">${Array.from({ length: n }, () => `<circle class="pf" r="18" fill="#eeeef4" stroke="${OL2}" stroke-width="4"/>`).join('')}</g>`;
// fumaça saindo das orelhas a partir de (x,y)
function smoke(id, lt, t0, x, y, s = 1) {
  $(id).querySelectorAll('.pf').forEach((c, i) => {
    const p = ((lt - t0) * 1.4 + i / 4) % 1, on = lt > t0;
    c.setAttribute('display', on ? 'inline' : 'none');
    c.setAttribute('cx', x + (i % 2 ? 1 : -1) * (14 + p * 50) * s); c.setAttribute('cy', y - p * 140 * s); c.setAttribute('r', (12 + p * 26) * s); c.setAttribute('opacity', 1 - p);
  });
}
// cabeça de um personagem (para fumaça, balão, close)
const headXY = (c, x, y, s) => [x, y + C[c.id].hy * s];
const ear = (c, s) => C[c.id].R * s;


// 1. gancho: VENCEU B (picolé maluco)
shot(0, 3.2, () => {
  const k = mk('caio');
  const svg = rays('r1', '#2b2745', '#3a3560') + titleSvg('ti1', 'CAP. 3', 'VOCÊS ESCOLHERAM')
    + card('cB1', 'B', '#e8453c', 'Picolé de', 'sabor maluco!') + `<g id="sB1"><g>${k.svg}</g>${maluco('m1', 1)}<g id="q1"><text text-anchor="middle" font-family="Luckiest" font-size="110" fill="#ffd23f" stroke="${OL2}" stroke-width="10" paint-order="stroke">?!</text></g></g>`
    + `<g id="cA1">${card('cAx', 'A', '#2fae60', 'Guerra de preço', '')}</g>` + `<g transform="translate(800,610) scale(.6)">${stamp('st1', 'VENCEU!', 'B')}</g>` + sparkle(0, 0, 0).replace(/^/, '');
  return {
    svg, cam: lt => ({ s: lerp(2.4, 1.0, easeOut(lt / .9)), fx: 540, fy: 820, blur: lt < .7 ? 18 * (1 - lt / .7) : 0 }),
    update(lt) {
      $('r1').setAttribute('transform', `rotate(${lt * 10},540,960)`);
      showTitle('ti1', lt, .1, 3.2, 540, 220);
      const pb = 1 + (lt > 1.2 ? Math.abs(Math.sin(lt * 6)) * .04 : 0);
      $('cB1').setAttribute('transform', `translate(540,800) scale(${pb})`);
      $('sB1').setAttribute('transform', `translate(540,800) scale(${pb}) translate(-540,-800)`);
      setChar(k.id, { x: 470, y: 1020, scale: .45, t: lt, mouth: 'smile', eyes: 'wide', brow: .6, armL: 40, elbowL: K(lt, [[0, 20], [.8, 120]]), hop: 2, seed: 1 });
      hold('m1', k.id, 'L', { s: 1.7 });
      $('q1').setAttribute('transform', `translate(760,${880 + Math.sin(lt * 6) * 8}) scale(${backOut((lt - .5) / .3)})`);
      $('cA1').setAttribute('transform', 'translate(540,1360) scale(.7)'); $('cA1').setAttribute('opacity', lt > 1.2 ? .35 : 1);
      showStamp('st1', lt, 1.2, 0, 0, -10);
    }
  };
});

// 2. prestação de contas do Cap. 2
shot(3.2, 7.2, () => {
  const k = mk('caio');
  let hs = ''; for (let i = 0; i < 12; i++) hs += heartSvg('h2' + i);
  let cs = ''; for (let i = 0; i < 8; i++) cs += coinSvg('k2' + i);
  const row = (id, icon, l, r) => `<g id="${id}"><rect x="-430" y="-80" width="860" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-330,0) scale(.9)">${icon}</g><text x="-230" y="22" font-family="Poppins" font-weight="800" font-size="54" fill="${OL2}">${l}</text><text x="400" y="24" text-anchor="end" font-family="Luckiest" font-size="68" fill="#2fae60">${r}</text></g>`;
  const svg = rays('r2', '#ffd23f', '#ffe680')
    + `<g id="t2" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="14" paint-order="stroke"><text font-size="96" fill="#fff">VOCÊS MANDARAM</text></g>`
    + row('r2a', heart, `${CURTIDAS} curtidas`, `R$ ${CURTIDAS}`) + row('r2b', plus, `${SEGUIDORES} seguidores`, `R$ ${SEGUIDORES * 10}`)
    + `<g id="tot2"><rect x="-300" y="-80" width="600" height="160" rx="40" fill="#2fae60" stroke="${OL2}" stroke-width="10"/><text y="30" text-anchor="middle" font-family="Luckiest" font-size="96" fill="#fff" stroke="${OL2}" stroke-width="10" paint-order="stroke">+ R$ ${FAS}</text></g>`
    + `<g>${k.svg}</g>` + hs + cs + pillSvg('p2');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [4, 1.06]]), fx: 540, fy: 1000 }),
    update(lt) {
      $('r2').setAttribute('transform', `rotate(${lt * 12},540,960)`);
      $('t2').setAttribute('transform', `translate(540,260) scale(${backOut(lt / .3)})`);
      $('r2a').setAttribute('transform', `translate(540,470) scale(${backOut((lt - .3) / .3)})`);
      $('r2b').setAttribute('transform', `translate(540,670) scale(${backOut((lt - .9) / .3)})`);
      $('tot2').setAttribute('transform', `translate(540,880) scale(${backOut((lt - 1.3) / .3) * (1 + (lt > 1.7 ? Math.abs(Math.sin(lt * 5)) * .05 : 0))})`);
      floatHearts('h2', 12, lt, .3, 540, 1300, 700, 1.8);
      for (let i = 0; i < 8; i++) flyCoin('k2' + i, lt, 1.4 + i * .22, i % 2 ? 1000 : 80, 900, 540, pillY(1640, .95) + 20, .55, 0);
      const v = SALDO(3.2 + lt), rich = v >= S1;
      setChar(k.id, { x: 540, y: 1640, scale: .95, t: lt, mouth: rich ? 'O' : 'smile', eyes: rich ? 'money' : 'wide', hop: rich ? 3 : 0,
        armL: K(lt, [[0, 30], [3.1, 30], [3.4, 150]]), armR: K(lt, [[0, 30], [3.1, 30], [3.4, 150]]), elbowL: K(lt, [[0, 20], [3.1, 20], [3.4, -10]]), elbowR: K(lt, [[0, 20], [3.1, 20], [3.4, -10]]), seed: 2 });
      showPill('p2', lt, 0, 540, pillY(1640, .95) + 20, v, .85, '#2fae60');
    }
  };
});

// 3. a feira: R$ 60 em manga… e pimenta (andando com a sacola)
shot(7.2, 10.3, () => {
  const k = mk('caio'), f = mk('caio', { ...KID2, kid: 0, skin: '#c98b62', shirt: '#f4f4f0', shorts: '#3b5bb5', hair: 'bald', mustache: 1 });
  const feira = `<g id="fe3"><g>${f.svg}</g><rect x="-260" y="-200" width="520" height="40" fill="#a8613a" stroke="${OL2}" stroke-width="7"/><rect x="-280" y="-220" width="560" height="200" fill="#fff" opacity="0"/>
    <path d="M-300,-560 L300,-560 L270,-440 L-270,-440 Z" fill="#3fae6a" stroke="${OL2}" stroke-width="7"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${-270 + i * 120},-440 q60,40 120,0" fill="#fff" stroke="${OL2}" stroke-width="5"/>`).join('')}
    <rect x="-250" y="-440" width="14" height="440" fill="#a8613a" stroke="${OL2}" stroke-width="5"/><rect x="236" y="-440" width="14" height="440" fill="#a8613a" stroke="${OL2}" stroke-width="5"/>
    <rect x="-270" y="-170" width="540" height="170" fill="#c98a52" stroke="${OL2}" stroke-width="7"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${-220 + (i % 5) * 50}" cy="${-190 - Math.floor(i / 5) * 34}" r="26" fill="${i % 2 ? '#ffc23c' : '#ffa62b'}" stroke="${OL2}" stroke-width="5"/>`).join('')}
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${50 + i * 30},-180 q10,-40 24,-50 q4,30 -10,52 Z" fill="#e8453c" stroke="${OL2}" stroke-width="4"/>`).join('')}
    <g transform="translate(0,-90)"><rect x="-120" y="-36" width="240" height="72" rx="10" fill="#fff" stroke="${OL2}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Luckiest" font-size="40" fill="#2f8a4e">FEIRA</text></g></g>`;
  const svg = bairro('b3') + feira + `<g>${k.svg}</g>` + sacola('sc3') + tagSvg('fx3', '-R$ 60', '#e8453c', 96) + pillSvg('p3');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.2], [3.1, 1.05]]), fx: 520, fy: 1180 }),
    update(lt) {
      const cam = Math.max(0, lt - .6) * 300;
      parallax('b3', cam + 200);
      $('fe3').setAttribute('transform', `translate(${820 - cam},1440)`);
      setChar(f.id, { x: 0, y: 0, scale: .85, t: lt, mouth: 'smile', talk: lt < 1, eyes: 'happy', armL: 50, seed: 3 });
      const walking = lt > .6;
      setChar(k.id, { x: 480, y: 1600, scale: 1.0, t: lt, mouth: lt > 1.3 && lt < 2.3 ? 'O' : 'smile', talk: lt > 2.3, eyes: lt > 1.3 && lt < 2.3 ? 'wide' : 'open', walk: walking ? 1.5 : 0, armL: 18, elbowL: 6, swingL: .25, seed: 4, lookX: walking ? 0 : 12 });
      hold('sc3', k.id, 'L', { dy: -4 });
      popTag('fx3', lt, 1.3, 480, 780, 1.4);
      showPill('p3', lt, 0, 480, pillY(1600, 1) + 20, SALDO(7.2 + lt), .85, '#2fae60');
    }
  };
});

// 4. a Lia prova primeiro: vermelha e fumaça da orelha
shot(10.3, 13.6, () => {
  const k = mk('caio'), l = mk('caio', LIA);
  const svg = cozinha2() + `<g>${k.svg}</g><g>${l.svg}</g>` + maluco('m4', 1) + maluco('m4b', 1) + puffs('sm4a') + puffs('sm4b') + tagSvg('fx4', 'AAAAH!', '#e8453c', 110)
    + `<g id="fire4"><path d="M0,0 q-30,-40 -10,-90 q10,30 30,20 q-10,-40 20,-70 q20,60 10,140 Z" fill="#ff7a1a" stroke="${OL2}" stroke-width="5"/></g>`;
  return {
    svg, cam: lt => lt < 1.3 ? { s: K(lt, [[0, 1.05], [1.3, 1.15]]), fx: 600, fy: 1200 } : { s: K(lt, [[1.3, 1.6], [3.3, 1.75]]), fx: 700, fy: 1150 },
    update(lt) {
      const hot = lt > 1.2;
      setChar(k.id, { x: 300, y: 1660, scale: .95, t: lt, mouth: hot ? 'smile' : 'smug', talk: hot, eyes: hot ? 'happy' : 'open', armR: 30, armL: 30, elbowL: 40, hop: hot ? 2 : 0, lean: hot ? -6 : 0, seed: 5, lookX: 12 });
      hold('m4b', k.id, 'L', { s: .9 });
      const bite = K(lt, [[0, 20], [.7, 20], [1.0, 125], [1.3, 125], [1.6, 60]]);
      setChar(l.id, { x: 720, y: 1660, scale: .8, t: lt, mouth: lt > .95 && lt < 1.2 ? 'puff' : hot ? 'O' : 'smile', eyes: hot ? 'wide' : 'happy', brow: hot ? 1 : 0, red: hot ? Math.min(1, (lt - 1.2) * 3) : 0, sweat: hot,
        armR: hot ? 140 + Math.sin(lt * 14) * 12 : 18, elbowR: hot ? 10 : 10, armL: 22, elbowL: bite, hop: hot ? 5 : 0, seed: 6, lookX: -8 });
      hold('m4', l.id, 'L', { s: .8, follow: 0 });
      const [hx, hy] = headXY(l, 720, 1660, .8), e = ear(l, .8);
      smoke('sm4a', lt, 1.3, hx - e - 10, hy - 20, .9); smoke('sm4b', lt, 1.4, hx + e + 10, hy - 20, .9);
      $('fire4').setAttribute('transform', `translate(${hx},${hy + 120}) scale(${hot ? .9 + Math.sin(lt * 20) * .1 : 0})`);
      popTag('fx4', lt, 1.4, 720, 640, 1.8);
    }
  };
});

// 5. nasce o PICOLÉ MALUCO (R$ 5)
shot(13.6, 16.6, () => {
  const k = mk('caio');
  let sp = ''; for (let i = 0; i < 6; i++) sp += `<g id="sp5${i}">${sparkle(0, 0, 1)}</g>`;
  const svg = rays('r5', '#ff7a1a', '#ffa62b') + `<g id="big5">${maluco('m5', 3.2).replace('display="none"', '')}</g>` + sp
    + `<g id="ban5"><rect x="-420" y="-80" width="840" height="160" rx="30" fill="#fff" stroke="${OL2}" stroke-width="10"/><text y="0" text-anchor="middle" font-family="Luckiest" font-size="78" fill="#e8453c">PICOLÉ MALUCO</text><text y="58" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="38" fill="${OL2}">manga com pimenta</text></g>`
    + `<g>${k.svg}</g>` + placa('pl5', 'NOVO!', 'R$ 5');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.15], [3, 1.0]]), fx: 540, fy: 900 }),
    update(lt) {
      $('r5').setAttribute('transform', `rotate(${lt * 14},540,960)`);
      $('big5').setAttribute('transform', `translate(540,${720 + Math.sin(lt * 3) * 14}) rotate(${Math.sin(lt * 2.4) * 8}) scale(${backOut(lt / .4)})`);
      for (let i = 0; i < 6; i++) { const a = i * 1.05 + lt * 1.2, p = (lt * 1.5 + i / 6) % 1; $('sp5' + i).setAttribute('transform', `translate(${540 + Math.cos(a) * 330},${560 + Math.sin(a) * 260}) scale(${Math.sin(p * Math.PI) * 1.4})`); }
      $('ban5').setAttribute('transform', `translate(540,1040) scale(${backOut((lt - .5) / .3)}) rotate(${Math.sin(lt * 4) * 2})`);
      setChar(k.id, { x: 540, y: 1640, scale: .85, t: lt, mouth: 'smug', talk: lt > 1.2, eyes: 'open', brow: -.3, armR: 50, elbowR: K(lt, [[0, 10], [.8, 70]]), armL: 25, elbowL: 120, seed: 7 });
      hold('pl5', k.id, 'R', { s: .85 });
    }
  };
});

// 6. o Seu Jair morde, fica vermelho… "QUERO MAIS!"
shot(16.6, 20.4, () => {
  const k = mk('caio'), j = mk('jair');
  const svg = bairro('b6') + `<g>${k.svg}</g>` + isoporM('iso6') + `<g>${j.svg}</g>` + maluco('m6', 1) + puffs('sm6a') + puffs('sm6b') + bubbleSvg('bb6', 'QUERO MAIS!', 460, 60) + pillSvg('p6');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [1.1, 1.0], [1.5, 1.7], [2.4, 1.75], [2.8, 1.15]]), fx: K(lt, [[0, 600], [1.1, 600], [1.5, 690]]), fy: K(lt, [[0, 1150], [1.1, 1150], [1.5, 900], [2.4, 900], [2.8, 1050]]) }),
    update(lt) {
      parallax('b6', 700);
      setChar(k.id, { x: 260, y: 1620, scale: .9, t: lt, mouth: lt > 2.4 ? 'smile' : 'flat', eyes: lt > 2.4 ? 'money' : 'open', brow: .4, armL: 30, armR: 15, hop: lt > 2.4 ? 3 : 0, seed: 8, lookX: 12 });
      $('iso6').setAttribute('transform', 'translate(420,1520) scale(.8)');
      const hot = lt > 1.4, more = lt > 2.4;
      setChar(j.id, { x: 700, y: 1620, scale: 1.0, t: lt, mouth: more ? 'shout' : hot ? 'O' : lt > .9 ? 'puff' : 'smile', talk: more, eyes: hot ? 'wide' : 'open', brow: hot ? 1 : 0, red: hot ? Math.min(1, (lt - 1.4) * 2.5) : 0, sweat: hot,
        armR: more ? 150 + Math.sin(lt * 12) * 10 : 24, elbowR: more ? 0 : K(lt, [[0, 20], [.6, 20], [.9, 125], [1.3, 125], [1.6, 40]]), armL: more ? 150 + Math.cos(lt * 12) * 10 : 20, elbowL: more ? 0 : 20, hop: more ? 4 : 0, seed: 9, lookX: -6 });
      hold('m6', j.id, 'R', { s: .9 });
      const [hx, hy] = headXY(j, 700, 1620, 1), e = ear(j, 1);
      smoke('sm6a', lt, 1.5, hx - e - 10, hy - 10, 1); smoke('sm6b', lt, 1.6, hx + e + 10, hy - 10, 1);
      showBubble('bb6', lt, 2.4, 3.8, 700, 560);
      showPill('p6', lt, 0, 260, pillY(1620, .9) + 20, S2, .75, '#2fae60');
    }
  };
});

// 7. virou febre: fila no Caio, barraca do Bruno vazia (câmera passeia)
shot(20.4, 24.0, () => {
  const k = mk('caio'), b = mk('caio', BRUNO), q = [mk('n1'), mk('caio', KID2), mk('cida'), mk('n2'), mk('caio', { ...KID2, shirt: '#7fc8f5', hair: 'short', skin: '#e0a27a' }), mk('jair')];
  const barraca = `<g id="bar7"><rect x="-230" y="-40" width="460" height="230" rx="10" fill="#f5f0e0" stroke="${OL2}" stroke-width="8"/>
    <path d="M-260,-40 L-230,-180 L230,-180 L260,-40 Z" fill="#e8453c" stroke="${OL2}" stroke-width="8"/>${[0, 1, 2, 3].map(i => `<path d="M${-230 + i * 140 + 35},-180 L${-260 + i * 140 + 70},-40 L${-260 + i * 140 + 105},-40 L${-230 + i * 140 + 70},-180 Z" fill="#fff"/>`).join('')}
    <path d="M-260,-40 L-230,-180 L230,-180 L260,-40 Z" fill="none" stroke="${OL2}" stroke-width="8"/><rect x="-170" y="10" width="340" height="120" rx="12" fill="#ffd23f" stroke="${OL2}" stroke-width="7"/><text y="60" text-anchor="middle" font-family="Luckiest" font-size="50" fill="#e8453c">PICOLÉ</text><text y="118" text-anchor="middle" font-family="Luckiest" font-size="56" fill="${OL2}">R$ 2</text></g>`;
  const svg = bairro('b7') + `<g id="w7"><g>${b.svg}</g>${barraca}${q.map(x => `<g>${x.svg}</g>`).join('')}<g>${k.svg}</g>${isoporM('iso7')}${fly('fl7')}${tagSvg('fx7', 'FILA!', '#ffd23f', 110)}${tagSvg('fx7b', 'ZERO…', '#fff', 90)}</g>`;
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 1100 }),
    update(lt) {
      const cam = K(lt, [[0, 0], [.6, 0], [2.6, 1050]]);
      parallax('b7', cam + 900); $('w7').setAttribute('transform', `translate(${-cam},0)`);
      setChar(k.id, { x: 220, y: 1620, scale: .9, t: lt, mouth: 'smile', talk: 1, eyes: 'happy', armL: 60 + Math.abs(Math.sin(lt * 5)) * 30, elbowL: 50, seed: 10, lookX: 12 });
      $('iso7').setAttribute('transform', 'translate(380,1500) scale(.75)');
      q.forEach((x, i) => setChar(x.id, { x: 540 + i * 150 + Math.sin(lt * 2 + i) * 6, y: 1640 + (i % 2) * 20, scale: x === q[1] || x === q[4] ? .7 : .8, t: lt + i, mouth: i % 3 ? 'smile' : 'talk', talk: i % 2, eyes: 'happy', armL: 15 + (i % 3) * 10, elbowL: 20 + (i % 2) * 60, tilt: Math.sin(lt * 1.5 + i) * 4, seed: 11 + i, lookX: -12 }));
      setChar(b.id, { x: 1700, y: 1460, scale: .85, t: lt, mouth: 'frown', eyes: 'half', brow: .5, armL: 70, elbowL: 150, tilt: 10, seed: 18, lookX: -14 });
      $('bar7').setAttribute('transform', 'translate(1700,1440)');
      $('fl7').setAttribute('transform', `translate(${1700 + Math.sin(lt * 4) * 110},${1060 + Math.cos(lt * 7) * 40})`); $('fl7').querySelector('.wg').setAttribute('transform', `scale(1,${Math.abs(Math.sin(lt * 50))})`);
      popTag('fx7', lt, .2, 700, 700, 1.3);
      popTag('fx7b', lt, 2.5, 1700, 820, 1.1);
    }
  };
});

// 8. trinta picolés: +R$ 150 (vende de mão em mão)
shot(24.0, 27.2, () => {
  const k = mk('caio'), c = mk('cida'), c2 = mk('caio', KID2);
  let cs = ''; for (let i = 0; i < 10; i++) cs += coinSvg('k8' + i);
  const svg = bairro('b8') + `<g>${c2.svg}</g><g>${k.svg}</g><g>${c.svg}</g>` + isoporM('iso8') + maluco('m8', 1) + maluco('m8b', 1) + cs + bigNum('cnt8', '1', 170, '#ffd23f') + tagSvg('fx8', '+R$ 150', '#2fae60', 100) + pillSvg('p8');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.1], [3.2, 1.2]]), fx: 560, fy: 1200 }),
    update(lt) {
      parallax('b8', 1000 + lt * 20);
      const cyc = (lt * 2) % 1;      // a cada meio segundo, um picolé passa
      setChar(k.id, { x: 380, y: 1620, scale: .95, t: lt, mouth: 'smile', talk: 1, eyes: SALDO(24 + lt) >= S3 ? 'money' : 'happy', armL: K(cyc, [[0, 20], [.45, 75], [.7, 75], [1, 20]]), elbowL: K(cyc, [[0, 60], [.45, 5], [1, 60]]), armR: 20, seed: 20, lookX: 12, hop: lt > 2.7 ? 3 : 0 });
      hold('m8', k.id, 'L', { s: .85, rot: 10 });
      $('m8').setAttribute('display', cyc < .7 ? 'inline' : 'none');
      setChar(c.id, { x: 800, y: 1630, scale: .9, t: lt, flip: 1, mouth: 'smile', eyes: 'happy', armL: K(cyc, [[0, 20], [.5, 70], [.7, 70], [1, 25]]), elbowL: K(cyc, [[0, 40], [.5, 5], [1, 100]]), seed: 21, lookX: -10 });
      hold('m8b', c.id, 'L', { s: .8 }); $('m8b').setAttribute('display', cyc >= .7 ? 'inline' : 'none');
      setChar(c2.id, { x: 980, y: 1650, scale: .72, t: lt, mouth: 'smile', eyes: 'happy', armL: 120 + Math.sin(lt * 9) * 20, elbowL: 10, hop: 3, seed: 22, lookX: -12 });
      $('iso8').setAttribute('transform', 'translate(200,1500) scale(.75)');
      for (let i = 0; i < 10; i++) flyCoin('k8' + i, lt, .3 + i * .22, 780, 1250, 380, pillY(1620, .95) + 20, .4, 140);
      const v = SALDO(24 + lt), n = Math.round((v - S2) / 5);
      if (n > 0) showPop('cnt8', lt, .3, 780, 700, 1, n >= 30 ? '30!' : String(n)); else showPop('cnt8', lt, 99, 0, 0);
      popTag('fx8', lt, 2.6, 380, 840, 1.4);
      showPill('p8', lt, 0, 380, pillY(1620, .95) + 20, v, .85, '#2fae60');
    }
  };
});

// 9. o isopor é pequeno: acabou tudo… e a fila continua
shot(27.2, 30.8, () => {
  const k = mk('caio'), q = [mk('n1'), mk('caio', KID2), mk('cida'), mk('n2')];
  const svg = bairro('b9') + q.map(x => `<g>${x.svg}</g>`).join('') + `<g>${k.svg}</g>` + isoporAberto('iso9') + fly('fl9') + tagSvg('fx9', 'ACABOU!', '#e8453c', 120) + bubbleSvg('bb9', 'Ahhh…', 300, 54) + pillSvg('p9');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.5], [1.2, 1.5], [2.2, 1.0]]), fx: K(lt, [[0, 380], [1.2, 380], [2.2, 540]]), fy: K(lt, [[0, 1250], [1.2, 1250], [2.2, 1100]]) }),
    update(lt) {
      parallax('b9', 1400);
      setChar(k.id, { x: 330, y: 1620, scale: .95, t: lt, mouth: lt > .8 ? 'O' : 'flat', eyes: 'wide', brow: 1, sweat: lt > .8, lean: K(lt, [[0, 14], [.8, 14], [1.1, 0]]), armL: 40, elbowL: 30, armR: 30, seed: 23, lookY: lt < .9 ? 14 : 0, lookX: lt < .9 ? 10 : 0 });
      $('iso9').setAttribute('transform', 'translate(560,1500) scale(.7)');
      const fp = clamp((lt - .5) / 2);
      $('fl9').setAttribute('transform', `translate(${560 + Math.sin(lt * 8) * 40 + fp * 200},${1360 - fp * 500})`); $('fl9').querySelector('.wg').setAttribute('transform', `scale(1,${Math.abs(Math.sin(lt * 50))})`);
      q.forEach((x, i) => setChar(x.id, { x: 700 + i * 130, y: 1640 + (i % 2) * 16, scale: i === 1 ? .7 : .8, t: lt + i, mouth: lt > 1.4 ? 'frown' : 'smile', eyes: lt > 1.4 ? 'half' : 'open', armL: lt > 1.6 && i === 2 ? 60 : 15, elbowL: lt > 1.6 && i === 2 ? 130 : 20, seed: 24 + i, lookX: -12 }));
      popTag('fx9', lt, .9, 540, 760, 1.6);
      showBubble('bb9', lt, 2.0, 3.6, 860, 1010);
      showPill('p9', lt, 0, 330, pillY(1620, .95) + 20, S3, .85, '#2fae60');
    }
  };
});

// 10. Dona Zefa: freezer velho por R$ 300
shot(30.8, 34.8, () => {
  const k = mk('caio'), z = mk('caio', ZEFA);
  const svg = bairro('b10', { houses: [[-60, 700, 1050, '#f8d77a', { flat: 1, door: false, winX: 160, winY: 320, winW: 360, winH: 300, flowers: 1, shutter: '#e86f6f' }], [640, 520, 800, '#a8dcc0', { doorX: 160, winX: 60, win2: [300, 60] }]], poles: [-200, 1200], trees: [1100] })
    + `<clipPath id="win10"><rect x="100" y="700" width="360" height="300"/></clipPath><g clip-path="url(#win10)"><rect x="100" y="700" width="360" height="300" fill="#7a6a5a"/><g>${z.svg}</g></g>`
    + freezer('fz10') + `<g>${k.svg}</g>` + bubbleSvg('bb10', 'Ihhh, menino…', 440, 54) + bubbleSvg('bc10', 'Freezer por R$ 300!', 560, 48) + pillSvg('p10');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [2, 1.0], [3.9, 1.15]]), fx: K(lt, [[0, 520], [2, 520], [3.9, 700]]), fy: 1150 }),
    update(lt) {
      setChar(z.id, { x: 280, y: 1330, scale: .95, t: lt, mouth: 'O', talk: lt > .2 && lt < 3.6, eyes: 'wide', brow: .8, armL: lt > 1.6 ? 100 : 40, elbowL: lt > 1.6 ? 0 : 20, seed: 30, lookX: 12, lookY: 10 });
      $('fz10').setAttribute('transform', `translate(820,1500) scale(${backOut((lt - 1.6) / .35) * .85})`);
      setChar(k.id, { x: 470, y: 1640, scale: .9, t: lt, mouth: lt > 2.2 ? 'O' : 'smile', eyes: lt > 2.2 ? 'wide' : 'open', brow: lt > 2.2 ? 1 : 0, armL: lt > 2.4 ? 40 : 15, elbowL: lt > 2.4 ? 120 : 20, seed: 31, lookX: lt > 1.8 ? 14 : -10, lookY: lt > 1.8 ? 6 : -12 });
      showBubble('bb10', lt, .2, 1.8, 360, 560);
      showBubble('bc10', lt, 1.8, 4.0, 540, 560);
      showPill('p10', lt, 0, 470, pillY(1640, .9) + 20, S3, .8, '#2fae60');
    }
  };
});

// 11. o Bruno chega: "Me ensina a receita? Vamos ser sócios!"
shot(34.8, 38.1, () => {
  const k = mk('caio'), b = mk('caio', BRUNO);
  const svg = bairro('b11') + `<g>${k.svg}</g><g>${b.svg}</g>` + bubbleSvg('bb11', 'Vamos ser sócios?', 520, 50) + `<g id="th11"><circle cx="-40" cy="40" r="12" fill="#fff" stroke="${OL2}" stroke-width="4"/><circle cx="-10" cy="10" r="18" fill="#fff" stroke="${OL2}" stroke-width="4"/><text x="40" y="-10" text-anchor="middle" font-family="Luckiest" font-size="110" fill="#ffd23f" stroke="${OL2}" stroke-width="10" paint-order="stroke">?</text></g>` + pillSvg('p11');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.3, 1.12]]), fx: 560, fy: 1150 }),
    update(lt) {
      parallax('b11', 1700 + K(lt, [[0, 0], [1.2, 60]]));
      const bx = K(lt, [[0, 1250], [1.2, 760]]), arrived = lt > 1.2;
      setChar(b.id, { x: bx, y: 1620, scale: .9, t: lt, flip: 1, mouth: arrived ? 'smile' : 'smug', talk: arrived && lt < 2.8, eyes: 'open', brow: .3, walk: arrived ? 0 : 1.5,
        armL: arrived ? K(lt, [[1.2, 15], [1.6, 60]]) : 12, elbowL: arrived ? K(lt, [[1.2, 20], [1.6, -5]]) : 12, seed: 32, lookX: 10 });
      setChar(k.id, { x: 330, y: 1620, scale: .9, t: lt, mouth: arrived ? 'flat' : 'smile', eyes: 'open', brow: arrived ? .7 : 0, armL: 30, elbowL: arrived ? K(lt, [[1.4, 20], [1.9, 140]]) : 20, armR: 15, tilt: arrived ? -6 : 0, seed: 33, lookX: 12, lookY: arrived ? -8 : 0 });
      showBubble('bb11', lt, 1.3, 3.3, 760, 640);
      $('th11').setAttribute('transform', `translate(380,${880 + Math.sin(lt * 4) * 8}) scale(${backOut((lt - 2.0) / .3)})`);
      showPill('p11', lt, 0, 330, pillY(1620, .9) + 20, S3, .8, '#2fae60');
    }
  };
});

// 12. AGORA É COM VOCÊ
shot(38.1, 40.7, () => {
  const k = mk('caio');
  const svg = rays('r12', '#ffd23f', '#ffe680')
    + `<g id="t12" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="14" paint-order="stroke"><text y="0" font-size="96" fill="#fff">AGORA É</text><text y="104" font-size="120" fill="#e8453c">COM VOCÊ</text></g>`
    + `<g id="r12a"><rect x="-420" y="-80" width="840" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-320,0) scale(.9)">${heart}</g><text x="-210" y="22" font-family="Poppins" font-weight="800" font-size="56" fill="${OL2}">1 curtida</text><text x="380" y="24" text-anchor="end" font-family="Luckiest" font-size="72" fill="#2fae60">= R$ 1</text></g>`
    + `<g id="r12b"><rect x="-420" y="-80" width="840" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-320,0) scale(.9)">${plus}</g><text x="-210" y="22" font-family="Poppins" font-weight="800" font-size="56" fill="${OL2}">1 seguidor</text><text x="380" y="24" text-anchor="end" font-family="Luckiest" font-size="72" fill="#2fae60">= R$ 10</text></g>`
    + `<g>${k.svg}</g>`;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [2.6, 1.0]]), fx: 540, fy: 960 }),
    update(lt) {
      $('r12').setAttribute('transform', `rotate(${lt * 12},540,960)`);
      $('t12').setAttribute('transform', `translate(540,300) scale(${backOut(lt / .35)})`);
      $('r12a').setAttribute('transform', `translate(540,700) scale(${backOut((lt - .3) / .3)})`);
      $('r12b').setAttribute('transform', `translate(540,900) scale(${backOut((lt - 1.0) / .3)})`);
      setChar(k.id, { x: 540, y: 1600, scale: .95, t: lt, mouth: 'smile', talk: 1, eyes: 'open', armL: 150 + Math.sin(lt * 10) * 10, elbowL: Math.sin(lt * 10) * 25, armR: 20, seed: 34 });
    }
  };
});

// 13. A ou B? A: freezer (sobra pouco) · B: sócio do Bruno. Piada: a Lia ainda pegando fogo no canto.
shot(40.7, 48.0, () => {
  const kA = mk('caio'), kB = mk('caio'), bB = mk('caio', BRUNO), l = mk('caio', LIA);
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#2b2745"/>`
    + `<g id="ttl13" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="12" paint-order="stroke"><text font-size="86" fill="#ffd23f">COMENTA: A ou B?</text></g>`
    + card('cA', 'A', '#2fae60', 'Compra o freezer', `e fica com R$ ${S3 - FREEZER}`) + `<g id="sA">${freezer('fzA')}<g>${kA.svg}</g></g>`
    + card('cB', 'B', '#e8453c', 'Vira sócio do Bruno', 'e divide o lucro') + `<g id="sB"><g>${kB.svg}</g><g>${bB.svg}</g><g id="half"><rect x="-90" y="-36" width="180" height="72" rx="14" fill="#ffd23f" stroke="${OL2}" stroke-width="6"/><text y="18" text-anchor="middle" font-family="Luckiest" font-size="44" fill="${OL2}">50% · 50%</text></g></g>`
    + `<g id="melt">${picole('pm', '#ffa62b')}<ellipse id="drip" cx="0" cy="80" rx="20" ry="8" fill="#ffa62b"/></g>` + `<g id="arrow13"><path d="M-30,0 L30,0 L30,60 L60,60 L0,120 L-60,60 L-30,60 Z" fill="#ffd23f" stroke="${OL2}" stroke-width="7"/></g>`
    + `<g>${l.svg}</g>` + puffs('sm13a', 3) + puffs('sm13b', 3) + `<g id="cup13"><path d="M-22,-50 L22,-50 L16,10 L-16,10 Z" fill="rgba(160,210,255,.7)" stroke="${OL2}" stroke-width="5"/></g>`;
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 960 }),
    update(lt) {
      $('ttl13').setAttribute('transform', `translate(540,190) scale(${backOut(lt / .35)})`);
      const pa = backOut((lt - .3) / .35), pb = backOut((lt - 3.4) / .35);
      const bA = lt > 6.8 ? 1 + Math.abs(Math.sin(lt * 6)) * .04 : 1, bBk = lt > 6.8 ? 1 + Math.abs(Math.cos(lt * 6)) * .04 : 1;
      $('cA').setAttribute('transform', `translate(540,600) scale(${pa * bA})`);
      $('cB').setAttribute('transform', `translate(540,1190) scale(${pb * bBk})`);
      // A: o Caio empurrando o freezer (vai e volta)
      $('sA').setAttribute('transform', `translate(540,600) scale(${pa}) translate(-540,-600)`);
      const push = Math.sin(lt * 2) * 30;
      $('fzA').setAttribute('transform', `translate(${700 + push},820) scale(.5)`);
      setChar(kA.id, { x: 470 + push, y: 820, scale: .45, t: lt, mouth: 'shout', eyes: 'half', brow: -.6, sweat: 1, lean: 16, walk: 1.2, armL: 75, elbowL: 15, swingL: 0, armR: 60, elbowR: 60, swingR: 0, seed: 40 });
      // B: aperto de mão com o Bruno
      $('sB').setAttribute('transform', `translate(540,1190) scale(${pb}) translate(-540,-1190)`);
      const shake = Math.sin(lt * 12) * 6;
      setChar(kB.id, { x: 440, y: 1410, scale: .45, t: lt, mouth: 'smile', eyes: 'open', armL: 62 + shake, elbowL: 25, seed: 41, lookX: 10 });
      setChar(bB.id, { x: 640, y: 1410, scale: .45, t: lt, flip: 1, mouth: 'smile', eyes: 'happy', armL: 62 - shake, elbowL: 25, seed: 42, lookX: 10 });
      $('half').setAttribute('transform', `translate(780,${1140 + Math.sin(lt * 4) * 6}) rotate(6) scale(.9)`);
      // relógio de picolé derretendo + seta
      const melt = clamp(lt / 7.3);
      $('melt').setAttribute('transform', `translate(930,1580) scale(1.3,${1.3 * (1 - melt * .5)})`);
      $('drip').setAttribute('cy', 80 + melt * 60); $('drip').setAttribute('rx', 20 + melt * 40);
      $('arrow13').setAttribute('transform', `translate(540,${1520 + Math.abs(Math.sin(lt * 4)) * 20}) scale(${backOut((lt - 6.4) / .3)})`);
      // piada: a Lia ainda vermelha, bebendo água, soltando fumaça
      setChar(l.id, { x: 130, y: 1600, scale: .45, t: lt, mouth: 'O', eyes: 'wide', red: .9, sweat: 1, armL: 30, elbowL: K((lt * .6) % 1, [[0, 60], [.4, 130], [.7, 130], [1, 60]]), armR: 120 + Math.sin(lt * 14) * 15, elbowR: 0, hop: 2, seed: 43 });
      hold('cup13', l.id, 'L', {});
      const [hx, hy] = headXY(l, 130, 1600, .45), e = ear(l, .45);
      smoke('sm13a', lt, 0, hx - e, hy, .5); smoke('sm13b', lt, .3, hx + e, hy, .5);
    }
  };
});
