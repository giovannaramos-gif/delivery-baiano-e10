# Política de segurança do Delivery

Equipe e10 - versão de 01/12/2026

## 1. Objetivo
- Estas regras valem para todos os integrantes da equipe de desenvolvimento e para a Dona Ju (administradora do sistema).
- O documento define como proteger os dados dos clientes, as senhas de acesso e a disponibilidade da API do Delivery Baiano.

## 2. Perfis e permissões
- A matriz completa de rotas e perfis está em [matriz-permissoes.md](matriz-permissoes.md).
- Quem se cadastra pelo site nasce automaticamente com o perfil `cliente`.
- Apenas o perfil `admin` (Dona Ju) pode criar contas de `cozinha`, alterar o cardápio e acessar relatórios de vendas.
- Requisições sem autenticação retornam **401** e requisições sem permissão para o perfil retornam **403**.

## 3. Senhas
- Toda senha de usuário deve ter no mínimo 8 caracteres.
- As senhas são armazenadas no banco exclusivamente como hash criptográfico (`senha_hash`), nunca em texto puro.
- Ninguém da equipe ou da administração pode visualizar ou consultar a senha original dos usuários.

## 4. Segredos
- A senha do banco de dados, chaves de token e variáveis sensíveis ficam apenas no arquivo `.env`, que está listado no `.gitignore` desde a Aula 3.
- O arquivo `.env.example` fica no repositório apenas com os nomes das variáveis, sem valores reais.
- É obrigatório rodar `git status` antes de todo commit e remover a credencial do GitHub (`cmdkey /delete:git:https://github.com`) ao sair de máquinas compartilhadas.

## 5. Dados dos clientes
- Apenas a cozinha e a administração visualizam o telefone e o endereço de entrega dos pedidos ativos.
- Prints da fila de pedidos contendo nome, endereço ou telefone de clientes não podem ser enviados em grupos de WhatsApp ou redes sociais.
- O consentimento de uso de dados (`consentimento_lgpd`) é registrado no cadastro de cada cliente.

## 6. Cópias de segurança
- O banco de dados PostgreSQL deve ter cópia de segurança (backup) realizada uma vez por dia.
- Os arquivos de esquema (`db/schema.sql` e `db/usuarios.sql`) são versionados no GitHub a cada alteração aprovada em Pull Request.

## 7. Se algo der errado
- Em caso de suspeita de vazamento de senha ou chave de API, o segredo deve ser trocado imediatamente e a Dona Ju avisada na hora.
- Se o servidor sair do ar durante o horário de funcionamento, o responsável técnico consulta os logs e reinicia o serviço conforme o runbook de implantação.

## 8. Quem revisa e quando
- O Scrum Master da equipe revisa esta política de segurança ao final de cada sprint.
- Toda alteração neste documento precisa passar por Pull Request revisado e aprovado por outro integrante.