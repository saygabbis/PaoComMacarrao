# Como gerar o .exe (Windows) e o .apk (Android)

Nada disso foi compilado ainda: a sessão onde o jogo foi feito não tinha Android SDK nem Windows. As configurações estão prontas e o caminho abaixo é o padrão do Electron e do Capacitor.

## Antes de tudo

1. Instale **Node.js 20 ou mais novo** e **Python 3**.
2. Na pasta do projeto: `npm install`
3. Monte o jogo: `python3 tools/build.py` (gera `www/index.html` offline).

## .exe para Windows (Electron)

- Testar no PC: `npm run pc`
- Gerar o instalador e a versão portátil: `npm run exe`
  - Saída em `release/`: um `.exe` portátil e um instalador.
  - Melhor rodar num Windows. No Linux ou Mac o electron-builder precisa do Wine pra gerar o .exe.
- Ícone: coloque um `build/icon.ico` (256x256) antes de gerar, ou o Electron usa o ícone padrão.

## .apk para Android (Capacitor)

1. Instale o **Android Studio** (ele traz o Android SDK e o Java 17).
2. Primeira vez: `npm run android:init` (cria a pasta `android/`).
3. Gerar o APK de teste: `npm run apk`
   - Saída: `android/app/build/outputs/apk/debug/app-debug.apk`
   - Ou abra com `npx cap open android` e use **Build > Build APK(s)** no Android Studio.
4. Pra deixar o jogo sempre deitado (paisagem), em `android/app/src/main/AndroidManifest.xml`, na `<activity>`, coloque `android:screenOrientation="sensorLandscape"`. Opcional: o jogo funciona em pé também.
5. Toda vez que mudar o jogo: `npm run android:sync` e gere o APK de novo.

## O que muda fora do link do Claude

- **Online com dois aparelhos** usa o recurso de "sala" do link do Claude. No .exe e no .apk ele não existe, então o botão Jogar online mostra um aviso. Pra ter online no .exe/.apk é preciso outro jeito de conectar (ver `docs/HANDOFF.md`, próximos passos).
- Solo, parceiro do computador e tela dividida no PC funcionam igual.
- O progresso fica salvo no próprio aparelho (localStorage).
