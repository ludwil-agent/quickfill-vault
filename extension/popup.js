// CadastroRelâmpago ⚡ QuickFill Vault — extensão de navegador (Manifest V3)
// Cofre cifrado local (WebCrypto AES-GCM, chave derivada da senha). Nada sai do aparelho.
const $ = s => document.querySelector(s);
const enc = new TextEncoder(), dec = new TextDecoder();
let vault = null;

const DEMO = {
  pessoal: {nome: 'Maria Exemplo da Silva', nascimento: '1990-05-12', email: 'maria.exemplo@email.com', telefone: '(11) 90000-0000', whatsapp: '(11) 90000-0000'},
  endereco: {cep: '01310-100', rua: 'Av. Paulista', numero: '1000', complemento: 'Apto 101', bairro: 'Bela Vista', cidade: 'São Paulo', uf: 'SP'},
  profissional: {profissao: 'Editora de vídeo e designer', empresa: 'Exemplo Criativo', resumo: 'Profissional criativa com 8 anos de experiência em vídeo, design e redes sociais.', habilidades: 'Edição de vídeo, Design, IA, Redes sociais', pretensao: 'R$ 3.500', linkedin: 'linkedin.com/in/mariaexemplo', portfolio: 'mariaexemplo.com.br'},
  documentos: {cpf: '000.000.000-00', rg: '00.000.000-0', cnh: '00000000000', cnhValidade: '2027-03-15', passaporte: 'XX000000', passaporteValidade: '2026-12-20'},
  redes: {instagram: '@maria.exemplo', facebook: 'facebook.com/maria.exemplo', youtube: 'youtube.com/@mariaexemplo', tiktok: '@maria.exemplo', site: 'mariaexemplo.com.br'},
  emergencia: {contato1: 'João Exemplo — (11) 91111-1111', contato2: 'Ana Exemplo — (11) 92222-2222', tipoSanguineo: 'O+', alergias: 'Nenhuma conhecida', planoSaude: 'Exemplo Saúde 0000'}
};

const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function derive(pw, salt) {
  const km = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256'}, km,
    {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']);
}
const store = {
  get: k => new Promise(r => chrome.storage.local.get(k, o => r(o[k]))),
  set: o => new Promise(r => chrome.storage.local.set(o, r))
};
function msg(t, ok) { const m = $('#msg'); m.textContent = t; m.style.color = ok ? '#2ee6a8' : '#ff6b6b'; }

async function unlock(pw) {
  if (!pw || pw.length < 4) { msg('Senha muito curta — use pelo menos 4 caracteres.'); return; }
  const stored = await store.get('cr_ext_vault');
  try {
    if (!stored) {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const key = await derive(pw, salt);
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, key, enc.encode(JSON.stringify(DEMO)));
      await store.set({cr_ext_vault: JSON.stringify({salt: b64(salt), iv: b64(iv), ct: b64(ct)})});
      vault = structuredClone(DEMO);
      msg('Cofre criado com dados fictícios de demonstração ⚡', true);
    } else {
      const o = JSON.parse(stored);
      const key = await derive(pw, unb64(o.salt));
      const pt = await crypto.subtle.decrypt({name: 'AES-GCM', iv: unb64(o.iv)}, key, unb64(o.ct));
      vault = JSON.parse(dec.decode(pt));
    }
    $('#locked').classList.add('hidden');
    $('#open').classList.remove('hidden');
    $('#who').textContent = '🔓 Cofre aberto — ' + ((vault.pessoal && vault.pessoal.nome) || 'dono do cofre');
  } catch (e) { msg('Senha errada — o cofre continua trancado. 🔒'); }
}

// Função injetada na página real. Precisa ser autossuficiente (sem referências externas).
function fillPage(v) {
  const p = v.pessoal || {}, e = v.endereco || {}, pr = v.profissional || {},
        d = v.documentos || {}, r = v.redes || {};
  const parts = (p.nome || '').trim().split(/\s+/);
  const flat = {
    nome: p.nome, primeiroNome: parts[0] || '', sobrenome: parts.slice(1).join(' '),
    email: p.email, telefone: p.telefone, whatsapp: p.whatsapp || p.telefone,
    nascimento: p.nascimento, usuario: (r.instagram || '').replace('@', '') || (p.email || '').split('@')[0],
    cep: e.cep, rua: e.rua, numero: e.numero, complemento: e.complemento, bairro: e.bairro,
    cidade: e.cidade, uf: e.uf, pais: 'Brasil',
    profissao: pr.profissao, empresa: pr.empresa, resumo: pr.resumo, habilidades: pr.habilidades,
    pretensao: pr.pretensao, linkedin: pr.linkedin, portfolio: pr.portfolio,
    cpf: d.cpf, rg: d.rg, instagram: r.instagram, facebook: r.facebook,
    youtube: r.youtube, tiktok: r.tiktok, site: r.site || pr.portfolio
  };
  // Regras: específico antes do genérico. Casa por name/id/placeholder/label/autocomplete.
  const RULES = [
    ['email', /e-?mail|correio/],
    ['usuario', /user(name)?|usu[aá]rio|login|apelido|nick/],
    ['whatsapp', /whats/],
    ['telefone', /phone|telefone|celular|mobile|fone|\btel\b/],
    ['nascimento', /birth|nascimento|data.*nasc|dob/],
    ['cpf', /\bcpf\b/], ['rg', /\brg\b|identidade/],
    ['cep', /\bcep\b|zip|postal/],
    ['rua', /street|rua|avenida|logradouro|endere[cç]o|address(?!.*(complement|number|num))/],
    ['numero', /number|n[uú]mero|house.?no/],
    ['complemento', /complement|apto|apartamento|bloco/],
    ['bairro', /district|bairro|neighborhood/],
    ['cidade', /city|cidade|munic[ií]pio/],
    ['uf', /\buf\b|state|estado|prov[ií]ncia/],
    ['pais', /country|pa[ií]s/],
    ['profissao', /profession|profiss[aã]o|cargo|occupation|job.?title|fun[cç][aã]o/],
    ['empresa', /company|empresa|employer|organiza[cç][aã]o/],
    ['habilidades', /skill|habilidade|compet[eê]ncia/],
    ['resumo', /summary|resumo|sobre|about|bio|descri[cç][aã]o|apresenta[cç][aã]o|cover/],
    ['pretensao', /salary|sal[aá]rio|pretens[aã]o|rate|valor.?hora|pre[cç]o/],
    ['linkedin', /linkedin/], ['portfolio', /portfolio|portf[oó]lio/],
    ['instagram', /instagram/], ['facebook', /facebook/],
    ['youtube', /youtube/], ['tiktok', /tiktok/],
    ['site', /website|\bsite\b|\burl\b|webpage/],
    ['primeiroNome', /first.?name|primeiro.?nome/],
    ['sobrenome', /last.?name|sobrenome|surname/],
    ['nome', /full.?name|nome|name/]
  ];
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const labelOf = el => {
    let t = '';
    if (el.id) { const l = document.querySelector('label[for="' + CSS.escape(el.id) + '"]'); if (l) t += ' ' + l.textContent; }
    const wrap = el.closest('label'); if (wrap) t += ' ' + wrap.textContent;
    return t;
  };
  let filled = 0;
  document.querySelectorAll('input, textarea, select').forEach(el => {
    const type = (el.type || '').toLowerCase();
    if (['hidden', 'password', 'checkbox', 'radio', 'file', 'submit', 'button', 'image'].includes(type)) return;
    if (el.disabled || el.readOnly || el.offsetParent === null) return;
    const hay = norm([el.name, el.id, el.placeholder, el.getAttribute('aria-label'),
      el.getAttribute('autocomplete'), labelOf(el)].join(' '));
    if (!hay.trim()) return;
    const rule = RULES.find(([, re]) => re.test(hay));
    if (!rule) return;
    const val = flat[rule[0]];
    if (!val) return;
    if (el.tagName === 'SELECT') {
      const opt = [...el.options].find(o => norm(o.value) === norm(val) || norm(o.textContent).includes(norm(val)));
      if (!opt) return;
      el.value = opt.value;
    } else {
      const setter = Object.getOwnPropertyDescriptor(
        el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value').set;
      setter.call(el, val);
    }
    el.dispatchEvent(new Event('input', {bubbles: true}));
    el.dispatchEvent(new Event('change', {bubbles: true}));
    el.style.outline = '2px solid #2ee6a8';
    el.style.background = 'rgba(46,230,168,.12)';
    filled++;
  });
  return filled;
}

$('#btnUnlock').onclick = () => unlock($('#pw').value);
$('#pw').addEventListener('keydown', e => { if (e.key === 'Enter') unlock($('#pw').value); });
$('#btnDemo').onclick = () => { $('#pw').value = 'demo1234'; unlock('demo1234'); };
$('#btnLock').onclick = () => {
  vault = null;
  $('#open').classList.add('hidden');
  $('#locked').classList.remove('hidden');
  $('#pw').value = '';
  msg('Cofre trancado 🔒', true);
};
$('#importFile').onchange = async ev => {
  const f = ev.target.files[0]; if (!f) return;
  try {
    const t = await f.text(); const o = JSON.parse(t);
    if (!o.salt || !o.iv || !o.ct) throw new Error('formato');
    await store.set({cr_ext_vault: t});
    msg('Backup importado — desbloqueie com a senha dele 🔐', true);
  } catch (e) { msg('Arquivo inválido — use o backup cifrado do app web.'); }
};
$('#btnFill').onclick = async () => {
  if (!vault) return;
  try {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    const [res] = await chrome.scripting.executeScript({
      target: {tabId: tab.id}, func: fillPage, args: [vault]
    });
    const n = res && res.result;
    msg(n ? ('✅ ' + n + ' campo(s) preenchido(s) nesta página. Confira e envie!')
          : 'Nenhum campo reconhecido nesta página — abra a tela de cadastro e tente de novo.', !!n);
  } catch (e) {
    msg('Não consegui preencher aqui (página protegida do navegador?). Abra o site de cadastro e tente de novo.');
  }
};
