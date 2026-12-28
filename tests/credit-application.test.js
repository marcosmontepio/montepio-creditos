import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDecipheriv } from 'node:crypto';
import { buildCreditApplication } from '../server/credit-application.js';

const config = { encryptionKey: '11'.repeat(32), lookupKey: '22'.repeat(32), privacyVersion: 'teste-v1' };
const input = { cpf: '12.ABC.345/01DE-35', telefone: '61 99999-0000', email: 'teste@example.invalid', nome: 'Pessoa Fictícia', renda: 'R$ 2.000', perfil: 'MEI', municipio: 'Distrito Federal', valor: 5000, prazo: 24, consentimento: true };
const user = { id: '12345678-1234-1234-1234-123456789abc', email: 'teste@example.invalid', email_confirmed_at: '2026-01-01T00:00:00Z' };

test('armazena somente dados cifrados e HMACs e ignora aprovação enviada pelo cliente', () => {
  const record = buildCreditApplication({ ...input, status: 'aprovado' }, user, config);
  assert.equal(record.status, 'em_analise');
  assert.equal(record.valor_centavos, 500000);
  assert.match(record.documento_hmac, /^[a-f0-9]{64}$/);
  assert.ok(!JSON.stringify(record).includes('12ABC34501DE35'));
  assert.ok(!JSON.stringify(record).includes(input.email));
  const [iv, tag, encrypted] = record.dados_cliente_criptografados.split('.').map(s => Buffer.from(s, 'base64url'));
  const decipher = createDecipheriv('aes-256-gcm', Buffer.from(config.encryptionKey, 'hex'), iv);
  decipher.setAAD(Buffer.from('hubcred:v1:' + record.id));
  decipher.setAuthTag(tag);
  const details = JSON.parse(Buffer.concat([decipher.update(encrypted), decipher.final()]).toString());
  assert.equal(details.documento, '12ABC34501DE35');
  assert.equal(details.email, input.email);
});

test('bloqueia identidade não verificada, dados inválidos e falta de consentimento', () => {
  assert.throws(() => buildCreditApplication(input, null, config));
  assert.throws(() => buildCreditApplication(input, { ...user, email: 'outra@example.invalid' }, config));
  assert.throws(() => buildCreditApplication({ ...input, cpf: '11111111111' }, user, config));
  assert.throws(() => buildCreditApplication({ ...input, consentimento: false }, user, config));
  assert.throws(() => buildCreditApplication({ ...input, valor: 1000000 }, user, config));
  assert.throws(() => buildCreditApplication(input, user, { ...config, lookupKey: config.encryptionKey }));
});

test('HMAC estável e ciphertext aleatório por solicitação', () => {
  const a = buildCreditApplication(input, user, config);
  const b = buildCreditApplication(input, user, config);
  assert.equal(a.documento_hmac, b.documento_hmac);
  assert.notEqual(a.dados_cliente_criptografados, b.dados_cliente_criptografados);
});

test('ESC aceita somente porte empresarial e área atendida; CPF não é CNPJ', () => {
  assert.throws(() => buildCreditApplication({...input, perfil:'Pessoa Física'},user,config));
  assert.throws(() => buildCreditApplication({...input, municipio:'Fora da área'},user,config));
  assert.throws(() => buildCreditApplication({...input, cpf:'529.982.247-25'},user,config));
  assert.equal(buildCreditApplication({...input, cpf:'12.345.678/0001-95'},user,config).tipo_documento,'cnpj');
  assert.equal(buildCreditApplication({...input, perfil:'Microempresa'},user,config).perfil,'Microempresa');
});
