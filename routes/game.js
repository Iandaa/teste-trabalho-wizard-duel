const express = require('express');

const router = express.Router();

const {
  cpuDeckSize,
} = require('../constants');

const {
  getRandomCharacters,
  logError,
} = require('../services/potterApi');

router.post('/api/cpu-deck', async (req, res) => {
  try {
    const shuffledCharacters = await getRandomCharacters();

    res.json({
      deck: shuffledCharacters.slice(0, cpuDeckSize),
    });
  } catch (error) {
    logError(error);
    res.status(500).json({
      error: 'erro ao montar deck cpu',
    });
  }
});

module.exports = router;
