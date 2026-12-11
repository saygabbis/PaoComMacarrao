# Passagem de bastão: estado do projeto

Leia isto antes de mexer. Atualizado em 11/12/2026 (versão 2).

## O que é

Remake 3D, estilo jogo de pecinhas de plástico, do **Pão com Macarrão** (jogo de 2D feito por Gabedu e Fulvio aos 8 anos; repositório original: `saygabbis/PaoComMacarrao`, com `jogo.json`, `sprites/`, `sounds/`).
Projeto pessoal e privado da dona do repositório (TecnoCursos). Fala com ela em português do Brasil, tom leve.

- Link do jogo (página privada no Claude): https://claude.ai/artifact/F44uPt83YudxaFTdk646W2
  - slug do artifact: `71cd93fc-d9f0-4ff5-a2b6-1898ff924fef`, capacidade declarada: `room` (pro online).
  - Pra publicar nova versão: `python3 tools/build.py` e publicar `dist/artifact/index.html` como `index.html` no mesmo slug.
- Título: **Pão com Macarrão L3GO** (o "3" normal, não espelhado; foi pedido dela).

## Regras combinadas (não quebrar)

- Não usar o nome nem o logo oficial da marca de brinquedo, nem o boneco oficial (minifigura). O logo do jogo é próprio: letras L, 3, G, O em pecinhas coloridas.
- Não copiar personagens, fases, músicas ou o visual específico de jogos existentes do gênero. Pode usar as mecânicas (quebrar coisas em pecinhas, juntar pinos, tela dividida, trocar de personagem) e o "jeitão" geral de plástico brilhante.
- Personagens, nomes e fases vêm do jogo original dela.
- O jogo original tem músicas com direitos autorais: não usar. A trilha é um chiptune feito no código (WebAudio).
- O chefão original era um meme de outro personagem (objeto 46 no `jogo.json`): trocar por um chefão original.
- O repositório `saygabbis/PaoComMacarrao` é **público**. Ela disse que o projeto é só dela e do amigo. Antes de subir o remake lá, confirmar com ela se pode ficar público ou se ela prefere deixar o repositório privado.

## O que já existe (versão 2)

- Fases 1, 2 e 3 do original, convertidas bloco a bloco (`tools/convert_rooms.py` → `src/levels-original.json`).
- Pão-man (fatia de pão) e Macarrão (bloco vermelho com cabelo de macarrão amarelo), feitos de peças.
- Inimigos: carinhas do Mal amarelas (diagonal "m" e vertical rápido "n"), fantasmas cinza de olho vermelho ("g"), foguetes que vão e voltam ("R").
- Quebráveis: caixotes, potes e pedaços de cachorro-quente (os cachorros-quentes escondem passagens, como no original).
- Pinos: prata 10, ouro 100, azul 1000. Medidor "Al dente" (meta de 55% dos pinos da fase).
- Bola de energia: "Almôndega turbo" por 15s (atravessa e dá dano dobrado).
- Modos: solo (o outro é controlado pelo computador, Q/Tab/botão Trocar), dupla com tela dividida no PC, **online** com dois aparelhos.
- Celular: joystick na esquerda, Atirar e Trocar na direita. Controle de videogame também funciona.
- Visual: peças com quinas chanfradas (`RB()`), brilho de plástico com reflexo de ambiente (`ENV`, cubemap gerado em canvas), pinos metálicos, névoa leve, vinheta. Resolução se ajusta sozinha quando o FPS cai (`perf()`).
- Salvamento local: `localStorage` chave `pcm-lgo`.

## Mapa do código (`src/template.html`)

Tudo num arquivo. Seções marcadas com `/* ---------- nome ---------- */`:

- `renderer`: Three.js r128, sombra, `PR` (resolução) e `PRmax`.
- `geometry helpers`: `ENV`, `mat()` (cache de materiais Phong), `RB()` (bloco chanfrado), `brickGeo()` (bloco com pinos), `merge()`.
- `figures`: `figure('pao'|'maca')`, `ghostMesh()`, `malMesh()`, `rocketMesh()`.
- `audio`: `sfx.*` e `music()` (chiptune).
- `state` / `level`: `loadLevel(n)` lê o mapa. Caracteres: `#` cerca viva, `H` parede de sanduíche, `h` cachorro-quente quebrável, `1`/`2` início do Pão-man/Macarrão, `g` fantasma, `m`/`n` carinhas do Mal, `R` foguete, `P` bola de energia, `D` porta. Ainda **não usados**: `o` semáforo, `p` bloco pimenta, `c` bloco camuflado, `B` Anburgão, `K` chefão.
- `collision`: grade de blocos, `moveBox()`, `bfs()` pro parceiro do computador.
- `input`: teclado, toque (`tc[0]`, `tc[1]`), controles (`pad()`).
- `gameplay`: `updPlayer`, `ai`, `updEnemy`, `update`, `shoot`, `hurt`, `respawn`, `breakIt`, `collect`.
- `camera`, `HUD / screens`, `title showcase`.
- `adaptive resolution` e `online`: ver abaixo.
- `loop`: `frame()` e `draw()`.

## Como funciona o online

- Usa a capacidade `room` da página do Claude (`await claude.use('room')`, depois `room.join('pcm-<código>')`). Só `presence` (sem tópicos de evento).
- Quem cria a sala é o **anfitrião** e joga de Pão-man; ele roda a simulação inteira. Quem entra é o **convidado** (Macarrão).
- Anfitrião publica ~15 vezes por segundo `presence {role:'host', s: netSnap()}`: estado, fase, contador de partida `k`, pontos, jogadores, inimigos, ids de quebráveis quebrados (`b`), ids de pinos fixos já pegos (`g`), pinos soltos (`d`), tiros (`s`), foguetes (`r`), bola de energia (`w`). Tamanho típico ~0,5 KB (limite 4 KB).
- Convidado publica ~20 vezes por segundo `presence {role:'guest', i:[x,z,direção,andando,atirando], k, l}`. A posição do Macarrão é decidida no aparelho do convidado (resposta rápida). `l` é o contador de renascimento: o anfitrião só aceita a posição se `l` e `k` baterem, pra não puxar o personagem de volta depois de renascer.
- Os dois aparelhos montam a mesma fase com a mesma semente (`rng(n*977+13)`), por isso os ids de inimigos, quebráveis e pinos fixos batem.
- Se o convidado sai, o computador assume o Macarrão. Se o anfitrião sai, o convidado volta pro menu.
- Quem pode entrar: quem consegue abrir o link logado no Claude. Pra um amigo entrar, a dona precisa compartilhar o link com ele pelo botão Compartilhar.
- Testado só em simulação (`tests/online-test.js`, sala falsa em Node). **Ainda não foi testado em dois aparelhos de verdade.**

## O que não foi possível conferir

- Nenhuma checagem visual: a sessão não tinha navegador. O visual da versão 2 (quinas chanfradas, reflexos) foi feito sem ver o resultado. Se algo ficar estranho, olhar primeiro `ENV`, `mat()` e `RB()`.
- .exe e .apk não foram compilados (ver `docs/BUILD.md`).

## Próximos passos (em ordem)

1. Ouvir o retorno dela sobre a versão 2 (controles no celular, dificuldade, online, visual).
2. **Fase 4** (sala `room11` no original): blocos de semáforo `o` (sólidos) e bloco pimenta `p` (no original vira um poder de pimenta).
3. **Fase 5** (`room15`): blocos camuflados `c` que só quebram com tiro de pimenta.
4. **Chefão** (`room12`): criar um chefão original no lugar do objeto 46, e o **Anburgão Supremo** (`B`) como objetivo final, depois os créditos.
5. Online no .exe/.apk: trocar a camada `room` por outra (por exemplo WebRTC com sinalização por um servidor pequeno de WebSocket, ou um servidor de WebSocket simples). As funções a trocar são `getRoom`, `netOpen`, `netTick` e `onNetPeers`; `netSnap`/`applySnap` podem ficar.
6. Ícone do app (`build/icon.ico` e ícones do Android).

## Arquivos de trabalho que não estão aqui

- Imagens de referência das salas e folhas de sprites geradas durante a análise (dá pra refazer com `tools/convert_rooms.py` e o `jogo.json` do repositório original).

## v3 (Dec 11): toy-room look, landscape only
- Camera: low third-person view from behind (`follow()`: height d*.5, back d*.86, looks at y .7; FOV 50; d is 8.2 on wide screens).
- Walls are 1.55x taller (`WALLY`); bun walls 1.25x more. `inst()` takes a y scale as the 4th item of each entry.
- Cutaway: `cutInit()`/`updCut()` sink the wall cells between the camera and each hero (up to 5 cells south) to 22% height, smoothly.
- `roomShell()` builds the kitchen around the maze: tiled back wall with blue band and windows, side walls, wooden counter, shelves with jars, a giant fork, a plate stack. Background and fog are warm cream.
- Contact shadows: `blob()` discs under heroes and enemies. `collectMats()` skips materials without emissive (the discs).
- Phones: play is landscape only. In portrait the game pauses and shows "Vira o celular de lado pra jogar" (not in online mode, so the host keeps the match going). `landscape()` asks for fullscreen and an orientation lock when a level starts; browsers may refuse it, which is fine.
- tests/sim.js now emulates a phone in landscape (844x390).
- Not checked: how it looks on a real screen (no browser here). Things to watch: whether the cutaway hides enough, whether the back wall feels too close, fps on weak phones.
