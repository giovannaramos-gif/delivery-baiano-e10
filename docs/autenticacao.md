Respostas — Júlio César

1. Qual é a diferença entre hash e criptografia?

A criptografia permite transformar uma informação em um formato protegido, que pode ser recuperado com a chave correta. Já o hash funciona de maneira diferente: ele cria um código a partir de uma informação, mas não permite retornar ao conteúdo original. É muito utilizado para verificar a integridade dos dados.

2. Por que as senhas não devem ser armazenadas em texto puro ou criptografadas?

Porque, em caso de invasão ao banco de dados, as senhas poderiam ficar expostas. Se estivessem apenas criptografadas, o vazamento da chave também colocaria todas elas em risco. Por isso, o sistema armazena o hash da senha e o utiliza para conferir se a senha digitada pelo usuário está correta.

3. Qual é a função do salt?

O salt é um valor aleatório acrescentado à senha antes de gerar o hash. Ele serve para evitar que senhas iguais produzam resultados iguais, dificultando ataques que utilizam tabelas de hashes já conhecidos e aumentando a proteção das senhas armazenadas.

4. Quais informações podem estar no token e quais devem ser evitadas?

O token pode conter informações necessárias para identificar o usuário e controlar seu acesso, como o ID, o tipo de perfil e a data de expiração. Informações confidenciais, como senhas, CPF, telefone e endereço, não devem ser incluídas, pois o conteúdo de um JWT pode ser decodificado e visualizado por terceiros.

5. Por que o sistema não informa se o erro foi no e-mail ou na senha?

Essa medida serve para aumentar a segurança da aplicação. Se o sistema informar que apenas a senha está errada, poderá confirmar que determinado e-mail possui cadastro. Por isso, o ideal é apresentar uma mensagem única, como “e-mail ou senha incorretos”, dificultando a identificação de contas por pessoas mal-intencionadas.
