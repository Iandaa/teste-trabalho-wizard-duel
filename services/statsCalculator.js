const {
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
} = require('../constants');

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

module.exports = {
  buildCharacterList,
  shuffleArray,
  buildSpellList,
};
