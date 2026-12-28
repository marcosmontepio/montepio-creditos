import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCreditHandler } from '../server/credit-api.js';
const env = {
  HUBCRED_CREDIT_ENABLED:'true', HUBCRED_ALLOWED_ORIGINS:'https://teste.example.invalid',
  SUPABASE_URL:'https://teste.supabase.co', SUPABASE_PUBLISHABLE_KEY:'public-test',
  SUPABASE_SECRET_KEY:'sb_secret_test_only', HUBCRED_LOOKUP_KEY:'22'.repeat(32),
  HUBCRED_ENCRYPTION_KEY:'11'.repeat(32), HUBCRED_PRIVACY_VERSION:'teste-v1'
};
const user = { id:'12345678-1234-1234-1234-123456789abc', email:'teste@example.invalid', email_confirmed_at:'2026-01-01' };
const createReq = (body, auth = true, origin = env.HUBCRED_ALLOWED_ORIGINS) => new Request('https://teste.example.invalid/api/credito', {
  method:'POST', headers:{'Content-Type':'application/json', origin, ...(auth?{authorization:'Bearer test.access.token.123456789'}:{})}, body:JSON.stringify(body)
});
test('bloqueia acesso sem habilitação, outra origem e consulta sem sessão', async () => {
  const never = () => { throw new Error('não deveria chamar rede'); };
  assert.equal((await makeCreditHandler({...env,HUBCRED_CREDIT_ENABLED:'false'},never)(createReq({acao:'consultar'}))).status,503);
  assert.equal((await makeCreditHandler(env,never)(createReq({acao:'consultar'},true,'https://outro.invalid'))).status,403);
  assert.equal((await makeCreditHandler(env,never)(createReq({acao:'consultar'},false))).status,401);
});
test('consulta filtra pelo usuário verificado e HMAC; não retorna dados privados', async () => {
  let queried=false;
  const fetcher = async (url,init) => {
    if (url.endsWith('/auth/v1/user')) return Response.json(user);
    const q = new URL(url).searchParams;
    assert.equal(q.get('usuario_id'),'eq.'+user.id);
    assert.equal(q.get('tipo_documento'),'eq.cnpj');
    assert.match(q.get('documento_hmac'),/^eq\.[a-f0-9]{64}$/);
    assert.equal(q.get('versao_aviso_privacidade'),'eq.teste-v1');
    const expiry = Date.parse(q.get('criado_em').slice(4));
    assert.ok(Math.abs(expiry - (Date.now() - 15*24*60*60*1000)) < 2000);
    assert.ok(!url.includes('12ABC34501DE35'));
    queried=true;
    return Response.json([{id:'demo', status:'em_analise', criado_em:'2026-01-01',valor_centavos:500000,prazo_meses:24, dados_cliente_criptografados:'secreto'}]);
  };
  const r = await makeCreditHandler(env,fetcher)(createReq({acao:'consultar',cpf:'12.ABC.345/01DE-35'}));
  assert.equal(r.status,200);
  assert.ok(queried);
  const data=await r.json();
  assert.equal(data.solicitacoes[0].status,'em_analise');
  assert.equal(data.solicitacoes[0].dados_cliente_criptografados,undefined);
});
test('OTP de consulta não cria conta e exige captcha', async () => {
  const handler=makeCreditHandler(env,async (url,init)=>{
    assert.ok(url.endsWith('/auth/v1/otp'));
    const body=JSON.parse(init.body);
    assert.equal(body.create_user,false);
    assert.equal(body.gotrue_meta_security.captcha_token,'teste');
    return Response.json({});
  });
  assert.equal((await handler(createReq({acao:'enviar_codigo',modo:'consulta',email:user.email},false))).status,400);
  assert.equal((await handler(createReq({acao:'enviar_codigo',modo:'consulta',email:user.email,captchaToken:'teste'},false))).status,200);
});
test('registro ignora status externo, vincula identidade e grava apenas dado cifrado', async () => {
  let inserted=false;
  const fetcher=async (url,init)=>{
    if(url.endsWith('/auth/v1/user')) return Response.json(user);
    const record=JSON.parse(init.body);
    assert.equal(record.usuario_id,user.id);
    assert.equal(record.status,'em_analise');
    assert.ok(!JSON.stringify(record).includes(user.email));
    assert.ok(!JSON.stringify(record).includes('12ABC34501DE35'));
    inserted=true;
    return new Response(null,{status:201});
  };
  const dados={cpf:'12.ABC.345/01DE-35',telefone:'61 99999-0000',email:user.email,nome:'Pessoa Fictícia',renda:'R$ 2000',perfil:'MEI',municipio:'Distrito Federal',valor:5000,prazo:24,consentimento:true,status:'aprovado'};
  const r=await makeCreditHandler(env,fetcher)(createReq({acao:'registrar',dados}));
  assert.equal(r.status,201);
  assert.ok(inserted);
});


test('verifica OTP de oito dígitos e rejeita comprimentos divergentes', async () => {
  let calls=0;
  const handler=makeCreditHandler(env,async (url,init)=>{
    calls++;
    assert.ok(url.endsWith('/auth/v1/verify'));
    assert.deepEqual(JSON.parse(init.body),{email:user.email,token:'12345678',type:'email'});
    return Response.json({access_token:'token-teste-para-otp',user});
  });
  for (const codigo of ['123456','123456789','1234abcd']) {
    assert.equal((await handler(createReq({acao:'verificar_codigo',email:user.email,codigo},false))).status,400);
  }
  assert.equal(calls,0);
  const r=await handler(createReq({acao:'verificar_codigo',email:user.email,codigo:'12345678'},false));
  assert.equal(r.status,200);
  assert.equal((await r.json()).token,'token-teste-para-otp');
  assert.equal(calls,1);
});
