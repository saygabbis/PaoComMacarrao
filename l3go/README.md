# Pão com Macarrão L3GO

Remake em 3D, no estilo de jogo de pecinhas de plástico, do **Pão com Macarrão**, o jogo original feito por **Gabedu e Fulvio**.
Projeto pessoal e privado.

- **Pão-man** e **Macarrão** atiram almôndegas, quebram tudo em pecinhas e juntam pinos.
- Fases 1 a 3 do jogo original, refeitas em 3D a partir dos mapas do arquivo `jogo.json` do repositório original.
- Sozinho (com parceiro controlado pelo computador e troca de personagem), em dupla com tela dividida no PC, e **online** com dois aparelhos (código de sala de 4 letras).
- Roda no navegador do PC e do celular. Dá pra empacotar como **.exe** (Electron) e **.apk** (Capacitor): veja `docs/BUILD.md`.

## Pastas

| Pasta | O que tem |
|---|---|
| `src/template.html` | O jogo inteiro (HTML, CSS e JavaScript com Three.js). É aqui que se mexe. |
| `src/levels-original.json` | Mapas das fases convertidos do jogo original (um caractere por bloco de 32px). |
| `tools/build.py` | Junta o template com as fases e gera as duas versões abaixo. |
| `tools/convert_rooms.py` | Converte as salas do `jogo.json` original em mapas de caracteres. |
| `dist/artifact/index.html` | Versão de um arquivo só, que carrega Three.js e fontes pela internet. É a que fica no link do Claude. |
| `www/` | Versão offline (Three.js e fontes locais). É a que vira .exe e .apk. |
| `electron/main.js` | Janela do jogo no PC. |
| `capacitor.config.json` | Configuração do app Android. |
| `tests/` | Testes sem navegador: simulam um jogo solo e uma partida online entre dois aparelhos. |
| `docs/HANDOFF.md` | Estado do projeto e próximos passos, pra outra sessão continuar. |
| `docs/BUILD.md` | Passo a passo pra gerar .exe e .apk. |

## Comandos rápidos

```
python3 tools/build.py        # monta dist/ e www/
node tests/solo-test.js       # teste do jogo solo
node tests/online-test.js     # teste do online com dois aparelhos simulados
npx http-server www -p 8080   # abre a versão offline no navegador
```
