# IBGE Geo — Backend

Backend em **Node.js + Express + MongoDB Atlas** responsável por salvar e listar registros de localização cruzados com os dados oficiais do IBGE.

## Justificativa da API do IBGE

Foram escolhidas as APIs de **Localidades (v1)** e **Agregados (v3 — tabela 6579)** do IBGE por serem oficiais, públicas, gratuitas e sem exigência de chave de autenticação. A API de Localidades fornece os estados, municípios e códigos IBGE de 7 dígitos, enquanto a API de Agregados retorna a população residente estimada mais recente de cada município.

## Tecnologias utilizadas

- Node.js
- Express
- Mongoose (MongoDB Atlas)
- CORS
- Dotenv

## Estrutura do projeto

```text
ibge-geo-backend/
├── src/
│   ├── config/
│   │   └── database.js          # Conexão com o MongoDB Atlas
│   ├── models/
│   │   └── Registro.js          # Schema dos registros salvos
│   ├── controllers/
│   │   └── registroController.js # Validação e lógica de POST e GET
│   └── routes/
│       └── registroRoutes.js    # Rotas /registros
├── .env.example                 # Modelo de variáveis de ambiente
├── .gitignore
├── package.json
├── server.js                    # Inicialização do Express e CORS
└── README.md
```

## Configuração

1. Instale as dependências:
```bash
npm install
```

2. Crie um arquivo `.env` na raiz (baseado no `.env.example`):
```env
PORT=3000
MONGO_URI=mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/ibge_geo?retryWrites=true&w=majority
```
*(No MongoDB Atlas, lembre de liberar o acesso de rede em **Network Access → 0.0.0.0/0**.)*

## Como executar localmente

```bash
npm run dev
```
O servidor inicia em `0.0.0.0:3000`, permitindo acesso pelo computador (`http://localhost:3000`) e pelo celular na mesma rede Wi-Fi (`http://SEU_IPV4:3000`).

## Rotas disponíveis

- `GET /` — Verifica se a API está online.
- `POST /registros` — Valida e salva um novo registro.
  Exemplo de JSON:
  ```json
  {
    "latitude": -23.55052,
    "longitude": -46.633308,
    "codigoMunicipio": "3550308",
    "nomeMunicipio": "São Paulo",
    "uf": "SP",
    "populacao": 11911337
  }
  ```
- `GET /registros` — Lista os registros salvos ordenados do mais recente ao mais antigo.
