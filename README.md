# Guia Perguntas

Aplicação web inspirada no Yahoo Respostas, desenvolvida com Node.js, Express, EJS, Sequelize e MySQL. Permite criar perguntas e respostas de forma simples.

## Tecnologias utilizadas

* Node.js
* Express
* EJS
* Sequelize
* MySQL
* Bootstrap

## Funcionalidades

* Criação de perguntas
* Listagem de perguntas
* Visualização de pergunta individual
* Criação de respostas
* Listagem de respostas em ordem cronológica

## Instalação

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/guia-perguntas.git
```

2. Acesse a pasta do projeto:

```bash
cd guia-perguntas
```

3. Instale as dependências:

```bash
npm install
```

4. Configure o ambiente:

```bash
npm run setup
```

Esse comando cria automaticamente o arquivo `.env` com base no `.env.example`.

5. Edite o arquivo `.env` com suas credenciais do MySQL:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=guia_perguntas
PORT=8080
```

6. Inicie o servidor:

```bash
npm run dev
```

7. Acesse a aplicação:

```
http://localhost:8080
```

## Estrutura do projeto

```
├── database
├── routes
├── views
├── public
├── setup.js
├── .env.example
├── .gitignore
├── server.js
├── package.json
└── README.md
```

## Observação

Neste projeto não foi utilizada uma camada separada de `models`.  
As definições de tabelas com Sequelize estão diretamente no arquivo de conexão (`database/db.js`), por se tratar de um projeto simples para fins de estudo.
