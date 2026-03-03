
# API CRUD Usuário com Perfil (1:1)

## Tecnologias
- Node.js 18+
- Express
- Prisma ORM
- SQLite

## Configuração

1. Copie o arquivo:
cp .env.example .env

2. Instale dependências:
npm install

3. Rode a migration:
npx prisma migrate dev --name init

4. Inicie o servidor:
npm run dev

Servidor: http://localhost:3000

## Endpoints

POST /usuarios
GET /usuarios
GET /usuarios/:id
PUT /usuarios/:id
DELETE /usuarios/:id
