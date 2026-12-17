require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarBanco = require('./src/config/database');
const registroRoutes = require('./src/routes/registroRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // Permite requisições do app mobile
app.use(express.json()); // Lê JSON enviado no corpo das requisições

app.get('/', (req, res) => {
  res.json({ mensagem: 'API IBGE Geo rodando!' });
});

app.use(registroRoutes);

conectarBanco().then(() => {
  // 0.0.0.0 permite que o celular físico na mesma rede Wi-Fi acesse o servidor
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});
