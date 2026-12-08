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

* Inventário de Dados Pessoais (LGPD) — Delivery Baiano

Responsável: Júlio César

Este documento apresenta um levantamento dos dados pessoais utilizados pela API do Delivery Baiano, explicando como são coletados, onde ficam armazenados, para quais objetivos são utilizados, quais perfis podem acessá-los e quais recursos de segurança são aplicados, seguindo as diretrizes da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).

1. Informações Pessoais Utilizadas

Informação	Forma de coleta	Local de armazenamento	Objetivo do uso	Base legal
Nome	Registro da conta e realização de pedidos	Arquivos JSON de clientes e pedidos	Reconhecer o consumidor e identificar o destinatário da entrega	Execução de contrato / Procedimentos preliminares
E-mail	Criação de conta e acesso ao sistema (POST /auth/cadastro, POST /auth/login)	Arquivo JSON de usuários	Identificar o usuário e permitir sua autenticação	Execução de contrato
Senha (senhaHash)	Informada durante o cadastro e login	Arquivo JSON de usuários, armazenada em formato hash	Verificar a identidade do usuário durante o acesso	Execução de contrato
Telefone	Informado no momento do cadastro	Arquivo JSON de usuários	Facilitar a comunicação com o cliente em situações relacionadas ao pedido	Execução de contrato
Bairro	Preenchimento das informações do pedido (POST /pedidos)	Arquivo JSON de pedidos	Auxiliar na definição da entrega e na localização do endereço	Execução de contrato
Identificador do usuário (usuarioId)	Criado automaticamente durante o registro	Arquivos JSON de usuários e pedidos	Associar cada pedido à conta responsável e controlar as permissões de acesso	Execução de contrato / Legítimo interesse

2. Permissões de Acesso Conforme o Perfil

A aplicação utiliza tokens JWT para autenticar os usuários e um sistema de permissões que separa os acessos em três categorias: cliente, cozinha e admin.

* Cliente: Pode consultar suas próprias informações por meio da rota GET /auth/eu e acompanhar somente os pedidos associados à sua conta. Não possui autorização para consultar pedidos de terceiros ou modificar seus respectivos status.
* Cozinha: Pode consultar os pedidos recebidos e atualizar as etapas de preparação e entrega por meio da rota PATCH /pedidos/:id/status. Não tem permissão para acessar senhas ou informações administrativas.
* Administrador (admin): Conta com permissões de gerenciamento, podendo administrar pedidos, monitorar o andamento das operações e consultar relatórios do sistema.

3. Recursos e Procedimentos de Segurança

* Armazenamento protegido de senhas: Nenhuma senha é salva em formato legível. Antes do armazenamento, os dados passam pelo processo de geração de hash utilizando a biblioteca bcrypt, com custo 10. Além disso, o campo senhaHash é retirado das informações enviadas nas respostas da API.
* Segurança das configurações: As informações confidenciais utilizadas na autenticação, como JWT_SEGREDO e JWT_VALIDADE, são mantidas em variáveis de ambiente no arquivo .env, que é excluído do controle de versões por meio do .gitignore.
* Verificação dos dados recebidos: O sistema conta com mecanismos de validação implementados em validar.js, responsáveis por conferir os formatos e os tipos de informações enviados antes de seu processamento e armazenamento.
* Restrição e proteção das informações: A API disponibiliza somente os dados necessários para cada funcionalidade. Também impede solicitações feitas sem autenticação, retornando o código 401, e bloqueia operações realizadas por usuários sem autorização adequada, utilizando o código 403.
* 

REBECA SANTANA

Inventário de Dados Pessoais (LGPD) — Delivery Baiano

Este documento apresenta os dados pessoais utilizados pela API do Delivery Baiano, explicando como são coletados, armazenados, para que são utilizados, quais perfis podem acessá-los e quais recursos de segurança são aplicados, seguindo as diretrizes da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).

1. Dados Pessoais Coletados

Dado	Forma de coleta	Local de armazenamento	Objetivo	Base Legal
Nome	Registro de usuário e realização de pedido	Arquivos JSON de usuários e pedidos	Identificar o consumidor na plataforma e no processo de entrega	Execução de contrato / Procedimentos preliminares
E-mail	Cadastro e autenticação (POST /auth/cadastro, POST /auth/login)	Arquivo JSON de usuários	Identificar o usuário de forma exclusiva e permitir o acesso à conta	Execução de contrato
Senha (senhaHash)	Informada durante o cadastro e login	Arquivo JSON de usuários, armazenada somente como hash	Verificar a identidade do usuário com segurança	Execução de contrato
Telefone	Cadastro do cliente	Arquivo JSON de usuários	Entrar em contato com o consumidor em situações relacionadas ao pedido	Execução de contrato
Bairro	Informado ao registrar um pedido (POST /pedidos)	Arquivo JSON de pedidos	Organizar a entrega e calcular os custos de deslocamento	Execução de contrato
Identificador do usuário (usuarioId)	Criado automaticamente durante o cadastro e associado ao pedido	Arquivos JSON de usuários e pedidos	Relacionar cada pedido ao seu responsável e garantir o controle de acesso	Execução de contrato / Legítimo interesse

2. Permissões de Acesso por Perfil

A API utiliza tokens JWT para autenticação e define as permissões de acordo com os níveis de usuário: cliente, cozinha e admin.

* cliente: Pode consultar seus próprios dados por meio da rota GET /auth/eu e visualizar os pedidos associados ao seu usuarioId. Não possui permissão para acessar pedidos de terceiros ou modificar o status dos pedidos.
* cozinha: Pode consultar os pedidos recebidos e alterar as etapas de preparo e entrega utilizando PATCH /pedidos/:id/status. Não tem acesso às senhas dos usuários nem às informações administrativas.
* admin: Conta com permissões administrativas para gerenciar pedidos, verificar o andamento das entregas e consultar relatórios relacionados à operação.

3. Recursos Técnicos de Segurança

* Armazenamento seguro de senhas: As senhas não são gravadas nem disponibilizadas em formato legível. Antes de serem armazenadas, passam pelo algoritmo bcrypt, com custo 10, que gera um hash. O campo senhaHash também é retirado das respostas enviadas pela API.
* Proteção de informações secretas: A chave utilizada para assinar os tokens (JWT_SEGREDO) e o período de validade (JWT_VALIDADE) são configurados em variáveis de ambiente no arquivo .env. Esse arquivo é protegido contra envio ao repositório por meio do .gitignore.
* Verificação dos dados recebidos: Os middlewares de validação, como validar.js, conferem os formatos e os campos obrigatórios antes de encaminhar as informações para as camadas de serviço e persistência.
* Restrição e separação de dados: Cada operação disponibiliza somente as informações necessárias. O sistema também impede requisições sem autenticação, retornando o código 401, e bloqueia usuários que não possuem autorização, utilizando o código 403.
* 

## 5. Consentimento

- **O que o cliente aceita:** O termo de aviso de privacidade, declarando estar ciente de quais dados pessoais são coletados, suas finalidades e direitos, mediante envio explícito de `aceitouPrivacidade: true` no cadastro.
- **Onde está o aviso:** Disponível publicamente na rota `/privacidade.html` (`public/privacidade.html`).
- **Prova do aceite:** O sistema grava no registro do usuário o objeto `consentimento` contendo a versão do aviso aceito (`versao: "2026-12-04"`) e a data/hora exata em formato ISO (`em`).
- **Por que a conta da cozinha e da admin não têm consentimento:** Para os colaboradores internos do Delivery Baiano, a base legal para o tratamento de dados é a execução de contrato de trabalho/prestação de serviços, não o consentimento.

## 6. Excluir a conta

- **O que é apagado:** Na requisição `DELETE /auth/conta`, os dados identificadores do usuário (`nome` vira `"Cliente removido"`, `email` e `telefone` viram `null`, e `senhaHash` e `consentimento` são removidos).
- **O que fica e por quê:** O `id` do usuário e os registros de pedidos (itens, quantidades, bairro e valores) são mantidos de forma anonimizada (`cliente: "Cliente removido"`), pois são necessários para o controle financeiro e contábil do estabelecimento.
- **O que acontece com o login e com os pedidos:** O login com o e-mail excluído passa a retornar erro `401` (e o e-mail fica livre para um eventual novo cadastro). Os pedidos antigos continuam visíveis para a cozinha e administração sem identificar o cliente.
- **Prazo:** A anonimização e exclusão dos dados pessoais ocorrem de forma imediata no momento da requisição.

## 7. Auditoria

| Campo | Exemplo | Por que guardar |
|---|---|---|
| `em` | `"2026-12-07T14:30:00.000Z"` | Registrar data e hora exatas da operação para rastreabilidade de segurança |
| `usuarioId` | `3` | Identificar qual conta autenticada realizou a requisição |
| `perfil` | `"cliente"` | Verificar se o perfil tinha autorização para acessar o recurso |
| `metodo` | `"POST"` | Saber qual ação HTTP foi executada |
| `caminho` | `"/pedidos"` | Identificar qual rota protegida foi acessada |
| `status` | `201` | Registrar se a operação foi concluída com sucesso ou bloqueada |
| `ip` | `"::1"` | Identificar a origem da conexão para investigação de incidentes |

- **O que nunca entra na auditoria:** Senhas em texto ou hash, tokens JWT (`Authorization`), corpo da requisição (`req.body`) e parâmetros de consulta.
- **Quem pode ler:** Apenas a administradora do sistema com acesso direto ao servidor (`data/auditoria.log`).
- **Por quanto tempo fica:** 6 meses, conforme informado no aviso de privacidade.
