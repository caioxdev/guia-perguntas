const Sequelize = require('sequelize');
const db = require('./db');

const Resposta = db.define('respostas', {
  corpo: {
    type: Sequelize.TEXT,
    allowNull: false
  },
  perguntaId: {
    type: Sequelize.INTEGER,
    allowNull: false
  }
});

Resposta.sync({ force: false });

module.exports = Resposta;