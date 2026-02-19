# Idea Drop API

Projeto utilizado como prática do curso "Modern React From The Beginning" disponível em:
https://www.udemy.com/course/modern-react-from-the-beginning/

## Descrição

Esse repositório contém a API de um projeto desenvolvido durante o curso. A API oferece endpoints básicos para autenticação e gerenciamento de ideias (CRUD), com autenticação JWT e persistência em banco de dados.

## Tecnologias

- Node.js
- Express
- MongoDB (ou outro banco compatível via `infra/db.js`)
- JSON Web Tokens (JWT)

## Funcionalidades

- Registro e autenticação de usuários
- Criação, leitura, atualização e remoção de ideias
- Middleware de autenticação e tratamento de erros

## Instalação

1. Clone o repositório:

   git clone https://github.com/analeao-dev/idea-drop-api.git

2. Entre na pasta do projeto:

   cd idea-drop-api

3. Instale as dependências:

   npm install

4. Configure as variáveis de ambiente (exemplo):
   - `MONGO_URI` - string de conexão com MongoDB
   - `JWT_SECRET` - chave secreta para assinatura de tokens
   - `PORT` - porta onde o servidor irá rodar (opcional, default 5000)

## Executando

- Modo desenvolvimento:

  npm run dev

## Estrutura principal

- `server.js` - ponto de entrada do servidor
- `infra/db.js` - configuração da conexão com o banco
- `models/` - modelos Mongoose (`Idea.js`, `User.js`)
- `routes/` - rotas (`authRoute.js`, `ideaRoute.js`)
- `middleware/` - middlewares (`authMiddleware.js`, `errorHandler.js`)
- `utils/` - utilitários (`generateToken.js`, `getJwtSecret.js`)

## Rotas principais

- `POST /api/auth/register` - registrar usuário
- `POST /api/auth/login` - autenticar usuário e receber token
- `GET /api/ideas` - listar ideias
- `POST /api/ideas` - criar ideia
- `PUT /api/ideas/:id` - atualizar ideia
- `DELETE /api/ideas/:id` - apagar ideia
