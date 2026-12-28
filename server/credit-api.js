import { createHmac } from 'node:crypto';
import { buildCreditApplication } from './credit-application.js';

const RETENTION_MS = 15 * 24 * 60 * 60 * 1000;

const reply = (body, status = 200) => Response.json(body, { status, headers: {
  'Cache-Control': 'no-store, private', 'X-Content-Type-Options': 'nosniff'
}});
const error = (message, status) => reply({ erro: message }, status);
const normalizeEmail = v => typeof v === 'string' ? v.trim().toLowerCase() : '';
const emailValid = v => v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const documentDigits = v => typeof v === 'string' && /^[\d.\-\/\s]+$/.test(v) ? v.replace(/\D/g, '') : '';
const validDoc = v => /^(\d{11}|\d{14})$/.test(v);
const uuid = v => typeof v === 'string' && /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(v);

export function makeCreditHandler(env = process.env, fetcher = fetch) {
  return async function handle(request) {
    if (request.method !== 'POST') return error('Método não permitido.', 405);
    if (env.HUBCRED_CREDIT_ENABLED !== 'true') return error('Área temporariamente indisponível.', 503);
    const origins = (env.HUBCRED_ALLOWED_ORIGINS || '').split(',').map(v => v.trim()).filter(Boolean);
    if (!origins.includes(request.headers.get('origin'))) return error('Origem não autorizada.', 403);
    if (!request.headers.get('content-type')?.includes('application/json')) return error('Formato inválido.', 415);
    const url = env.SUPABASE_URL?.replace(/\/$/, '');
    const publicKey = env.SUPABASE_PUBLISHABLE_KEY;
    const secret = env.SUPABASE_SECRET_KEY;
    if (!url || !/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url) || !publicKey || !secret
      || !/^[a-fA-F0-9]{64}$/.test(env.HUBCRED_LOOKUP_KEY || '')
      || !/^[a-fA-F0-9]{64}$/.test(env.HUBCRED_ENCRYPTION_KEY || '')
      || env.HUBCRED_LOOKUP_KEY.toLowerCase() === env.HUBCRED_ENCRYPTION_KEY.toLowerCase()
      || !env.HUBCRED_PRIVACY_VERSION) return error('Área temporariamente indisponível.', 503);
    let body;
    try {
      const raw = await request.text();
      if (Buffer.byteLength(raw) > 12000) return error('Dados acima do limite.', 413);
      body = JSON.parse(raw);
      if (!body || typeof body !== 'object' || Array.isArray(body)) return error('Dados inválidos.', 400);
    } catch { return error('Dados inválidos.', 400); }

    const authHeaders = { apikey: publicKey, 'Content-Type': 'application/json' };
    const dbHeaders = { apikey: secret, 'Content-Type': 'application/json' };
    if (!secret.startsWith('sb_secret_')) dbHeaders.Authorization = 'Bearer ' + secret;
    const invoke = (path, init) => fetcher(url + path, { ...init, signal: AbortSignal.timeout(10000) });
    try {
      if (body.acao === 'enviar_codigo') {
        const email = normalizeEmail(body.email);
        if (!emailValid(email) || !['cadastro','consulta'].includes(body.modo)
          || typeof body.captchaToken !== 'string' || !body.captchaToken || body.captchaToken.length > 3000) {
          return error('Informe um e-mail válido e conclua a verificação de segurança.', 400);
        }
        const r = await invoke('/auth/v1/otp', { method: 'POST', headers: authHeaders, body: JSON.stringify({
          email, create_user: body.modo === 'cadastro',
          gotrue_meta_security: { captcha_token: body.captchaToken }
        }) });
        if (r.status === 429) return error('Aguarde antes de solicitar outro código.', 429);
        if (r.status >= 500) return error('Serviço indisponível. Tente mais tarde.', 503);
        // Resposta neutra para não revelar se um e-mail possui conta.
        return reply({ mensagem: 'Se o e-mail estiver apto, você receberá um código.' });
      }
      if (body.acao === 'verificar_codigo') {
        const email = normalizeEmail(body.email);
        const token = body.codigo;
        if (!emailValid(email) || typeof token !== 'string' || !/^\d{8}$/.test(token)) return error('Código inválido ou expirado.', 400);
        const r = await invoke('/auth/v1/verify', { method: 'POST', headers: authHeaders, body: JSON.stringify({ email, token, type: 'email' }) });
        if (r.status === 429) return error('Muitas tentativas. Aguarde.', 429);
        if (!r.ok) return error('Código inválido ou expirado.', 400);
        const data = await r.json();
        if (typeof data.access_token !== 'string' || !data.user?.email_confirmed_at
          || normalizeEmail(data.user.email) !== email) return error('Não foi possível confirmar o e-mail.', 401);
        return reply({ token: data.access_token });
      }

      if (!['registrar','consultar'].includes(body.acao)) return error('Ação inválida.', 400);
      const authorization = request.headers.get('authorization');
      if (!authorization || !/^Bearer [A-Za-z0-9._-]{20,4000}$/.test(authorization)) return error('Confirme seu e-mail primeiro.', 401);
      const authRes = await invoke('/auth/v1/user', { headers: { ...authHeaders, Authorization: authorization } });
      if (!authRes.ok) return error('Sessão inválida ou expirada.', 401);
      const user = await authRes.json();
      if (!uuid(user.id) || !user.email_confirmed_at || !emailValid(normalizeEmail(user.email))) return error('Confirme seu e-mail primeiro.', 401);

      if (body.acao === 'registrar') {
        if (!body.dados || normalizeEmail(body.dados.email) !== normalizeEmail(user.email)) return error('O e-mail deve ser o mesmo que foi confirmado.', 400);
        let record;
        try {
          record = buildCreditApplication(body.dados, user, {
            encryptionKey: env.HUBCRED_ENCRYPTION_KEY, lookupKey: env.HUBCRED_LOOKUP_KEY,
            privacyVersion: env.HUBCRED_PRIVACY_VERSION,
          });
        } catch { return error('Revise os dados da solicitação e a autorização.', 400); }
        const r = await invoke('/rest/v1/solicitacoes_credito', {
          method: 'POST', headers: { ...dbHeaders, Prefer: 'return=minimal' }, body: JSON.stringify(record)
        });
        if (!r.ok) return error('Não foi possível registrar sua solicitação.', 503);
        return reply({ protocolo: record.id, status: 'em_analise' }, 201);
      }

      const document = documentDigits(body.cpf);
      if (!validDoc(document)) return error('Informe um CPF ou CNPJ válido.', 400);
      const hmac = createHmac('sha256', Buffer.from(env.HUBCRED_LOOKUP_KEY, 'hex'))
        .update('documento:' + document).digest('hex');
      // Requests expire 15 days after creation; the signed-contract archive is separate.
      // Do not expose records from a different environment/privacy policy.
      const cutoff = new Date(Date.now() - RETENTION_MS).toISOString();
      const params = new URLSearchParams({
        select: 'id,status,criado_em,valor_centavos,prazo_meses',
        usuario_id: 'eq.' + user.id, documento_hmac: 'eq.' + hmac,
        criado_em: 'gte.' + cutoff, versao_aviso_privacidade: 'eq.' + env.HUBCRED_PRIVACY_VERSION,
        order: 'criado_em.desc', limit: '10',
      });
      const r = await invoke('/rest/v1/solicitacoes_credito?' + params, { headers: dbHeaders });
      if (!r.ok) return error('Consulta temporariamente indisponível.', 503);
      const rows = await r.json();
      if (!Array.isArray(rows)) return error('Consulta temporariamente indisponível.', 503);
      const proposals = rows.map(({id,status,criado_em,valor_centavos,prazo_meses}) => ({
        protocolo:id, status, criado_em, valor_centavos, prazo_meses
      }));
      return reply({ solicitacoes: proposals });
    } catch { return error('Serviço temporariamente indisponível. Tente mais tarde.', 503); }
  };
}

