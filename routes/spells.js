const express = require('express');
const fetch = require('node-fetch');

const router = express.Router();

const {
  apiPageSize,
  spellsPackSize,
} = require('../constants');

const {
  buildSpellList,
  shuffleArray,
} = require('../services/statsCalculator');

const {
  logError,
} = require('../services/potterApi');

router.get('/api/spells', async (req, res) => {
  try {
    const response = await fetch(`https://api.potterdb.com/v1/spells?page[size]=${apiPageSize}`);
    const data = await response.json();

    const spellList = buildSpellList(data.data);

    const shuffledSpells = shuffleArray(spellList);

    res.json({ spells: shuffledSpells.slice(0, spellsPackSize) });
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'erro ao buscar feiticos' });
  }
});

module.exports = router;
