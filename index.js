const express = require('express');

const { serverPort } = require('./constants');

const characterRoutes = require('./routes/characters');
const spellRoutes = require('./routes/spells');
const gameRoutes = require('./routes/game');

const app = express();

app.use(express.static('public'));
app.use(express.json());

app.use(characterRoutes);
app.use(spellRoutes);
app.use(gameRoutes);

app.listen(serverPort, () => {
  process.stdout.write(`>rodando na porta ${serverPort}\n`);
});
