const express = require('express');
const fetch = require('node-fetch');
const {
  serverPort,

  maxPageNumber,
  apiPageSize,

  playerPackSize,
  cpuDeckSize,
  spellsPackSize,

  basePower,
  baseMagic,
  baseDefense,
  baseDamage,

  baseHealthPoints,
  healthPointsRandomBonus,

  gryffindorPower,
  slytherinPower,
  hufflepuffPower,
  ravenclawPower,

  humanMagic,
  halfGiantMagic,
  giantMagic,
  houseElfMagic,
  ghostMagic,
  werewolfMagic,
  vampireMagic,
  centaurMagic,

  pureBloodDefense,
  halfBloodDefense,
  muggleBornDefense,
  muggleDefense,
  squibDefense,

  charmDamage,
  curseDamage,
  hexDamage,
  jinxDamage,
  spellDamage,
  transfigurationDamage,
  counterSpellDamage,
  healingSpellDamage,
} = require('./constants');

const app = express();
app.use(express.static('public'));
app.use(express.json());

function buildCharacterList(characters) {
  const characterList = [];

  for (let i = 0; i < characters.length; i += 1) {
    const character = characters[i];
    const { attributes } = character;

    if (attributes.name && attributes.image) {
      let power = basePower;

      if (attributes.house === 'Gryffindor') {
        power = gryffindorPower;
      }

      if (attributes.house === 'Slytherin') {
        power = slytherinPower;
      }

      if (attributes.house === 'Hufflepuff') {
        power = hufflepuffPower;
      }

      if (attributes.house === 'Ravenclaw') {
        power = ravenclawPower;
      }

      let magic = baseMagic;
      if (attributes.species === 'human') magic = humanMagic;
      if (attributes.species === 'half-giant') magic = halfGiantMagic;
      if (attributes.species === 'giant') magic = giantMagic;
      if (attributes.species === 'house elf') magic = houseElfMagic;
      if (attributes.species === 'ghost') magic = ghostMagic;
      if (attributes.species === 'werewolf') magic = werewolfMagic;
      if (attributes.species === 'vampire') magic = vampireMagic;
      if (attributes.species === 'centaur') magic = centaurMagic;

      let defense = baseDefense;
      if (attributes.ancestry === 'pure-blood') defense = pureBloodDefense;
      if (attributes.ancestry === 'half-blood') defense = halfBloodDefense;
      if (attributes.ancestry === 'muggle-born') defense = muggleBornDefense;
      if (attributes.ancestry === 'muggle') defense = muggleDefense;
      if (attributes.ancestry === 'squib') defense = squibDefense;

      const healthPoints = defense
        + Math.floor(
          Math.random() * healthPointsRandomBonus,
        )
        + baseHealthPoints;

      characterList.push({
        id: character.id,
        name: attributes.name,
        house: attributes.house || 'Unknown',
        species: attributes.species || 'Unknown',
        ancestry: attributes.ancestry || 'Unknown',
        image: attributes.image,
        power,
        magic,
        defense,
        healthPoints,
        maxHealthPoints: healthPoints,
      });
    }
  }

  return characterList;
}

function shuffleArray(items) {
  const array = [...items];

  for (
    let currentIndex = array.length - 1;
    currentIndex > 0;
    currentIndex -= 1
  ) {
    const randomIndex = Math.floor(
      Math.random() * (currentIndex + 1),
    );

    const temporaryItem = array[currentIndex];

    array[currentIndex] = array[randomIndex];
    array[randomIndex] = temporaryItem;
  }

  return array;
}

function buildSpellList(spells) {
  const spellList = [];

  for (let i = 0; i < spells.length; i += 1) {
    const spell = spells[i];
    const { attributes } = spell;

    if (attributes.name) {
      let damage = baseDamage;

      if (attributes.category === 'Charm') damage = charmDamage;
      if (attributes.category === 'Curse') damage = curseDamage;
      if (attributes.category === 'Hex') damage = hexDamage;
      if (attributes.category === 'Jinx') damage = jinxDamage;
      if (attributes.category === 'Spell') damage = spellDamage;
      if (attributes.category === 'Transfiguration') {
        damage = transfigurationDamage;
      }
      if (attributes.category === 'Counter-spell') {
        damage = counterSpellDamage;
      }
      if (attributes.category === 'Healing spell') {
        damage = healingSpellDamage;
      }

      const spellData = {};

      spellData.id = spell.id;
      spellData.name = attributes.name;
      spellData.effect = attributes.effect || 'Efeito desconhecido';
      spellData.category = attributes.category || 'Spell';
      spellData.light = attributes.light || 'Unknown';
      spellData.damage = damage;

      spellList.push(spellData);
    }
  }

  return spellList;
}

async function getRandomCharacters() {
  const randomPage = Math.floor(
    Math.random() * maxPageNumber,
  ) + 1;

  const response = await fetch(
    `https://api.potterdb.com/v1/characters?page[size]=${apiPageSize}&page[number]=${randomPage}`,
  );

  const data = await response.json();

  const characterList = buildCharacterList(data.data);

  return shuffleArray(characterList);
}

function logError(error) {
  process.stderr.write(`${error}\n`);
}

app.get('/api/pack', async (req, res) => {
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

// pega feiticos disponiveis
app.get('/api/spells', async (req, res) => {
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

app.post('/api/cpu-deck', async (req, res) => {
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

app.listen(serverPort, () => {
  process.stdout.write(`>rodando na porta ${serverPort}\n`);
});
