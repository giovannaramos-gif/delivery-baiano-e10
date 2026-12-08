# Plano de Validação — Delivery Baiano (Equipe E10)

## 1. Informações Gerais
- **Sistema:** API Delivery Baiano (Node.js / Express)
- **Sprint:** Sprint 4 (Item S4-01)
- **Responsável pelo Plano:** Maria Eduarda
- **Responsável pela Execução:** Giovanna

## 2. Matriz de Rastreabilidade e Critérios de Aceite

| ID | Tipo | Perfil | Critério de Aceite (Dado / Quando / Então) | Resultado | Issue |
|---|---|---|---|---|---|
| RQ01 | Funcional | Público | **Dado** que o cliente acessa o cardápio, **Quando** envia `GET /produtos`, **Então** a API retorna status `200` e a lista de itens disponíveis. | PASSOU | — |
| RQ02 | Funcional | Público | **Dado** um novo cliente preenchendo o cadastro com `aceitouPrivacidade: true`, **Quando** envia `POST /auth/cadastro`, **Então** a API retorna status `201` e registra versão e data do aceite. | PASSOU | — |
| RQ03 | Funcional | Público | **Dado** um usuário cadastrado, **Quando** envia e-mail e senha corretos em `POST /auth/login`, **Então** a API retorna status `200` e um token JWT válido. | PASSOU | — |
| RQ04 | Funcional | Cliente | **Dado** um cliente autenticado, **Quando** envia um pedido válido (valor $\ge$ R$ 30,00, bairro atendido e horário entre 11h e 22h) em `POST /pedidos`, **Então** a API retorna `201` com o pedido criado. | PASSOU | — |
| RQ05 | Funcional | Cliente | **Dado** um cliente criando pedido, **Quando** informa o cupom `PRIMEIRA10`, **Então** a API aplica 10% de desconto sobre o subtotal dos itens. | FALHOU | Cupom `PRIMEIRA10` e flag `primeiraCompra` não são repassados na rota `POST /pedidos` (`pedidoService.criarPedido`) |
| RQ06 | Funcional | Cliente | **Dado** um cliente autenticado com pedidos realizados, **Quando** envia `GET /pedidos/meus`, **Então** a API retorna `200` listando apenas os pedidos daquele cliente. | PASSOU | — |
| RQ07 | Funcional | Cozinha | **Dado** um usuário com perfil `cozinha` autenticado, **Quando** envia `GET /pedidos`, **Então** a API retorna `200` com a fila de pedidos para preparo. | PASSOU | — |
| RQ08 | Funcional | Admin | **Dado** um usuário com perfil `admin` autenticado, **Quando** envia `GET /relatorios/vendas.csv`, **Então** a API retorna `200` com o relatório de vendas em formato CSV. | PASSOU | — |
| RQ09 | Funcional | Cliente | **Dado** um cliente autenticado, **Quando** envia `DELETE /auth/conta`, **Então** a API retorna `200`, anonimiza seus dados pessoais e mantém os pedidos sem identificação. | PASSOU | — |
| NF01 | Não Funcional | Segurança | **Dado** uma requisição sem token JWT em rota protegida (`/pedidos` ou `/auth/eu`), **Quando** enviada à API, **Então** retorna status `401` (não autenticado). | PASSOU | — |
| NF02 | Não Funcional | Segurança | **Dado** um cliente tentando acessar rota exclusiva da cozinha ou admin (`GET /pedidos` ou `/relatorios/vendas.csv`), **Quando** envia a requisição com seu token, **Então** retorna status `403` (acesso negado). | PASSOU | — |
| NF03 | Não Funcional | Auditoria / LGPD | **Dado** qualquer acesso às rotas `/auth`, `/pedidos` ou `/relatorios`, **Quando** a resposta é concluída, **Então** uma linha é gravada em `data/auditoria.log` sem senha, sem token e sem corpo da requisição. | PASSOU | — |

## 3. Resumo da Execução
- **Total de requisitos avaliados:** 12
- **Passaram:** 11
- **Falharam:** 1
- **Observações / Itens pendentes para servidor:** Todos os testes automatizados (`node --test`: 17/17) passaram. Na validação ponta a ponta da API, 11 de 12 requisitos foram aprovados; apenas o `RQ05` falhou porque `criarPedido` em `src/services/pedidoService.js` ainda não repassa `cupom` e `primeiraCompra` para `new Pedido(...)`.
