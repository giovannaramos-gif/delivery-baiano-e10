# Inventário de Dados Pessoais (LGPD) — Delivery Baiano

Este documento mapeia os dados pessoais coletados pela API do **Delivery Baiano**, suas finalidades, quem tem acesso e as medidas de segurança adotadas em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).

### Maria Eduarda

## 1. Dados Pessoais Coletados

| Dado | Onde é coletado | Onde é armazenado | Finalidade | Base Legal |
| :--- | :--- | :--- | :--- | :--- |
| **Nome** | Cadastro de usuário e criação de pedido | Arquivo JSON de usuários e pedidos | Identificação do cliente na plataforma e na entrega | Execução de contrato / Procedimentos preliminares |
| **E-mail** | Cadastro e login (`POST /auth/cadastro`, `POST /auth/login`) | Arquivo JSON de usuários | Identificação única para autenticação e acesso à conta | Execução de contrato |
| **Senha (`senhaHash`)** | Cadastro e login | Arquivo JSON de usuários (apenas o hash) | Autenticação segura do usuário | Execução de contrato |
| **Telefone** | Cadastro de usuário | Arquivo JSON de usuários | Contato com o cliente caso ocorra algum imprevisto no pedido | Execução de contrato |
| **Bairro** | Criação de pedido (`POST /pedidos`) | Arquivo JSON de pedidos | Cálculo de entrega e direcionamento do pedido | Execução de contrato |
| **ID do Usuário (`usuarioId`)** | Gerado automaticamente no cadastro e vinculado ao pedido | Arquivos JSON de usuários e pedidos | Vincular o pedido ao seu respectivo dono para controle de acesso | Execução de contrato / Legítimo interesse |

## 2. Controle de Acesso por Perfil

O sistema utiliza autenticação via token JWT e controle de autorização baseado em perfis (`cliente`, `cozinha` e `admin`):

* **`cliente`:** Tem acesso apenas aos seus próprios dados cadastrais (`GET /auth/eu`) e aos pedidos vinculados ao seu `usuarioId`. Não consegue visualizar pedidos de outros clientes nem alterar status de pedidos.
* **`cozinha`:** Tem acesso à visualização dos pedidos e à atualização do status de preparo/entrega (`PATCH /pedidos/:id/status`), sem acesso às senhas ou dados administrativos.
* **`admin`:** Possui acesso administrativo para gestão de pedidos, acompanhamento de status e relatórios operacionais.

## 3. Medidas Técnicas de Segurança

* **Criptografia de Senhas:** As senhas nunca são armazenadas ou retornadas em texto puro; são transformadas em hash irreversível utilizando `bcrypt` (`CUSTO = 10`) antes de serem salvas, e o campo `senhaHash` é removido de todas as respostas da API.
* **Proteção de Segredos:** A chave secreta de assinatura dos tokens (`JWT_SEGREDO`) e o tempo de expiração (`JWT_VALIDADE`) ficam isolados em variáveis de ambiente (`.env`), excluídas do versionamento no Git (`.gitignore`).
* **Validação de Entrada:** Middlewares de validação (`validar.js`) verificam tipos e formatos obrigatórios antes que os dados cheguem às camadas de serviço e armazenamento.






# Inventário de Dados Pessoais (LGPD) — Delivery Baiano

## Giovanna Ramos

Aqui está o mapeamento dos dados pessoais que a API do **Delivery Baiano** guarda, explicando por que a gente coleta cada informação, quem tem acesso e o que fazemos no código para manter tudo seguro, seguindo a LGPD (Lei nº 13.709/2018).

## 1. Quais dados coletamos e onde ficam guardados

| Dado | Onde pedimos | Onde fica salvo | Para que serve | Justificativa (Base Legal) |
| :--- | :--- | :--- | :--- | :--- |
| **Nome** | No cadastro e na hora de fazer o pedido | Nos arquivos JSON de usuários e de pedidos | Saber quem é o cliente no sistema e na entrega | Execução de contrato (fazer o serviço funcionar) |
| **E-mail** | No cadastro e no login (`POST /auth/cadastro` e `POST /auth/login`) | No arquivo JSON de usuários | Login e identificação da conta de cada pessoa | Execução de contrato |
| **Senha (`senhaHash`)** | No cadastro e no login | No arquivo JSON de usuários (salva apenas como hash) | Garantir que só o dono entre na conta | Execução de contrato |
| **Telefone** | No cadastro do usuário | No arquivo JSON de usuários | Falar com o cliente se der algum problema no pedido | Execução de contrato |
| **Bairro** | Na criação do pedido (`POST /pedidos`) | No arquivo JSON de pedidos | Calcular o valor do frete e organizar a entrega | Execução de contrato |
| **ID do Usuário (`usuarioId`)** | Criado sozinho no cadastro e ligado ao pedido | Nos arquivos JSON de usuários e de pedidos | Ligar cada pedido ao cliente certo para ninguém ver o pedido do outro | Execução de contrato / Legítimo interesse |

## 2. Quem pode acessar o quê

A gente controla o acesso usando token JWT e dividindo os usuários em três perfis (`cliente`, `cozinha` e `admin`):

* **`cliente`:** Só consegue ver os próprios dados (`GET /auth/eu`) e os pedidos que ele mesmo fez (ligados ao `usuarioId` dele). Ele não vê pedidos de outras pessoas e nem muda o status do pedido.
* **`cozinha`:** Consegue ver os pedidos para preparar e atualizar o status (`PATCH /pedidos/:id/status`), mas não tem acesso às senhas nem às áreas de administração.
* **`admin`:** Tem acesso geral para gerenciar os pedidos, acompanhar os status e ver os relatórios do sistema.

## 3. Como protegemos esses dados no projeto

* **Senha criptografada:** A gente nunca salva e nem devolve a senha escrita como o usuário digitou. Antes de salvar, passamos pelo `bcrypt` (`CUSTO = 10`) para virar um código embaralhado (hash), e tiramos o campo `senhaHash` de todas as respostas da API.
* **Segredos escondidos:** A chave do token (`JWT_SEGREDO`) e o tempo que ele dura (`JWT_VALIDADE`) ficam guardados no arquivo `.env`, que está bloqueado no `.gitignore` para não subir para o GitHub.
* **Validação antes de salvar:** Criamos middlewares de validação (`validar.js`) que conferem se os dados vieram no formato certo antes de deixar passar para o resto do sistema.
* **Bloqueio de acesso indevido:** A API só devolve os dados estritamente necessários e barra qualquer tentativa de acesso sem login (`401`) ou sem permissão (`403`).

* **Minimização e Isolamento:** A API retorna apenas os campos estritamente necessários para cada operação e bloqueia acessos não autenticados (`401`) ou sem permissão (`403`).
