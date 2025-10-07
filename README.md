## PROJETO GERENCIADOR DE TAREFAS INOVATEC

Criar o pacote do projeto

```bash
mkdir meu-projeto
cd meu-projeto
```

Iniciar projeto com Node

```bash
npm init -y
```

Instalar dependencias TypeScript
```bash
npm install typescript ts-node @types/node --save-dev
```

Inicializar o TypeScript

```bash
npx tsc --init
```

Modificar tsconfig.json
será necessário a modificação do:

"types": ["node"], para especificar que vai utilizar node.js

dependencias necessárias para modo de produção
**express** - é o framework para api

**bcrypt** - necessário para criptografia de senhas se necessário

**zod** - utilizado para validação de campos no request

**@types/dotenv** - para criar variaveis de ambiente .env

**@types/jsonwebtoken** - gerador de token jwt para autenticação

**@prisma/client** - gerenciador para acesso ao banco de dados

```bash
npm install express bcrypt zod @prisma/client @types/dotenv @types/jsonwebtoken
```


Dependências de desenvolvimento

**nodemon** -	Reinicia automaticamente o servidor ao salvar arquivos

**prisma** -	CLI do Prisma para gerar migrations, modelos e cliente

**typescript** -	Compilador TypeScript

**ts-node** -	Executa arquivos .ts diretamente sem compilar para JS

**@types/express** -	Tipagem TypeScript para Express

**@types/bcrypt** -	Tipagem TypeScript para bcrypt

```bash
npm install -D nodemon prisma typescript ts-node @types/express @types/bcrypt
```

Configuração do package.json

```bash
    "dev": "tsx watch src/config/server.ts",
    "start": "node dist/config/server.js"
```



