const express = require('express');

const router = express.Router();

const {
  playerPackSize,
} = require('../constants');

const {
  getRandomCharacters,
  logError,
} = require('../services/potterApi');

router.get('/api/pack', async (req, res) => {
  try {
    const shuffledCharacters = await getRandomCharacters();

    res.json({
      cards: shuffledCharacters.slice(0, playerPackSize),
    });
  } catch (error) {
    logError(error);
    res.status(500).json({
      error: 'erro ao buscar personagens',
    });
  }
});

module.exports = router;
