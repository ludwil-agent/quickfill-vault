# 🧩 Extensão CadastroRelâmpago ⚡ QuickFill Vault — Browser Extension

**Qualquer plataforma, com 1 clique. Só o dono acessa, com senha.**
**Any platform, 1 click. Only the owner gets in, with a password.**

A extensão fica no seu navegador (Chrome/Edge). Você abre o cadastro de qualquer site — Workana, Catho, 99Freelas, loja, rede social — clica no ⚡, desbloqueia o cofre com sua senha e aperta **“Preencher esta página”**. Ela reconhece os campos (nome, e-mail, telefone, endereço, CEP, profissão, currículo, redes sociais…) e preenche tudo a partir do seu cofre cifrado.

The extension lives in your browser (Chrome/Edge). Open any signup page, click the ⚡, unlock your vault with your password and hit **“Fill this page”**. It recognizes the fields and fills everything from your encrypted vault.

## 🔒 Segurança / Security

- Cofre cifrado no aparelho (WebCrypto AES-GCM, chave derivada da sua senha, PBKDF2 150 mil iterações). **Nada sai do aparelho, sem servidor.**
- Encrypted on-device vault. **Nothing ever leaves your device, no server.**
- Senhas de sites **nunca** são preenchidas automaticamente.
- Site passwords are **never** auto-filled.
- Permissões mínimas: `activeTab`, `scripting`, `storage` — a extensão só age na aba em que você clicar.
- Minimal permissions — it only acts on the tab you click it on.

## 📥 Instalar em 3 passos / Install in 3 steps (modo desenvolvedor / developer mode)

1. **Baixe esta pasta** (`extension/`) do repositório. / **Download this folder** from the repo.
2. Abra `chrome://extensions` (ou `edge://extensions`), ligue o **Modo do desenvolvedor** e clique em **“Carregar sem compactação”**, escolhendo a pasta `extension/`.
   Open `chrome://extensions`, turn on **Developer mode**, click **“Load unpacked”** and pick the `extension/` folder.
3. Fixe o ⚡ na barra do navegador. Abra um cadastro, clique no ⚡, desbloqueie com sua senha e aperte **“Preencher esta página”**.
   Pin the ⚡. Open a signup page, click it, unlock and hit **“Fill this page”**.

Primeira vez? Crie uma senha (ou use a demo) — o cofre nasce com dados **fictícios** para testar. Para usar seus dados de verdade, exporte o backup cifrado no [aplicativo web](https://ludwil-agent.github.io/quickfill-vault/) e importe no popup da extensão: mesmo cofre, mesma senha.

First time? Create a password (or use the demo) — the vault starts with **fictional** data. To use your real data, export the encrypted backup from the [web app](https://ludwil-agent.github.io/quickfill-vault/) and import it in the extension popup: same vault, same password.

## 🌱 Código aberto / Open source

Projeto aberto, portfólio por enquanto — todo mundo pode ver, mexer e ajudar. Feedback e colaboração são bem-vindos: abra uma issue no repositório principal.

Open project, portfolio for now — everyone can look, tinker and help. Feedback and collaboration welcome: open an issue on the main repo.
