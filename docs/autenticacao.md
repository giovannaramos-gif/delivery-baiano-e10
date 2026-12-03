# Autenticação e Segurança — Aula 24

## Respostas — Giovanna Santos Ramos

### 1. Qual a diferença entre hash e criptografia?
A principal diferença é que a criptografia tem volta e o hash não tem. A criptografia funciona como um cofre: ela embaralha a informação usando uma chave para que apenas quem tem a chave certa consiga destrancar e ler o conteúdo original depois. Já o hash é uma via de mão única: ele transforma um dado em um código único e embaralhado, mas não existe uma chave ou fórmula para reverter esse código e descobrir o que era antes.

### 2. Por que a senha não fica guardada como texto, nem criptografada?
Se a senha ficar salva em texto puro e o banco de dados vazar, qualquer invasor lê todas as senhas na hora. Se ela ficar criptografada, o sistema precisa guardar a chave para descriptografar — se o invasor roubar o banco e essa chave, ele também descobre tudo (além de os próprios donos do sistema poderem ver a senha dos usuários). Por isso usamos hash: ninguém consegue recuperar a senha original, e o sistema só precisa comparar se o hash da senha digitada no login bate com o hash salvo.

### 3. O que o salt resolve?
O salt (um texto aleatório misturado à senha antes de gerar o hash) resolve dois problemas:

* **Senhas iguais com códigos diferentes:** Se duas pessoas usarem a senha "12345678", o salt garante que os hashes salvos no banco sejam totalmente diferentes, escondendo que elas usam a mesma senha.
* **Proteção contra Rainbow Tables:** Impede que invasores usem tabelas gigantes com hashes já pré-calculados de senhas comuns para descobrir a senha rapidamente.

### 4. O que vai e o que nunca vai dentro do token?
* **O que vai:** Dados básicos para identificar o usuário e controlar a sessão, como o ID do usuário, nome, e-mail, permissões (ex: se é admin ou cliente) e o tempo de expiração do token.
* **O que nunca vai:** Dados sensíveis ou secretos, como senhas, CPF, número de cartão de crédito ou chaves privadas, pois o conteúdo de um token (como o JWT) pode ser facilmente lido por qualquer pessoa que interceptá-lo.

### 5. Por que o login não diz se você errou o e-mail ou a senha?
Para não dar dicas a um possível invasor. Se o sistema disser "e-mail não encontrado", o atacante já sabe que aquele e-mail não tem conta e vai testar outros. Se disser "senha incorreta", o atacante confirma que o e-mail existe na base e pode focar todos os esforços tentando adivinhar a senha daquela conta específica. Mensagens genéricas como "E-mail ou senha inválidos" protegem a privacidade dos usuários cadastrados.

---

## Respostas — Maria Eduarda

### 1. Qual a diferença entre hash e criptografia?
A criptografia tem ida e volta: ela embaralha um dado usando uma chave, e quem tiver a chave certa consegue reverter e ler o conteúdo original (como no HTTPS ou nas mensagens do WhatsApp). Já o hash é de mão única: ele gera uma impressão digital única daquele dado, sem possibilidade de reverter para descobrir o texto original.

### 2. Por que a senha não fica guardada como texto, nem criptografada?
Se a senha ficar em texto puro e o arquivo ou banco vazar, qualquer invasor lê as senhas dos usuários na hora (e muita gente repete a mesma senha em outros serviços). Também não pode ser apenas criptografada porque, se a chave vazar, dá para descriptografar tudo. Como a API não precisa saber qual é a senha — só precisa conferir se o usuário digitou a certa —, guarda-se apenas o hash.

### 3. O que o salt resolve?
Sem o salt, uma mesma senha sempre gera exatamente o mesmo hash, o que facilita ataques com listas prontas de hashes (rainbow tables) e revela quando dois usuários têm a mesma senha. O salt adiciona um pedaço aleatório diferente em cada senha antes do cálculo, fazendo com que senhas iguais gerem hashes totalmente diferentes.

### 4. O que vai e o que nunca vai dentro do token?
No token (payload) vão apenas dados básicos para identificar quem está acessando e suas permissões, como `id`, `perfil` e o prazo de validade (`iat` e `exp`). Nunca devem ir dados sensíveis ou pessoais — como senha, telefone, CPF ou endereço —, porque o meio do JWT é apenas codificado em Base64 e qualquer pessoa pode decodificar e ler.

### 5. Por que o login não diz se você errou o e-mail ou a senha?
Para não confirmar a um invasor quais e-mails estão cadastrados no sistema. Se o erro disser "senha incorreta", o atacante já sabe que aquele e-mail tem conta ativa e foca em tentar adivinhar a senha. A mensagem genérica "e-mail ou senha inválidos" evita esse vazamento de informação.

---

## Respostas — Rebeca

### 1. Qual a diferença entre hash e criptografia?
A criptografia permite recuperar a informação original por meio de uma chave específica. Já o hash transforma os dados em uma sequência de caracteres que funciona como uma assinatura digital, sem permitir que o conteúdo original seja recuperado.

### 2. Por que a senha não fica armazenada em texto puro ou criptografada?
Guardar a senha em texto puro é perigoso, pois, se o banco de dados for invadido, todas as senhas poderão ser visualizadas. A criptografia também apresenta riscos caso a chave seja descoberta. Por isso, utiliza-se o hash, já que o sistema precisa apenas verificar se a senha digitada corresponde à armazenada.

### 3. O que o salt resolve?
O salt é um valor aleatório acrescentado à senha antes de gerar o hash. Ele impede que senhas iguais produzam o mesmo resultado e dificulta ataques que utilizam tabelas de hashes já calculados.

### 4. O que deve e o que não deve estar dentro do token?
O token pode conter informações necessárias para identificar o usuário e definir suas permissões, como `id`, `perfil` e o tempo de validade (`iat` e `exp`). Informações confidenciais, como senha, CPF, telefone e endereço, não devem ser incluídas, pois o conteúdo do JWT pode ser decodificado e visualizado.

### 5. Por que o login não informa se o erro foi no e-mail ou na senha?
Essa medida protege os dados dos usuários e evita que pessoas mal-intencionadas descubram quais e-mails estão registrados no sistema. Utilizar uma mensagem geral, como “e-mail ou senha inválidos”, dificulta a identificação de contas existentes.

---

## Respostas — Júlio César

### 1. Qual é a diferença entre hash e criptografia?
A criptografia permite transformar uma informação em um formato protegido, que pode ser recuperado com a chave correta. Já o hash funciona de maneira diferente: ele cria um código a partir de uma informação, mas não permite retornar ao conteúdo original. É muito utilizado para verificar a integridade dos dados.

### 2. Por que as senhas não devem ser armazenadas em texto puro ou criptografadas?
Porque, em caso de invasão ao banco de dados, as senhas poderiam ficar expostas. Se estivessem apenas criptografadas, o vazamento da chave também colocaria todas elas em risco. Por isso, o sistema armazena o hash da senha e o utiliza para conferir se a senha digitada pelo usuário está correta.

### 3. Qual é a função do salt?
O salt é um valor aleatório acrescentado à senha antes de gerar o hash. Ele serve para evitar que senhas iguais produzam resultados iguais, dificultando ataques que utilizam tabelas de hashes já conhecidos e aumentando a proteção das senhas armazenadas.

### 4. Quais informações podem estar no token e quais devem ser evitadas?
O token pode conter informações necessárias para identificar o usuário e controlar seu acesso, como o ID, o tipo de perfil e a data de expiração. Informações confidenciais, como senhas, CPF, telefone e endereço, não devem ser incluídas, pois o conteúdo de um JWT pode ser decodificado e visualizado por terceiros.

### 5. Por que o sistema não informa se o erro foi no e-mail ou na senha?
Essa medida serve para aumentar a segurança da aplicação. Se o sistema informar que apenas a senha está errada, poderá confirmar que determinado e-mail possui cadastro. Por isso, o ideal é apresentar uma mensagem única, como “e-mail ou senha incorretos”, dificultando a identificação de contas por pessoas mal-intencionadas.

### Observação
O texto foi modificado, pois a ordem ficou incorreta.
