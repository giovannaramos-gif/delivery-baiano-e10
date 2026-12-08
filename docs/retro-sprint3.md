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
