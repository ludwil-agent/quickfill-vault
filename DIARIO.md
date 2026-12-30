# Diário CadastroRelâmpago ⚡ QuickFill Vault

Projeto aberto no GitHub, ao lado do Gilded Grove. Ideia de Wilson (24/12/2026): a pessoa cadastra tudo dela uma vez num cofre fechado e, quando precisa se cadastrar em qualquer site, preenche tudo com um clique, rápido, sem perder tempo — com login e segurança forte para ninguém roubar os dados.

## Links
- Testável: https://ludwil-agent.github.io/quickfill-vault/
- GitHub (público): https://github.com/ludwil-agent/quickfill-vault

## O que foi construído (24/12/2026)
- Cofre local cifrado de verdade: WebCrypto AES-GCM, chave derivada da senha (PBKDF2 150 mil iterações); nada sai do aparelho; senha errada não abre.
- Login/desbloqueio com senha antes de entrar; medidor de força da senha; senha demo para testar.
- Perfis: pessoal, endereço, profissional/currículo, documentos mascarados, redes sociais, emergência. Dados de demonstração fictícios.
- Preenchimento com 1 clique em 4 cadastros de demonstração: plataforma de freelas (estilo Workana), vaga de emprego, loja online e rede social, com contador de tempo economizado.
- EN padrão (igual ao jogo), alternância PT/EN pronta — Wilson disse que logo pede a versão em português; estrutura i18n já no código.

## As 10 ideias extras (todas funcionando)
1. Gerador de senha forte
2. Cópia rápida por campo
3. Cartão de visita com QR Code (vCard)
4. Exportar/importar cofre cifrado (backup)
5. Lembrete de documentos vencendo (CNH, passaporte)
6. Carta de apresentação em 1 clique
7. Assinatura de e-mail pronta
8. Endereço pelo CEP (ViaCEP)
9. Currículo em 1 clique (imprimível/PDF)
10. Trava automática por inatividade + modo emergência

## Evolução 24/12/2026 — qualquer plataforma 🧩
Pedido de Wilson: para qualquer plataforma, com senha, só o dono acessa; projeto aberto para todo mundo ver/mexer por enquanto (portfólio; vendável ou não decide depois); mínimo de trabalho para abrir e se cadastrar instantaneamente; se não der do jeito atual, um plugin de navegador.
- **Extensão de navegador** (Manifest V3, Chrome/Edge) em `extension/`: popup com desbloqueio por senha do mesmo cofre cifrado, botão "Preencher esta página" que reconhece os campos da página real (nome, e-mail, telefone, endereço, CEP, profissão, currículo, redes…) e preenche com 1 clique. Senhas de sites nunca são preenchidas. Importa o backup cifrado do app web — mesmo cofre, mesma senha. Instalação em modo desenvolvedor em 3 passos no README.
- **App web**: área "Qualquer plataforma" — cola o endereço do site e recebe o caminho certo (site grande bloqueia preenchimento de outra página, então orienta a extensão), com botões de abrir o site e pegar a extensão. Acesso ainda mais mínimo: campo de senha focado ao abrir e Enter desbloqueia.
- Cadastros de demonstração de 1 clique mantidos.

## Correção 24/12/2026 — botão de idioma 🌎
Wilson percebeu testando o CifraViva: o botão de idioma estava invertido nos dois aplicativos (bandeira dos EUA com a tela em português). Corrigido aqui também: bandeira do país = linguagem daquele país — 🇺🇸 English com o aplicativo em inglês, 🇧🇷 Português com o aplicativo em português.

## Ajuste 25/12/2026 — selo de privacidade 🛡️
Ryan Allis perguntou se o cofre é criptografado localmente ou se os dados saem do navegador. Já era local (WebCrypto AES-GCM, chave derivada da senha com PBKDF2, sem servidor) — ajuste só de comunicação, sem mudar a segurança: selo de privacidade bem visível na tela do aplicativo (antes e depois de desbloquear, EN/PT) e aviso em destaque no README (EN/PT), explicando que os dados nunca saem do navegador.

## Próximos passos
- Versão em português completa (pedido a caminho do Wilson)
- Publicar a extensão na Chrome Web Store / Edge Add-ons
- Mapeamento de campos mais inteligente (com IA)
- Aplicativo mobile com desbloqueio biométrico
- Divulgar na AI Lounge ao lado do Gilded Grove e colher feedback/testadores

## 2026-12-26 — Proteção de direitos 🔐
A pedido de Wilson, o projeto foi protegido no mesmo padrão do
PulseProtein: licença **PolyForm Noncommercial 1.0.0** (uso comercial do
código proibido sem permissão dele) + `NOTICE.md` declarando nome/marca de
Wilson de Jesus (Ludwil Unity), © 2026. Licença comercial ou parceria:
abrir issue no GitHub.

- 2026-12-30: Botão discreto "💚 Support the creator" para https://ko-fi.com/ludwilunity (aprovado por Wilson; apoio voluntário via Ko-fi/PayPal).
