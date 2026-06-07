const fetch = require('node-fetch');

const {
  maxPageNumber,
  apiPageSize,
} = require('../constants');

const {
  buildCharacterList,
  shuffleArray,
} = require('./statsCalculator');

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

module.exports = {
  getRandomCharacters,
  logError,
};
