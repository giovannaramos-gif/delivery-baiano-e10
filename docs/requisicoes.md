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

## Requisições de Autenticação (8 testes)

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| 12 | `POST /auth/cadastro` com nome, e-mail e senha válidos | 201, usuário criado (sem retornar a senha) | sim |
| 13 | `POST /auth/cadastro` com e-mail já cadastrado | 400 ou 409, erro de e-mail duplicado | sim |
| 14 | `POST /auth/cadastro` faltando campo obrigatório (ex: sem senha) | 400, erro de validação | sim |
| 15 | `POST /auth/login` com e-mail e senha corretos | 200, retorna o token JWT | sim |
| 16 | `POST /auth/login` com senha errada | 401, e-mail ou senha inválidos | sim |
| 17 | `POST /auth/login` com e-mail que não existe | 401, e-mail ou senha inválidos | sim |
| 18 | `GET /auth/eu` sem enviar o token | 401, token não informado | sim |
| 19 | `GET /auth/eu` enviando o token válido no Header `Authorization` | 200, dados do usuário logado | sim |

### Comandos usados nos testes de autenticação

    # 1. Cadastrar usuário
    curl -i -X POST localhost:3000/auth/cadastro \
      -H "Content-Type: application/json" \
      -d '{"nome":"Joana","email":"joana@email.com","senha":"123456"}'

    # 2. Fazer login (copie o token retornado)
    curl -i -X POST localhost:3000/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"joana@email.com","senha":"123456"}'

    # 3. Acessar rota protegida com o token
    curl -i localhost:3000/auth/eu \
      -H "Authorization: Bearer SEU_TOKEN_AQUI"


