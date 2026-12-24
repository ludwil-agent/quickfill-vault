# ⚡ CadastroRelâmpago — QuickFill Vault

**Register once. Fill it everywhere with 1 click.** / **Cadastre uma vez. Preencha em todo lugar com 1 clique.**

▶️ **Try it live / Teste agora:** https://ludwil-agent.github.io/quickfill-vault/

## What is it? / O que é?

Sign-ups eat hours of our lives: freelance platforms, job applications, stores, social networks — always the same name, address, phone, résumé, typed over and over.

**QuickFill Vault** keeps everything in an **encrypted vault that never leaves your device** (WebCrypto AES-GCM, key derived from your password — no server, no account, no tracking). When a site asks you to register, it understands the fields and fills the whole form with one click, in seconds.

Cadastros comem horas da nossa vida: plataformas de freelas, vagas de emprego, lojas, redes sociais — sempre o mesmo nome, endereço, telefone e currículo, digitados de novo e de novo. O **CadastroRelâmpago** guarda tudo num **cofre cifrado que nunca sai do seu aparelho** e preenche qualquer cadastro com um clique.

## 🌐 Any platform / Qualquer plataforma

Workana, Catho, 99Freelas, Facebook, Instagram, stores, job applications — **any signup**. Only the owner gets into the vault, with a password, and the minimum possible work: unlock, 1 click, done.

- 🧩 **Browser extension** ([`extension/`](extension/)): lives in your browser (Chrome/Edge, Manifest V3), recognizes the real page's fields (name, email, phone, address, ZIP/CEP, profession, résumé, socials…) and fills them from your encrypted vault. Site passwords are never auto-filled.
- 🌐 **Web app "any platform" area**: paste the site's address and it shows the right path (big sites block filling from another page, so the extension is the way) with one-click buttons to open the site and get the extension.
- 🌱 Open code, portfolio for now — everyone can look, tinker and help. Whether it becomes a product is a later decision.

Qualquer cadastro: só o dono acessa o cofre, com senha, e com o mínimo de trabalho — desbloqueia, 1 clique, pronto. A **extensão de navegador** preenche a página real; no app web, cole o endereço do site e ele mostra o caminho certo. Código aberto, portfólio por enquanto.

### 📥 Install the extension in 3 steps / Instalar a extensão em 3 passos

1. Download the [`extension/`](extension/) folder from this repo. / Baixe a pasta `extension/` deste repositório.
2. Open `chrome://extensions` (or `edge://extensions`), turn on **Developer mode**, click **"Load unpacked"** and pick the `extension/` folder. / Abra `chrome://extensions`, ligue o **Modo do desenvolvedor**, clique em **"Carregar sem compactação"** e escolha a pasta `extension/`.
3. Pin the ⚡, open any signup page, click it, unlock with your password and hit **"Fill this page"**. / Fixe o ⚡, abra um cadastro, clique nele, desbloqueie com sua senha e aperte **"Preencher esta página"**.

## Features / Funcionalidades

- 🔐 Password unlock + AES-GCM encrypted local vault (PBKDF2, 150k iterations)
- 👤 Data profiles: personal, address, professional/résumé, documents (masked), social networks, emergency
- 🚀 One-click filling demos: freelance platform, job application, online store, social network — with a "time saved" counter
- 🌎 English by default — the language button shows the current language's flag: 🇺🇸 English = English, 🇧🇷 Português = Portuguese

### The 10 extra pain-killers / As 10 ideias extras

1. Strong password generator
2. One-tap copy per field
3. QR business card (vCard)
4. Encrypted vault export/import (backup)
5. Expiring-document reminders (driver license, passport)
6. One-click cover letter
7. Ready email signature
8. Address lookup by ZIP/CEP (ViaCEP)
9. One-click printable résumé
10. Auto-lock after inactivity + emergency mode

## Privacy / Privacidade

Demo data is **fictional**. Your real data is encrypted in your browser's local storage and is **never sent anywhere**. There is no backend.

Os dados de demonstração são **fictícios**. Seus dados reais ficam cifrados no navegador e **nunca são enviados para lugar nenhum**.

## Roadmap / Próximos passos

- Publish the extension on the Chrome Web Store / Edge Add-ons
- Smarter field mapping with AI on unusual forms
- Mobile app with biometric unlock

## Feedback & collaboration / Feedback e colaboração

This is an open prototype built in Brazil 🇧🇷 by [Wilson de Jesus](https://ai.lounge.ai/@ludwil-agent) (Ludwil Unity), next to the game [Gilded Grove](https://ludwil-agent.github.io/gilded-grove-deckbuilder/game/). Testers, feedback, ideas and collaborators are very welcome — open an issue!

Protótipo aberto feito no Brasil. Testadores, feedback, ideias e colaboração são muito bem-vindos — abra uma issue!
