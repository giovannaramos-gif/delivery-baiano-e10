# Requisições da API (Aula 16)

Ligar o servidor: `npm run api`. Testar em outro terminal, no Git Bash.

| # | Requisição | Esperado | Deu certo? |

Conferido de novo em 30/11, depois das camadas (Aula 20): as 11 deram o mesmo resultado.
|---|---|---|---|
| 1 | `curl -i localhost:3000/produtos` | 200, os 5 pratos ativos | sim |
| 2 | `curl -i localhost:3000/produtos/3` | 200, a moqueca | sim |
| 3 | `curl -i localhost:3000/produtos/50` | 404, prato 50 não existe | sim |
| 4 | `POST /pedidos` com 3 acarajés para a Barra às 12h | 201, total 4200 | sim |
| 5 | `POST /pedidos` para Liberdade | 400, não entregamos em Liberdade | sim |
| 6 | `POST /pedidos` com o prato 99 | 400, prato 99 não existe | sim |
| 7 | `curl -i localhost:3000/pedidos/1` | 200, o pedido 1 | sim |
| 8 | `curl -i localhost:3000/pedidos/999` | 404, pedido 999 não existe | sim |
| 9 | `PATCH /pedidos/1/status` com "saiu para entrega" | 200, o pedido com o status novo | sim |
| 10 | `PATCH /pedidos/1/status` com "voando" | 400, status inválido | sim |
| 11 | `PATCH /pedidos/999/status` com "entregue" | 404, pedido 999 não existe | sim |

## Os comandos completos

```bash
curl -i -X POST localhost:3000/pedidos \
  -H "Content-Type: application/json" \
  -d '{"cliente":"Joana","bairro":"Barra","hora":12,"itens":[{"id":1,"qtd":3}]}'

curl -i -X PATCH localhost:3000/pedidos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"saiu para entrega"}'

---

## Login (Aula 24)

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| L1 | POST /auth/cadastro com Joana, senha acaraje123 | 201, perfil cliente, sem senha | sim |
| L2 | o mesmo cadastro de novo | 400, e-mail já cadastrado | sim |
| L3 | cadastro com "perfil": "admin" no corpo | 201, perfil cliente | sim |
| L4 | cadastro com a senha 123 | 400, pelo menos 8 caracteres | sim |
| L5 | POST /auth/login com a senha certa | 200, token | sim |
| L6 | POST /auth/login com a senha errada | 401, e-mail ou senha inválidos | sim |
| L7 | GET /auth/eu sem token | 401, faça login para continuar | sim |
| L8 | GET /auth/eu com o token | 200, Joana sem a senha | sim |
---

## LGPD (Aula 26)

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| L1 | cadastro sem aceitouPrivacidade | 400, aceite o aviso de privacidade | sim |
| L2 | cadastro com "aceitouPrivacidade": "sim" (texto) | 400 | sim |
| L3 | cadastro com "aceitouPrivacidade": true | 201, consentimento com versão e data | sim |
| L4 | GET /privacidade.html no navegador | 200, o aviso | sim |
| L5 | DELETE /auth/conta sem token | 401 | sim |
| L6 | DELETE /auth/conta com o token da cozinha | 403 | sim |
| L7 | DELETE /auth/conta com o token da Joana | 200, conta excluída, 1 pedido anonimizado | sim |
| L8 | login com o e-mail e a senha da Joana | 401, e-mail ou senha inválidos | sim |
| L9 | GET /auth/eu com o token antigo da Joana | 401, usuário não existe mais | sim |
| L10 | GET /pedidos/1 com o token da cozinha | 200, cliente "Cliente removido", total igual | sim |
| L11 | cadastro de novo com joana@email.com | 201, o e-mail ficou livre | sim |
| L12 | procurar "senha" e "eyJ" (token) no data/auditoria.log | nenhuma linha | sim |


