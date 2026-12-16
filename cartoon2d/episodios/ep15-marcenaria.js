// Episódio 15 (estilo 2, motor novo): apresentação do app de gamificação para marcenarias.
// Três apresentadores jovens: Caio (17) fala do problema, Arthur (18) da solução e João (16) da implementação e da produtividade.
DUR = 156.5;
LINES = [
  [3.2, 4.03, 'Olá, pessoal!'],
  [4.42, 8.12, 'Todo mundo que trabalha ou conhece o dia a dia de uma marcenaria'],
  [8.12, 10.69, 'sabe que talento e esforço não faltam.'],
  [11.11, 15.44, 'Mas, na prática, muitas oficinas sofrem com três grandes problemas:'],
  [15.83, 17.17, 'atrasos nas entregas,'],
  [17.43, 20.32, 'falta de visibilidade do andamento dos projetos'],
  [20.51, 22.1, 'e desmotivação da equipe.'],
  [22.64, 25.88, 'Muitas vezes, as tarefas são passadas de boca em boca'],
  [25.88, 27.39, 'ou em papéis que se perdem.'],
  [27.83, 31.27, 'O gestor não sabe exatamente em que pé está cada móvel —'],
  [31.51, 34.7, 'se ainda está no corte, na fita de borda ou na montagem —'],
  [34.97, 37.48, 'e o marceneiro trabalha no piloto automático,'],
  [37.48, 38.76, 'sem metas claras'],
  [38.92, 41.95, 'e sem um reconhecimento direto pelo seu esforço diário.'],
  [42.41, 43.12, 'O resultado?'],
  [43.47, 47.42, 'Retrabalho, gargalos na produção e queda na produtividade.'],
  [49.76, 53.66, 'Para resolver isso, nós criamos uma plataforma web e aplicativo'],
  [53.66, 57.46, 'que transforma a rotina da marcenaria através da gamificação.'],
  [57.88, 59.9, 'A nossa ideia é simples e direta:'],
  [60.24, 64.0, 'transformamos cada etapa da produção de um móvel em missões.'],
  [64.43, 65.14, 'Funciona assim:'],
  [65.56, 67.31, 'quando um projeto entra na oficina,'],
  [67.48, 69.91, 'ele é dividido em etapas claras no sistema, como:'],
  [70.1, 72.63, 'Leitura e conferência de projeto;'],
  [72.96, 74.0, 'Corte das chapas;'],
  [74.32, 76.07, 'Colagem de fita e usinagem;'],
  [76.41, 77.95, 'Pré-montagem e acabamento.'],
  [78.47, 82.74, 'O próprio marceneiro acessa o aplicativo pelo celular ou tablet da oficina,'],
  [82.96, 85.12, 'escolhe ou visualiza sua tarefa'],
  [85.32, 88.88, 'e, assim que termina, ele mesmo marca a missão como concluída.'],
  [89.32, 91.16, 'Com um clique, ele ganha pontos'],
  [91.32, 95.56, 'e o sistema atualiza o status do projeto em tempo real para toda a equipe.'],
  [97.86, 100.72, 'E como isso vai aumentar a produtividade na prática'],
  [100.72, 102.13, 'e como vamos implementar?'],
  [102.64, 105.25, 'A implementação é rápida e sem burocracia:'],
  [105.59, 107.18, 'não exige computadores caros,'],
  [107.37, 111.22, 'apenas o acesso ao nosso site ou app na própria bancada de trabalho,'],
  [111.41, 113.73, 'com treinamento de poucos minutos para a equipe.'],
  [114.14, 117.47, 'O grande motor da produtividade aqui é o engajamento.'],
  [117.92, 122.24, 'Ao longo do mês, cada missão concluída soma pontos no perfil do profissional.'],
  [122.66, 127.63, 'No final do mês, o sistema gera automaticamente um ranking dos melhores marceneiros.'],
  [127.99, 130.0, 'E o melhor: todo mundo ganha.'],
  [130.39, 133.14, 'Teremos premiações especiais para o topo do ranking,'],
  [133.33, 135.52, 'mas também uma bonificação coletiva'],
  [135.52, 138.68, 'quando a marcenaria bater a meta mensal de entregas no prazo.'],
  [139.11, 141.51, 'Com isso, a gente elimina a microgestão,'],
  [141.71, 143.35, 'dá autonomia para o marceneiro,'],
  [143.53, 144.62, 'reduz atrasos'],
  [144.79, 146.96, 'e cria um ambiente de trabalho mais leve,'],
  [147.16, 150.71, 'competitivo de forma saudável e altamente produtivo.'],
  [151.19, 152.06, 'Muito obrigado!'],
];
// tempos antigos (animação foi montada neles); o vídeo é re-cronometrado pela narração gravada
const OLDL = [[3.2,4.3], [4.9,10.4], [10.7,13.8], [14.3,18.6], [19.1,20.6], [20.9,24.0], [24.3,26.2], [26.8,31.1], [31.4,34.1], [34.6,39.8], [40.0,45.5], [45.8,48.9], [49.2,50.7], [51.0,54.9], [55.5,56.6], [57.1,60.6], [62.8,67.1], [67.4,71.3], [71.8,74.9], [75.5,79.8], [80.3,81.4], [82.0,84.7], [85.0,88.9], [89.5,91.8], [92.0,93.5], [93.8,96.1], [96.4,97.9], [98.5,103.6], [103.9,106.2], [106.5,111.2], [111.7,114.4], [114.7,121.0], [123.2,127.1], [127.4,129.3], [129.8,132.9], [133.5,135.4], [135.7,141.2], [141.5,145.0], [145.5,149.4], [150.0,155.5], [156.0,161.5], [162.1,164.8], [165.3,168.8], [169.2,171.5], [171.8,176.4], [177.0,180.1], [180.4,182.7], [183.0,184.1], [184.4,187.9], [188.2,191.3], [191.9,193.0]];
const H1 = 47.82, H2 = 95.96;
const TMAP_K = (() => { const k = [[0, 0]]; LINES.forEach((l, i) => { k.push([l[0], OLDL[i][0]], [l[1], OLDL[i][1]]); if (i === 15) k.push([H1, 61.0]); if (i === 31) k.push([H2, 121.4]); }); k.push([DUR, 197.5]); return k; })();
const TMAP = t => { const k = TMAP_K; if (t <= 0) return 0; for (let i = 0; i < k.length - 1; i++) if (t <= k[i + 1][0]) return k[i][1] + (k[i + 1][1] - k[i][1]) * (t - k[i][0]) / Math.max(1e-6, k[i + 1][0] - k[i][0]); return k[k.length - 1][1] + (t - k[k.length - 1][0]); };
{ const _shot = shot; shot = (t0, t1, build) => _shot(t0, t1, () => { const r = build(), o0 = TMAP(t0); const m = lt => TMAP(t0 + lt) - o0; return { svg: r.svg, cam: r.cam ? lt => r.cam(m(lt)) : undefined, update: lt => r.update(m(lt)) }; }); }


// ------------------------------------------------------------------ elenco (jovens: proporção de adulto)
const CAIO = { ...LOOK.caio, kid: 0 };
const ARTHUR = { kid: 0, skin: '#e8b48c', shirt: '#3b6fc4', pocket: 0, longPants: 1, pants: '#2b3550', shoe: '#fff', hair: 'short', hairCol: '#6b4226', glasses: 1 };
const JOAO = { kid: 0, skin: '#6e4529', shirt: '#8a5fc8', pocket: 0, shorts: '#3b3b55', shoe: '#e8453c', hair: 'curly', hairCol: '#1c1412' };
const MARC = { kid: 0, skin: '#c98b62', shirt: '#6b8fb5', pocket: '#5a7ca0', longPants: 1, pants: '#4a4a5e', shoe: '#5a3d2a', hair: 'short', hairCol: '#3a2a22', mustache: 1 };
const MARC2 = { kid: 0, skin: '#8a5636', shirt: '#d9a03f', pocket: 0, longPants: 1, pants: '#3b3b55', shoe: '#2b2745', hair: 'curly', hairCol: '#1c1412' };
const MARC3 = { kid: 0, skin: '#f0c09a', shirt: '#c0504a', pocket: 0, longPants: 1, pants: '#55556e', shoe: '#5a3d2a', hair: 'bun', hairCol: '#9a5a2a' };
const GESTOR = { kid: 0, skin: '#e0a27a', shirt: '#f4f4f0', longPants: 1, pants: '#2b2b3d', shoe: '#2b2745', hair: 'bald', glasses: 1, belly: 1, mustache: 1 };
const L = i => LINES[i][0];
const st7 = `stroke="${OL2}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
const st5 = `stroke="${OL2}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const LK = `font-family="Luckiest"`, PP = `font-family="Poppins" font-weight="800"`;
// gesto de quem está apresentando (mão direita fala, a outra balança leve)
const gest = (lt, p = 0) => { const a = Math.max(0, Math.sin(lt * 2.2 + p)); return { armL: 20 + 45 * a, elbowL: 30 + 70 * a, armR: 14 + 8 * Math.sin(lt * 1.3 + p), elbowR: 12 + 10 * Math.max(0, Math.sin(lt * 1.7 + p)) }; };
const say = (lt, t0, t1) => lt > t0 && lt < t1;

// ------------------------------------------------------------------ cenário: oficina de marcenaria
function oficina(tag, o = {}) {
  let s = room2({ wall: o.wall || '#ecc98f', floor: '#b7ada0' });
  for (let i = 0; i < 14; i++) s += `<path d="M${-200 + i * 110},-300 L${-200 + i * 110},1340" stroke="#d6ac6c" stroke-width="5"/>`;
  // painel de ferramentas
  s += `<rect x="40" y="470" width="470" height="380" rx="14" fill="#c9905a" ${st7}/>`;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) s += `<circle cx="${70 + i * 58}" cy="${500 + j * 62}" r="5" fill="#8a5a32"/>`;
  s += `<g transform="translate(110,560)"><rect x="-8" y="0" width="16" height="150" rx="6" fill="#a8613a" ${st5}/><rect x="-40" y="-14" width="80" height="34" rx="8" fill="#9aa3b5" ${st5}/></g>`; // martelo
  s += `<g transform="translate(200,540)"><path d="M0,0 L150,0 L150,40 L20,190 L0,190 Z" fill="#d8dde6" ${st5}/><path d="M20,190 ${Array.from({ length: 10 }, (_, i) => `l${i % 2 ? 7 : 6},${i % 2 ? -8 : 8}`).join(' ')}" fill="none" stroke="${OL2}" stroke-width="3"/><rect x="-10" y="-20" width="60" height="60" rx="14" fill="#e8453c" ${st5}/></g>`; // serrote
  s += `<g transform="translate(400,560)"><path d="M0,0 L0,200 L80,200 L80,170 L30,170 L30,0 Z" fill="#f5c531" ${st5}/></g>`; // esquadro
  s += `<g transform="translate(470,700)"><rect x="-14" y="0" width="28" height="110" rx="10" fill="#3b8fe0" ${st5}/><rect x="-5" y="-60" width="10" height="62" fill="#c3c9d6" ${st5}/></g>`; // chave de fenda
  // janela
  s += `<rect x="640" y="420" width="330" height="300" fill="#9fd6f5" ${st7}/>${cloud(760, 500, .4, 0)}<path d="M805,420 L805,720 M640,570 L970,570" stroke="${OL2}" stroke-width="6"/>`;
  // relógio
  s += `<circle cx="805" cy="300" r="62" fill="#fff" ${st7}/><circle cx="805" cy="300" r="6" fill="${OL2}"/><path d="M805,300 L805,258" stroke="${OL2}" stroke-width="8" stroke-linecap="round"/><path class="amb-clock" data-cx="805" data-cy="300" d="M805,300 L838,300" stroke="#e8453c" stroke-width="5" stroke-linecap="round"/>`;
  // chapas de MDF encostadas
  s += [0, 1, 2, 3].map(i => `<rect x="${930 + i * 26}" y="${760 + i * 6}" width="40" height="${640 - i * 6}" rx="4" fill="${i % 2 ? '#e9d2a8' : '#dcbf8c'}" ${st5} transform="rotate(${-6 + i * 2},${950 + i * 26},1400)"/>`).join('');
  // bancada
  if (o.bench !== false) {
    s += `<rect x="-60" y="1170" width="900" height="56" rx="10" fill="#b5773f" ${st7}/><rect x="-40" y="1226" width="40" height="180" fill="#8a5a32" ${st7}/><rect x="780" y="1226" width="40" height="180" fill="#8a5a32" ${st7}/><rect x="-40" y="1320" width="860" height="26" fill="#8a5a32" ${st5}/>`;
    s += `<rect x="560" y="1130" width="220" height="40" rx="6" fill="#e9d2a8" ${st5}/><rect x="80" y="1120" width="60" height="50" rx="8" fill="#3b8fe0" ${st5}/><path d="M100,1120 l0,-20" stroke="${OL2}" stroke-width="6"/>`;
  }
  // serragem no chão
  for (let i = 0; i < 26; i++) s += `<ellipse cx="${(i * 97) % 1150 - 40}" cy="${1420 + (i * 53) % 220}" rx="${10 + i % 4 * 5}" ry="5" fill="#e2c48e" opacity=".8"/>`;
  // pó no ar
  s += `<g id="${tag}dust">${Array.from({ length: 18 }, (_, i) => `<circle cx="${(i * 131) % 1080}" cy="${300 + (i * 97) % 900}" r="${3 + i % 3}" fill="#fff6dc" opacity=".6"/>`).join('')}</g>`;
  return s;
}
const dust = (tag, lt) => { const d = $(tag + 'dust'); if (d) d.setAttribute('transform', `translate(${Math.sin(lt * .6) * 30},${-((lt * 18) % 60)})`); };
// fundo liso com raios (telas de app / gráficos)
const rays = (id, c1, c2) => `<rect x="-300" y="-300" width="1700" height="2600" fill="${c1}"/><g id="${id}">${Array.from({ length: 14 }, (_, i) => `<path d="M540,960 L${540 + Math.cos(i * .449) * 1900},${960 + Math.sin(i * .449) * 1900} L${540 + Math.cos(i * .449 + .2) * 1900},${960 + Math.sin(i * .449 + .2) * 1900} Z" fill="${c2}"/>`).join('')}</g>`;
const spinRays = (id, lt) => $(id).setAttribute('transform', `rotate(${lt * 6},540,960)`);

// ------------------------------------------------------------------ objetos
const tablet = (id, inner = '') => `<g id="${id}" display="none"><rect x="-86" y="-190" width="172" height="220" rx="20" fill="${OL2}" ${st5}/><rect x="-72" y="-176" width="144" height="190" rx="10" fill="#f4f6fb"/>
  <rect x="-72" y="-176" width="144" height="34" fill="#3b6fc4"/><circle cx="-50" cy="-159" r="9" fill="#ffd23f"/>
  ${inner || [0, 1, 2, 3].map(i => `<rect x="-60" y="${-130 + i * 34}" width="120" height="26" rx="7" fill="#fff" stroke="#c3c9d6" stroke-width="3"/><circle cx="-44" cy="${-117 + i * 34}" r="7" fill="${i < 2 ? '#2fae60' : '#d6dbe6'}"/><rect x="-30" y="${-121 + i * 34}" width="${60 - i * 6}" height="8" rx="4" fill="#9aa3b5"/>`).join('')}</g>`;
const prancheta = id => `<g id="${id}" display="none"><rect x="-90" y="-230" width="180" height="250" rx="14" fill="#a8613a" ${st5}/><rect x="-74" y="-210" width="148" height="215" fill="#fff" ${st5}/>
  <rect x="-40" y="-244" width="80" height="34" rx="8" fill="#c3c9d6" ${st5}/>${[0, 1, 2, 3, 4].map(i => `<path d="M-58,${-180 + i * 34} q30,${i % 2 ? 10 : -10} 60,0 t50,0" fill="none" stroke="#9aa3b5" stroke-width="5"/>`).join('')}
  <path d="M-50,-60 l90,-60 M30,-40 l-60,-30" stroke="#e8453c" stroke-width="7" stroke-linecap="round"/></g>`;
const papel = id => `<g id="${id}" display="none"><rect x="-55" y="-70" width="110" height="140" fill="#fff" ${st5}/>${[0, 1, 2, 3].map(i => `<path d="M-38,${-40 + i * 26} l${70 - i * 8},0" stroke="#9aa3b5" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`;
const serrote = id => `<g id="${id}" display="none"><path d="M18,-34 L250,-20 L250,24 L18,30 Z" fill="#d8dde6" ${st5}/><path d="M18,30 ${Array.from({ length: 18 }, (_, i) => `l${13},${i % 2 ? -9 : 9}`).join(' ')}" fill="none" stroke="${OL2}" stroke-width="3"/><rect x="-34" y="-40" width="64" height="80" rx="20" fill="#e8453c" ${st5}/><rect x="-16" y="-20" width="26" height="40" rx="10" fill="#b8322c"/></g>`;
const ripa = id => `<g id="${id}" display="none"><rect x="-20" y="-200" width="40" height="300" rx="6" fill="#dcbf8c" ${st5}/><path d="M-8,-160 l0,60 M6,-40 l0,50" stroke="#c49a5a" stroke-width="4"/></g>`;
const celular = id => `<g id="${id}" display="none"><rect x="-38" y="-110" width="76" height="130" rx="14" fill="${OL2}"/><rect x="-30" y="-100" width="60" height="104" rx="6" fill="#e8f4ff"/><rect x="-30" y="-100" width="60" height="18" fill="#3b6fc4"/><rect x="-22" y="-70" width="44" height="12" rx="4" fill="#2fae60"/><rect x="-22" y="-50" width="44" height="12" rx="4" fill="#d6dbe6"/></g>`;
const trofeu = id => `<g id="${id}" display="none"><rect x="-60" y="-30" width="120" height="40" rx="8" fill="#8a5a32" ${st5}/><rect x="-20" y="-80" width="40" height="54" fill="#f5c531" ${st5}/>
  <path d="M-80,-230 L80,-230 Q80,-90 0,-80 Q-80,-90 -80,-230 Z" fill="#ffd23f" ${st7}/><path d="M-80,-210 q-60,0 -50,50 q10,40 60,40 M80,-210 q60,0 50,50 q-10,40 -60,40" fill="none" stroke="${OL2}" stroke-width="10"/><path d="M-40,-210 q0,80 30,110" fill="none" stroke="#fff6a8" stroke-width="12" stroke-linecap="round"/>
  <text y="-140" text-anchor="middle" ${LK} font-size="70" fill="#e0a21c" stroke="${OL2}" stroke-width="4">1</text></g>`;
const medalha = (id, col, n) => `<g id="${id}" display="none"><path d="M-30,-120 L-10,-40 L10,-40 L30,-120" fill="#e8453c" ${st5}/><circle r="46" fill="${col}" ${st7}/><circle r="32" fill="none" stroke="${shade(col, .8)}" stroke-width="5"/><text y="18" text-anchor="middle" ${LK} font-size="50" fill="#fff" stroke="${OL2}" stroke-width="4" paint-order="stroke">${n}</text></g>`;
const guardaRoupa = (id, cls = '') => `<g id="${id}"><g class="${cls}"><rect x="-140" y="-440" width="280" height="440" rx="10" fill="#c98a52" ${st7}/><path d="M0,-440 L0,0" stroke="${OL2}" stroke-width="6"/><rect x="-120" y="-420" width="100" height="380" rx="6" fill="none" stroke="#a8693a" stroke-width="5"/><rect x="20" y="-420" width="100" height="380" rx="6" fill="none" stroke="#a8693a" stroke-width="5"/>
  <rect x="-24" y="-250" width="10" height="60" rx="5" fill="#f5c531" ${st5}/><rect x="14" y="-250" width="10" height="60" rx="5" fill="#f5c531" ${st5}/><rect x="-150" y="-458" width="300" height="24" rx="6" fill="#a8693a" ${st5}/></g></g>`;
const qmark = (id, size = 160, col = '#e8453c') => `<g id="${id}" display="none"><text text-anchor="middle" ${LK} font-size="${size}" fill="${col}" stroke="${OL2}" stroke-width="12" paint-order="stroke">?</text></g>`;
const calendario = id => `<g id="${id}"><rect x="-170" y="-200" width="340" height="380" rx="24" fill="#fff" ${st7}/><rect x="-170" y="-200" width="340" height="100" rx="24" fill="#e8453c" ${st7}/><text y="-128" text-anchor="middle" ${LK} font-size="62" fill="#fff">PRAZO</text>
  <text id="${id}n" y="100" text-anchor="middle" ${LK} font-size="190" fill="${OL2}">10</text>${[-110, 110].map(x => `<rect x="${x - 12}" y="-230" width="24" height="60" rx="10" fill="#9aa3b5" ${st5}/>`).join('')}
  <g id="${id}st" display="none"><g transform="rotate(-16)"><rect x="-220" y="-56" width="440" height="112" rx="16" fill="none" stroke="#e8453c" stroke-width="14"/><text y="34" text-anchor="middle" ${LK} font-size="90" fill="#e8453c">ATRASADO</text></g></g></g>`;
const relogio = id => `<g id="${id}"><circle r="110" fill="#fff" ${st7}/><circle r="10" fill="${OL2}"/><path id="${id}h" d="M0,0 L0,-80" stroke="#e8453c" stroke-width="10" stroke-linecap="round"/><path id="${id}m" d="M0,0 L50,0" stroke="${OL2}" stroke-width="12" stroke-linecap="round"/>${[0, 1, 2, 3].map(i => `<rect x="-5" y="-100" width="10" height="20" fill="${OL2}" transform="rotate(${i * 90})"/>`).join('')}</g>`;
const bateria = id => `<g id="${id}" display="none"><rect x="-110" y="-56" width="220" height="112" rx="20" fill="#fff" ${st7}/><rect x="110" y="-24" width="24" height="48" rx="6" fill="${OL2}"/><rect id="${id}f" x="-94" y="-40" width="60" height="80" rx="10" fill="#e8453c"/></g>`;
const placaSt = (id, txt, col) => `<g id="${id}"><rect x="-150" y="-60" width="300" height="100" rx="18" fill="${col}" ${st7}/><text y="12" text-anchor="middle" ${LK} font-size="${txt.length > 10 ? 40 : txt.length > 6 ? 44 : 52}" fill="#fff" stroke="${OL2}" stroke-width="6" paint-order="stroke">${txt}</text><rect x="-10" y="40" width="20" height="120" fill="#8a5a32" ${st5}/></g>`;
const engrenagem = (id, r, col, v, cx, cy) => `<g class="amb-spin" data-v="${v}" data-cx="${cx}" data-cy="${cy}"><g transform="translate(${cx},${cy})">${Array.from({ length: 10 }, (_, i) => `<rect x="-${r * .16}" y="${-r - r * .22}" width="${r * .32}" height="${r * .4}" rx="6" fill="${col}" ${st5} transform="rotate(${i * 36})"/>`).join('')}<circle r="${r}" fill="${col}" ${st7}/><circle r="${r * .35}" fill="#fff" ${st7}/></g></g>`;
const cronometro = id => `<g id="${id}" display="none"><rect x="-20" y="-150" width="40" height="34" rx="8" fill="#9aa3b5" ${st5}/><circle r="120" fill="#fff" ${st7}/><circle r="120" fill="none" stroke="#3fae6a" stroke-width="16"/><path id="${id}h" d="M0,0 L0,-90" stroke="#e8453c" stroke-width="10" stroke-linecap="round"/><circle r="10" fill="${OL2}"/><text y="64" text-anchor="middle" ${LK} font-size="50" fill="${OL2}">5 MIN</text></g>`;
const computador = id => `<g id="${id}"><rect x="-220" y="-300" width="440" height="290" rx="20" fill="#3b3558" ${st7}/><rect x="-196" y="-276" width="392" height="230" rx="10" fill="#7fc8f5"/><path d="M-160,-90 l80,-80 l60,50 l100,-110" fill="none" stroke="#fff" stroke-width="10"/><rect x="-30" y="-10" width="60" height="60" fill="#9aa3b5" ${st5}/><rect x="-120" y="40" width="240" height="30" rx="10" fill="#9aa3b5" ${st5}/>
  <rect x="250" y="-300" width="140" height="370" rx="14" fill="#3b3558" ${st7}/>${[0, 1, 2].map(i => `<rect x="275" y="${-270 + i * 40}" width="90" height="16" rx="6" fill="#7fc8f5"/>`).join('')}<circle cx="320" cy="20" r="14" fill="#3fae6a"/>
  <g transform="translate(-260,-320) rotate(-14)"><rect x="-120" y="-50" width="240" height="96" rx="16" fill="#ffd23f" ${st7}/><text y="20" text-anchor="middle" ${LK} font-size="52" fill="${OL2}">R$ 9.999</text></g></g>`;
const xis = id => `<g id="${id}" display="none"><path d="M-200,-200 L200,200 M200,-200 L-200,200" stroke="#fff" stroke-width="70" stroke-linecap="round"/><path d="M-200,-200 L200,200 M200,-200 L-200,200" stroke="#e8453c" stroke-width="46" stroke-linecap="round"/></g>`;
const check = (id, s = 1) => `<g id="${id}" display="none"><circle r="${60 * s}" fill="#2fae60" ${st7}/><path d="M${-28 * s},0 L${-6 * s},${24 * s} L${32 * s},${-22 * s}" fill="none" stroke="#fff" stroke-width="${14 * s}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const zzz = id => `<g id="${id}" display="none" ${LK} fill="#fff" stroke="${OL2}" stroke-width="6" paint-order="stroke"><text font-size="70">Z</text><text x="50" y="-60" font-size="54">z</text><text x="90" y="-110" font-size="40">z</text></g>`;
const dialogo = (id, txt, w = 300) => `<g id="${id}" display="none"><rect x="${-w / 2}" y="-50" width="${w}" height="100" rx="34" fill="#fff" ${st7}/><path d="M-16,48 L0,86 L20,48 Z" fill="#fff" ${st5}/><rect x="-18" y="40" width="40" height="14" fill="#fff"/><text y="16" text-anchor="middle" ${PP} font-size="40" fill="${OL2}">${txt}</text></g>`;
const showAt = (id, on, x, y, s = 1, r = 0) => { const e = $(id); e.setAttribute('display', on ? 'inline' : 'none'); if (on) e.setAttribute('transform', `translate(${x},${y}) scale(${s}) rotate(${r})`); };
const popAt = (id, lt, t0, x, y, s = 1, r = 0, t1 = 1e9) => showAt(id, lt >= t0 && lt < t1, x, y, backOut((lt - t0) / .3) * s, r);
// confete
const confete = (p, n) => Array.from({ length: n }, (_, i) => `<rect id="${p}${i}" x="-10" y="-6" width="20" height="12" rx="3" fill="${['#e8453c', '#ffd23f', '#3fae6a', '#3b8fe0', '#e86fa0', '#fff'][i % 6]}" display="none"/>`).join('');
function confeteUpd(p, n, lt, t0) { for (let i = 0; i < n; i++) { const e = $(p + i), q = lt - t0 - (i % 7) * .08; if (q < 0) { e.setAttribute('display', 'none'); continue; } e.setAttribute('display', 'inline'); const x = (i * 173) % 1200 - 60 + Math.sin(q * 3 + i) * 40, y = -100 + q * (380 + (i % 5) * 70); e.setAttribute('transform', `translate(${x},${y % 2100}) rotate(${q * 300 + i * 40}) scale(1,${Math.cos(q * 8 + i)})`); } }
// cartão com nome e idade (topo da tela)
const nomeSvg = (id, nome, idade, col) => `<g id="${id}" display="none"><rect x="-260" y="-80" width="520" height="168" rx="40" fill="rgba(36,32,61,.3)" transform="translate(10,12)"/><rect x="-260" y="-80" width="520" height="168" rx="40" fill="${col}" stroke="${OL2}" stroke-width="9"/>
  <text y="10" text-anchor="middle" ${LK} font-size="92" fill="#fff" stroke="${OL2}" stroke-width="10" paint-order="stroke">${nome}</text><rect x="-110" y="30" width="220" height="50" rx="25" fill="#ffd23f" stroke="${OL2}" stroke-width="6"/><text y="68" text-anchor="middle" ${PP} font-size="34" fill="${OL2}">${idade} ANOS</text></g>`;
const showNome = (id, lt, t0, t1, x = 540, y = 220) => { const e = $(id); if (lt < t0 || lt > t1) { e.setAttribute('display', 'none'); return; } e.setAttribute('display', 'inline'); const out = lt > t1 - .3 ? (t1 - lt) / .3 : 1; e.setAttribute('transform', `translate(${x},${y + Math.sin(lt * 2) * 5}) scale(${backOut((lt - t0) / .3) * out}) rotate(${Math.sin(lt * 1.5) * 1.2})`); };
// etiqueta pequena com nome e idade sobre a cabeça
const etiq = (id, nome, idade, col) => `<g id="${id}" display="none"><rect x="-150" y="-46" width="300" height="92" rx="30" fill="${col}" stroke="${OL2}" stroke-width="7"/><text y="-2" text-anchor="middle" ${LK} font-size="46" fill="#fff" stroke="${OL2}" stroke-width="6" paint-order="stroke">${nome}</text><text y="34" text-anchor="middle" ${PP} font-size="28" fill="#ffd23f" stroke="${OL2}" stroke-width="5" paint-order="stroke">${idade} anos</text></g>`;
// celular gigante do app
const PH_ROWS = ['Leitura e conferência', 'Corte das chapas', 'Fita e usinagem', 'Pré-montagem e acabamento'];
const PH_ICONS = ['#3b8fe0', '#e8453c', '#f5c531', '#3fae6a'];
function celularGrande(id, o = {}) {
  let s = `<g id="${id}"><rect x="-320" y="-560" width="640" height="1120" rx="70" fill="rgba(36,32,61,.3)" transform="translate(16,18)"/><rect x="-320" y="-560" width="640" height="1120" rx="70" fill="${OL2}"/><rect x="-290" y="-520" width="580" height="1040" rx="40" fill="#f4f6fb"/>
    <rect x="-80" y="-546" width="160" height="16" rx="8" fill="#4a4566"/><path d="M-290,-480 Q-290,-520 -250,-520 L250,-520 Q290,-520 290,-480 L290,-360 L-290,-360 Z" fill="#3b6fc4"/>
    <text x="-250" y="-436" ${LK} font-size="50" fill="#fff">MISSÕES</text><text x="-250" y="-388" ${PP} font-size="28" fill="#cfe0ff">Projeto: Guarda-roupa</text>
    <g transform="translate(220,-430)"><circle r="44" fill="#ffd23f" stroke="${OL2}" stroke-width="5"/><text y="14" text-anchor="middle" ${LK} font-size="40" fill="${OL2}">★</text></g>`;
  PH_ROWS.forEach((t, i) => {
    const y = -300 + i * 150;
    s += `<g id="${id}r${i}"><rect x="-260" y="${y - 60}" width="520" height="124" rx="26" fill="#fff" stroke="#c3c9d6" stroke-width="5"/><circle cx="-200" cy="${y + 2}" r="38" fill="${PH_ICONS[i]}" stroke="${OL2}" stroke-width="5"/><text x="-200" y="${y + 18}" text-anchor="middle" ${LK} font-size="42" fill="#fff">${i + 1}</text>
      <text x="-145" y="${y - 6}" ${PP} font-size="${t.length > 20 ? 24 : 30}" fill="${OL2}">${t}</text><text x="-145" y="${y + 34}" ${PP} font-size="24" fill="#2fae60">+50 pts</text>
      <rect x="170" y="${y - 30}" width="64" height="64" rx="16" fill="#fff" stroke="${OL2}" stroke-width="5"/><g id="${id}k${i}" display="none"><rect x="170" y="${y - 30}" width="64" height="64" rx="16" fill="#2fae60" stroke="${OL2}" stroke-width="5"/><path d="M184,${y + 2} l14,14 l24,-26" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
  });
  s += `<text x="-260" y="350" ${PP} font-size="28" fill="${OL2}">Andamento do projeto</text><rect x="-260" y="372" width="520" height="54" rx="27" fill="#d6dbe6" stroke="${OL2}" stroke-width="5"/><rect id="${id}bar" x="-256" y="376" width="0" height="46" rx="23" fill="#3fae6a"/><text id="${id}pct" x="0" y="412" text-anchor="middle" ${LK} font-size="40" fill="${OL2}">0%</text>
    <text x="0" y="490" text-anchor="middle" ${PP} font-size="26" fill="#9aa3b5">ao vivo para toda a equipe</text></g>`;
  return s;
}
function phoneSet(id, rowsOn, checks, pct) {
  for (let i = 0; i < 4; i++) { const r = $(id + 'r' + i); const a = rowsOn[i]; r.setAttribute('opacity', clamp(a)); r.setAttribute('transform', `translate(${(1 - clamp(a)) * 300},0)`); $(id + 'k' + i).setAttribute('display', checks[i] ? 'inline' : 'none'); }
  $(id + 'bar').setAttribute('width', Math.max(0, 512 * pct)); $(id + 'pct').textContent = Math.round(pct * 100) + '%';
}
// gráfico (sobe ou desce)
function grafico(id, up) {
  const pts = up ? [[-260, 160], [-130, 90], [0, 40], [130, -60], [260, -170]] : [[-260, -170], [-130, -60], [0, -100], [130, 40], [260, 150]];
  const col = up ? '#2fae60' : '#e8453c';
  return `<g id="${id}"><rect x="-340" y="-280" width="680" height="560" rx="34" fill="#fff" ${st7}/><path d="M-290,-230 L-290,230 L300,230" fill="none" stroke="${OL2}" stroke-width="8"/>
    ${pts.map(([x, y], i) => `<rect id="${id}b${i}" x="${x - 34}" y="${y + 40}" width="68" height="${190 - y}" rx="8" fill="${shade(col, 1.25)}" opacity=".55"/>`).join('')}
    <path d="M${pts.map(p => p.join(',')).join(' L')}" pathLength="1" id="${id}l" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/>
    <g id="${id}a" display="none" transform="translate(${pts[4][0]},${pts[4][1]}) rotate(${up ? -40 : 40})"><path d="M-10,-34 L46,0 L-10,34 Z" fill="${col}" ${st5}/></g></g>`;
}
const grafUpd = (id, lt, t0, d = 1.4) => { const p = clamp((lt - t0) / d); $(id + 'l').setAttribute('stroke-dashoffset', 1 - easeOut(p)); $(id + 'a').setAttribute('display', p > .95 ? 'inline' : 'none'); };
// avatar redondo (ranking)
const avatar = (x, y, skin, shirt, hair, r = 44) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="#cfe0ff" stroke="${OL2}" stroke-width="5"/><path d="M${-r * .8},${r * .7} Q0,${r * .1} ${r * .8},${r * .7} L${r * .5},${r} L${-r * .5},${r} Z" fill="${shirt}"/><circle cy="${-r * .15}" r="${r * .45}" fill="${skin}" stroke="${OL2}" stroke-width="4"/><path d="M${-r * .45},${-r * .25} Q0,${-r * .95} ${r * .45},${-r * .25}" fill="${hair}"/></g>`;
const RANK = [['#c98b62', '#6b8fb5', '#3a2a22', 1480, '#ffd23f'], ['#8a5636', '#d9a03f', '#1c1412', 1350, '#c9d1dc'], ['#f0c09a', '#c0504a', '#9a5a2a', 1210, '#d9905a'], ['#e0a27a', '#3fae6a', '#1c1412', 1090, '#fff'], ['#b9774e', '#7a5fc0', '#3a2418', 960, '#fff']];
function rankingSvg(id) {
  let s = `<g id="${id}"><rect x="-430" y="-560" width="860" height="1100" rx="50" fill="#fff" ${st7}/><path d="M-430,-470 Q-430,-560 -340,-560 L340,-560 Q430,-560 430,-470 L430,-420 L-430,-420 Z" fill="#7a5fc0" ${st7}/>
    <text y="-466" text-anchor="middle" ${LK} font-size="66" fill="#ffd23f" stroke="${OL2}" stroke-width="8" paint-order="stroke">RANKING DO MÊS</text>`;
  RANK.forEach(([sk, sh, h, pts, med], i) => {
    const y = -320 + i * 168;
    s += `<g id="${id}r${i}"><rect x="-390" y="${y - 68}" width="780" height="140" rx="30" fill="${i === 0 ? '#fff4c2' : '#f4f6fb'}" stroke="#c3c9d6" stroke-width="5"/>
      <circle cx="-320" cy="${y}" r="42" fill="${med}" stroke="${OL2}" stroke-width="6"/><text x="-320" y="${y + 16}" text-anchor="middle" ${LK} font-size="44" fill="${OL2}">${i + 1}º</text>
      ${avatar(-200, y, sk, sh, h, 50)}<rect x="-120" y="${y - 18}" width="${(pts / 1480) * 300}" height="36" rx="18" fill="${['#f5c531', '#9aa3b5', '#d9905a', '#7fc8f5', '#7fc8f5'][i]}" stroke="${OL2}" stroke-width="4"/>
      <text x="370" y="${y + 18}" text-anchor="end" ${LK} font-size="50" fill="${OL2}">${pts.toLocaleString('pt-BR')}</text></g>`;
  });
  return s + `</g>`;
}
// barra da meta coletiva
const metaSvg = id => `<g id="${id}"><rect x="-430" y="-230" width="860" height="420" rx="44" fill="#fff" ${st7}/><text y="-140" text-anchor="middle" ${LK} font-size="70" fill="#3b6fc4" stroke="${OL2}" stroke-width="6" paint-order="stroke">META DO MÊS</text><text y="-86" text-anchor="middle" ${PP} font-size="34" fill="${OL2}">entregas no prazo</text>
  <rect x="-380" y="-40" width="760" height="100" rx="50" fill="#d6dbe6" ${st7}/><rect id="${id}f" x="-374" y="-34" width="0" height="88" rx="44" fill="#3fae6a"/><text id="${id}t" y="34" text-anchor="middle" ${LK} font-size="64" fill="${OL2}">0%</text>
  <g transform="translate(400,10)"><circle r="56" fill="#ffd23f" ${st7}/><text y="20" text-anchor="middle" ${LK} font-size="56" fill="${OL2}">★</text></g><text id="${id}b" y="150" text-anchor="middle" ${LK} font-size="56" fill="#2fae60" stroke="${OL2}" stroke-width="6" paint-order="stroke" display="none">BÔNUS PRA TODOS!</text></g>`;
// perfil do profissional
const perfilSvg = id => `<g id="${id}"><rect x="-380" y="-300" width="760" height="600" rx="50" fill="#fff" ${st7}/><path d="M-380,-210 Q-380,-300 -290,-300 L290,-300 Q380,-300 380,-210 L380,-140 L-380,-140 Z" fill="#3b6fc4" ${st7}/>
  ${avatar(-250, -150, '#c98b62', '#6b8fb5', '#3a2a22', 90)}<text x="-130" y="-196" ${LK} font-size="54" fill="#fff">PERFIL</text><text x="-130" y="-156" ${PP} font-size="28" fill="#cfe0ff">marceneiro · bancada 2</text>
  <text x="-320" y="20" ${PP} font-size="36" fill="${OL2}">Missões no mês</text><text id="${id}m" x="320" y="20" text-anchor="end" ${LK} font-size="60" fill="#3b6fc4">0</text>
  <text x="-320" y="130" ${PP} font-size="36" fill="${OL2}">Pontos</text><text id="${id}p" x="320" y="146" text-anchor="end" ${LK} font-size="96" fill="#2fae60" stroke="${OL2}" stroke-width="5" paint-order="stroke">0</text>
  <rect x="-320" y="200" width="640" height="40" rx="20" fill="#d6dbe6"/><rect id="${id}x" x="-320" y="200" width="0" height="40" rx="20" fill="#ffd23f"/></g>`;
// lista de benefícios
const BEN = ['Fim da microgestão', 'Autonomia pro marceneiro', 'Menos atrasos', 'Ambiente mais leve', 'Mais produtividade'];
const beneficiosSvg = id => `<g id="${id}"><rect x="-440" y="-470" width="880" height="900" rx="50" fill="#fff" ${st7}/>${BEN.map((t, i) => `<g id="${id}r${i}" display="none"><circle cx="-350" cy="${-370 + i * 170}" r="50" fill="#2fae60" ${st7}/><path d="M-374,${-370 + i * 170} l18,18 l32,-34" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="-270" y="${-354 + i * 170}" ${LK} font-size="${t.length > 20 ? 50 : 58}" fill="${OL2}">${t}</text></g>`).join('')}</g>`;
const tagS = (id, txt, col, size = 100) => tagSvg(id, txt, col, size);

// ================================================================== ABERTURA
shot(0, L(1), () => {
  const c = mk('caio', CAIO), a = mk('caio', ARTHUR), j = mk('caio', JOAO);
  const svg = oficina('o0') + guardaRoupa('gr0') + `<g>${a.svg}</g><g>${j.svg}</g><g>${c.svg}</g>` + etiq('e0c', 'CAIO', 17, '#f28c38') + etiq('e0a', 'ARTHUR', 18, '#3b6fc4') + etiq('e0j', 'JOÃO', 16, '#8a5fc8') + titleSvg('ti0', 'GAMIFICAÇÃO', 'NA MARCENARIA') + confete('cf0', 24);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 2.4], [1.2, 1.0], [4.9, 1.06]]), fx: 540, fy: 1150, blur: lt < 1.0 ? 16 * (1 - lt) : 0 }),
    update(lt) {
      dust('o0', lt); $('gr0').setAttribute('transform', 'translate(990,1400) scale(.7)');
      const w = lt < 1.6;
      setChar(a.id, { x: K(lt, [[0, -120], [1.6, 210]]), y: 1640, scale: .82, t: lt, walk: w ? 1.4 : 0, mouth: 'smile', seed: 1, ...(!w ? { armL: 20, armR: 14 } : {}) });
      setChar(j.id, { x: K(lt, [[0, 1200], [1.6, 870]]), y: 1640, scale: .78, t: lt, flip: 1, walk: w ? 1.4 : 0, mouth: 'smile', seed: 2, hop: lt > 2.8 && lt < 3.4 ? 2 : 0 });
      const waving = lt > 3.0;
      setChar(c.id, { x: 540, y: 1680, scale: .86, t: lt, mouth: say(lt, 3.2, 4.3) ? 'talk' : 'smile', talk: say(lt, 3.2, 4.3), eyes: waving ? 'happy' : 'open', armL: waving ? 150 + Math.sin(lt * 12) * 14 : 18, elbowL: waving ? 30 + Math.sin(lt * 12) * 25 : 15, hop: lt > 1.2 && lt < 1.6 ? 2 : 0, seed: 3 });
      popAt('e0a', lt, 1.7, 210, 1640 - 690 * .82);
      popAt('e0j', lt, 1.9, 870, 1640 - 690 * .78);
      popAt('e0c', lt, 2.1, 540, 1680 - 690 * .86);
      showTitle('ti0', lt, .8, 9, 540, 260);
      confeteUpd('cf0', 24, lt, 1.0);
    }
  };
});

// ================================================================== PARTE 1 — O PROBLEMA (Caio)
// Caio apresenta, marceneiro trabalhando ao fundo
shot(L(1), L(2), () => {
  const c = mk('caio', CAIO), m = mk('caio', MARC);
  const svg = oficina('o1') + `<g>${m.svg}</g>` + serrote('sr1') + `<g>${c.svg}</g>` + nomeSvg('n1', 'CAIO', 17, '#f28c38');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [5.8, 1.18]]), fx: 540, fy: 1200 }),
    update(lt) {
      dust('o1', lt);
      setChar(m.id, { x: 780, y: 1440, scale: .62, t: lt, flip: 1, mouth: 'flat', eyes: 'half', lean: 10, armL: 70 + Math.sin(lt * 9) * 12, elbowL: 50 + Math.sin(lt * 9) * 30, seed: 4 });
      hold('sr1', m.id, 'L', { s: .8, rot: 10 });
      setChar(c.id, { x: 400, y: 1690, scale: .95, t: lt, mouth: 'talk', talk: 1, eyes: 'open', seed: 5, ...gest(lt), lookX: 6 });
      showNome('n1', lt, .2, 5.6);
    }
  };
});

// talento e esforço não faltam: close no marceneiro serrando
shot(L(2), L(3), () => {
  const m = mk('caio', MARC);
  let sp = ''; for (let i = 0; i < 8; i++) sp += `<circle id="sp2${i}" r="7" fill="#e2c48e" display="none"/>`;
  const svg = oficina('o2', { bench: false }) + `<rect x="200" y="1180" width="720" height="60" rx="10" fill="#b5773f" ${st7}/><rect x="560" y="1130" width="420" height="50" rx="6" fill="#e9d2a8" ${st5}/>` + `<g>${m.svg}</g>` + serrote('sr2') + sp + tagS('tg2a', 'TALENTO!', '#3fae6a') + tagS('tg2b', 'ESFORÇO!', '#3b8fe0');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.25], [3.6, 1.4]]), fx: 560, fy: 1100 }),
    update(lt) {
      dust('o2', lt);
      setChar(m.id, { x: 420, y: 1640, scale: .9, t: lt, mouth: lt > 2 ? 'smile' : 'flat', eyes: 'open', brow: -.3, lean: 8, armL: 80 + Math.sin(lt * 10) * 14, elbowL: 40 + Math.sin(lt * 10) * 34, sweat: lt > 1.5, seed: 6, lookX: 12, lookY: 8 });
      hold('sr2', m.id, 'L', { s: .9, rot: 18 });
      for (let i = 0; i < 8; i++) { const q = (lt * 1.6 + i / 8) % 1; showAt('sp2' + i, true, 700 + q * 160 + Math.sin(i) * 30, 1140 - q * 160 + i * 6, 1 - q); }
      popTag('tg2a', lt, .7, 420, 640, 1.6); popTag('tg2b', lt, 1.6, 720, 760, 1.8);
    }
  };
});

// três grandes problemas
shot(L(3), L(4), () => {
  const c = mk('caio', CAIO);
  const svg = oficina('o3') + `<g>${c.svg}</g>` + bigNum('bn3', '3', 360, '#e8453c') + tagS('tg3', 'PROBLEMAS', '#fff', 110);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [2.5, 1.05], [4.8, 1.25]]), fx: 540, fy: 1100 }),
    update(lt) {
      dust('o3', lt);
      const up = lt > 2.6;
      setChar(c.id, { x: 540, y: 1690, scale: .95, t: lt, mouth: 'talk', talk: 1, brow: up ? .6 : 0, eyes: up ? 'wide' : 'open', seed: 7, ...(up ? { armL: 150, elbowL: 20, armR: 14 } : gest(lt, 1)) });
      const b = $('bn3'); if (lt > 2.7) { b.setAttribute('display', 'inline'); b.setAttribute('transform', `translate(540,${640}) scale(${backOut((lt - 2.7) / .3)}) rotate(${Math.sin(lt * 4) * 4})`); } else b.setAttribute('display', 'none');
      popTag('tg3', lt, 3.0, 540, 900, 2.0);
    }
  };
});

// 1) atrasos nas entregas
shot(L(4), L(5), () => {
  const g = mk('caio', GESTOR);
  const svg = oficina('o4') + calendario('cal4') + relogio('rl4') + `<g>${g.svg}</g>` + tagS('tg4', '1. ATRASOS', '#e8453c', 96);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [1.8, 1.12]]), fx: 540, fy: 1000, tx: lt > .6 && lt < .9 ? Math.sin(lt * 80) * 8 : 0 }),
    update(lt) {
      dust('o4', lt);
      $('cal4').setAttribute('transform', `translate(330,620) rotate(-4)`); $('cal4n').textContent = lt < .5 ? '10' : '17';
      const s = $('cal4st'); s.setAttribute('display', lt > .6 ? 'inline' : 'none'); s.setAttribute('transform', `scale(${lt > .6 ? lerp(1.8, 1, clamp((lt - .6) / .15)) : 1})`);
      $('rl4').setAttribute('transform', `translate(810,560) scale(.9)`); $('rl4h').setAttribute('transform', `rotate(${lt * 900})`); $('rl4m').setAttribute('transform', `rotate(${lt * 75})`);
      setChar(g.id, { x: 600, y: 1680, scale: .85, t: lt, mouth: 'O', eyes: 'wide', brow: 1, sweat: 1, armL: 150, elbowL: 120, armR: 150, elbowR: 120, seed: 8, lookY: -10 });
      popTag('tg4', lt, .2, 540, 300, 1.6);
    }
  };
});

// 2) falta de visibilidade: gestor sem saber onde está cada móvel
shot(L(5), L(6), () => {
  const g = mk('caio', GESTOR);
  const svg = oficina('o5') + guardaRoupa('gr5a') + guardaRoupa('gr5b') + guardaRoupa('gr5c') + qmark('q5a') + qmark('q5b') + qmark('q5c') + `<g>${g.svg}</g>` + tagS('tg5', '2. SEM VISIBILIDADE', '#f5a623', 80);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [3.4, 1.0]]), fx: 540, fy: 1100 }),
    update(lt) {
      dust('o5', lt);
      [[200, 'gr5a'], [540, 'gr5b'], [880, 'gr5c']].forEach(([x, id], i) => { $(id).setAttribute('transform', `translate(${x},1300) scale(.55)`); popAt(['q5a', 'q5b', 'q5c'][i], lt, .5 + i * .35, x, 980 + Math.sin(lt * 4 + i) * 10, .8, Math.sin(lt * 3 + i) * 8); });
      setChar(g.id, { x: 540, y: 1690, scale: .85, t: lt, mouth: 'frown', eyes: 'open', brow: .8, lookX: Math.sin(lt * 2.2) * 16, tilt: Math.sin(lt * 2.2) * 6, armL: 110, elbowL: 150, seed: 9 });
      popTag('tg5', lt, .2, 540, 300, 2.8);
    }
  };
});

// 3) desmotivação: bateria fraca, bocejo
shot(L(6), L(7), () => {
  const m = mk('caio', MARC);
  const svg = oficina('o6') + `<g>${m.svg}</g>` + bateria('bt6') + zzz('z6') + tagS('tg6', '3. DESMOTIVAÇÃO', '#7a5fc0', 86);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.3], [2.5, 1.45]]), fx: 540, fy: 1000 }),
    update(lt) {
      dust('o6', lt);
      setChar(m.id, { x: 540, y: 1680, scale: .9, t: lt, mouth: lt > .6 && lt < 1.8 ? 'yawn' : 'flat', eyes: 'half', brow: -.2, headY: 10, tilt: -6, armL: lt > .6 && lt < 1.8 ? 120 : 8, elbowL: lt > .6 && lt < 1.8 ? 120 : 8, armR: 6, seed: 10 });
      popAt('bt6', lt, .2, 760, 620, .9); $('bt6f').setAttribute('width', Math.max(14, 60 - lt * 22));
      const z = $('z6'); z.setAttribute('display', lt > 1 ? 'inline' : 'none'); z.setAttribute('transform', `translate(310,${700 - (lt % 1) * 30})`);
      popTag('tg6', lt, .1, 540, 300, 2.4);
    }
  };
});

// tarefas passadas de boca em boca (telefone sem fio)
shot(L(7), L(8), () => {
  const a = mk('caio', MARC), b = mk('caio', MARC2), d = mk('caio', MARC3);
  const svg = oficina('o7') + `<g>${a.svg}</g><g>${b.svg}</g><g>${d.svg}</g>` + dialogo('d7a', 'Corta 60?') + dialogo('d7b', 'Corta 16?') + dialogo('d7c', 'Cola 6?!') + qmark('q7');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [4.6, 1.1]]), fx: 540, fy: 1180 }),
    update(lt) {
      dust('o7', lt);
      const ph = lt < 1.4 ? 0 : lt < 2.8 ? 1 : 2;
      setChar(a.id, { x: 200, y: 1640, scale: .72, t: lt, mouth: ph === 0 ? 'talk' : 'flat', talk: ph === 0, lean: ph === 0 ? 10 : 0, armL: ph === 0 ? 95 : 10, elbowL: ph === 0 ? 120 : 10, seed: 11, lookX: 12 });
      setChar(b.id, { x: 540, y: 1640, scale: .72, t: lt, mouth: ph === 1 ? 'talk' : 'O', talk: ph === 1, lean: ph === 1 ? 10 : 0, armL: ph === 1 ? 95 : 10, elbowL: ph === 1 ? 120 : 10, eyes: ph === 0 ? 'wide' : 'open', seed: 12, lookX: ph === 0 ? -12 : 12 });
      setChar(d.id, { x: 880, y: 1640, scale: .72, t: lt, flip: 1, mouth: ph === 2 ? 'O' : 'smile', eyes: ph === 2 ? 'wide' : 'open', brow: ph === 2 ? 1 : 0, seed: 13, lookX: 12, armL: ph === 2 ? 130 : 10, elbowL: ph === 2 ? 140 : 10 });
      showBubble('d7a', lt, .1, 1.5, 300, 940); showBubble('d7b', lt, 1.4, 2.9, 640, 940); showBubble('d7c', lt, 2.8, 4.6, 780, 940);
      popAt('q7', lt, 3.2, 900, 820, .7, Math.sin(lt * 5) * 10);
    }
  };
});

// papéis que se perdem
shot(L(8), L(9), () => {
  const m = mk('caio', MARC2);
  let ps = ''; for (let i = 0; i < 6; i++) ps += papel('pp8' + i);
  const svg = oficina('o8') + `<g>${m.svg}</g>` + prancheta('pr8') + ps;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.1], [3.2, 1.0]]), fx: 540, fy: 1100, tx: Math.sin(lt * 2) * 10 }),
    update(lt) {
      dust('o8', lt);
      const run = lt > 1.0;
      setChar(m.id, { x: run ? K(lt, [[1.0, 380], [3.2, 640]]) : 380, y: 1660, scale: .85, t: lt, walk: run ? 2.2 : 0, mouth: run ? 'O' : 'smile', eyes: run ? 'wide' : 'open', brow: run ? 1 : 0, sweat: run, armL: run ? 140 : 60, elbowL: run ? 30 : 60, seed: 14 });
      hold('pr8', m.id, 'R', { s: .7, rot: lt > .6 ? -20 : 0 });
      for (let i = 0; i < 6; i++) flyNote('pp8' + i, lt, .6 + i * .18, 300, 1200, 1250 + (i % 2) * 100, 200 + i * 90, 1.6);
    }
  };
});

// o gestor não sabe em que pé está cada móvel
shot(L(9), L(10), () => {
  const g = mk('caio', GESTOR);
  const svg = oficina('o9') + guardaRoupa('gr9') + qmark('q9', 260) + `<g>${g.svg}</g>` + prancheta('pr9');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [5.4, 1.2]]), fx: 540, fy: 1150 }),
    update(lt) {
      dust('o9', lt);
      $('gr9').setAttribute('transform', `translate(800,1380) scale(.72)`);
      popAt('q9', lt, 1.2, 800, 900, 1, Math.sin(lt * 3) * 10);
      setChar(g.id, { x: 380, y: 1690, scale: .9, t: lt, mouth: lt > 1.2 ? 'frown' : 'flat', eyes: 'open', brow: .7, lookX: 14, armL: 120, elbowL: 150 + Math.sin(lt * 8) * 10, armR: 30, elbowR: 80, seed: 15, tilt: Math.sin(lt * 1.5) * 5 });
      hold('pr9', g.id, 'R', { s: .7 });
    }
  };
});

// corte? fita de borda? montagem?
shot(L(10), L(11), () => {
  const svg = oficina('o10', { bench: false }) + placaSt('pl10a', 'CORTE', '#e8453c') + placaSt('pl10b', 'FITA DE BORDA', '#f5a623') + placaSt('pl10c', 'MONTAGEM', '#3fae6a') + guardaRoupa('gr10') + qmark('q10', 200);
  const xs = [180, 540, 900], tt = [1.0, 2.6, 4.4];
  return {
    svg, cam: lt => ({ s: 1.0, fx: 540, fy: 1100 }),
    update(lt) {
      dust('o10', lt);
      xs.forEach((x, i) => { const on = lt > tt[i] - .2 && lt < tt[i] + 1.3; $(['pl10a', 'pl10b', 'pl10c'][i]).setAttribute('transform', `translate(${x},${on ? 760 : 780}) scale(${on ? .98 : .82})`); $(['pl10a', 'pl10b', 'pl10c'][i]).setAttribute('opacity', on ? 1 : .55); });
      // o móvel pula de estação em estação
      const k = lt < tt[1] - .3 ? 0 : lt < tt[2] - .3 ? 1 : 2, seg = [0, tt[1] - .3, tt[2] - .3][k], p = clamp((lt - seg) / .4);
      const x0 = xs[Math.max(0, k - 1)], x = k === 0 ? xs[0] : lerp(x0, xs[k], easeOut(p)), hopY = k === 0 ? 0 : -Math.sin(p * Math.PI) * 160;
      $('gr10').setAttribute('transform', `translate(${x},${1560 + hopY}) scale(.7)`);
      popAt('q10', lt, .3, x, 1180 + hopY + Math.sin(lt * 5) * 8, .8, Math.sin(lt * 4) * 10);
    }
  };
});

// piloto automático
shot(L(11), L(12), () => {
  const m = mk('caio', MARC);
  const svg = oficina('o11') + `<g>${m.svg}</g>` + ripa('rp11') + zzz('z11') + tagS('tg11', 'PILOTO AUTOMÁTICO', '#9aa3b5', 82);
  return {
    svg, cam: lt => ({ s: 1.05, fx: 540, fy: 1100 }),
    update(lt) {
      dust('o11', lt);
      const x = 150 + ((lt * 200) % 900);
      setChar(m.id, { x, y: 1660, scale: .85, t: lt, walk: .9, mouth: 'flat', eyes: 'half', brow: -.3, armL: 25, swingL: 1, elbowL: 90, seed: 16 });
      hold('rp11', m.id, 'L', { s: .8, rot: 70 });
      const z = $('z11'); z.setAttribute('display', 'inline'); z.setAttribute('transform', `translate(${x + 80},${1000 - (lt % 1) * 30})`);
      popTag('tg11', lt, .2, 540, 360, 3.0);
    }
  };
});

// sem metas claras
shot(L(12), L(13), () => {
  const m = mk('caio', MARC2);
  const alvo = `<g id="alv12">${[150, 110, 70, 30].map((r, i) => `<circle r="${r}" fill="${i % 2 ? '#fff' : '#e8453c'}" ${st5}/>`).join('')}<text y="50" text-anchor="middle" ${LK} font-size="140" fill="#9aa3b5" stroke="${OL2}" stroke-width="8" paint-order="stroke">?</text></g>`;
  const svg = oficina('o12') + alvo + `<g>${m.svg}</g>` + tagS('tg12', 'META?', '#e8453c', 110);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [1.8, 1.1]]), fx: 540, fy: 1000 }),
    update(lt) {
      dust('o12', lt);
      $('alv12').setAttribute('transform', `translate(540,860) rotate(${Math.sin(lt * 3) * 8}) scale(${backOut(lt / .3) * 1.5})`);
      setChar(m.id, { x: 540, y: 1690, scale: .85, t: lt, mouth: 'frown', eyes: 'open', brow: .8, armL: 70, elbowL: 40, armR: 70, elbowR: 40, seed: 17, lookY: -12 });
      popTag('tg12', lt, .3, 540, 360, 1.4);
    }
  };
});

// sem reconhecimento pelo esforço diário
shot(L(13), L(14), () => {
  const m = mk('caio', MARC);
  const svg = oficina('o13') + guardaRoupa('gr13') + `<g>${m.svg}</g>` + dialogo('d13', '…', 140) + tagS('tg13', 'NINGUÉM VIU…', '#9aa3b5', 90);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [4.4, 1.2]]), fx: 600, fy: 1150 }),
    update(lt) {
      dust('o13', lt);
      $('gr13').setAttribute('transform', `translate(760,1440) scale(.68) rotate(${lt < .8 ? 0 : 0})`);
      const done = lt > .8;
      setChar(m.id, { x: 360, y: 1680, scale: .85, t: lt, mouth: done ? (lt > 2.4 ? 'frown' : 'smile') : 'flat', eyes: lt > 2.4 ? 'half' : 'happy', sweat: !done, armL: done && lt < 2.4 ? 150 : 15, elbowL: done && lt < 2.4 ? 20 : 15, armR: done && lt < 2.4 ? 150 : 10, elbowR: done && lt < 2.4 ? 20 : 10, lookX: lt > 1.8 ? Math.sin(lt * 3) * 16 : 10, seed: 18, headY: lt > 2.8 ? 10 : 0 });
      showBubble('d13', lt, 1.8, 3.8, 500, 900);
      popTag('tg13', lt, 2.6, 540, 360, 1.8);
    }
  };
});

// O resultado?
shot(L(14), L(15), () => {
  const c = mk('caio', CAIO);
  const svg = oficina('o14') + `<g>${c.svg}</g>` + qmark('q14', 180, '#ffd23f');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.4], [1.6, 1.8]]), fx: 540, fy: 980 }),
    update(lt) {
      dust('o14', lt);
      setChar(c.id, { x: 540, y: 1690, scale: .95, t: lt, mouth: 'talk', talk: lt < 1.1, eyes: 'half', brow: .8, tilt: 6, armL: 100, elbowL: 150, seed: 19, lookX: -6 });
      popAt('q14', lt, .3, 760, 780, .8, 12);
    }
  };
});

// retrabalho, gargalos, queda na produtividade
shot(L(15), H1, () => {
  const c = mk('caio', CAIO);
  const svg = rays('ry15', '#ffd9d2', '#ffc7bd') + grafico('gf15', false) + `<g>${c.svg}</g>` + tagS('tg15a', 'RETRABALHO', '#e8453c', 86) + tagS('tg15b', 'GARGALOS', '#f5a623', 86) + tagS('tg15c', 'QUEDA!', '#e8453c', 110);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.9, 1.08]]), fx: 540, fy: 1000 }),
    update(lt) {
      spinRays('ry15', lt);
      $('gf15').setAttribute('transform', `translate(540,650) scale(${backOut(lt / .35) * .95})`); grafUpd('gf15', lt, .2, 2.6);
      setChar(c.id, { x: 540, y: 1690, scale: .8, t: lt, mouth: lt > 2.6 ? 'frown' : 'talk', talk: lt < 3.4, eyes: lt > 2.6 ? 'half' : 'open', brow: .6, sweat: lt > 2.6, ...(lt > 2.6 ? { armL: 140, elbowL: 150 } : gest(lt, 2)), seed: 20 });
      popTag('tg15a', lt, .2, 300, 1080, 1.8); popTag('tg15b', lt, 1.2, 780, 1080, 1.8); popTag('tg15c', lt, 2.4, 540, 300, 1.6);
    }
  };
});

// passagem: Caio entrega o tablet pro Arthur
shot(H1, L(16), () => {
  const c = mk('caio', CAIO), a = mk('caio', ARTHUR);
  const svg = oficina('o15b') + `<g>${a.svg}</g><g>${c.svg}</g>` + tablet('tb15') + etiq('e15', 'ARTHUR', 18, '#3b6fc4');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [1.8, 1.08]]), fx: 540, fy: 1150 }),
    update(lt) {
      dust('o15b', lt);
      setChar(c.id, { x: K(lt, [[0, 380], [1.2, 300]]), y: 1660, scale: .86, t: lt, mouth: 'smile', eyes: 'happy', armL: 70, elbowL: 20, seed: 21 });
      setChar(a.id, { x: K(lt, [[0, 1100], [.9, 740]]), y: 1660, scale: .86, t: lt, flip: 1, walk: lt < .9 ? 1.5 : 0, mouth: 'smile', armL: lt > .9 ? 70 : 20, elbowL: lt > .9 ? 20 : 20, seed: 22 });
      if (lt < 1.0) hold('tb15', c.id, 'L', { s: .7 }); else hold('tb15', a.id, 'L', { s: .7 });
      popAt('e15', lt, .8, 740, 1660 - 690 * .86);
    }
  };
});

// ================================================================== PARTE 2 — A SOLUÇÃO (Arthur)
shot(L(16), L(17), () => {
  const a = mk('caio', ARTHUR);
  const svg = oficina('o16') + celularGrande('ph16') + `<g>${a.svg}</g>` + tablet('tb16') + nomeSvg('n16', 'ARTHUR', 18, '#3b6fc4') + tagS('tg16', 'WEB + APP', '#3b8fe0', 100);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [4.6, 1.08]]), fx: 540, fy: 1100 }),
    update(lt) {
      dust('o16', lt);
      const ph = $('ph16'); ph.setAttribute('display', lt > 1.4 ? 'inline' : 'none'); ph.setAttribute('transform', `translate(700,${900 + Math.sin(lt * 2) * 8}) scale(${backOut((lt - 1.4) / .35) * .52}) rotate(6)`); phoneSet('ph16', [1, 1, 1, 1], [0, 0, 0, 0], 0);
      setChar(a.id, { x: 330, y: 1690, scale: .92, t: lt, mouth: 'talk', talk: 1, seed: 23, ...gest(lt, 3), armL: 70, elbowL: 30 });
      hold('tb16', a.id, 'L', { s: .75 });
      showNome('n16', lt, .1, 4.4);
      popTag('tg16', lt, 2.4, 330, 960, 1.8);
    }
  };
});

// gamificação: o app vira jogo
shot(L(17), L(18), () => {
  const ctrl = `<g id="ct17"><path d="M-200,-60 Q-200,-120 -130,-120 L130,-120 Q200,-120 200,-60 L230,80 Q240,150 170,150 Q130,150 100,90 L-100,90 Q-130,150 -170,150 Q-240,150 -230,80 Z" fill="#7a5fc0" ${st7}/><path d="M-130,-40 l0,60 M-160,-10 l60,0" stroke="#fff" stroke-width="18" stroke-linecap="round"/>${[[110, -40, '#e8453c'], [150, 0, '#ffd23f'], [110, 40, '#3fae6a'], [70, 0, '#3b8fe0']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="17" fill="${c}" ${st5}/>`).join('')}</g>`;
  let stars = ''; for (let i = 0; i < 6; i++) stars += `<g id="sr17${i}" display="none"><text text-anchor="middle" ${LK} font-size="90" fill="#ffd23f" stroke="${OL2}" stroke-width="7" paint-order="stroke">★</text></g>`;
  const svg = rays('ry17', '#cfe0ff', '#b8d0ff') + guardaRoupa('gr17') + ctrl + stars + titleSvg('ti17', 'GAMIFICAÇÃO', 'NA OFICINA');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [4.4, 1.1]]), fx: 540, fy: 1000 }),
    update(lt) {
      spinRays('ry17', lt);
      $('gr17').setAttribute('transform', `translate(300,1400) scale(.8) rotate(${Math.sin(lt * 3) * 3})`);
      $('ct17').setAttribute('transform', `translate(740,${1100 + Math.sin(lt * 2.5) * 16}) rotate(${-8 + Math.sin(lt * 2) * 5}) scale(${backOut((lt - .5) / .35) * 1.1})`);
      for (let i = 0; i < 6; i++) { const a = i * 1.05 + lt * .8; showAt('sr17' + i, lt > .8 + i * .15, 540 + Math.cos(a) * 380, 1050 + Math.sin(a) * 300, .7 + .2 * Math.sin(lt * 4 + i)); }
      showTitle('ti17', lt, .2, 9, 540, 280);
    }
  };
});

// cada etapa do móvel vira missão
shot(L(18), L(20), () => {
  const a = mk('caio', ARTHUR);
  const cards = [0, 1, 2, 3].map(i => `<g id="mc18${i}" display="none"><rect x="-200" y="-70" width="400" height="140" rx="30" fill="#fff" ${st7}/><circle cx="-130" r="44" fill="${PH_ICONS[i]}" ${st5}/><text x="-130" y="16" text-anchor="middle" ${LK} font-size="50" fill="#fff">${i + 1}</text><text x="40" y="18" text-anchor="middle" ${LK} font-size="54" fill="${OL2}">MISSÃO ${i + 1}</text></g>`).join('');
  const pieces = [0, 1, 2, 3].map(i => `<rect id="pc18${i}" x="-60" y="-100" width="120" height="200" rx="8" fill="#c98a52" ${st5} display="none"/>`).join('');
  const svg = oficina('o18') + guardaRoupa('gr18') + pieces + cards + `<g>${a.svg}</g>` + tagS('tg18', 'SIMPLES E DIRETA', '#3fae6a', 86);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [8.5, 1.06]]), fx: 540, fy: 1050 }),
    update(lt) {
      dust('o18', lt);
      const br = 4.2; // o móvel se desmonta
      const g = $('gr18'); g.setAttribute('display', lt < br ? 'inline' : 'none'); g.setAttribute('transform', `translate(540,${900}) scale(.7) rotate(${lt > br - .6 ? Math.sin(lt * 40) * 3 : 0})`);
      for (let i = 0; i < 4; i++) {
        const p = clamp((lt - br) / .9), x0 = 540 + (i % 2 ? 50 : -50), y0 = 750 + (i > 1 ? 80 : -80), x1 = 540, y1 = 330 + i * 170;
        showAt('pc18' + i, lt > br && p < 1, lerp(x0, x1, easeOut(p)), lerp(y0, y1, easeOut(p)), 1 - p * .6, p * 360);
        popAt('mc18' + i, lt, br + .8 + i * .15, 540, 330 + i * 170, 1, Math.sin(lt * 2 + i) * 2);
      }
      setChar(a.id, { x: 540, y: 1700, scale: .72, t: lt, mouth: 'talk', talk: 1, seed: 24, ...gest(lt, 4), eyes: lt > br ? 'happy' : 'open' });
      popTag('tg18', lt, .3, 540, 250, 2.6);
    }
  };
});

// funciona assim: um projeto entra na oficina
shot(L(20), L(22), () => {
  const a = mk('caio', ARTHUR);
  const pasta = `<g id="ps20"><rect x="-200" y="-150" width="400" height="300" rx="20" fill="#f5c531" ${st7}/><rect x="-200" y="-180" width="160" height="50" rx="14" fill="#f5c531" ${st7}/><rect x="-170" y="-110" width="340" height="230" rx="10" fill="#fff" ${st5}/>
    <text y="-56" text-anchor="middle" ${LK} font-size="44" fill="${OL2}">PROJETO</text><text y="-4" text-anchor="middle" ${PP} font-size="34" fill="#3b6fc4">Guarda-roupa</text><g transform="translate(0,112) scale(.18)">${guardaRoupa('mini20')}</g></g>`;
  const porta = `<rect x="700" y="600" width="300" height="800" fill="#7a5a3e" ${st7}/><rect x="720" y="620" width="260" height="780" fill="#2b2745"/>`;
  const svg = oficina('o20') + porta + pasta + `<g>${a.svg}</g>`;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [4.6, 1.15]]), fx: 600, fy: 1050 }),
    update(lt) {
      dust('o20', lt);
      const p = clamp((lt - 1.6) / 1.2);
      $('ps20').setAttribute('transform', `translate(${lerp(1300, 760, easeOut(p))},${900 + Math.sin(lt * 3) * 8}) rotate(${(1 - p) * 20 + Math.sin(lt * 2) * 3}) scale(.9)`);
      setChar(a.id, { x: 300, y: 1690, scale: .9, t: lt, mouth: 'talk', talk: 1, seed: 25, armL: 88, elbowL: 5, lookX: 14, eyes: 'open', brow: .3 });
    }
  };
});

// dividido em etapas no sistema: as 4 missões aparecem no celular
shot(L(22), L(27), () => {
  const svg = rays('ry22', '#dfeaff', '#cfe0ff') + celularGrande('ph22') + tagS('tg22', 'ETAPAS CLARAS', '#3b8fe0', 90);
  const rowT = [L(23), L(24), L(25), L(26)].map(t => t - L(22));
  return {
    svg, cam: lt => { const ks = [[0, .95], [rowT[0] - .2, 1.0]]; rowT.forEach((t, i) => ks.push([t + .2, 1.3], [(rowT[i + 1] || t + 1.6) - .1, 1.34])); const fs = [[0, 960], [rowT[0] - .2, 960]]; rowT.forEach((t, i) => fs.push([t + .2, 980 + (-300 + i * 150) * .92], [(rowT[i + 1] || t + 1.6) - .1, 980 + (-300 + i * 150) * .92])); return { s: K(lt, ks), fx: 540, fy: K(lt, fs) }; },
    update(lt) {
      spinRays('ry22', lt);
      $('ph22').setAttribute('transform', `translate(540,${980 + Math.sin(lt * 1.5) * 6}) scale(${backOut(lt / .4) * .92})`);
      phoneSet('ph22', rowT.map(t => (lt - t) / .4), [0, 0, 0, 0], 0);
      popTag('tg22', lt, .3, 540, 220, 2.8);
    }
  };
});

// o marceneiro acessa pelo celular/tablet da oficina
shot(L(27), L(28), () => {
  const m = mk('caio', MARC), b = mk('caio', MARC2);
  const svg = oficina('o27') + `<g>${b.svg}</g>` + celular('cl27') + `<g>${m.svg}</g>` + tablet('tb27');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [5.4, 1.12]]), fx: 520, fy: 1120 }),
    update(lt) {
      dust('o27', lt);
      setChar(b.id, { x: 780, y: 1480, scale: .64, t: lt, flip: 1, mouth: 'smile', armL: 60, elbowL: 110, seed: 26, lookY: 10, headY: 6 });
      hold('cl27', b.id, 'L', { s: .9 });
      setChar(m.id, { x: 360, y: 1690, scale: .9, t: lt, mouth: 'smile', eyes: 'open', armL: 65, elbowL: 50, armR: 40, elbowR: 110 + Math.sin(lt * 6) * 10, seed: 27, lookX: 10, lookY: 10, headY: 4 });
      hold('tb27', m.id, 'L', { s: .85, rot: -8 });
    }
  };
});

// escolhe ou visualiza a tarefa (close no tablet)
shot(L(28), L(29), () => {
  const dedo = `<g id="dd28"><path d="M0,0 l0,-90 q0,-26 24,-26 q24,0 24,26 l0,70 l60,10 q40,8 34,50 l-14,90 l-140,0 l-30,-90 q-6,-30 20,-36 Z" fill="#c98b62" ${st7}/></g>`;
  const svg = rays('ry28', '#e8f4ff', '#d6e9ff') + celularGrande('ph28') + dedo + tagS('tg28', 'EM ANDAMENTO', '#f5a623', 80);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.3], [2.6, 1.45]]), fx: 540, fy: 800 }),
    update(lt) {
      spinRays('ry28', lt);
      $('ph28').setAttribute('transform', 'translate(540,980) scale(.92)'); phoneSet('ph28', [1, 1, 1, 1], [1, 0, 0, 0], .25);
      const p = clamp((lt - .3) / .7), tap = lt > 1.0 && lt < 1.2 ? 10 : 0;
      $('dd28').setAttribute('transform', `translate(${lerp(980, 712, easeOut(p))},${lerp(1400, 962, easeOut(p)) + tap})`);
      const r = $('ph28r1'); r.querySelector('rect').setAttribute('stroke', lt > 1.0 ? '#f5a623' : '#c3c9d6'); r.querySelector('rect').setAttribute('stroke-width', lt > 1.0 ? 12 : 5);
      popTag('tg28', lt, 1.1, 540, 1250, 1.4);
    }
  };
});

// terminou o corte → marca a missão como concluída
shot(L(29), L(30), () => {
  const m = mk('caio', MARC);
  const svg = oficina('o29') + `<g>${m.svg}</g>` + tablet('tb29') + check('ck29', 2.2) + tagS('tg29', 'MISSÃO CONCLUÍDA!', '#2fae60', 84);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [2.3, 1.0], [2.7, 1.25], [5.2, 1.3]]), fx: 540, fy: 1050 }),
    update(lt) {
      dust('o29', lt);
      const cut = lt < 2.0;
      setChar(m.id, { x: 470, y: 1690, scale: .9, t: lt, mouth: cut ? 'flat' : 'smile', eyes: cut ? 'open' : 'happy', brow: cut ? -.3 : .3, sweat: cut, armL: cut ? 30 : 70, elbowL: cut ? 20 : 50, armR: cut ? 30 : 50, elbowR: cut ? 20 : 120, hop: lt > 3.0 && lt < 3.6 ? 3 : 0, seed: 28, lookY: 10 });
      if (cut) $('tb29').setAttribute('display', 'none'); else hold('tb29', m.id, 'L', { s: .9, rot: -8 });
      popAt('ck29', lt, 2.6, 540, 640, 1, Math.sin(lt * 4) * 4);
      popTag('tg29', lt, 2.8, 540, 330, 2.2);
    }
  };
});

// com um clique ganha pontos
shot(L(30), L(31), () => {
  const m = mk('caio', MARC);
  let st = ''; for (let i = 0; i < 8; i++) st += `<g id="st30${i}" display="none"><text text-anchor="middle" ${LK} font-size="70" fill="#ffd23f" stroke="${OL2}" stroke-width="6" paint-order="stroke">★</text></g>`;
  const svg = rays('ry30', '#fff2c2', '#ffe794') + `<g>${m.svg}</g>` + st + bigNum('bn30', '+50 PONTOS', 130, '#2fae60');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3, 1.12]]), fx: 540, fy: 1050 }),
    update(lt) {
      spinRays('ry30', lt);
      setChar(m.id, { x: 540, y: 1700, scale: .92, t: lt, mouth: 'O', eyes: 'happy', brow: 1, armL: 150, elbowL: 20, armR: 150, elbowR: 20, hop: 3, seed: 29 });
      for (let i = 0; i < 8; i++) { const q = clamp((lt - .3 - i * .1) / 1.2); showAt('st30' + i, q > 0 && q < 1, 540 + Math.cos(i * .8) * 420 * q, 900 - Math.sin(i * .8 + .4) * 380 * q, 1 - q * .4, q * 200); }
      showPop('bn30', lt, .3, 540, 430 + Math.sin(lt * 3) * 8, 1);
    }
  };
});

// o status do projeto atualiza em tempo real para toda a equipe
shot(L(31), H2, () => {
  const g = mk('caio', GESTOR), b = mk('caio', MARC2), d = mk('caio', MARC3);
  const ping = id => `<g id="${id}" display="none">${[0, 1, 2].map(i => `<path d="M${-30 - i * 22},${-30 - i * 22} A${42 + i * 31},${42 + i * 31} 0 0 1 ${30 + i * 22},${-30 - i * 22}" fill="none" stroke="#3fae6a" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>`;
  const svg = oficina('o31') + celularGrande('ph31') + `<g>${b.svg}</g><g>${d.svg}</g><g>${g.svg}</g>` + celular('cl31a') + celular('cl31b') + celular('cl31c') + ping('pg31a') + ping('pg31b') + ping('pg31c') + tagS('tg31', 'TEMPO REAL', '#3fae6a', 100);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [6.7, 1.05]]), fx: 540, fy: 1050 }),
    update(lt) {
      dust('o31', lt);
      $('ph31').setAttribute('transform', `translate(540,${640 + Math.sin(lt * 1.5) * 6}) scale(${backOut(lt / .35) * .5})`);
      const pct = lt < 1.5 ? .25 : lt < 3 ? lerp(.25, .5, clamp((lt - 1.5) / .8)) : .5;
      phoneSet('ph31', [1, 1, 1, 1], [1, lt > 1.5, 0, 0], pct);
      const xs = [200, 540, 880], ids = [b.id, g.id, d.id];
      ids.forEach((id, i) => {
        const happy = lt > 1.7 + i * .3;
        setChar(id, { x: xs[i], y: 1680, scale: .72, t: lt, flip: i === 2 ? 1 : 0, mouth: happy ? 'smile' : 'flat', eyes: happy ? 'happy' : 'open', armL: 60, elbowL: 110, ...(i === 1 && lt > 3.4 ? { armR: 120, elbowR: 30 } : {}), seed: 30 + i, lookY: 10 });
        hold(['cl31a', 'cl31b', 'cl31c'][i], id, 'L', { s: 1 });
        const [hx, hy] = handXY(id, 'L'); popAt(['pg31a', 'pg31b', 'pg31c'][i], lt, 1.7 + i * .3, hx, hy - 130, .8 + .1 * Math.sin(lt * 8));
      });
      popTag('tg31', lt, 3.8, 540, 200, 2.4);
    }
  };
});

// passagem: Arthur chama o João
shot(H2, L(32), () => {
  const a = mk('caio', ARTHUR), j = mk('caio', JOAO);
  const svg = oficina('o31b') + `<g>${a.svg}</g><g>${j.svg}</g>` + etiq('e31', 'JOÃO', 16, '#8a5fc8');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [1.8, 1.08]]), fx: 540, fy: 1150 }),
    update(lt) {
      dust('o31b', lt);
      setChar(a.id, { x: 320, y: 1660, scale: .86, t: lt, mouth: 'smile', eyes: 'happy', armL: 88, elbowL: 5, seed: 33, lookX: 12 });
      setChar(j.id, { x: K(lt, [[0, 1150], [1.0, 760]]), y: 1660, scale: .84, t: lt, flip: 1, walk: lt < 1.0 ? 1.6 : 0, mouth: 'smile', armL: lt > 1.0 ? 150 + Math.sin(lt * 12) * 14 : 20, elbowL: lt > 1.0 ? 30 : 20, seed: 34 });
      popAt('e31', lt, .9, 760, 1660 - 690 * .84);
    }
  };
});

// ================================================================== PARTE 3 — IMPLEMENTAÇÃO E PRODUTIVIDADE (João)
shot(L(32), L(34), () => {
  const j = mk('caio', JOAO);
  const svg = oficina('o32') + grafico('gf32', true) + `<g>${j.svg}</g>` + qmark('q32a', 150, '#ffd23f') + qmark('q32b', 110, '#ffd23f') + nomeSvg('n32', 'JOÃO', 16, '#8a5fc8');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [6.6, 1.1]]), fx: 540, fy: 1100 }),
    update(lt) {
      dust('o32', lt);
      $('gf32').setAttribute('transform', `translate(720,820) scale(${backOut((lt - 1.4) / .35) * .55})`); $('gf32').setAttribute('display', lt > 1.4 ? 'inline' : 'none'); grafUpd('gf32', lt, 1.8, 1.6);
      setChar(j.id, { x: 330, y: 1690, scale: .9, t: lt, mouth: 'talk', talk: 1, brow: .4, seed: 35, ...gest(lt, 5), lookX: 8 });
      popAt('q32a', lt, 4.4, 600, 640, 1, Math.sin(lt * 4) * 10); popAt('q32b', lt, 4.7, 860, 560, 1, Math.sin(lt * 4 + 1) * 10);
      showNome('n32', lt, .1, 4.6);
    }
  };
});

// rápida e sem burocracia
shot(L(34), L(35), () => {
  const j = mk('caio', JOAO);
  let pp = ''; for (let i = 0; i < 7; i++) pp += `<rect x="-120" y="${-i * 34}" width="240" height="30" rx="4" fill="#fff" ${st5} transform="rotate(${(i % 3 - 1) * 4})"/>`;
  const svg = oficina('o34') + `<g id="pl34">${pp}<text y="-260" text-anchor="middle" ${PP} font-size="34" fill="${OL2}">burocracia</text></g>` + xis('x34') + cronometro('cr34') + `<g>${j.svg}</g>` + tagS('tg34', 'RÁPIDA!', '#3fae6a', 110);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.7, 1.1]]), fx: 540, fy: 1050 }),
    update(lt) {
      dust('o34', lt);
      popAt('cr34', lt, .2, 290, 700, .9); $('cr34h').setAttribute('transform', `rotate(${lt * 200})`);
      $('pl34').setAttribute('transform', `translate(790,900)`); popAt('x34', lt, 2.0, 790, 790, .55);
      setChar(j.id, { x: 540, y: 1700, scale: .86, t: lt, mouth: 'talk', talk: 1, eyes: 'open', seed: 36, ...gest(lt, 6) });
      popTag('tg34', lt, .4, 300, 400, 1.6);
    }
  };
});

// não exige computadores caros
shot(L(35), L(36), () => {
  const svg = rays('ry35', '#e8e4f6', '#dcd6f2') + computador('pc35') + xis('x35');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [2.2, 1.1]]), fx: 540, fy: 960, tx: lt > .8 && lt < 1.1 ? Math.sin(lt * 90) * 10 : 0 }),
    update(lt) {
      spinRays('ry35', lt);
      $('pc35').setAttribute('transform', `translate(470,1080) scale(${backOut(lt / .3) * 1.1})`);
      popAt('x35', lt, .8, 540, 980, 1.2);
    }
  };
});

// acesso ao site ou app na própria bancada
shot(L(36), L(37), () => {
  const m = mk('caio', MARC3);
  const suporte = `<g id="sup36"><rect x="-14" y="-20" width="28" height="70" fill="#9aa3b5" ${st5}/><rect x="-80" y="40" width="160" height="22" rx="8" fill="#9aa3b5" ${st5}/></g>`;
  const wifi = `<g id="wf36">${[0, 1, 2].map(i => `<path d="M${-30 - i * 26},${-10 - i * 22} A${40 + i * 34},${40 + i * 34} 0 0 1 ${30 + i * 26},${-10 - i * 22}" fill="none" stroke="#3b8fe0" stroke-width="12" stroke-linecap="round"/>`).join('')}<circle r="12" fill="#3b8fe0"/></g>`;
  const svg = oficina('o36') + suporte + tablet('tb36') + wifi + `<g>${m.svg}</g>` + tagS('tg36a', 'SITE', '#3b8fe0', 90) + tagS('tg36b', 'APP', '#7a5fc0', 90);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.3], [2.6, 1.15], [5.5, 1.0]]), fx: 620, fy: 1050 }),
    update(lt) {
      dust('o36', lt);
      $('sup36').setAttribute('transform', 'translate(660,1110)'); showAt('tb36', true, 660, 1110, 1.1);
      $('wf36').setAttribute('transform', `translate(660,820) scale(${.9 + .08 * Math.sin(lt * 5)})`);
      setChar(m.id, { x: 330, y: 1690, scale: .88, t: lt, mouth: 'smile', eyes: 'open', armL: 75, elbowL: 30 + Math.sin(lt * 5) * 10, seed: 37, lookX: 14 });
      popTag('tg36a', lt, .8, 860, 640, 2.0); popTag('tg36b', lt, 1.6, 900, 780, 2.0);
    }
  };
});

// treinamento de poucos minutos
shot(L(37), L(38), () => {
  const j = mk('caio', JOAO), a = mk('caio', MARC), b = mk('caio', MARC2);
  const svg = oficina('o37') + `<g>${a.svg}</g><g>${b.svg}</g><g>${j.svg}</g>` + tablet('tb37') + cronometro('cr37') + tagS('tg37', 'TREINAMENTO RÁPIDO', '#3fae6a', 76);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [4, 1.06]]), fx: 540, fy: 1120 }),
    update(lt) {
      dust('o37', lt);
      setChar(a.id, { x: 680, y: 1600, scale: .7, t: lt, flip: 1, mouth: lt > 2 ? 'smile' : 'flat', eyes: lt > 2 ? 'happy' : 'open', seed: 38, lookX: 10, armL: lt > 2.4 ? 120 : 10, elbowL: lt > 2.4 ? 20 : 10 });
      setChar(b.id, { x: 920, y: 1600, scale: .7, t: lt, flip: 1, mouth: 'smile', seed: 39, lookX: 10 });
      setChar(j.id, { x: 300, y: 1700, scale: .86, t: lt, mouth: 'talk', talk: 1, armL: 85, elbowL: 10, seed: 40, lookX: 12 });
      hold('tb37', j.id, 'L', { s: .8, rot: 10 });
      popAt('cr37', lt, .4, 820, 760, .6); $('cr37h').setAttribute('transform', `rotate(${lt * 120})`);
      popTag('tg37', lt, .2, 540, 330, 3.0);
    }
  };
});

// o motor da produtividade é o engajamento
shot(L(38), L(39), () => {
  const fogo = `<g id="fg38"><path d="M0,0 Q-70,-60 -30,-150 Q-10,-90 10,-110 Q0,-180 60,-220 Q40,-120 80,-80 Q100,-40 60,0 Z" fill="#f5a623" ${st7}/><path d="M10,-10 Q-20,-50 0,-100 Q20,-60 40,-60 Q50,-30 30,-10 Z" fill="#ffd23f"/></g>`;
  const svg = rays('ry38', '#ffe7d2', '#ffd8b8') + engrenagem('eg38a', 170, '#9aa3b5', 60, 380, 900) + engrenagem('eg38b', 120, '#3b8fe0', -85, 690, 760) + engrenagem('eg38c', 90, '#f5c531', 110, 700, 1080) + fogo + titleSvg('ti38', 'ENGAJAMENTO', '= PRODUTIVIDADE');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.15], [4, 1.0]]), fx: 540, fy: 960 }),
    update(lt) {
      spinRays('ry38', lt);
      $('fg38').setAttribute('transform', `translate(380,${940}) scale(${backOut((lt - .4) / .3) * (1 + .06 * Math.sin(lt * 14))},${backOut((lt - .4) / .3) * (1 + .08 * Math.sin(lt * 11))})`);
      showTitle('ti38', lt, .8, 9, 540, 330);
    }
  };
});

// pontos somam no perfil do profissional
shot(L(39), L(40), () => {
  let ck = ''; for (let i = 0; i < 6; i++) ck += check('k39' + i, .7);
  const svg = rays('ry39', '#dfeaff', '#cfe0ff') + perfilSvg('pf39') + ck + tagS('tg39', 'AO LONGO DO MÊS', '#3b6fc4', 90);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [6, 1.1]]), fx: 540, fy: 960 }),
    update(lt) {
      spinRays('ry39', lt);
      $('pf39').setAttribute('transform', `translate(540,960) scale(${backOut(lt / .35) * 1.15})`);
      const p = clamp((lt - .8) / 4.2), pts = Math.round(easeOut(p) * 1250 / 50) * 50;
      $('pf39m').textContent = Math.round(pts / 50); $('pf39p').textContent = pts.toLocaleString('pt-BR'); $('pf39x').setAttribute('width', 640 * easeOut(p));
      for (let i = 0; i < 6; i++) popAt('k39' + i, lt, 1 + i * .7, 140 + i * 160, 1430 + (i % 2) * 30, 1, 0, 1 + i * .7 + .9);
      popTag('tg39', lt, .3, 540, 360, 2.4);
    }
  };
});

// ranking automático no fim do mês
shot(L(40), L(41), () => {
  const cal = `<g id="cl40"><rect x="-90" y="-100" width="180" height="190" rx="16" fill="#fff" ${st5}/><rect x="-90" y="-100" width="180" height="56" rx="16" fill="#e8453c" ${st5}/><text y="-58" text-anchor="middle" ${LK} font-size="34" fill="#fff">FIM DO</text><text y="40" text-anchor="middle" ${LK} font-size="72" fill="${OL2}">MÊS</text></g>`;
  const svg = rays('ry40', '#ece4ff', '#ddd0ff') + rankingSvg('rk40') + cal + trofeu('tf40');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [6, 1.06]]), fx: 540, fy: 1000 }),
    update(lt) {
      spinRays('ry40', lt);
      $('rk40').setAttribute('transform', `translate(540,1060) scale(${backOut((lt - .3) / .35) * .98})`);
      for (let i = 0; i < 5; i++) { const q = clamp((lt - 1.4 - (4 - i) * .45) / .4); const r = $('rk40r' + i); r.setAttribute('opacity', q); r.setAttribute('transform', `translate(${(1 - easeOut(q)) * 600},0)`); }
      $('cl40').setAttribute('transform', `translate(180,${300 + Math.sin(lt * 2) * 6}) rotate(-8) scale(${backOut(lt / .3)})`);
      popAt('tf40', lt, 4, 880, 500, .75, Math.sin(lt * 3) * 6);
    }
  };
});

// e o melhor: todo mundo ganha
shot(L(41), L(42), () => {
  const cs = [mk('caio', MARC), mk('caio', MARC2), mk('caio', MARC3), mk('caio', GESTOR)];
  const svg = oficina('o41') + cs.map(c => `<g>${c.svg}</g>`).join('') + confete('cf41', 30) + titleSvg('ti41', 'TODO MUNDO', 'GANHA!');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.2, 1.1]]), fx: 540, fy: 1150 }),
    update(lt) {
      dust('o41', lt);
      cs.forEach((c, i) => setChar(c.id, { x: 150 + i * 260, y: 1650 + (i % 2) * 20, scale: .66, t: lt + i * .3, flip: i > 1 ? 1 : 0, mouth: 'O', eyes: 'happy', armL: 150, elbowL: 20, armR: 150, elbowR: 20, hop: 3, seed: 41 + i }));
      confeteUpd('cf41', 30, lt, .2);
      showTitle('ti41', lt, .3, 9, 540, 330);
    }
  };
});

// premiações para o topo do ranking
shot(L(42), L(43), () => {
  const m = mk('caio', MARC), b = mk('caio', MARC2), d = mk('caio', MARC3);
  const podio = `<rect x="390" y="1300" width="300" height="300" fill="#ffd23f" ${st7}/><text x="540" y="1440" text-anchor="middle" ${LK} font-size="110" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">1</text>
    <rect x="90" y="1400" width="300" height="200" fill="#c9d1dc" ${st7}/><text x="240" y="1520" text-anchor="middle" ${LK} font-size="90" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">2</text>
    <rect x="690" y="1450" width="300" height="150" fill="#d9905a" ${st7}/><text x="840" y="1550" text-anchor="middle" ${LK} font-size="80" fill="#fff" stroke="${OL2}" stroke-width="8" paint-order="stroke">3</text>`;
  const svg = rays('ry42', '#fff2c2', '#ffe794') + podio + `<g>${b.svg}</g><g>${d.svg}</g><g>${m.svg}</g>` + trofeu('tf42') + medalha('md42a', '#c9d1dc', 2) + medalha('md42b', '#d9905a', 3) + tagS('tg42', 'PREMIAÇÕES!', '#f5a623', 100) + confete('cf42', 20);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [3.9, 1.08]]), fx: 540, fy: 1100 }),
    update(lt) {
      spinRays('ry42', lt);
      setChar(m.id, { x: 540, y: 1300, scale: .62, t: lt, mouth: 'O', eyes: 'happy', armL: 150, elbowL: 30, armR: 30, elbowR: 20, hop: lt > 1 ? 2 : 0, seed: 45 });
      setChar(b.id, { x: 240, y: 1400, scale: .6, t: lt, mouth: 'smile', eyes: 'happy', armL: 40, elbowL: 120, seed: 46 });
      setChar(d.id, { x: 840, y: 1450, scale: .6, t: lt, flip: 1, mouth: 'smile', eyes: 'happy', armL: 40, elbowL: 120, seed: 47 });
      if (lt > .5) hold('tf42', m.id, 'L', { s: .8 * backOut((lt - .5) / .3) }); else $('tf42').setAttribute('display', 'none');
      const [bx, by] = handXY(b.id, 'L'), [dx, dy] = handXY(d.id, 'L');
      popAt('md42a', lt, .9, 240, 1400 - 380, .7); popAt('md42b', lt, 1.1, 840, 1450 - 380, .7);
      popTag('tg42', lt, .2, 540, 300, 2.6);
      confeteUpd('cf42', 20, lt, .5);
    }
  };
});

// bonificação coletiva: meta mensal de entregas no prazo
shot(L(43), L(45), () => {
  const cs = [mk('caio', MARC), mk('caio', MARC2), mk('caio', MARC3), mk('caio', GESTOR)];
  let ns = ''; for (let i = 0; i < 8; i++) ns += noteSvg('nt43' + i, '50');
  const svg = oficina('o43') + metaSvg('mt43') + cs.map(c => `<g>${c.svg}</g>`).join('') + ns + confete('cf43', 30) + tagS('tg43', 'BÔNUS COLETIVO', '#2fae60', 90);
  const T100 = L(44) - L(43) + 3.4;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [T100, 1.05], [7.8, 1.12]]), fx: 540, fy: 1050 }),
    update(lt) {
      dust('o43', lt);
      $('mt43').setAttribute('transform', `translate(540,700) scale(${backOut(lt / .35) * .95})`);
      const p = clamp((lt - 1.0) / (T100 - 1.0)); $('mt43f').setAttribute('width', 748 * easeOut(p)); $('mt43t').textContent = Math.round(easeOut(p) * 100) + '%';
      $('mt43b').setAttribute('display', lt > T100 ? 'inline' : 'none');
      const win = lt > T100;
      cs.forEach((c, i) => setChar(c.id, { x: 150 + i * 260, y: 1660, scale: .64, t: lt + i * .2, flip: i > 1 ? 1 : 0, mouth: win ? 'O' : 'smile', eyes: win ? 'happy' : 'open', armL: win ? 150 : 20, elbowL: win ? 20 : 20, armR: win ? 150 : 14, elbowR: 20, hop: win ? 3 : 0, seed: 48 + i, lookY: -12 }));
      for (let i = 0; i < 8; i++) flyNote('nt43' + i, lt, T100 + .2 + i * .12, 540, 820, 150 + (i % 4) * 260, 1150, .9);
      confeteUpd('cf43', 30, lt, T100);
      popTag('tg43', lt, .2, 540, 240, 2.6);
    }
  };
});

// benefícios: microgestão, autonomia, atrasos, ambiente leve, produtivo
shot(L(45), L(50), () => {
  const j = mk('caio', JOAO);
  const svg = rays('ry45', '#dff5e6', '#c8eed4') + beneficiosSvg('bf45') + grafico('gf45', true) + `<g>${j.svg}</g>`;
  const rt = [L(45), L(46), L(47), L(48), L(49)].map(t => t - L(45));
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [14.9, 1.05]]), fx: 540, fy: 960 }),
    update(lt) {
      spinRays('ry45', lt);
      const showG = lt > rt[4];
      $('bf45').setAttribute('transform', `translate(540,${showG ? K(lt, [[rt[4], 720], [rt[4] + .6, 640]]) : 720}) scale(${backOut(lt / .35) * (showG ? K(lt, [[rt[4], .92], [rt[4] + .6, .7]]) : .92)})`);
      for (let i = 0; i < 5; i++) popAt('bf45r' + i, lt, rt[i] + .3, 0, 0, 1);
      $('gf45').setAttribute('display', showG ? 'inline' : 'none'); $('gf45').setAttribute('transform', `translate(760,1260) scale(${backOut((lt - rt[4]) / .35) * .42})`); grafUpd('gf45', lt, rt[4] + .3, 1.4);
      setChar(j.id, { x: 260, y: 1700, scale: .72, t: lt, mouth: 'talk', talk: 1, seed: 52, ...gest(lt, 7), eyes: 'happy' });
    }
  };
});

// Muito obrigado!
shot(L(50), DUR, () => {
  const c = mk('caio', CAIO), a = mk('caio', ARTHUR), j = mk('caio', JOAO);
  const svg = oficina('o50') + `<g>${a.svg}</g><g>${j.svg}</g><g>${c.svg}</g>` + etiq('e50c', 'CAIO', 17, '#f28c38') + etiq('e50a', 'ARTHUR', 18, '#3b6fc4') + etiq('e50j', 'JOÃO', 16, '#8a5fc8') + titleSvg('ti50', 'MUITO', 'OBRIGADO!') + confete('cf50', 40);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.25], [1.2, 1.0], [5.6, 1.04]]), fx: 540, fy: 1150 }),
    update(lt) {
      dust('o50', lt);
      const wv = (p) => ({ armL: 150 + Math.sin(lt * 12 + p) * 14, elbowL: 30 + Math.sin(lt * 12 + p) * 25 });
      setChar(a.id, { x: 210, y: 1640, scale: .82, t: lt, mouth: 'smile', eyes: 'happy', ...wv(1), seed: 53 });
      setChar(j.id, { x: 870, y: 1640, scale: .78, t: lt, flip: 1, mouth: 'smile', eyes: 'happy', ...wv(2), seed: 54 });
      setChar(c.id, { x: 540, y: 1680, scale: .86, t: lt, mouth: lt < 1.1 ? 'talk' : 'smile', talk: lt < 1.1, eyes: 'happy', ...wv(0), seed: 55 });
      popAt('e50a', lt, .4, 210, 1640 - 690 * .82); popAt('e50j', lt, .5, 870, 1640 - 690 * .78); popAt('e50c', lt, .6, 540, 1680 - 690 * .86);
      showTitle('ti50', lt, .2, 99, 540, 300);
      confeteUpd('cf50', 40, lt, .3);
    }
  };
});
