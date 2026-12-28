import { createCipheriv, createHmac, randomBytes, randomUUID } from 'node:crypto';

const profiles = new Set(['Pessoa Física', 'Negativado', 'MEI', 'Empresa LTDA']);
const digits = value => String(value ?? '').replace(/\D/g, '');
const text = (value, max) => {
  if (typeof value !== 'string') throw new Error('Dados inválidos.');
  const clean = value.trim();
  if (!clean || clean.length > max) throw new Error('Dados inválidos.');
  return clean;
};

function key(hex) {
  if (typeof hex !== 'string' || !/^[a-fA-F0-9]{64}$/.test(hex)) {
    throw new Error('Configuração de segurança ausente.');
  }
  return Buffer.from(hex, 'hex');
}

function validDocument(value) {
  if (!/^(\d{11}|\d{14})$/.test(value) || /^(\d)\1+$/.test(value)) return false;
  const nums = [...value].map(Number);
  if (nums.length === 11) {
    const check = (n) => {
      let sum = 0;
      for (let i = 0; i < n; i++) sum += nums[i] * (n + 1 - i);
      const r = (sum * 10) % 11;
      return (r === 10 ? 0 : r) === nums[n];
    };
    return check(9) && check(10);
  }
  const check = (weights, n) => {
    const sum = weights.reduce((s, w, i) => s + w * nums[i], 0);
    const r = sum % 11;
    return (r < 2 ? 0 : 11 - r) === nums[n];
  };
  return check([5,4,3,2,9,8,7,6,5,4,3,2], 12)
    && check([6,5,4,3,2,9,8,7,6,5,4,3,2], 13);
}

function brazilPhone(value) {
  const phone = digits(value);
  const normalized = phone.length === 11 ? '55' + phone : phone;
  if (!/^55[1-9]\d9\d{8}$/.test(normalized)) throw new Error('Celular inválido.');
  return normalized;
}

// Chame APENAS com o usuário retornado pelo Supabase Auth no servidor.
// Não aceite identidade, status, consentimento ou valores de decisão enviados pelo cliente sem validação.
export function buildCreditApplication(input, verifiedUser, config) {
  const encryption = key(config.encryptionKey);
  const lookup = key(config.lookupKey);
  if (encryption.equals(lookup)) throw new Error('Use chaves de segurança independentes.');
  const document = digits(input.cpf);
  if (!validDocument(document)) throw new Error('CPF/CNPJ inválido.');
  const phone = brazilPhone(input.telefone);
  const email = text(input.email, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('E-mail inválido.');
  const userId = verifiedUser?.id;
  if (typeof userId !== 'string' || !/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(userId)) {
    throw new Error('Confirme sua identidade primeiro.');
  }
  const emailVerified = Boolean(verifiedUser.email_confirmed_at) && String(verifiedUser.email).toLowerCase() === email;
  const phoneVerified = Boolean(verifiedUser.phone_confirmed_at) && digits(verifiedUser.phone) === phone;
  if (!emailVerified && !phoneVerified) throw new Error('Confirme sua identidade primeiro.');
  if (input.consentimento !== true) throw new Error('Confirme a autorização.');
  const profile = input.perfil;
  if (!profiles.has(profile)) throw new Error('Perfil inválido.');
  const amount = Number(input.valor);
  const term = Number(input.prazo);
  if (!Number.isInteger(amount) || amount < 1000 || amount > 100000 || amount % 500 !== 0) throw new Error('Valor inválido.');
  if (!Number.isInteger(term) || term < 6 || term > 60 || term % 6 !== 0) throw new Error('Prazo inválido.');

  const id = randomUUID();
  const details = {
    nome: text(input.nome, 160),
    documento: document,
    celular: phone,
    email,
    renda: text(input.renda, 40),
  };
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', encryption, iv);
  cipher.setAAD(Buffer.from('hubcred:v1:' + id));
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(details), 'utf8'), cipher.final()]);
  const encrypted = [iv, cipher.getAuthTag(), ciphertext].map(b => b.toString('base64url')).join('.');
  const fingerprint = (label, value) => createHmac('sha256', lookup).update(label + ':' + value).digest('hex');

  return {
    id,
    usuario_id: userId,
    tipo_documento: document.length === 11 ? 'cpf' : 'cnpj',
    documento_hmac: fingerprint('documento', document),
    celular_hmac: fingerprint('celular', phone),
    dados_cliente_criptografados: encrypted,
    versao_chave: 1,
    perfil: profile,
    valor_centavos: amount * 100,
    prazo_meses: term,
    taxa_simulada_bps: 289,
    status: 'em_analise',
    consentimento_em: new Date().toISOString(),
    versao_aviso_privacidade: text(config.privacyVersion, 80),
  };
}
