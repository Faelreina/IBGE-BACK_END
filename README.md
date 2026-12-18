# IBGE Geo — Backend (`IBGE-BACK_END`)

API em Node.js com Express e Mongoose (MongoDB Atlas) para salvar o histórico de consultas de localização feitas no app com os dados do IBGE.

## Por que escolhi a API do IBGE

Usei as APIs de **Localidades (v1)** e **Agregados (v3 — tabela 6579, variável 9324)** por serem gratuitas, oficiais e não precisarem de chave de API. A de Localidades traz os estados, municípios e o código de 7 dígitos; a de Agregados traz a população estimada mais recente de cada cidade.

## Estrutura

```text
IBGE-BACK_END/
├── src/
│   ├── config/database.js            # Conexão com o MongoDB Atlas
│   ├── models/Registro.js            # Schema salvo no banco
│   ├── controllers/registroController.js # Validação e lógica das rotas
│   └── routes/registroRoutes.js      # Rotas /registros
├── .env.example
├── package.json
└── server.js
```

## Como rodar

1. Instale os pacotes:
   ```bash
   npm install
   ```
2. Crie o `.env` na raiz (seguindo o `.env.example`) com a sua URL do MongoDB Atlas:
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/ibge_geo?retryWrites=true&w=majority
   ```
   *(No MongoDB Atlas, libere o acesso em **Network Access → `0.0.0.0/0`**.)*
3. Suba o servidor:
   ```bash
   npm run dev
   ```

> Se rodar no **GitHub Codespaces**, deixe a porta `3000` como **Public** na aba *Ports*, senão o GitHub bloqueia as requisições do celular pedindo login.

## Rotas

- `GET /` — testa se o servidor está no ar.
- `POST /registros` — valida e salva `latitude`, `longitude`, `codigoMunicipio`, `nomeMunicipio`, `uf`, `populacao` e `data`.
- `GET /registros` — lista os registros do mais recente para o mais antigo.
- `DELETE /registros/:id` — apaga um registro salvo.

Tecnologias utilizadas
Node.js
Express
Mongoose (MongoDB Atlas)
CORS
Dotenv
Nodemon (desenvolvimento)
