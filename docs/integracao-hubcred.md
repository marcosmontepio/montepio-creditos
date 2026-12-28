# Integração Hubcred — CPF e confirmação por e-mail

**Rascunho de desenvolvimento.** A branch não foi incorporada à produção. O endpoint retorna indisponível até a ativação explícita de HUBCRED_CREDIT_ENABLED. Não ative em produção antes dos testes reais, das configurações de segurança, da revisão da privacidade e da conclusão do painel/contratação.

## Fluxo preparado

- Depois do formulário do simulador, o cliente confirma o e-mail com um código de oito dígitos; somente então o backend registra uma solicitação em análise, vinculada ao usuário autenticado e com dados cifrados.
- O menu Contratar Crédito (#contratar) solicita CPF/CNPJ, e-mail e código. O backend valida a sessão pelo Supabase Auth e pesquisa conjuntamente o ID do usuário e a impressão HMAC do documento. Não há busca pública por CPF.
- A interface mostra protocolo e situação. A contratação digital e a atualização administrativa de resultados ainda não estão implementadas.
- A integração nesta branch substitui o antigo POST ao Formspree; a produção ainda não foi alterada.

## 1. Configurar envio de e-mail no Supabase

O serviço interno do Supabase é restrito a endereços da equipe e não foi projetado para produção. Configure SMTP próprio no projeto (por exemplo, Resend ou outro provedor compatível). Verifique o domínio de envio e configure DNS conforme o provedor. Use o painel de Authentication > SMTP Settings; cadastre os dados do provedor diretamente, sem compartilhar credenciais.

Confirme que autenticação por e-mail e confirmação de e-mail estão habilitadas. No painel de Authentication > Email Templates, altere os dois modelos **Confirm sign up** e **Magic link or OTP** para usar código ({{ .Token }}), e não link ({{ .ConfirmationURL }}).

Assunto: Código de segurança Hubcred

HTML:
```html
<h2>Confirme seu e-mail</h2>
<p>Seu código de verificação Hubcred é:</p>
<p style="font-size:28px;font-weight:bold;letter-spacing:6px">{{ .Token }}</p>
<p>Não compartilhe este código. Se não solicitou a confirmação, ignore esta mensagem.</p>
```

O projeto está configurado para OTP de oito dígitos. Confirme que o tamanho permanece igual ao do formulário e do backend. Configure um prazo curto para os códigos e limites de tentativas adequados. Em projetos Free recentes, editar esses modelos requer provedor de e-mail próprio.

## 2. Proteção contra abuso

Crie um widget Cloudflare Turnstile para os domínios de teste, e configure a proteção contra bots na área Auth do Supabase com a chave secreta do Turnstile. O frontend usa apenas a site key. Configure também limites de requisições no serviço de hospedagem e no Auth, inclusive para consultas e cadastro. Verifique que solicitações sem CAPTCHA válido falham no Auth; não basta o frontend renderizar o widget.

## 3. Variáveis na Vercel (somente ambiente Preview inicialmente)

| Nome | Valor |
| --- | --- |
| SUPABASE_URL | URL do projeto |
| SUPABASE_PUBLISHABLE_KEY | Chave publicável do projeto |
| SUPABASE_SECRET_KEY | Chave secreta do servidor, nunca exposta ao navegador |
| HUBCRED_ENCRYPTION_KEY | 32 bytes aleatórios em hexadecimal |
| HUBCRED_LOOKUP_KEY | Outros 32 bytes aleatórios em hexadecimal, independentes |
| HUBCRED_PRIVACY_VERSION | Versão real do aviso revisado |
| HUBCRED_ALLOWED_ORIGINS | Origens HTTPS exatas da prévia, separadas por vírgula |
| VITE_HUBCRED_TURNSTILE_SITE_KEY | Site key pública do widget |
| HUBCRED_CREDIT_ENABLED | false até a preparação; true apenas na prévia isolada para testes |

Não grave chaves reais no repositório ou no chat. Organize cópias seguras e rotação de chaves; perder a chave de criptografia impede recuperar os dados. Não use as chaves de teste presentes nos testes.

## 4. Teste e implantação

```sh
node --test tests/credit-application.test.js tests/credit-api.test.js
npm run build
```
Testar envio do e-mail a conta autorizada, código errado/expirado, CPF de outra pessoa, dois usuários isolados, sessão ausente, duplicidade, CAPTCHA inválido, aprovação não enviada pelo cliente, comportamento mobile e auditoria. Use dados fictícios, não clientes reais. Configure idempotência, retenção, exclusão, backups, controles antifraude e revisão de segurança antes da produção.

A área administrativa precisa de login forte e autorização por função no servidor, registrando decisões reais fornecidas pela instituição responsável e atualizando a tabela de histórico atomicamente. Não implementar aprovação automática com base em dados financeiros. Após resultado válido, a contratação deve ser desenvolvida com os campos e regras acordados com a instituição financeira.

Docs oficiais:
- https://supabase.com/docs/guides/auth/auth-email-passwordless
- https://supabase.com/docs/guides/auth/auth-smtp
- https://supabase.com/docs/guides/auth/auth-captcha


## 5. Política operacional de retenção aprovada pelo responsável

- Solicitações: prazo de consulta de 15 dias corridos desde a criação, independentemente do estado. O servidor restringe consultas a esse período e à versão de privacidade do ambiente.
- Após o prazo, separar registros sujeitos a obrigação legal, regulatória ou guarda contratual. Contratos formalizados e trilha probatória não são apagados automaticamente no décimo quinto dia. Definir guarda de contratos e exceções com revisão jurídica.
- O bloqueio de consulta NÃO é exclusão física. Antes do lançamento, implementar limpeza de dados elegíveis, verificação de retenção legal, procedimento para pedidos dos titulares, expurgo de backups conforme política e auditoria de execução. Não agendar expurgo real enquanto as exceções e o arquivo contratual não estiverem concluídos.
- Área administrativa planejada para o e-mail indicado pelo responsável, com autenticação multifator, autorização verificada no servidor e acesso mínimo. Não conceder aprovação automática. Página de contrato deverá receber dados/condições aprovadas pelo servidor, nunca por parâmetros de URL ou campos livres manipuláveis.

## 6. Modalidade ESC (prévia, não publicada)

- Conforme orientação do responsável, operar na modalidade Empresa Simples de Crédito. Perfis declarados limitados a MEI, microempresa e empresa de pequeno porte. CNPJ numérico e alfanumérico validado; o CNPJ e a confirmação de e-mail identificam a solicitação. Nenhuma validação formal de cadastro, porte ou titularidade é inferida a partir do dígito verificador. A equipe deve conferir documentos, porte e localização.
- Área inicial conservadora: Distrito Federal, conforme a localização indicada na página atual, ainda pendente de confirmação da sede registrada. Municípios limítrofes só poderão ser acrescentados após confirmação.
- Não oferecer crédito pessoal em nome da ESC, nem caracterizar a ESC como banco ou correspondente. Confirmar nome empresarial registrado, CNPJ e sede antes da publicação.
- A contratação legada pública permanece bloqueada na prévia até autenticação e validação de aprovação no servidor. O layout original está disponível no histórico do Git. Confirmar condições reais, capital disponível, registro da operação, forma de assinatura e demais requisitos antes de formalizar contratos. Não cobrar tarifa ou seguro obrigatório por meio de um formulário genérico.
- Fonte: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp167.htm e https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2024/outubro/cnpj-tera-letras-e-numeros-a-partir-de-julho-de-2026
