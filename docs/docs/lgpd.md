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
* **Minimização e Isolamento:** A API retorna apenas os campos estritamente necessários para cada operação e bloqueia acessos não autenticados (`401`) ou sem permissão (`403`).
