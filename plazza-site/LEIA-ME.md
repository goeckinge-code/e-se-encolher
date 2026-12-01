# Plazza Fintech — site e painel

Projeto de site de organização financeira da marca **Plazza Fintech** (pinguim de coroa).
Feito em etapas, sempre com o dono do projeto pedindo cada passo. Textos em português do Brasil.

## Arquivos

- `index.html` — site público (primeira parte).
- `app.html` — painel depois do login (segunda parte).
- `assets/` — imagens:
  - `pinguim.webp`, `logo.webp`, `logo-text.webp`;
  - `peng-body.webp` e `peng-ground.webp` (pinguim em duas camadas, para o balanço);
  - `phone-front.webp` e `phone-back.webp` (celular 3D);
  - `pig/p_00..p_36.webp` (37 quadros do cofrinho, recortados do vídeo de referência).

Para testar localmente: `cd plazza-site && python3 -m http.server 8765` e abrir `http://localhost:8765/`.
Bibliotecas via CDN: GSAP 3.12.5 + ScrollTrigger (cdnjs) e Lenis 1.1.13 (jsDelivr).

## Estilo combinado

- Preto, cinza e branco, com vidro translúcido estilo iPhone em botões, cartões e janelas.
- Fonte Manrope; números em JetBrains Mono.
- Sem emojis: todos os ícones são desenhados em SVG.
- Cores de destaque nos títulos:
  - verde (`#5ee6a0`): "organizar" e "para fechar o mês no verde";
  - amarelo (`#ffd166`): "vira conquista";
  - azul claro (`#8ecbff`): "entrar no controle" e "desenhado com clareza".
- O pinguim do menu e do rodapé balança de leve. A tela de carregamento e a logo de fundo ficam paradas.

## index.html (site)

1. **Carregamento:** pinguim, "PLAZZA" e uma barra branca.
2. **Celular 3D:** gira com o scroll (fotos de referência na frente e nas costas, tela em 2x para ficar nítida). Mostra notificações em bolha e gráficos coloridos, com uma barra verde de progresso embaixo.
3. **Quem somos.**
4. **Poupar:** cofrinho do vídeo (sequência de quadros) com 3 moedas entrando e o valor indo de R$ 345 para R$ 360.
5. **Como funciona** (4 passos), **Gráficos** (linha, rosca e barras de entradas e saídas, animados pelo scroll) e **Recursos**.
6. **Criar minha conta:** janela de vidro com nome, e-mail, senha e aceite dos termos. Guarda o nome em `localStorage['plazza_user']` e leva ao `app.html`.

Rolagem: no computador usa Lenis; no toque (celular) usa a rolagem nativa. Trechos fixos:

| Trecho | Celular | Computador |
|---|---|---|
| Celular 3D | 190% | 260% |
| Cofrinho | 220% | 220% |

## app.html (painel)

- **Dados:** ficam em `localStorage['plazza_v1']`. O banco de dados ainda não foi feito (combinado para depois).
- **Abas:** um dock de vidro embaixo. O toque deixa a aba branca e a troca de tela é suave, com desfoque. Cada aba mexe só no próprio dinheiro:
  - **Início:** círculo "Saldo" que soma todas as áreas, cada uma com a cor escolhida. Botões "Entrou dinheiro" e "Saiu dinheiro" (só a conta).
  - **Metas:** modelos com ícones, valores e prazos rápidos e prévia por mês. Incentivo em 25, 50, 75 e 100% e lembrete mensal com dia e horário.
  - **Cofrinho:** porquinho parado. Colocar e tirar moedas e "Quebrar cofrinho", que pede confirmação, trinca, treme e explode em moedas douradas com intensidade conforme o valor.
  - **Investimentos:** investir e resgatar, carteira e gráfico do total (sobe e desce).
  - **Reserva:** guardar e usar; meta = custo de vida × meses.
  - **Contas:**
    - calendário com contas que se repetem todo mês (pago e aviso por mês);
    - feriados nacionais (coral), pontos facultativos (amarelo) e datas comemorativas (azul), com Páscoa e Carnaval calculados;
    - enfeites desenhados em cada data e uma animação temática por mês (neve no Natal, confete no Carnaval, balões em outubro…);
    - estação do ano e um cabeçalho explicando os feriados.
- **Notificações:** a pergunta "Quer ativar as notificações?" segue a regra "Sim" não pergunta mais e "Cancelar" pergunta de novo.
- **Botão sair:** pergunta entre voltar ao site, sair da conta ou continuar no painel.

## Pendências / próximos passos

- Banco de dados e login de verdade (a senha ainda não é verificada).
- Avisos com o site fechado: precisam de servidor (por exemplo, Web Push).
- Páginas de termos de uso e política de privacidade (o dono vai mandar os textos).
- Feriados estaduais e municipais, se o dono informar a cidade.
- Publicar o site num domínio próprio.
