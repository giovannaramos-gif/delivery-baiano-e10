# Autenticação e Segurança

## 1 Qual a diferença entre hash e criptografia?

A principal diferença é que a criptografia tem volta, e o hash não tem. A criptografia funciona como um cofre: ela embaralha a informação usando uma chave para que apenas quem tem a chave certa consiga destrancar e ler todo o conteúdo original depois. E já no hash, é uma via de mão única:ele transforma um dado em um código único e embaralhada, mas não existe uma chave ou fórmula para reverter esse código e descobrir o que era antes.

## 2 Por que a senha não fica guardada como texto, nem criptografada?

Se a senha não ficar salva em texto puro e o banco de dados vazar, qualquer invasor lê todas as senhas na mesma da hora. Se ela ficar criptografada, o sistema precisa guardar a chave e descriptografar - se o invasor roubar o banco e essa chave, ele também descobre tudo (além de os próprios donos do sistema poderem ver a senha dos usuários). Por isso usamos hash : Pois, ninguém consegue recuperar a senha original, e o sistema só precisa comparar se o hash da senha digitada no login bate com o hash salvo.

## 3  O que o salt resolve?

O salt (Um texto aleatório misturado a senha antes de gerar o hash) resolve dois problemas:

1 -Senhas iguais com códigos diferentes: Se duas pessoas usarem a senha "12345678", o salt garante que os hashes salvos no banco sejam totalmente diferentes, escondendo que elas usam a mesma senha.

2 - Proteção contra Rainbow Tables : Impede que invasores usem tabelas gigantes com hashes já pré-calculados de senhas comuns para descobrir a senha rapidamente.

## 4 O que vai e o que nunca vai dentro do token?

O que vai - Dados básicos para identificar o usuário e controlar a sessão, como o ID do usuário, nome, e-mail, permissões (ex: se é admin ou cliente) e o tempo de expiração do token.

O que nunca vai - Dados sensíveis, ou secretos, como senhas, CPF, número de cartão de crédito ou chaves privadas, pois o conteúdo de um token, sendo assim, podendo ser lido por qualquer pessoa que interceptá-lo.

## 5 Por que o login não diz que você errou o e-mail ou senha ?

Para não dar dicas para o possível invasor. Se o sistema disser "e-mail não encontrado" o atacante já sabe que aquele e-mail não tem conta e vai testar outros. Se disser "senha incorreta", o atacante confirma que o e-mail existe na base, e pode tentar adivinhar a senha daquela conta. Mensagens genéricas como "E-mail ou senha inválidos" protegem a privacidade dos usuários que são cadastrados.
