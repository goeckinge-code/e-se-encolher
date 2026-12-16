# Projeto: E SE você encolhesse pela metade todo dia?

Vídeo vertical 9:16 (1080x1920), ~63s, para TikTok/Shorts, sem voz: o dono do canal grava a narração depois.

## Regras do canal "E SE…"
- O gancho começa sempre com "E se…" + o tema.
- Perto do fim, uma pausa com escolha para o público; os comentários decidem o próximo episódio.
- Entregar o vídeo **sem voz** + o texto da narração com tempos (`narracao.txt`).
- Estilo de referência: cartoon, personagem central grande, legenda de 1 palavra por vez no meio da tela
  (fonte arredondada branca com contorno escuro), câmera sempre em zoom lento, close no rosto nas reações,
  folhas de calendário voando nos saltos de tempo.

## Estrutura
- `blender/` — personagem e cenas em bpy. `render.py` roda por cena (`-- sN seq|still [--hq]`).
- `hyperframes/build/build.py` — fonte única do roteiro (`SCENES`) e dos tempos; gera legendas e calendário.
- `hyperframes/` — composição final (vídeo do Blender + legendas + calendário + card de escolha).
- `scripts/` — `render_todas.sh` e `montar.sh`.

## Ao mudar algo
- Mudou o roteiro? Rode `python3 hyperframes/build/build.py` e depois renderize as cenas de novo (as durações mudam).
- Antes de renderizar tudo, gere stills da cena alterada e confira o enquadramento: o quadro é vertical,
  então empilhe os elementos na vertical (personagem embaixo, criatura em cima) em vez de lado a lado.
- Falas em português do Brasil.

## Série do Caio (cartoon 2D) — regras fixas
- Sempre o **mesmo protagonista: Caio** (9 anos, boné vermelho virado, camiseta laranja com bolso, bermuda azul, tênis amarelo).
- Padrão de **30 segundos** (900 quadros a 30 fps; se o usuário pedir outra duração, o episódio define `DUR = 45` etc.), vertical 1080x1920, **sem voz**, com legenda karaokê e o texto da narração com tempos.
- **Sempre entregar o roteiro pronto para o ElevenLabs** num bloco de copiar e colar (só o texto, uma fala por linha, **sem códigos de pausa**; `node cartoon2d/narracao.js epNN-tema` gera).
- Tema sempre ligado a **dinheiro: o Caio ganha ou perde** por uma regra do mundo ("Na minha cidade, cada X custa/rende Y") ou por escolha dele.
- **Início chamativo** (regra mágica nos primeiros 3 s, com imagem forte e zoom-out borrado) e história com **começo, meio e fim** + final com piada.
- Dinheiro na tela: cartão de SALDO, notas/moedas voando, "-R$" / "+R$" saltando, contadores grandes.
- Código em `cartoon2d/`: motor `engine.js` + `lib.js`; cada episódio é `cartoon2d/episodios/epNN-tema.js` (LINES + planos).
  Render: `cartoon2d/montar.sh epNN-tema` → `renders/epNN-tema.mp4`; narração: `node cartoon2d/narracao.js epNN-tema`.
- Episódios feitos: ep01 reclamação custa R$ 1; ep02 mentira custa R$ 10; ep03 abraço de verdade vale R$ 10 (falso custa); ep04 batalha de imaginação, aposta R$ 200 (45s); ep05 a sombra trabalha por você (pede aumento, vai embora); ep06 poderes no futebol: Caio de borracha x zagueiro Muralha de metal, prêmio R$ 500 (45s); ep07 vergonha rende R$ 5 (Ana dá oi, R$ 1.000, apelido Tomate); ep08 bocejo custa R$ 2 (estilo 2; a professora fica rica); ep09 perder a paciência custa R$ 10 (vai pra quem tirou do sério; a irmã Lia, 4 anos, fica rica). ep14 fofoca custa R$ 5 (vai pra pessoa de quem falou; o Bruno "dorme de ursinho" e fica rico; final: grita os próprios segredos na praça e foge de uma galinha). Não repetir temas.
- Elenco fixo: Caio; Lia (irmã de 4 anos, maria-chiquinha, vestido rosa); Bruno (camiseta verde com "B"); Ana (vestido verde-água); mãe; avô; Seu Jair; Dona Cida; professora.
- Nada de personagens, nomes, visuais ou termos de obras de terceiros (ex.: One Piece); só ideias genéricas recriadas com o Caio.
- Temas preferidos: sentimentos e emoções do dia a dia (com humor), animação fluida (use `K()` para poses suaves, `walk`, `lean`, `hug`).
- **A partir do ep08 o mundo do Caio usa o ESTILO 2 (`cartoon2d/lib2.js`, carregado automaticamente para ep ≥ 08).** Sempre usar:
  - personagens v2: cabeça grande redonda, sobrancelha grossa, olhos ovais com brilho, bochecha alaranjada, cabelo com textura,
    roupa com sombra lateral e dobras, mão em luva, tênis de sola grossa; andar com o pé que sobe (`walk`), corpo balançando;
  - cenário `bairro(tag)` em camadas (céu azul com nuvens, morro com casinhas, casas detalhadas com telhas/venezianas/floreira/
    cerquinha/tijolo, postes com fios, árvores, calçada em perspectiva, asfalto escuro) e `parallax(tag, x)` quando a câmera anda;
    interiores com `room2()`;
  - saldo de cada personagem num balão sobre a cabeça (`pillSvg`/`showPill`) com "-R$" saltando dali; título grande no topo
    no gancho (`titleSvg`/`showTitle`); legenda branca no asfalto (y≈1745) com a palavra falada em amarelo;
  - cortes a cada ~2 s, closes para as reações, câmera sempre se movendo.
  Detalhes em `estilo-cartoon/GUIA.md` (seção "Estilo 2").
- **Motor do estilo 2, versão nova (desde o ep12):** braço com cotovelo (`elbowL`/`elbowR` em graus; o antebraço balança atrasado ao andar);
  `swingL`/`swingR` (0–1) travam o braço que segura algo; **objeto na mão com `hold(propId, charId, 'L'|'R', {s, rot, dx, dy, follow})`**
  (desenhe o objeto com a origem no ponto da pega e chame depois do `setChar`); `handXY()` dá o ponto da mão.
  Andar novo: quadril balança, pé encosta e amassa o corpo, cabeça compensa. Cenário vivo automático (`AMBIENT`, chamado pelo motor):
  sol, nuvens andando, passarinhos voando e pousados no fio, pipa, árvores balançando, gato, borboletas, lixeira, bicicleta, vasos e folhas
  no `bairro()`; cozinha detalhada com `cozinha2()` (relógio, cortina mexendo, geladeira, fogão). Use sempre.

## Série interativa "O Picolé do Caio" (TESTE, a partir de dez/2026)
- O Caio mora com a mãe e a Lia num quartinho de aluguel e **vende picolé** (isopor azul, plaquinha "PICOLÉ R$ 3").
- Regras na história: ❤️ **1 curtida = R$ 1**, ➕ **1 seguidor = R$ 10**, 💬 o público comenta **A ou B** e a mais votada acontece no capítulo seguinte.
  Cada capítulo abre com o resultado da votação + prestação de contas (curtidas/seguidores viram reais no saldo).
- **Todo capítulo tem um problema concreto de dinheiro e termina com A/B** (os dois lados com custo). Nada de doença/tema pesado.
- Personagens fixos: **Seu Valdemar** (cobrador do aluguel: alto, magro, bigode fino, óculos escuros, caderninho; "Dia cinco, hein, Caio!")
  e **Dona Zefa** (vizinha fofoqueira de bobes e roupão florido, na janela; "Ihhh, menino…").
- Cap. 1 "O gás acabou" (meta R$ 110; Seu Valdemar cobra R$ 50; A paga aluguel / B foge): `roteiros/caio-interativo-cap01.md`, vídeo `renders/ep10-picole-cap01.mp4` (40s; código `cartoon2d/episodios/ep10-picole-cap01.js` com botijão, isopor, barra da meta, carimbo, cartão "AGORA É COM VOCÊ" e cartões A/B reaproveitáveis).
- Cap. 2 "Guerra de picolé" (venceu A; prestação de contas; gás comprado; o Bruno vende a R$ 2 na frente; A baixa pra R$ 1,50 / B picolé de sabor maluco): `roteiros/caio-interativo-cap02.md`, vídeo `renders/ep11-picole-cap02.mp4` (42s). Cap. 1 rendeu 84 curtidas + 20 seguidores = R$ 284 (constantes `CURTIDAS`, `SEGUIDORES` no topo do código); saldo depois do gás R$ 174. A % da votação na tela (68%/32%) é ilustrativa.
- Cap. 3 "O Picolé Maluco" (venceu B; Cap. 2 rendeu 45 curtidas + 10 seguidores = R$ 145; manga com pimenta a R$ 5 vira febre, saldo R$ 409; isopor pequeno; A compra freezer velho de R$ 300 / B vira sócio do Bruno): `roteiros/caio-interativo-cap03.md`, vídeo `renders/ep12-picole-cap03.mp4` (48s).
- Cap. 4 "O freezer barulhento" (venceu A; Cap. 3 rendeu 41 curtidas + 6 seguidores = R$ 101; freezer −R$ 300, faz VRRRUUM; vende 60 picolés, saldo R$ 510; conta de luz R$ 180; A paga a luz / B garagem do Seu Jair por R$ 10/dia + picolé): `roteiros/caio-interativo-cap04.md`, vídeo `renders/ep13-picole-cap04.mp4` (48s).
- **Teste encerrado (dez/2026): o formato A/B não viralizou. Voltar ao formato normal "Na minha cidade…" (30 s, falas curtas, contagem "menos cinco", virada engraçada no fim).** Só fazer novo capítulo do Picolé se o usuário pedir.

## Projeto à parte: apresentação do app de gamificação para marcenaria (dez/2026)
- Pitch no estilo do mundo do Caio (estilo 2): `cartoon2d/episodios/ep15-marcenaria.js` → `renders/ep15-marcenaria.mp4` (sem voz) e `renders/ep15-marcenaria-com-voz.mp4` (2min36s, narração do usuário + efeitos); roteiro em `roteiros/marcenaria-apresentacao.md`.
- Narração gravada: as falas foram alinhadas ao áudio (espeak-ng + DTW de MFCC, pausas do `silencedetect`); `LINES` tem os tempos novos e `OLDL`/`TMAP` re-cronometram a animação antiga.
- **Efeitos sonoros:** `cartoon2d/sons.py <ep> <narracao> [video]` sintetiza os efeitos (pop, whoosh, ding, moeda, carimbo, tique, boing, notificação, tada…) e mixa com a narração (ducking), lendo `episodios/<ep>.sons.json` (`narracao`: trechos do áudio e onde entram; `eventos`: [t, som, vol, args]). Efeitos discretos, sem exagero.
- Apresentadores jovens (proporção de adulto, `kid: 0`): Caio 17 (problema), Arthur 18 (óculos, camisa azul, calça; solução), João 16 (cabelo cacheado, camiseta roxa; implementação). Idades na tela (cartão de nome e etiquetas).
- Não é episódio da série de dinheiro; não contar como tema usado.

## Outros estilos do canal
- `estilo-cartoon/GUIA.md`: análise de dois cartoons 2D narrados (regra mágica, roteiro de 2 min, legenda karaokê) e prompts para refazer.
- `beco3d/`: animação 3D realista de 30s (Blender/Cycles), personagens fictícios.
