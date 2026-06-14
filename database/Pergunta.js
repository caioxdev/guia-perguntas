const Sequelize = require('sequelize');
const db = require('./db');

const Pergunta = db.define('pergunta', {
  titulo: {
    type: Sequelize.STRING,
    allowNull: false
  },
  descricao: {
    type: Sequelize.TEXT,
    allowNull: false
  }
});

Pergunta.sync({ force: false }).then(() => {
  console.log('Tabela criada!');
});

module.exports = Pergunta;