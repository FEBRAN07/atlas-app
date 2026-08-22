# Atlas — Explorador de Países / Country Explorer

Uma aplicação full-stack para listar países, pesquisar por nome e filtrar por região usando a API REST Countries.

A full-stack application to list countries, search by name, and filter by region using the REST Countries API.

## Tecnologias / Tech stack

- Backend: Node.js, Express e TypeScript
- Frontend: React, TypeScript e Vite

## Como executar / How to run

### 1. Backend

Crie um arquivo `backend/.env` e adicione a chave da API:

Create a `backend/.env` file and add your API key:

```env
API_KEY=your_api_key_here
```

Em seguida, instale as dependências e inicie a API:

Then install the dependencies and start the API:

```bash
cd backend
npm install
npm run build
npm start
```

A API estará disponível em `http://localhost:3000`.

The API will be available at `http://localhost:3000`.

### 2. Frontend

Em outro terminal, instale as dependências e inicie o frontend:

In another terminal, install the dependencies and start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Abra a URL exibida pelo Vite no navegador. O frontend encaminha as requisições para o backend na porta `3000`.

Open the URL shown by Vite in your browser. The frontend proxies requests to the backend on port `3000`.

## Endpoints da API / API endpoints

| Método / Method | Endpoint                        | Descrição / Description                     |
| --------------- | ------------------------------- | ------------------------------------------- |
| `GET`           | `/countries`                    | Lista todos os países / Lists all countries |
| `GET`           | `/countries/search?name={name}` | Pesquisa por nome / Searches by name        |
| `GET`           | `/countries/region/{region}`    | Filtra por região / Filters by region       |

Regiões disponíveis / Available regions: `Africa`, `Americas`, `Antarctic`, `Asia`, `Europe` e `Oceania`.
