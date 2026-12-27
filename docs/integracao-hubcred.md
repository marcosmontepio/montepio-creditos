# Integração de crédito Hubcred — preparação

Esta branch é uma primeira etapa, **não habilita a coleta de dados** e não altera o site publicado. Não conectar o módulo a um endpoint público antes dos controles abaixo.

## Banco de dados

As tabelas `solicitacoes_credito` e `historico_status_credito` foram preparadas no Supabase, com RLS ativa e acesso direto de anon/authenticated bloqueado. O módulo de servidor produz um registro compatível com a primeira tabela. Nenhum cliente foi cadastrado.

## Próximos passos

1. Escolher a confirmação de identidade: OTP por e-mail ou por SMS. Configurar o provedor e limites de tentativas; verificar a sessão no servidor usando o Supabase Auth. Nunca aceitar a identidade a partir do corpo de uma requisição.
2. Configurar segredos de servidor na Vercel (nunca usar prefixo VITE_ ou gravar em Git): URL e chave secreta do Supabase, duas chaves independentes aleatórias de 32 bytes em hexadecimal para AES-256-GCM e HMAC, e versão do aviso de privacidade. Definir backup/restauração e rotação segura das chaves.
3. Criar endpoint autenticado e limitado por taxa, que valida a identidade, usa o módulo e grava a solicitação. Não registrar CPF, telefone, e-mail, renda ou tokens em logs. Validar consentimento, idempotência, limites de tamanho e política de retenção. Não enviar esses dados pelo Formspree paralelamente sem avaliação e autorização apropriadas.
4. Criar a área de consulta: CPF + identidade verificada; associar a consulta ao usuário de forma segura, consultar apenas os seus registros e retornar somente o status necessário.
5. Criar painel administrativo com autenticação forte e autorização de função no servidor, auditando cada registro de decisão. A instituição financeira responsável pela decisão deve fornecer uma referência real; nunca calcular aprovação automaticamente no simulador. Atualizar status e histórico de modo atômico.
6. Contratação: somente disponibilizar o fluxo autorizado após decisão válida e verificação de identidade; especificações do contrato e documentos serão definidas com a instituição responsável.
7. Revisar política de privacidade, segurança, retenção e contratos de fornecedores; testar em ambiente separado com dados fictícios antes de receber dados reais.

O código desta etapa não contém segredos, não faz chamadas externas e não substitui a integração atual. Os testes usam apenas dados de demonstração.

## Teste local

```sh
node --test tests/credit-application.test.js
```
