const serverPort = 3000;

const maxPageNumber = 8;
const apiPageSize = 100;

const playerPackSize = 4;
const cpuDeckSize = 2;
const spellsPackSize = 20;

const basePower = 50;
const baseMagic = 50;
const baseDefense = 50;
const baseDamage = 30;

const baseHealthPoints = 80;
const healthPointsRandomBonus = 20;

const gryffindorPower = 90;
const slytherinPower = 85;
const hufflepuffPower = 75;
const ravenclawPower = 80;

const humanMagic = 70;
const halfGiantMagic = 88;
const giantMagic = 95;
const houseElfMagic = 82;
const ghostMagic = 60;
const werewolfMagic = 91;
const vampireMagic = 87;
const centaurMagic = 78;

const pureBloodDefense = 90;
const halfBloodDefense = 75;
const muggleBornDefense = 70;
const muggleDefense = 40;
const squibDefense = 35;

const charmDamage = 45;
const curseDamage = 90;
const hexDamage = 65;
const jinxDamage = 55;
const spellDamage = 50;
const transfigurationDamage = 40;
const counterSpellDamage = 35;
const healingSpellDamage = -40;
//
const highHealthThreshold = 0.6;
const mediumHealthThreshold = 0.3;

const loadingStartProgress = '20%';
const loadingSpellsProgress = '55%';
const loadingCpuProgress = '85%';
const loadingCompleteProgress = '100%';

const playerSpellCount = 5;

const loadingFadeDelay = 400;
const loadingScreenHideDelay = 600;

const draftSelectionCount = 2;

const damageVariationMultiplier = 0.4;
const minimumDamageMultiplier = 0.8;

const battleAnimationDuration = 500;
const hitAnimationDuration = 600;

const endGameDelay = 800;

const roundUpdateDelay = 700;
const cpuAttackDelay = 800;

const defaultCharacterImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/300px-No_image_available.svg.png';

module.exports = {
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
  //
  highHealthThreshold,
  mediumHealthThreshold,

  loadingStartProgress,
  loadingSpellsProgress,
  loadingCpuProgress,
  loadingCompleteProgress,

  playerSpellCount,

  loadingFadeDelay,
  loadingScreenHideDelay,

  draftSelectionCount,

  damageVariationMultiplier,
  minimumDamageMultiplier,

  battleAnimationDuration,
  hitAnimationDuration,

  endGameDelay,

  roundUpdateDelay,
  cpuAttackDelay,

  defaultCharacterImage,
};
