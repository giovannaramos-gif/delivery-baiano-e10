# Retrospectiva da Sprint 3 - Pedido seguro
Equipe E10 - 04/12/2026 - Scrum Master: Júlio

## O que a equipe entregou
| Item | Aula | Na main? |
|---|---|---|
| Camadas (rota, controller, service, repository) | 20 | Sim |
| Política de segurança e matriz de permissões | 23 | Sim |
| Cadastro e login com senha em hash | 24 | Sim |
| Perfis nas rotas, .env e validação (S3-04) | 25 | Sim |
| LGPD: consentimento, excluir a conta, auditoria (S3-05) | 26 | Sim |

## Continuar
- Trabalhar em branches separadas em paralelo e validar tudo por pull requests com revisão.
- Seguir os padrões de camadas, autorização por perfil e LGPD desde a criação das rotas.

## Parar
- Deixar pull requests abertos sem revisão e merge imediato após a conclusão.
- Salvar textos em arquivos errados sem conferir o conteúdo final antes do merge.

## Começar
- Conferir o conteúdo completo de cada arquivo `.md` antes de fechar o pull request.
- Executar os testes automatizados e conferir `data/auditoria.log` a cada nova rota criada.

## Combinados para a Sprint 4
- **Júlio e Maria Eduarda:** Estruturar os testes automatizados com `node:test` e gerenciar as issues de validação.
- **Giovanna e Rebeca:** Executar o plano de validação ponta a ponta e registrar eventuais falhas como issues `bug`.
