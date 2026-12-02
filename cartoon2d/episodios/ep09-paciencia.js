// Episódio 9 (estilo 2): "Na minha cidade, perder a paciência custa dez reais."
// O dinheiro vai pra quem te tirou do sério. A Lia, irmã de 4 anos do Caio, descobre isso…
// e termina rica, de bicicleta nova.
LINES = [
  [0.3, 2.9, 'Na minha cidade, perder a paciência custa dez reais.'],
  [3.1, 5.4, 'E o dinheiro vai pra quem te tirou do sério.'],
  [5.6, 8.2, 'Eu sou o Caio. E essa é a Lia, minha irmã de quatro anos.'],
  [8.4, 10.6, '“Por quê?” “Por quê?” “Por quê?”'],
  [10.8, 12.4, 'Menos dez.'],
  [12.6, 14.6, 'Ela rabiscou meu dever.'],
  [14.8, 16.2, 'Menos dez.'],
  [16.4, 18.6, 'Tocou bateria às seis da manhã.'],
  [18.8, 20.2, 'Menos dez.'],
  [20.4, 22.8, 'Sobrou vinte. Respirei fundo… e fiquei calmo.'],
  [23.0, 25.4, 'Ela tentou de tudo. Nada.'],
  [25.6, 27.6, 'Aí ela foi atrás do vovô… do vizinho…'],
  [27.8, 29.8, 'Quatro anos. E já comprou uma bicicleta.'],
];

const LIA = { kid: 1, skin: '#9a6440', shirt: '#ff8fb1', dress: '#ff8fb1', shoe: '#e8453c', hair: 'pigtails', hairCol: '#2a1a14', tie: '#ffd23f', pocket: 0 };
const KIDN = { kid: 1, skin: '#f0c09a', shirt: '#5fb3e0', stripe: '#fff', shorts: '#6b4fa0', shoe: '#e8453c', hair: 'short', hairCol: '#c8742c', pocket: 0 };
const pillY = (y, s, kid = 1) => y - (kid ? 690 : 720) * s;
const CAIO = t => t < 11.4 ? 50 : t < 15.3 ? 40 : t < 19.3 ? 30 : 20;
const LIAV = t => t < 11.4 ? 0 : t < 15.3 ? 10 : t < 19.3 ? 20 : t < 26.0 ? 30 : t < 26.7 ? 40 : t < 27.4 ? 50 : 60;
const home = (tag) => room2({ wall: '#cfe6c8', floor: '#c98a52' })
  + `<rect x="80" y="420" width="300" height="300" fill="#cdeeff" stroke="${OL2}" stroke-width="8"/><path d="M230,420 L230,720 M80,570 L380,570" stroke="${OL2}" stroke-width="6"/><path d="M60,410 Q230,470 400,410" fill="#e8453c" stroke="${OL2}" stroke-width="6"/>
     <rect x="600" y="430" width="160" height="200" fill="#fff" stroke="${OL2}" stroke-width="7"/><circle cx="680" cy="510" r="44" fill="#ffd23f" stroke="${OL2}" stroke-width="5"/>
     <rect x="560" y="1120" width="520" height="220" rx="30" fill="#3b6fc4" stroke="${OL2}" stroke-width="8"/><rect x="540" y="1040" width="80" height="300" rx="30" fill="#2f5aa0" stroke="${OL2}" stroke-width="7"/>
     <g id="${tag}clock" transform="translate(920,330)"><circle r="62" fill="#fff" stroke="${OL2}" stroke-width="8"/><path class="mh" d="M0,0 L0,-40" stroke="${OL2}" stroke-width="7" stroke-linecap="round"/><path class="hh" d="M0,0 L0,26" stroke="${OL2}" stroke-width="8" stroke-linecap="round"/></g>`;
const steamSvg = id => `<g id="${id}">${[0, 1, 2, 3].map(() => `<circle class="sm" r="34" fill="#fff" stroke="${OL2}" stroke-width="5"/>`).join('')}</g>`;
function steam(id, lt, on, x, y, s) { $(id).querySelectorAll('.sm').forEach((c, i) => { const p = ((lt * 1.4 + i / 4) % 1); const sd = i % 2 ? 1 : -1; c.setAttribute('display', on ? 'inline' : 'none'); c.setAttribute('cx', x + sd * (170 + p * 80) * s); c.setAttribute('cy', y + (-420 - p * 160) * s); c.setAttribute('r', (18 + p * 28) * s); c.setAttribute('opacity', 1 - p); }); }
// explosão do Caio: grita, fica vermelho, solta fumaça; a nota sai do balão dele e vai pra Lia
function explode(tag, t0) {
  return shot(t0, t0 + 1.7, () => {
    const k = mk('caio'), l = mk('caio', LIA);
    const svg = home(tag) + `<g>${l.svg}</g><g>${k.svg}</g>` + steamSvg(tag + 's') + pillSvg(tag + 'pc') + pillSvg(tag + 'pl') + noteSvg(tag + 'n') + tagSvg(tag + 't', '-R$10', '#e8453c', 110) + tagSvg(tag + 'fx', 'CHEGA!', '#e8453c', 130) + `<rect id="${tag}fl" x="-300" y="-300" width="1700" height="2600" fill="#ff3b3b" opacity="0"/>`;
    return {
      svg, cam: lt => ({ s: K(lt, [[0, 1.5], [.25, 1.25], [1.7, 1.3]]), fx: 540, fy: 1180, tx: lt < .5 ? Math.sin(lt * 90) * 12 : 0 }),
      update(lt) {
        tickClock(tag, lt + t0, 1);
        setChar(k.id, { x: 380, y: 1560, scale: 1.0, t: lt, mouth: 'shout', talk: lt < .9, brow: -1, mad: 1, red: .8, eyes: 'wide', armL: 150, armR: 150, hop: lt < .8 ? 3 : 0, seed: 1 });
        steam(tag + 's', lt, true, 380, 1560, 1.0);
        setChar(l.id, { x: 800, y: 1560, scale: .72, t: lt, mouth: lt > .7 ? 'smile' : 'O', eyes: lt > .7 ? 'money' : 'wide', armR: lt > .7 ? 150 : 20, hop: lt > .7 ? 2.5 : 0, seed: 2 });
        showPill(tag + 'pc', lt, 0, 380, pillY(1560, 1) + 20, CAIO(t0 + lt), .75, lt > .5 ? '#e8453c' : OL2);
        showPill(tag + 'pl', lt, 0, 800, pillY(1560, .72) + 10, LIAV(t0 + lt), .6, '#2fae60');
        flyNote(tag + 'n', lt, .5, 380, 860, 800, 1000, .7);
        popTag(tag + 't', lt, .55, 380, 760, .9); popTag(tag + 'fx', lt, .05, 560, 560, .9);
        $(tag + 'fl').setAttribute('opacity', lt < .12 ? .25 * (1 - lt / .12) : 0);
      }
    };
  });
}
const tickClock = (tag, lt, speed = 1) => { const c = $(tag + 'clock'); if (!c) return; c.querySelector('.mh').setAttribute('transform', `rotate(${lt * 30 * speed})`); c.querySelector('.hh').setAttribute('transform', `rotate(${lt * 3 * speed})`); };

// 1. gancho: o sorvete do Seu Jair cai; ele explode; a nota voa pro menino que esbarrou
shot(0, 3.1, () => {
  const j = mk('jair'), m = mk('caio', KIDN);
  const svg = bairro('b1') + `<g>${m.svg}</g><g>${j.svg}</g>` + `<g id="ice"><path d="M-30,0 L30,0 L0,90 Z" fill="#e8b46a" stroke="${OL2}" stroke-width="6"/><circle cx="0" cy="-16" r="34" fill="#ff9fb3" stroke="${OL2}" stroke-width="6"/></g>`
    + pillSvg('p1j') + pillSvg('p1m') + noteSvg('n1') + tagSvg('fx1', 'AAARGH!', '#e8453c', 110) + titleSvg('ti1', 'PACIÊNCIA', 'CUSTA R$ 10') + steamSvg('s1');
  return {
    svg, cam: lt => ({ s: lerp(2.5, 1.05, easeOut(lt / 1.0)), fx: 600, fy: 1050, blur: lt < .8 ? 22 * (1 - lt / .8) : 0 }),
    update(lt) {
      parallax('b1', 0);
      const mad = lt > 1.3;
      setChar(j.id, { x: 640, y: 1560, scale: 1.0, t: lt, mouth: mad ? 'shout' : 'smile', talk: mad, brow: mad ? -1 : 0, mad, red: mad ? .7 : 0, eyes: mad ? 'wide' : 'happy', armL: mad ? 150 : 70, armR: mad ? 150 : 10, hop: mad ? 3 : 0, seed: 3 });
      steam('s1', lt, mad, 640, 1560, 1.0);
      setChar(m.id, { x: K(lt, [[0, 300], [.9, 470], [1.6, 330]]), y: 1580, scale: .8, t: lt, mouth: lt > 1.9 ? 'smile' : 'O', eyes: lt > 1.9 ? 'happy' : 'wide', walk: lt < .9 ? 2 : 0, armL: lt > 1.9 ? 150 : 20, seed: 4 });
      const fall = clamp((lt - .9) / .4);
      $('ice').setAttribute('transform', `translate(${760 - fall * 60},${lerp(1060, 1520, fall * fall)}) rotate(${fall * 160})`);
      showPill('p1j', lt, .2, 640, pillY(1560, 1, 0) + 20, lt > 1.6 ? 40 : 50, .8, lt > 1.6 ? '#e8453c' : OL2);
      showPill('p1m', lt, .2, 330, pillY(1580, .8) + 10, lt > 2.2 ? 10 : 0, .6, '#2fae60');
      flyNote('n1', lt, 1.6, 640, 860, 330, 1000, .7);
      popTag('fx1', lt, 1.3, 700, 760, .9);
      showTitle('ti1', lt, .5, 3.1, 540, 220);
    }
  };
});

// 2. a nota pousa na mão do menino, que dá risada
shot(3.1, 5.5, () => {
  const m = mk('caio', KIDN), j = mk('jair');
  const svg = bairro('b2') + `<g>${j.svg}</g><g>${m.svg}</g>` + pillSvg('p2') + noteSvg('n2') + tagSvg('t2', '+R$10', '#2fae60', 110);
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.35], [2.4, 1.5]]), fx: 420, fy: 1150 }),
    update(lt) {
      parallax('b2', 200);
      setChar(j.id, { x: 860, y: 1560, scale: .95, t: lt, mouth: 'frown', brow: -1, mad: 1, red: .5, eyes: 'half', seed: 5, lookX: -12 });
      setChar(m.id, { x: 400, y: 1580, scale: .95, t: lt, mouth: 'smile', talk: lt > .6, eyes: lt > .6 ? 'happy' : 'money', armL: 120, hop: lt > .6 ? 2.5 : 0, seed: 6 });
      const nt = $('n2'); nt.setAttribute('display', 'inline'); nt.setAttribute('transform', `translate(${470 + Math.sin(lt * 6) * 6},${1060 + Math.sin(lt * 4) * 6}) rotate(${Math.sin(lt * 5) * 10})`);
      showPill('p2', lt, 0, 400, pillY(1580, .95) + 10, 10, .75, '#2fae60');
      popTag('t2', lt, .2, 560, 780, 1.2);
    }
  };
});

// 3. Caio e a Lia (R$ 50 x R$ 0)
shot(5.5, 8.3, () => {
  const k = mk('caio'), l = mk('caio', LIA);
  const svg = home('h3') + `<g>${k.svg}</g><g>${l.svg}</g>` + pillSvg('p3c') + pillSvg('p3l') + `<g id="ted"><circle cx="0" cy="-40" r="44" fill="#c9905a" stroke="${OL2}" stroke-width="6"/><circle cx="-34" cy="-80" r="16" fill="#c9905a" stroke="${OL2}" stroke-width="5"/><circle cx="34" cy="-80" r="16" fill="#c9905a" stroke="${OL2}" stroke-width="5"/><ellipse cx="0" cy="30" rx="44" ry="50" fill="#c9905a" stroke="${OL2}" stroke-width="6"/><circle cx="-14" cy="-46" r="5" fill="${OL2}"/><circle cx="14" cy="-46" r="5" fill="${OL2}"/></g>`;
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [2.8, 1.15]]), fx: 560, fy: 1150 }),
    update(lt) {
      tickClock('h3', lt, 1);
      setChar(k.id, { x: 360, y: 1560, scale: 1.0, t: lt, mouth: 'smile', talk: lt < 1.4, armL: 70, seed: 7 });
      setChar(l.id, { x: K(lt, [[0, 1150], [1.2, 780]]), y: 1580, scale: .72, t: lt, mouth: 'smile', eyes: lt > 1.6 ? 'happy' : 'open', armR: lt > 1.4 ? 150 + Math.sin(lt * 14) * 12 : 15, walk: lt < 1.2 ? 2.2 : 0, seed: 8 });
      $('ted').setAttribute('transform', `translate(${K(lt, [[0, 1080], [1.2, 710]])},${1290}) scale(.8)`);
      showPill('p3c', lt, .2, 360, pillY(1560, 1) + 20, 50, .8);
      showPill('p3l', lt, 1.3, 780, pillY(1580, .72) + 10, 0, .6);
    }
  };
});

// 4. "Por quê?" × 3 — o olho do Caio tremendo
shot(8.3, 10.7, () => {
  const k = mk('caio'), l = mk('caio', LIA);
  const svg = home('h4') + `<g>${k.svg}</g><g>${l.svg}</g>` + [0, 1, 2].map(i => bubbleSvg('b4' + i, 'Por quê?', 300, 54)).join('') + pillSvg('p4');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.15], [2.4, 1.45]]), fx: K(lt, [[0, 560], [2.4, 420]]), fy: 1180 }),
    update(lt) {
      tickClock('h4', lt + 3, 1);
      const anger = K(lt, [[.3, 0], [2.2, 1]]);
      setChar(k.id, { x: 360, y: 1560, scale: 1.0, t: lt, mouth: anger > .5 ? 'flat' : 'smug', eyes: anger > .6 ? 'wide' : 'open', brow: -anger + Math.sin(lt * 50) * .15 * anger, red: anger * .4, sweat: anger > .7, squash: Math.sin(lt * 50) * .006 * anger, seed: 9, lookX: 12 });
      setChar(l.id, { x: 780, y: 1580, scale: .72, t: lt, mouth: 'O', talk: 1, eyes: 'open', tilt: Math.sin(lt * 3) * 8, armR: 60, seed: 10, lookX: -12 });
      for (let i = 0; i < 3; i++) showBubble('b4' + i, lt, .1 + i * .7, 2.4, 660 - i * 50, 820 - i * 150);
      showPill('p4', lt, 0, 360, pillY(1560, 1) + 20, 50, .8);
    }
  };
});

// 5. explode: -R$10 (vai pra Lia)
explode('x5', 10.7);

// 6. ela rabiscou meu dever
shot(12.4, 14.7, () => {
  const k = mk('caio'), l = mk('caio', LIA);
  const svg = home('h6') + `<g>${k.svg}</g><g>${l.svg}</g><g id="nb"><rect x="-190" y="-130" width="380" height="260" rx="10" fill="#fff" stroke="${OL2}" stroke-width="8"/>${[0, 1, 2, 3, 4].map(i => `<path d="M-160,${-90 + i * 44} L160,${-90 + i * 44}" stroke="#9fc6ef" stroke-width="4"/>`).join('')}<path d="M0,-130 L0,130" stroke="${OL2}" stroke-width="5"/>
      <path id="scr" d="M-150,-60 l60,80 l40,-90 l50,100 l40,-70 l60,90 l40,-80" fill="none" stroke="#e8453c" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path id="scr2" d="M-140,40 q60,-60 120,0 t120,0" fill="none" stroke="#3fae6a" stroke-width="12" stroke-linecap="round"/></g>
      <g id="cray"><rect x="-12" y="-80" width="24" height="90" rx="6" fill="#e8453c" stroke="${OL2}" stroke-width="5"/><path d="M-12,10 L0,34 L12,10 Z" fill="#e8453c" stroke="${OL2}" stroke-width="5"/></g>` + pillSvg('p6');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.2], [2.3, 1.35]]), fx: 560, fy: 1150 }),
    update(lt) {
      tickClock('h6', lt + 6, 1);
      $('nb').setAttribute('transform', 'translate(560,1180)');
      const p = clamp(lt / 1.2);
      $('scr').setAttribute('stroke-dasharray', '1200'); $('scr').setAttribute('stroke-dashoffset', 1200 * (1 - p));
      $('scr2').setAttribute('stroke-dasharray', '500'); $('scr2').setAttribute('stroke-dashoffset', 500 * (1 - clamp((lt - 1) / .6)));
      $('cray').setAttribute('transform', `translate(${lerp(400, 700, p) + Math.sin(lt * 20) * 20},${1150 + Math.cos(lt * 17) * 20}) rotate(30)`);
      setChar(l.id, { x: 860, y: 1580, scale: .72, t: lt, mouth: 'smile', eyes: 'happy', armL: 100, seed: 11 });
      setChar(k.id, { x: 240, y: 1560, scale: 1.0, t: lt, mouth: 'O', eyes: 'wide', brow: -.5 + Math.sin(lt * 50) * .15, red: K(lt, [[.8, 0], [2.2, .6]]), seed: 12, lookX: 12, lookY: 8 });
      showPill('p6', lt, 0, 240, pillY(1560, 1) + 20, 40, .8);
    }
  };
});

// 7. explode de novo
explode('x7', 14.7);

// 8. bateria de panela às 6 da manhã
shot(16.4, 18.8, () => {
  const k = mk('caio', { sit: 1 }), l = mk('caio', LIA);
  const svg = room2({ wall: '#c9d8f0', floor: '#a8784a' }) + `<rect x="740" y="380" width="260" height="260" fill="#ffd9a0" stroke="${OL2}" stroke-width="8"/><circle cx="870" cy="510" r="70" fill="#ffd23f" opacity=".8"/>
      <g transform="translate(360,330)"><rect x="-130" y="-50" width="260" height="100" rx="20" fill="#2b2745" stroke="${OL2}" stroke-width="6"/><text y="28" text-anchor="middle" font-family="Luckiest" font-size="80" fill="#e8453c">06:00</text></g>
      <rect x="60" y="1220" width="580" height="200" rx="20" fill="#e86f6f" stroke="${OL2}" stroke-width="8"/><rect x="40" y="1100" width="180" height="320" rx="20" fill="#c98a52" stroke="${OL2}" stroke-width="7"/>`
    + `<g>${k.svg}</g><rect x="160" y="1300" width="500" height="160" rx="30" fill="#5fb3e0" stroke="${OL2}" stroke-width="8"/><g>${l.svg}</g>`
    + `<g id="pots">${[[-90, 0, '#a9b0bf'], [90, 10, '#c3c9d6']].map(([x, y, c]) => `<g transform="translate(${x},${y})"><path d="M-80,-40 L80,-40 L70,50 L-70,50 Z" fill="${c}" stroke="${OL2}" stroke-width="7"/><rect x="-90" y="-52" width="180" height="16" rx="8" fill="${c}" stroke="${OL2}" stroke-width="6"/></g>`).join('')}</g>`
    + tagSvg('fx8a', 'PÃ!', '#ffd23f', 110) + tagSvg('fx8b', 'TUM!', '#ffd23f', 110) + tagSvg('fx8c', 'PÃ!', '#ffd23f', 110) + pillSvg('p8');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.0], [2.4, 1.08]]), fx: 540, fy: 1150, tx: Math.sin(lt * 50) * 3 }),
    update(lt) {
      const hit = Math.abs(Math.sin(lt * 10));
      setChar(l.id, { x: 820, y: 1560, scale: .72, t: lt, mouth: 'smile', eyes: 'happy', armL: 60 + hit * 70, armR: 60 + (1 - hit) * 70, hop: 3, seed: 13 });
      $('pots').setAttribute('transform', `translate(820,1480) scale(.75)`);
      setChar(k.id, { x: 380, y: 1330, scale: .9, t: lt, mouth: 'frown', eyes: 'half', brow: -.6, red: K(lt, [[.5, 0], [2.2, .6]]), tilt: -6, seed: 14, lookX: 12 });
      popTag('fx8a', lt, .2, 720, 980, .6); popTag('fx8b', lt, .8, 920, 900, .6); popTag('fx8c', lt, 1.4, 740, 940, .6);
      showPill('p8', lt, 0, 380, pillY(1330, .9) + 20, 30, .7);
    }
  };
});

// 9. explode pela terceira vez
explode('x9', 18.8);

// 10. Caio respira fundo: modo zen (aura), sobrou R$ 20
shot(20.5, 23.0, () => {
  const k = mk('caio', { sit: 1 });
  const svg = home('h10') + `<g id="aura">${[0, 1, 2].map(() => `<ellipse class="au" cx="540" cy="1250" rx="300" ry="400" fill="none" stroke="#a8e6ff" stroke-width="14" opacity=".7"/>`).join('')}</g><g>${k.svg}</g>` + tagSvg('fx10', 'OMMM…', '#fff', 100) + pillSvg('p10');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.2], [2.5, 1.4]]), fx: 540, fy: 1150 }),
    update(lt) {
      tickClock('h10', lt + 20, 1);
      document.querySelectorAll('#aura .au').forEach((e, i) => { const p = ((lt * .7 + i / 3) % 1); e.setAttribute('transform', `translate(540,1250) scale(${.6 + p * .7}) translate(-540,-1250)`); e.setAttribute('opacity', (1 - p) * .8); });
      const zen = K(lt, [[.3, 0], [1.2, 1]]);
      setChar(k.id, { x: 540, y: 1450, scale: 1.0, t: lt, mouth: zen > .5 ? 'smug' : 'flat', eyes: zen > .5 ? 'happy' : 'half', brow: .3, armL: lerp(20, 70, zen), armR: lerp(20, 70, zen), squash: Math.sin(lt * 2.5) * .03, seed: 15 });
      popTag('fx10', lt, 1.0, 540, 700, 1.4);
      showPill('p10', lt, 0, 540, pillY(1450, 1) + 20, 20, .8, '#e8453c');
    }
  };
});

// 11. a Lia tenta de tudo: careta, bateria, pulo… nada
shot(23.0, 25.6, () => {
  const k = mk('caio', { sit: 1 }), l = mk('caio', LIA);
  const svg = home('h11') + `<g>${k.svg}</g><g>${l.svg}</g>` + tagSvg('fx11', 'BLÉÉÉ!', '#ff8fb1', 100) + pillSvg('p11');
  return {
    svg, cam: lt => ({ s: K(lt, [[0, 1.05], [2.6, 1.12]]), fx: 560, fy: 1150 }),
    update(lt) {
      tickClock('h11', lt + 25, 1);
      setChar(k.id, { x: 330, y: 1450, scale: .95, t: lt, mouth: 'smug', eyes: 'happy', armL: 70, armR: 70, seed: 16 });
      const tries = Math.floor(lt / .8) % 3;
      setChar(l.id, { x: 780 + Math.sin(lt * 6) * 30, y: 1580, scale: .72, t: lt, mouth: tries === 0 ? 'yuck' : tries === 1 ? 'shout' : 'frown', eyes: tries === 2 ? 'half' : 'wide', brow: tries === 2 ? -1 : .5, mad: tries === 2, red: tries === 2 ? .6 : 0, armL: tries === 1 ? 160 : 60, armR: tries === 1 ? 160 : 60, hop: tries < 2 ? 4 : 0, seed: 17 });
      popTag('fx11', lt, .1, 820, 860, .7);
      showPill('p11', lt, 0, 330, pillY(1450, .95) + 20, 20, .75, '#e8453c');
    }
  };
});

// 12. ela vai atrás do vovô e do vizinho (cada um explode e paga)
shot(25.6, 27.8, () => {
  const a = mk('avo', { sit: 0 }), j = mk('jair'), l1 = mk('caio', LIA), l2 = mk('caio', LIA);
  const sub = [`<g id="s12a">${bairro('b12a')}<g>${a.svg}</g><g>${l1.svg}</g></g>`, `<g id="s12b">${bairro('b12b')}<g>${j.svg}</g><g>${l2.svg}</g></g>`];
  const svg = sub.join('') + noteSvg('n12') + pillSvg('p12') + steamSvg('s12');
  return {
    svg, cam: lt => { const b = lt >= 1.1, l = b ? lt - 1.1 : lt; return { s: 1.1 + l * .06, fx: 560, fy: 1150, blur: b && l < .08 ? 18 : 0, blurX: 1 }; },
    update(lt) {
      const b = lt >= 1.1, l = b ? lt - 1.1 : lt;
      $('s12a').setAttribute('display', b ? 'none' : 'inline'); $('s12b').setAttribute('display', b ? 'inline' : 'none');
      parallax('b12a', 900); parallax('b12b', 1500);
      const ad = { x: 380, y: 1560, scale: 1.0, t: lt, mouth: l > .4 ? 'shout' : 'smile', brow: l > .4 ? -1 : 0, mad: l > .4, red: l > .4 ? .7 : 0, eyes: l > .4 ? 'wide' : 'open', armL: l > .4 ? 150 : 20, armR: l > .4 ? 150 : 20, hop: l > .4 ? 3 : 0, seed: 18 };
      setChar(a.id, ad); setChar(j.id, { ...ad, seed: 19 });
      const ls = { x: 780, y: 1580, scale: .72, t: lt, mouth: 'smile', eyes: l > .6 ? 'money' : 'open', armR: 150, hop: l > .6 ? 2.5 : 0, seed: 20 };
      setChar(l1.id, ls); setChar(l2.id, ls);
      steam('s12', l, l > .4, 380, 1560, 1.0);
      flyNote('n12', l, .5, 380, 860, 780, 1000, .5);
      showPill('p12', lt, 0, 780, pillY(1580, .72) + 10, LIAV(25.6 + lt), .6, '#2fae60');
    }
  };
});

// 13. a Lia de bicicleta nova (fim)
shot(27.8, 30.0, () => {
  const l = mk('caio', { ...LIA, sit: 1 }), k = mk('caio');
  const bike = `<g id="bike"><circle cx="-130" cy="0" r="80" fill="none" stroke="${OL2}" stroke-width="12"/><circle cx="130" cy="0" r="80" fill="none" stroke="${OL2}" stroke-width="12"/>
    <path d="M-130,0 L-20,-110 L100,-110 L130,0 M-20,-110 L20,0 L-130,0 M100,-110 L120,-170" fill="none" stroke="#ff6fa0" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><rect x="-70" y="-140" width="90" height="26" rx="12" fill="${OL2}"/>
    <path d="M90,-176 L150,-176" stroke="${OL2}" stroke-width="12" stroke-linecap="round"/><path d="M110,-150 L190,-150 L180,-90 L120,-90 Z" fill="#c98a52" stroke="${OL2}" stroke-width="6"/></g>`;
  const svg = bairro('b13') + `<g>${k.svg}</g>` + bike + `<g>${l.svg}</g>` + pillSvg('p13l') + pillSvg('p13c') + tagSvg('fx13', 'TRIM TRIM!', '#ffd23f', 90);
  return {
    svg, cam: lt => ({ s: 1.05, fx: 540, fy: 1150 }),
    update(lt) {
      parallax('b13', 2000 + lt * 60);
      const x = K(lt, [[0, 1250], [1.4, 640], [2.2, 600]]);
      $('bike').setAttribute('transform', `translate(${x},1500) scale(.9)`);
      setChar(l.id, { x: x - 20, y: 1420, scale: .72, t: lt, mouth: 'smile', eyes: 'happy', armL: 100, armR: 60, seed: 21 });
      setChar(k.id, { x: 260, y: 1560, scale: .95, t: lt, mouth: 'smug', eyes: lt > 1.6 ? 'half' : 'happy', brow: lt > 1.6 ? -.4 + Math.sin(lt * 50) * .2 : 0, seed: 22 });
      showPill('p13l', lt, .1, x - 20, pillY(1420, .72) + 10, 60, .65, '#2fae60');
      showPill('p13c', lt, .1, 260, pillY(1560, .95) + 20, 20, .7, '#e8453c');
      popTag('fx13', lt, 1.2, 760, 900, .8);
    }
  };
});
