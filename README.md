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
