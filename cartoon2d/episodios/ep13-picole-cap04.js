// Série interativa "O Picolé do Caio" — Capítulo 4: "O freezer barulhento" (48s, estilo 2, motor novo)
// Abre com o resultado (venceu A: comprou o freezer) + prestação de contas do Cap. 3.
// O freezer faz barulho de avião, mas vende 60 picolés; a conta de luz chega: R$ 180. A paga a luz / B garagem do Seu Jair.
// >>> números reais do capítulo anterior (troque e rode REFAZ=1 ./montar.sh ep13-picole-cap04)
const CURTIDAS = 41, SEGUIDORES = 6;
const FAS = CURTIDAS + SEGUIDORES * 10;          // R$ que o público deu
const ANTES = 409;                               // saldo no fim do Cap. 3
const FREEZER = 300, LUZ = 180, VENDA = 60;
const S1 = ANTES + FAS, S2 = S1 - FREEZER, S3 = S2 + VENDA * 5;
DUR = 48;
LINES = [
  [0.3, 3.0, 'Deu A! O Caio vai comprar o freezer!'],
  [3.2, 7.0, `E o capítulo três deu ${CURTIDAS} curtidas e ${SEGUIDORES} seguidores: mais ${FAS} reais!`],
  [7.2, 10.4, 'Trezentos reais no freezer velho. Ele e o Seu Jair empurraram até em casa.'],
  [10.6, 13.6, 'Ligou na tomada… e o freezer fez barulho de avião!'],
  [13.8, 17.0, 'Mas gelou! Cem picolés malucos de uma vez.'],
  [17.2, 21.4, `Fim de semana de calor: vendeu ${VENDA} picolés. Trezentos reais!`],
  [21.6, 24.6, 'E a Lia até dormiu abraçada no freezer.'],
  [24.8, 28.4, 'Aí chegou o Seu Valdemar com um papel na mão.'],
  [28.6, 32.8, '“A conta de luz veio cento e oitenta reais, Caio! Foi esse freezer!”'],
  [33.0, 36.4, 'Dona Zefa: “Ihhh, menino… e esse barulho não me deixa dormir!”'],
  [36.6, 39.4, 'Cada curtida é um real. Cada seguidor, dez.'],
  [39.6, 47.6, 'Comenta: A, o Caio paga os cento e oitenta da luz e o freezer fica em casa. B, leva pra garagem do Seu Jair… que cobra dez reais por dia e um picolé de brinde.'],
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

const SALDO = t => t < 4.6 ? ANTES : t < 6.4 ? Math.round(lerp(ANTES, S1, (t - 4.6) / 1.8)) : t < 7.9 ? S1 : t < 17.6 ? S2 : t < 20.6 ? S2 + 5 * Math.floor((t - 17.6) / 3 * VENDA) : S3;
// freezer sem placa; open = tampa aberta com picolés e fumacinha de frio
const freezerC = (id, open = 0) => `<g id="${id}"><g class="fzb"><rect x="-210" y="-260" width="420" height="260" rx="20" fill="#f2f2f0" stroke="${OL2}" stroke-width="9"/>
  ${[[-160, -180, 30], [120, -60, 22], [150, -200, 16], [-120, -40, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c98a52" opacity=".75"/>`).join('')}
  <rect x="-180" y="-12" width="40" height="20" fill="${OL2}"/><rect x="140" y="-12" width="40" height="20" fill="${OL2}"/><rect x="150" y="-110" width="40" height="40" rx="8" fill="#2fae60" stroke="${OL2}" stroke-width="5"/>
  ${open ? `<rect x="-196" y="-262" width="392" height="40" fill="#cfe8fa" stroke="${OL2}" stroke-width="6"/>${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${-170 + i * 42},-262) rotate(${(i % 3 - 1) * 6})"><rect x="-6" y="-20" width="12" height="30" rx="5" fill="#e8c48a" stroke="${OL2}" stroke-width="3"/><rect x="-18" y="-80" width="36" height="64" rx="16" fill="#ffa62b" stroke="${OL2}" stroke-width="4"/><circle cx="-4" cy="-56" r="5" fill="#e8453c"/></g>`).join('')}
    <path d="M-220,-262 L220,-262 L250,-520 L-190,-520 Z" fill="#e4e4e8" stroke="${OL2}" stroke-width="8"/><path d="M-150,-300 L170,-300 L190,-480 L-130,-480 Z" fill="#cfe8fa" opacity=".6"/>
    <g class="frost">${[-120, -20, 90].map((x, i) => `<circle class="fr" data-x="${x}" data-p="${i / 3}" cx="${x}" cy="-300" r="26" fill="#fff" opacity=".8"/>`).join('')}</g>`
  : `<rect x="-220" y="-300" width="440" height="60" rx="16" fill="#e4e4e8" stroke="${OL2}" stroke-width="8"/><rect x="-40" y="-252" width="80" height="18" rx="8" fill="#a9b0bf" stroke="${OL2}" stroke-width="5"/>`}
  <path d="M210,-40 Q290,-30 300,40" fill="none" stroke="${OL2}" stroke-width="8"/></g></g>`;
function frost(id, lt) { $(id).querySelectorAll('.fr').forEach(c => { const p = (lt * .8 + (+c.dataset.p)) % 1; c.setAttribute('cy', -300 - p * 160); c.setAttribute('r', 20 + p * 40); c.setAttribute('opacity', Math.sin(p * Math.PI) * .8); c.setAttribute('cx', +c.dataset.x + Math.sin(p * 6) * 20); }); }
// vibração do freezer
const vib = (lt, k = 1) => `translate(${Math.sin(lt * 70) * 5 * k},${Math.cos(lt * 83) * 3 * k})`;
const carrinho = id => `<g id="${id}"><rect x="-240" y="-40" width="480" height="40" rx="8" fill="#a8613a" stroke="${OL2}" stroke-width="7"/>${[-170, 170].map(x => `<g class="wh" data-x="${x}"><circle cx="${x}" cy="20" r="36" fill="#3a3a4a" stroke="${OL2}" stroke-width="6"/><path d="M${x - 24},20 L${x + 24},20 M${x},-4 L${x},44" stroke="#8a8796" stroke-width="6"/></g>`).join('')}</g>`;
const tomada = id => `<g id="${id}"><rect x="-40" y="-55" width="80" height="110" rx="12" fill="#fff" stroke="${OL2}" stroke-width="6"/><circle cx="-14" cy="-10" r="8" fill="${OL2}"/><circle cx="14" cy="-10" r="8" fill="${OL2}"/></g>`;
const plug = id => `<g id="${id}"><rect x="-30" y="-20" width="60" height="50" rx="10" fill="#2b2b3d" stroke="${OL2}" stroke-width="5"/><rect x="-18" y="-40" width="8" height="22" fill="#cfcfd8" stroke="${OL2}" stroke-width="3"/><rect x="10" y="-40" width="8" height="22" fill="#cfcfd8" stroke="${OL2}" stroke-width="3"/></g>`;
const medidor = id => `<g id="${id}"><rect x="-90" y="-120" width="180" height="240" rx="16" fill="#9aa0b0" stroke="${OL2}" stroke-width="7"/><circle cx="0" cy="-20" r="62" fill="#e8f4ff" stroke="${OL2}" stroke-width="6"/>
  <g class="disc"><ellipse cx="0" cy="-20" rx="52" ry="12" fill="#8a8796" stroke="${OL2}" stroke-width="4"/><rect x="-6" y="-32" width="12" height="24" fill="#e8453c"/></g><rect x="-60" y="60" width="120" height="36" rx="6" fill="#1b1730"/><text class="num" y="88" text-anchor="middle" font-family="Luckiest" font-size="30" fill="#7fffa0">00000</text></g>`;
// conta de luz (origem: onde a mão segura, embaixo)
const conta = id => `<g id="${id}" display="none"><g transform="rotate(-4)"><rect x="-80" y="-220" width="160" height="210" rx="8" fill="#fff" stroke="${OL2}" stroke-width="6"/><path d="M-10,-200 L-34,-150 L-6,-150 L-24,-108 L26,-166 L0,-166 L18,-200 Z" fill="#ffd23f" stroke="${OL2}" stroke-width="4"/>
  <text y="-80" text-anchor="middle" font-family="Luckiest" font-size="26" fill="${OL2}">CONTA DE LUZ</text><text y="-36" text-anchor="middle" font-family="Luckiest" font-size="40" fill="#e8453c">R$ ${LUZ}</text></g></g>`;
const zzz = id => `<g id="${id}" font-family="Luckiest" fill="#fff" stroke="${OL2}" stroke-width="6" paint-order="stroke">${['Z', 'z', 'Z'].map((c, i) => `<text class="z" data-p="${i / 3}" font-size="${60 - i * 12}">${c}</text>`).join('')}</g>`;
function zz(id, lt, x, y) { $(id).querySelectorAll('.z').forEach(e => { const p = (lt * .5 + (+e.dataset.p)) % 1; e.setAttribute('x', x + p * 80 + Math.sin(p * 8) * 14); e.setAttribute('y', y - p * 180); e.setAttribute('opacity', Math.sin(p * Math.PI)); }); }
const vroom = (id, size = 110) => tagSvg(id, 'VRRRUUM!', '#7fc8f5', size);


// 1. gancho: DEU A (freezer)
shot(0, 3.2, () => {
  const k = mk('caio');
  const svg = rays('r1', '#2b2745', '#3a3560') + titleSvg('ti1', 'CAP. 4', 'VOCÊS ESCOLHERAM')
    + card('cA1', 'A', '#2fae60', 'Comprar o freezer', 'velho de R$ 300') + `<g id="sA1">${freezer('fz1')}<g>${k.svg}</g></g>`
    + `<g id="cB1">${card('cBx', 'B', '#e8453c', 'Sócio do Bruno', '')}</g>` + `<g transform="translate(800,610) scale(.6)">${stamp('st1', 'VENCEU!', 'A')}</g>`;
  return {
    svg, cam: lt => ({ s: lerp(2.4, 1.0, easeOut(lt / .9)), fx: 540, fy: 820, blur: lt < .7 ? 18 * (1 - lt / .7) : 0 }),
    update(lt) {
      $('r1').setAttribute('transform', `rotate(${lt * 10},540,960)`);
      showTitle('ti1', lt, .1, 3.2, 540, 220);
      const pb = 1 + (lt > 1.2 ? Math.abs(Math.sin(lt * 6)) * .04 : 0);
      $('cA1').setAttribute('transform', `translate(540,800) scale(${pb})`);
      $('sA1').setAttribute('transform', `translate(540,800) scale(${pb}) translate(-540,-800)`);
      $('fz1').setAttribute('transform', `translate(700,1020) scale(.5)`);
      setChar(k.id, { x: 420, y: 1020, scale: .45, t: lt, mouth: 'smile', eyes: 'happy', armL: 60, elbowL: 20, hop: 2, seed: 1 });
      $('cB1').setAttribute('transform', 'translate(540,1360) scale(.7)'); $('cB1').setAttribute('opacity', lt > 1.2 ? .35 : 1);
      showStamp('st1', lt, 1.2, 0, 0, -10);
    }
  };
});

// 2. prestação de contas do Cap. 3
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

// 3. -R$ 300: o Caio e o Seu Jair empurrando o freezer no carrinho pela rua
shot(7.2, 10.6, () => {
  const k = mk('caio'), j = mk('jair');
  const svg = bairro('b3') + `<g id="cart3">${freezerC('fz3')}${carrinho('ca3')}</g><g>${j.svg}</g><g>${k.svg}</g>` + tagSvg('fx3', '-R$ 300', '#e8453c', 100) + tagSvg('fx3b', 'UFA!', '#fff', 80) + pillSvg('p3');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.4, 1.08]]), fx: 560, fy: 1150 }),
    update(lt) {
      const cam = lt * 230;
      parallax('b3', cam + 300);
      $('cart3').setAttribute('transform', `translate(760,${1560 + Math.abs(Math.sin(lt * 9)) * 3})`);
      $('fz3').setAttribute('transform', 'translate(0,-40) scale(.75)');
      $('ca3').querySelectorAll('.wh').forEach(w => w.setAttribute('transform', `rotate(${lt * 380},${w.dataset.x},20)`));
      setChar(j.id, { x: 170, y: 1620, scale: .95, t: lt, mouth: 'shout', eyes: 'half', brow: -.5, sweat: 1, lean: 14, walk: 1.2, armL: 75, elbowL: 20, swingL: 0, armR: 60, elbowR: 50, swingR: 0, seed: 3 });
      setChar(k.id, { x: 440, y: 1640, scale: .85, t: lt + .3, mouth: 'flat', eyes: 'half', brow: -.6, sweat: 1, lean: 16, walk: 1.2, armL: 72, elbowL: 15, swingL: 0, armR: 55, elbowR: 50, swingR: 0, seed: 4 });
      popTag('fx3', lt, .4, 440, 820, 1.5);
      popTag('fx3b', lt, 2.3, 170, 760, 1.1);
      showPill('p3', lt, 0, 440, pillY(1640, .85) + 20, SALDO(7.2 + lt), .8, '#2fae60');
    }
  };
});

// 4. liga na tomada: VRRRUUM! a casa treme
shot(10.6, 13.8, () => {
  const k = mk('caio'), l = mk('caio', LIA);
  const svg = cozinha2({ fridge: false }) + tomada('tm4') + `<path id="cord4" fill="none" stroke="${OL2}" stroke-width="8"/>` + freezerC('fz4') + `<g>${k.svg}</g><g>${l.svg}</g>` + plug('pg4') + vroom('fx4', 120)
    + `<g id="lines4">${[0, 1, 2].map(i => `<path d="M0,${i * 40} q30,-20 60,0 q30,20 60,0" fill="none" stroke="#7fc8f5" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>`;
  return {
    svg, cam: lt => { const on = lt > 1.0; return { s: K(lt, [[0, 1.3], [1.0, 1.3], [1.4, 1.0]]), fx: K(lt, [[0, 430], [1.0, 430], [1.4, 540]]), fy: 1150, tx: on ? Math.sin(lt * 60) * 8 : 0 }; },
    update(lt) {
      const on = lt > 1.0;
      $('tm4').setAttribute('transform', 'translate(420,1240)');
      $('fz4').setAttribute('transform', `translate(200,1420) scale(.8) ${on ? vib(lt, 1.6) : ''}`);
      setChar(k.id, { x: 560, y: 1650, scale: .9, t: lt, flip: 1, mouth: on ? 'O' : 'smile', eyes: on ? 'wide' : 'open', brow: on ? 1 : 0, hop: on ? 4 : 0,
        armL: on ? 150 : K(lt, [[0, 20], [.6, 75]]), elbowL: on ? 150 : K(lt, [[0, 20], [.6, 0]]), armR: on ? 150 : 12, elbowR: on ? 150 : 12, seed: 5, lookX: -10 });
      // plugue: na mão até encaixar, depois fica na tomada
      if (!on) hold('pg4', k.id, 'L', { rot: 90, s: .9 }); else $('pg4').setAttribute('transform', 'translate(390,1240) rotate(90) scale(.8)');
      const [px, py] = on ? [390, 1240] : handXY(k.id, 'L', $('pg4').parentNode);
      $('cord4').setAttribute('d', `M370,${1420 - 60} Q${(370 + px) / 2},${Math.max(py, 1380) + 60} ${px},${py}`);
      setChar(l.id, { x: 840, y: 1660, scale: .7, t: lt, mouth: on ? 'shout' : 'smile', eyes: on ? 'wide' : 'happy', brow: on ? 1 : 0, armL: on ? 150 : 20, elbowL: on ? 150 : 20, armR: on ? 150 : 20, elbowR: on ? 150 : 20, hop: on ? 5 : 0, seed: 6, lookX: -12 });
      popTag('fx4', lt, 1.0, 540, 700, 2.2);
      $('lines4').setAttribute('transform', `translate(${on ? 20 + Math.sin(lt * 30) * 6 : -999},${1000})`);
    }
  };
});

// 5. gelou! cem picolés malucos de uma vez
shot(13.8, 17.2, () => {
  const k = mk('caio');
  let sp = ''; for (let i = 0; i < 5; i++) sp += `<g id="sp5${i}">${sparkle(0, 0, 1, '#ffffff')}</g>`;
  const svg = cozinha2({ fridge: false }) + freezerC('fz5', 1) + `<g>${k.svg}</g>` + sp + bigNum('cnt5', '0', 200, '#7fc8f5') + tagSvg('fx5', 'PICOLÉS!', '#ffa62b', 80) + pillSvg('p5');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.4, 1.15]]), fx: 470, fy: 1150 }),
    update(lt) {
      $('fz5').setAttribute('transform', `translate(380,1420) scale(.95) ${vib(lt, .5)}`);
      frost('fz5', lt);
      setChar(k.id, { x: 800, y: 1660, scale: .9, t: lt, flip: 1, mouth: 'O', eyes: lt > 1.4 ? 'money' : 'wide', brow: 1, armL: lt > 1.4 ? 150 : 30, elbowL: lt > 1.4 ? 0 : 30, armR: lt > 1.4 ? 150 : 15, elbowR: 10, hop: lt > 1.4 ? 3 : 0, seed: 7, lookX: -12 });
      for (let i = 0; i < 5; i++) { const p = (lt * 1.2 + i / 5) % 1; $('sp5' + i).setAttribute('transform', `translate(${220 + i * 80},${950 - p * 120}) scale(${Math.sin(p * Math.PI) * 1.2})`); }
      const n = Math.min(100, Math.round(clamp((lt - .3) / 1.4) * 100));
      showPop('cnt5', lt, .3, 380, 640, 1, String(n));
      popTag('fx5', lt, 1.8, 380, 800, 1.4);
      showPill('p5', lt, 0, 800, pillY(1660, .9) + 20, S2, .8, '#2fae60');
    }
  };
});

// 6. fim de semana de calor: 60 picolés = R$ 300
shot(17.2, 21.6, () => {
  const k = mk('caio'), c = mk('n1'), c2 = mk('caio', KID2), c3 = mk('cida');
  let cs = ''; for (let i = 0; i < 12; i++) cs += coinSvg('k6' + i);
  const sun = `<g id="sun6"><circle r="110" fill="#ffd23f" stroke="${OL2}" stroke-width="8"/>${Array.from({ length: 10 }, (_, i) => `<rect x="-10" y="-190" width="20" height="50" rx="10" fill="#ffd23f" stroke="${OL2}" stroke-width="5" transform="rotate(${i * 36})"/>`).join('')}<path d="M-40,10 Q0,50 40,10" fill="none" stroke="${OL2}" stroke-width="8" stroke-linecap="round"/><circle cx="-36" cy="-24" r="9" fill="${OL2}"/><circle cx="36" cy="-24" r="9" fill="${OL2}"/></g>`;
  const svg = bairro('b6') + sun + `<g>${c3.svg}</g><g>${c2.svg}</g><g>${k.svg}</g><g>${c.svg}</g>` + isoporM('iso6') + maluco('m6', 1) + maluco('m6b', 1) + cs + bigNum('cnt6', '1', 170, '#ffd23f') + tagSvg('fx6', '+R$ 300', '#2fae60', 100) + titleSvg('ti6', 'SÁBADO', '40 GRAUS') + pillSvg('p6');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [4.4, 1.2]]), fx: 560, fy: 1200 }),
    update(lt) {
      parallax('b6', 1100 + lt * 20);
      $('sun6').setAttribute('transform', `translate(880,330) rotate(${lt * 30}) scale(${1 + Math.sin(lt * 6) * .05})`);
      showTitle('ti6', lt, 0, 1.6, 540, 230);
      const cyc = (lt * 2.2) % 1;
      const v = SALDO(17.2 + lt), n = Math.round((v - S2) / 5);
      setChar(k.id, { x: 380, y: 1620, scale: .95, t: lt, mouth: 'smile', talk: 1, eyes: v >= S3 ? 'money' : 'happy', sweat: 1, armL: K(cyc, [[0, 20], [.45, 75], [.7, 75], [1, 20]]), elbowL: K(cyc, [[0, 60], [.45, 5], [1, 60]]), armR: 20, seed: 8, lookX: 12, hop: v >= S3 ? 3 : 0 });
      hold('m6', k.id, 'L', { s: .85, rot: 10 }); $('m6').setAttribute('display', cyc < .7 ? 'inline' : 'none');
      setChar(c.id, { x: 800, y: 1630, scale: .9, t: lt, flip: 1, mouth: 'smile', eyes: 'happy', sweat: 1, armL: K(cyc, [[0, 20], [.5, 70], [.7, 70], [1, 25]]), elbowL: K(cyc, [[0, 40], [.5, 5], [1, 100]]), seed: 9, lookX: -10 });
      hold('m6b', c.id, 'L', { s: .8 }); $('m6b').setAttribute('display', cyc >= .7 ? 'inline' : 'none');
      setChar(c2.id, { x: 960, y: 1650, scale: .72, t: lt, mouth: 'smile', eyes: 'happy', armL: 120 + Math.sin(lt * 9) * 20, elbowL: 10, hop: 3, seed: 10, lookX: -12 });
      setChar(c3.id, { x: 1080, y: 1640, scale: .85, t: lt, mouth: 'talk', talk: 1, eyes: 'open', sweat: 1, armL: 40, elbowL: 120, seed: 11, lookX: -12 });
      $('iso6').setAttribute('transform', 'translate(200,1500) scale(.75)');
      for (let i = 0; i < 12; i++) flyCoin('k6' + i, lt, .4 + i * .22, 780, 1250, 380, pillY(1620, .95) + 20, .4, 140);
      if (n > 0) showPop('cnt6', lt, .4, 780, 720, 1, n >= VENDA ? VENDA + '!' : String(n)); else showPop('cnt6', lt, 99, 0, 0);
      popTag('fx6', lt, 3.4, 380, 840, 1.0);
      showPill('p6', lt, 0, 380, pillY(1620, .95) + 20, v, .85, '#2fae60');
    }
  };
});

// 7. noite: a Lia dormindo abraçada no freezer (piada fofa)
shot(21.6, 24.8, () => {
  const l = mk('caio', LIA), m = mk('mae');
  const svg = cozinha2({ fridge: false }) + freezerC('fz7') + `<g>${m.svg}</g><g>${l.svg}</g>` + `<rect x="-300" y="-300" width="1700" height="2600" fill="#1b1a40" opacity=".55"/>`
    + `<circle cx="560" cy="380" r="46" fill="#fff6c2" stroke="#ffe25c" stroke-width="6"/>` + zzz('zz7') + tagSvg('fx7', 'vrrr…', '#7fc8f5', 60) + `<g id="hs7">${heartSvg('h70')}</g>`;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.2, 1.35]]), fx: 460, fy: 1250 }),
    update(lt) {
      $('fz7').setAttribute('transform', `translate(300,1420) scale(.85) ${vib(lt, .4)}`);
      setChar(l.id, { x: 600, y: 1480, scale: .72, t: lt * .3, mouth: 'smile', eyes: 'happy', armL: 20, elbowL: 30, armR: 100, elbowR: 40, lean: 12, tilt: 14, headY: Math.sin(lt * 2) * 3, seed: 12 });
      setChar(m.id, { x: 900, y: 1660, scale: .95, t: lt, flip: 1, mouth: 'smile', eyes: 'happy', armL: 30, elbowL: 130, tilt: -8, seed: 13 });
      const [hx, hy] = headXY(l, 560, 1480, .72);
      zz('zz7', lt, hx + 60, hy - 60);
      popTag('fx7', lt, .4, 260, 1080, 2.6);
      floatHearts('h7', 1, lt, 1.2, 700, 1100, 10, 1.8);
    }
  };
});

// 8. o Seu Valdemar chega com um papel na mão
shot(24.8, 28.6, () => {
  const k = mk('caio'), v = mk('caio', VALDEMAR);
  const svg = bairro('b8') + `<g>${k.svg}</g><g>${v.svg}</g>` + conta('ct8') + `<g id="q8"><text text-anchor="middle" font-family="Luckiest" font-size="120" fill="#ffd23f" stroke="${OL2}" stroke-width="10" paint-order="stroke">!</text></g>` + pillSvg('p8');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.8, 1.1]]), fx: 600, fy: 1150 }),
    update(lt) {
      parallax('b8', 1700 + K(lt, [[0, 0], [2.2, 80]]));
      const vx = K(lt, [[0, 1250], [2.2, 760]]), arrived = lt > 2.2;
      setChar(v.id, { x: vx, y: 1580, scale: 1.12, t: lt, flip: 1, mouth: arrived ? 'smug' : 'flat', shades: 1, brow: -.6, walk: arrived ? 0 : 1.2,
        armL: arrived ? K(lt, [[2.2, 30], [2.7, 80]]) : 25, elbowL: arrived ? K(lt, [[2.2, 50], [2.7, 40]]) : 60, swingL: .3, seed: 14, lookX: 10 });
      hold('ct8', v.id, 'L', { s: .9 });
      setChar(k.id, { x: 300, y: 1600, scale: .95, t: lt, mouth: arrived ? 'O' : 'smile', talk: !arrived && lt > .3, eyes: arrived ? 'wide' : 'happy', brow: arrived ? 1 : 0, seed: 15, lookX: 12 });
      $('q8').setAttribute('transform', `translate(300,${760 + Math.sin(lt * 6) * 6}) scale(${backOut((lt - 2.4) / .3)})`);
      showPill('p8', lt, 0, 300, pillY(1600, .95) + 20, S3, .8, '#2fae60');
    }
  };
});

// 9. close: "A conta de luz veio R$ 180! Foi esse freezer!" + relógio de luz girando
shot(28.6, 33.0, () => {
  const k = mk('caio'), v = mk('caio', VALDEMAR);
  const svg = bairro('b9') + medidor('md9') + `<g>${k.svg}</g><g>${v.svg}</g>` + conta('ct9') + stamp('st9', 'CONTA DE LUZ', `R$ ${LUZ}`) + tagSvg('fx9', 'ZUUUM', '#ffd23f', 64) + pillSvg('p9');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.55], [1.8, 1.65], [2.2, 1.0], [4.4, 1.08]]), fx: K(lt, [[0, 760], [1.8, 760], [2.2, 560]]), fy: K(lt, [[0, 900], [1.8, 900], [2.2, 1100]]) }),
    update(lt) {
      parallax('b9', 1780);
      $('md9').setAttribute('transform', 'translate(140,1180) scale(.9)');
      $('md9').querySelector('.disc').setAttribute('transform', `translate(0,-20) scale(${Math.cos(lt * 30)},1) translate(0,20)`);
      $('md9').querySelector('.num').textContent = String(Math.floor(1200 + lt * 437)).padStart(5, '0');
      popTag('fx9', lt, 2.4, 140, 980, 1.8);
      setChar(v.id, { x: 760, y: 1580, scale: 1.12, t: lt, flip: 1, mouth: 'shout', talk: lt < 3.6, shades: 1, brow: -1, mad: lt > 1.2, armL: 85 + Math.sin(lt * 7) * 6, elbowL: 30, armR: lt > 1 ? 70 : 15, elbowR: lt > 1 ? 120 : 15, seed: 16, lookX: 10 });
      hold('ct9', v.id, 'L', { s: 1.0 });
      setChar(k.id, { x: 330, y: 1600, scale: .95, t: lt, mouth: 'O', eyes: 'wide', brow: 1, sweat: 1, squash: lt > 2.6 && lt < 2.8 ? -.05 : 0, lean: lt > 2.6 ? -5 : 0, seed: 17, lookX: 12 });
      showStamp('st9', lt, 2.6, 540, 420);
      showPill('p9', lt, 0, 330, pillY(1600, .95) + 20, S3, .8, '#2fae60');
    }
  };
});

// 10. Dona Zefa tapando os ouvidos: "e esse barulho não me deixa dormir!"
shot(33.0, 36.6, () => {
  const k = mk('caio'), z = mk('caio', ZEFA);
  const svg = bairro('b10', { houses: [[-60, 700, 1050, '#f8d77a', { flat: 1, door: false, winX: 160, winY: 320, winW: 360, winH: 300, flowers: 1, shutter: '#e86f6f' }], [640, 520, 800, '#a8dcc0', { doorX: 160, winX: 60, win2: [300, 60] }]], poles: [-200, 1200], trees: [1100] })
    + `<clipPath id="win10"><rect x="100" y="700" width="360" height="300"/></clipPath><g clip-path="url(#win10)"><rect x="100" y="700" width="360" height="300" fill="#7a6a5a"/><g>${z.svg}</g></g>`
    + `<g>${k.svg}</g>` + bubbleSvg('bb10', 'Ihhh, menino…', 440, 54) + bubbleSvg('bc10', 'Que barulho!', 440, 54) + vroom('fx10', 90);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.1], [3.6, 1.0]]), fx: 520, fy: 1050, tx: Math.sin(lt * 50) * 4 }),
    update(lt) {
      const ears = lt > 1.4;
      setChar(z.id, { x: 280, y: 1330, scale: .95, t: lt, mouth: ears ? 'shout' : 'O', talk: lt > .2 && lt < 3.4, eyes: ears ? 'half' : 'wide', brow: ears ? -1 : .8, mad: ears,
        armL: ears ? 150 : 40, elbowL: ears ? 150 : 20, armR: ears ? 150 : 30, elbowR: ears ? 150 : 20, seed: 18, lookX: 12, lookY: 10 });
      setChar(k.id, { x: 760, y: 1640, scale: .9, t: lt, mouth: 'flat', eyes: 'half', brow: .6, sweat: 1, armL: 40, elbowL: 140, tilt: -8, seed: 19, lookX: -14, lookY: -12 });
      showBubble('bb10', lt, .2, 1.6, 360, 560);
      showBubble('bc10', lt, 1.6, 3.6, 360, 560);
      popTag('fx10', lt, .4, 800, 700, 1.4); if (lt > 1.8) popTag('fx10', lt, 1.9, 800, 700, 1.6);
    }
  };
});

// 11. AGORA É COM VOCÊ
shot(36.6, 39.5, () => {
  const k = mk('caio');
  const svg = rays('r11', '#ffd23f', '#ffe680')
    + `<g id="t11" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="14" paint-order="stroke"><text y="0" font-size="96" fill="#fff">AGORA É</text><text y="104" font-size="120" fill="#e8453c">COM VOCÊ</text></g>`
    + `<g id="r11a"><rect x="-420" y="-80" width="840" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-320,0) scale(.9)">${heart}</g><text x="-210" y="22" font-family="Poppins" font-weight="800" font-size="56" fill="${OL2}">1 curtida</text><text x="380" y="24" text-anchor="end" font-family="Luckiest" font-size="72" fill="#2fae60">= R$ 1</text></g>`
    + `<g id="r11b"><rect x="-420" y="-80" width="840" height="160" rx="40" fill="#fff" stroke="${OL2}" stroke-width="9"/><g transform="translate(-320,0) scale(.9)">${plus}</g><text x="-210" y="22" font-family="Poppins" font-weight="800" font-size="56" fill="${OL2}">1 seguidor</text><text x="380" y="24" text-anchor="end" font-family="Luckiest" font-size="72" fill="#2fae60">= R$ 10</text></g>`
    + `<g>${k.svg}</g>`;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [2.9, 1.0]]), fx: 540, fy: 960 }),
    update(lt) {
      $('r11').setAttribute('transform', `rotate(${lt * 12},540,960)`);
      $('t11').setAttribute('transform', `translate(540,300) scale(${backOut(lt / .35)})`);
      $('r11a').setAttribute('transform', `translate(540,700) scale(${backOut((lt - .3) / .3)})`);
      $('r11b').setAttribute('transform', `translate(540,900) scale(${backOut((lt - 1.0) / .3)})`);
      setChar(k.id, { x: 540, y: 1600, scale: .95, t: lt, mouth: 'smile', talk: 1, eyes: 'open', armL: 150 + Math.sin(lt * 10) * 10, elbowL: Math.sin(lt * 10) * 25, armR: 20, seed: 20 });
    }
  };
});

// 12. A ou B? A: paga R$ 180 de luz (freezer fica em casa) · B: garagem do Seu Jair (R$ 10 por dia + picolé)
shot(39.5, 48.0, () => {
  const kA = mk('caio'), vA = mk('caio', VALDEMAR), j = mk('jair'), kB = mk('caio');
  const garage = `<g id="gar"><rect x="-200" y="-300" width="400" height="300" fill="#d9c6a5" stroke="${OL2}" stroke-width="8"/><path d="M-230,-300 L0,-400 L230,-300 Z" fill="#d9674b" stroke="${OL2}" stroke-width="8"/><rect x="-160" y="-240" width="320" height="240" fill="#5a5a6e" stroke="${OL2}" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<path d="M-160,${-200 + i * 44} L160,${-200 + i * 44}" stroke="#4a4a5e" stroke-width="6"/>`).join('')}</g>`;
  const tag = `<g id="tgB"><rect x="-130" y="-46" width="260" height="92" rx="12" fill="#ffd23f" stroke="${OL2}" stroke-width="6"/><text y="-6" text-anchor="middle" font-family="Luckiest" font-size="30" fill="${OL2}">TOMADA</text><text y="32" text-anchor="middle" font-family="Luckiest" font-size="36" fill="#e8453c">R$ 10/DIA</text></g>`;
  const svg = `<rect x="-300" y="-300" width="1700" height="2600" fill="#2b2745"/>`
    + `<g id="ttl12" font-family="Luckiest" text-anchor="middle" stroke="${OL2}" stroke-width="12" paint-order="stroke"><text font-size="86" fill="#ffd23f">COMENTA: A ou B?</text></g>`
    + card('cA', 'A', '#2fae60', `Paga R$ ${LUZ} de luz`, 'e o freezer fica em casa') + `<g id="sA">${freezerC('fzA')}<g>${kA.svg}</g><g>${vA.svg}</g>${noteSvg('nA', String(LUZ), '#f2b8a0', '#a8492a')}${vroom('vA', 50)}</g>`
    + card('cB', 'B', '#e8453c', 'Garagem do Seu Jair', 'R$ 10 por dia + picolé') + `<g id="sB">${garage}${freezerC('fzB')}<g>${j.svg}</g><g>${kB.svg}</g>${maluco('mB', 1)}${tag}</g>`
    + `<g id="melt">${picole('pm', '#ffa62b')}<ellipse id="drip" cx="0" cy="80" rx="20" ry="8" fill="#ffa62b"/></g>` + `<g id="arrow12"><path d="M-30,0 L30,0 L30,60 L60,60 L0,120 L-60,60 L-30,60 Z" fill="#ffd23f" stroke="${OL2}" stroke-width="7"/></g>`;
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 960 }),
    update(lt) {
      $('ttl12').setAttribute('transform', `translate(540,190) scale(${backOut(lt / .35)})`);
      const pa = backOut((lt - .3) / .35), pb = backOut((lt - 3.6) / .35);
      const bA = lt > 6.8 ? 1 + Math.abs(Math.sin(lt * 6)) * .04 : 1, bB = lt > 6.8 ? 1 + Math.abs(Math.cos(lt * 6)) * .04 : 1;
      $('cA').setAttribute('transform', `translate(540,600) scale(${pa * bA})`);
      $('cB').setAttribute('transform', `translate(540,1190) scale(${pb * bB})`);
      // A
      $('sA').setAttribute('transform', `translate(540,600) scale(${pa}) translate(-540,-600)`);
      $('fzA').setAttribute('transform', `translate(260,820) scale(.32) ${vib(lt, 2)}`);
      setChar(kA.id, { x: 480, y: 820, scale: .42, t: lt, mouth: 'frown', eyes: 'half', armL: 75, elbowL: 10, seed: 21, lookX: 10 });
      setChar(vA.id, { x: 760, y: 820, scale: .46, t: lt, flip: 1, mouth: 'smug', shades: 1, armL: 70, elbowL: 20, seed: 22, lookX: 10 });
      const nA = $('nA'); nA.setAttribute('display', 'inline'); nA.setAttribute('transform', `translate(${lerp(560, 680, (Math.sin(lt * 2) + 1) / 2)},650) scale(.55)`);
      popTag('vA', lt % 1.2, .1, 260, 660, 1.0);
      // B
      $('sB').setAttribute('transform', `translate(540,1190) scale(${pb}) translate(-540,-1190)`);
      $('gar').setAttribute('transform', 'translate(320,1410) scale(.6)');
      $('fzB').setAttribute('transform', `translate(320,1410) scale(.3) ${vib(lt, 2)}`);
      setChar(j.id, { x: 640, y: 1410, scale: .45, t: lt, flip: 1, mouth: lt % 1.6 < .8 ? 'smile' : 'puff', eyes: 'happy', armL: 25, elbowL: K((lt * .62) % 1, [[0, 40], [.4, 125], [.6, 125], [1, 40]]), seed: 23 });
      hold('mB', j.id, 'L', { s: .45 });
      setChar(kB.id, { x: 830, y: 1410, scale: .42, t: lt, flip: 1, mouth: 'flat', eyes: 'half', brow: .5, seed: 24, lookX: 10 });
      $('tgB').setAttribute('transform', `translate(800,${1190 + Math.sin(lt * 4) * 6}) rotate(6) scale(.75)`);
      const melt = clamp(lt / 8.5);
      $('melt').setAttribute('transform', `translate(930,1580) scale(1.3,${1.3 * (1 - melt * .5)})`);
      $('drip').setAttribute('cy', 80 + melt * 60); $('drip').setAttribute('rx', 20 + melt * 40);
      $('arrow12').setAttribute('transform', `translate(540,${1520 + Math.abs(Math.sin(lt * 4)) * 20}) scale(${backOut((lt - 6.6) / .3)})`);
    }
  };
});
