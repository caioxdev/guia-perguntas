const express = require("express");
const dotenv = require("dotenv")
const db = require("./database/db");
const apiRoutes = require("./routes/api");
const Pergunta = require("./database/Pergunta");

dotenv.config();

const app = express();
const PORT = 8080;

// Banco de dados
db.authenticate()
  .then(() => {
    console.log("Conexão feita com o banco de dados!");
  })
  .catch((error) => {
    console.log(error);
  });

// Configurar EJS
app.set("view engine", "ejs");

// Arquivos estáticos
app.use(express.static("public"));
app.use("/bootstrap", express.static(__dirname + "/node_modules/bootstrap/dist"));

// Middleware para receber dados
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Página inicial
app.get("/", (req, res) => {
  Pergunta.findAll({ raw: true, order: [
    ['id', 'DESC']
  ]}).then(perguntas => {
    res.render("index", {
      perguntas
    });
  });
});

// Rotas da API
app.use("/api", apiRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});