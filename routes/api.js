const express = require("express");
const Pergunta = require("../database/Pergunta");
const Resposta = require("../database/Resposta");

const router = express.Router();

router.get("/perguntar", (req, res) => {
  res.render("perguntar");
});

router.post("/salvar-pergunta", (req, res) => {
  const { titulo, descricao } = req.body;

  Pergunta.create({
    titulo,
    descricao,
  })
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
      res.send("Erro ao salvar pergunta");
    });
});

router.get("/pergunta/:id", (req, res) => {
  const { id } = req.params;

  Pergunta.findOne({
    where: { id },
  }).then((pergunta) => {
    if (pergunta != undefined) {
      Resposta.findAll({
        raw: true,
        order: [
          ["id", "DESC"],
        ],
        where: { perguntaId: pergunta.id },
      }).then((respostas) => {
        res.render("pergunta", {
          pergunta,
          respostas,
        });
      });
    } else {
      res.redirect("/");
    }
  });
});

router.post("/responder", (req, res) => {
  const { corpo, perguntaId } = req.body;

  Resposta.create({
    corpo,
    perguntaId,
  }).then(() => {
    res.redirect(`/api/pergunta/${perguntaId}`);
  });
});

module.exports = router;
