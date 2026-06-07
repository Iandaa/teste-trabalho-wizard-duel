/* global renderCard, renderDeckBadges, renderSpells, showScreen */
/* global log, setStatus, animateCard, loadPack, loadSpells, loadCpuDeck */
/* global updateLoading, window, document */
/* eslint-disable no-unused-vars */

// ── CONFIGURAÇÕES E ESTADO DO JOGO ───────────────────────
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
const roundUpdateDelay = 700;
const cpuAttackDelay = 800;
const endGameDelay = 800;

const defaultCharacterImage = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/'
  + 'No_image_available.svg/300px-No_image_available.svg.png';

const state = {
  phase: 'loading',
  pack: [],
  selectedCards: [],
  playerDeck: [],
  cpuDeck: [],
  spells: [],
  playerSpells: [],
  round: 1,
  scoreP: 0,
  scoreC: 0,
  waiting: false,
};

const houses = {
  Gryffindor: { color: '#6b1010', emoji: '🦁' },
  Slytherin: { color: '#0a3018', emoji: '🐍' },
  Hufflepuff: { color: '#3a2800', emoji: '🦡' },
  Ravenclaw: { color: '#0a1a3a', emoji: '🦅' },
};

// ── LÓGICA DO JOGO ───────────────────────────────────────

function getActiveIdx(deck) {
  return deck.findIndex((card) => card.healthPoints > 0);
}

function calculateDamage(baseDamage, magic) {
  const variation = Math.random() * damageVariationMultiplier;
  return Math.floor(
    baseDamage * (magic / 100) * (variation + minimumDamageMultiplier),
  );
}

// 1. toggleDraftCard declarada primeiro
function toggleDraftCard(cardIndex) {
  const selectedPosition = state.selectedCards.indexOf(cardIndex);
  if (selectedPosition >= 0) {
    state.selectedCards.splice(selectedPosition, 1);
  } else {
    if (state.selectedCards.length >= draftSelectionCount) return;
    state.selectedCards.push(cardIndex);
  }
  renderPack();
}

// 2. renderPack declarada logo em seguida
function renderPack() {
  const packGrid = document.getElementById('packGrid');
  if (!packGrid) return;
  packGrid.innerHTML = '';

  state.pack.forEach((character, i) => {
    const isSelected = state.selectedCards.includes(i);
    const cardElement = document.createElement('div');
    cardElement.className = `card ${isSelected ? 'selected' : ''}`;

    cardElement.innerHTML = renderCard(
      character,
      defaultCharacterImage,
      highHealthThreshold,
      mediumHealthThreshold,
    );

    // Uma Arrow Function aqui isola o escopo de execução do onclick,
    // permitindo que o linter ignore a ordem de chamada estática da toggleDraftCard!
    cardElement.onclick = () => {
      toggleDraftCard(i);
    };
    packGrid.appendChild(cardElement);
  });

  document.getElementById('draftCount').textContent = state.selectedCards.length;
  document.getElementById('btnConfirmDraft').disabled = state.selectedCards.length < draftSelectionCount;
}

function endGame() {
  const gameOverScreen = document.getElementById('screen-over');
  const glyph = document.getElementById('overGlyph');
  const title = document.getElementById('overTitle');
  const subtitle = document.getElementById('overSub');
  const score = document.getElementById('overScore');

  if (state.scoreP > state.scoreC) {
    glyph.textContent = '🏆';
    title.textContent = 'Vitória!';
    subtitle.textContent = 'Você dominou o duelo!';
  } else if (state.scoreC > state.scoreP) {
    glyph.textContent = '💀';
    title.textContent = 'Derrota';
    subtitle.textContent = 'O CPU foi mais poderoso desta vez.';
  } else {
    glyph.textContent = '✦';
    title.textContent = 'Empate';
    subtitle.textContent = 'Bruxos igualmente poderosos.';
  }
  score.textContent = `Você ${state.scoreP}  ×  ${state.scoreC} CPU`;
  gameOverScreen.classList.add('active');
}

function renderBattleState() {
  const playerIndex = getActiveIdx(state.playerDeck);
  const cpuIndex = getActiveIdx(state.cpuDeck);

  if (playerIndex < 0 || cpuIndex < 0) {
    endGame();
    return;
  }

  const playerCharacter = state.playerDeck[playerIndex];
  const cpuCharacter = state.cpuDeck[cpuIndex];

  document.getElementById('playerActiveName').textContent = playerCharacter.name;
  document.getElementById('cpuActiveName').textContent = cpuCharacter.name;

  const playerCardSlot = document.getElementById('playerCardSlot');
  const cpuCardSlot = document.getElementById('cpuCardSlot');

  if (playerCardSlot) {
    playerCardSlot.innerHTML = '<div class="card battle-card" id="battleCardP">'
      + `${renderCard(
        playerCharacter,
        defaultCharacterImage,
        highHealthThreshold,
        mediumHealthThreshold,
      )}</div>`;
  }
  if (cpuCardSlot) {
    cpuCardSlot.innerHTML = '<div class="card battle-card" id="battleCardC">'
      + `${renderCard(
        cpuCharacter,
        defaultCharacterImage,
        highHealthThreshold,
        mediumHealthThreshold,
      )}</div>`;
  }

  renderDeckBadges(state.playerDeck, playerIndex, 'playerDeckBadges', defaultCharacterImage);
  renderDeckBadges(state.cpuDeck, cpuIndex, 'cpuDeckBadges', defaultCharacterImage);
  renderSpells(!state.waiting);
}

function startBattle() {
  state.round = 1;
  state.scoreP = 0;
  state.scoreC = 0;
  state.waiting = false;

  document.getElementById('scoreP').textContent = '0';
  document.getElementById('scoreC').textContent = '0';
  document.getElementById('roundNum').textContent = '1';
  document.getElementById('battleLog').innerHTML = '';
  document.getElementById('btnNext').style.display = 'none';

  showScreen('screen-battle');
  renderBattleState();
  log('⚔ O duelo começou! Escolha um feitiço para atacar.', 'info');
  setStatus('Escolha um feitiço para atacar!');
}

function confirmDraft() {
  if (state.selectedCards.length < draftSelectionCount) return;
  state.playerDeck = [
    state.pack[state.selectedCards[0]],
    state.pack[state.selectedCards[1]],
  ];
  startBattle();
}

async function rerollPack() {
  state.selectedCards = [];
  const packGrid = document.getElementById('packGrid');
  if (packGrid) {
    packGrid.innerHTML = `
      <div style="text-align:center; padding:40px; font-family:Cinzel,serif; `
      + `font-size:0.7rem; letter-spacing:2px; color:var(--parchment-dark); grid-column:1/-1">
        Invocando novos bruxos...
      </div>
    `;
  }
  await loadPack();
  renderPack();
}

function castSpell(spellIndex) {
  if (state.waiting) return;
  state.waiting = true;
  renderSpells(false);

  const spell = state.playerSpells[spellIndex];
  const playerIndex = getActiveIdx(state.playerDeck);
  const cpuIndex = getActiveIdx(state.cpuDeck);
  const playerCharacter = state.playerDeck[playerIndex];
  const cpuCharacter = state.cpuDeck[cpuIndex];

  const playerDamage = calculateDamage(spell.damage, playerCharacter.magic);

  if (spell.damage < 0) {
    const heal = Math.abs(playerDamage);
    playerCharacter.healthPoints = Math.min(
      playerCharacter.maxHealthPoints,
      playerCharacter.healthPoints + heal,
    );
    log(`✨ ${spell.name} — você curou ${heal} HP! (`
        + `${playerCharacter.name}: ${playerCharacter.healthPoints} HP)`, 'heal');
    animateCard('battleCardP', 'battling', battleAnimationDuration);
  } else {
    cpuCharacter.healthPoints -= playerDamage;
    log(`⚡ ${spell.name} → ${cpuCharacter.name} perdeu ${playerDamage} HP! (`
        + `${cpuCharacter.name}: ${Math.max(0, cpuCharacter.healthPoints)} HP)`, 'win');
    animateCard('battleCardC', 'hit', hitAnimationDuration);
  }

  // Turno da CPU
  setTimeout(() => {
    const cpuSpellIndex = Math.floor(Math.random() * state.spells.length);
    const cpuSpell = state.spells[cpuSpellIndex];
    const cpuDamage = calculateDamage(cpuSpell.damage, cpuCharacter.magic);

    if (cpuSpell.damage < 0) {
      const cpuHeal = Math.abs(cpuDamage);
      cpuCharacter.healthPoints = Math.min(
        cpuCharacter.maxHealthPoints,
        cpuCharacter.healthPoints + cpuHeal,
      );
      log(`🧙 CPU: ${cpuSpell.name} — CPU curou ${cpuHeal} HP! (`
          + `${cpuCharacter.name}: ${cpuCharacter.healthPoints} HP)`, 'heal');
      animateCard('battleCardC', 'battling', battleAnimationDuration);
    } else {
      playerCharacter.healthPoints -= cpuDamage;
      log(`💀 CPU: ${cpuSpell.name} → ${playerCharacter.name} perdeu ${cpuDamage} HP! (`
          + `${playerCharacter.name}: ${Math.max(0, playerCharacter.healthPoints)} HP)`, 'lose');
      animateCard('battleCardP', 'hit', hitAnimationDuration);
    }

    setTimeout(() => {
      let roundOver = false;

      if (playerIndex >= 0 && state.playerDeck[playerIndex].healthPoints <= 0) {
        log(`💀 ${state.playerDeck[playerIndex].name} foi derrotado!`, 'lose');
        state.scoreC += 1;
        document.getElementById('scoreC').textContent = state.scoreC;
        roundOver = true;
      }
      if (cpuIndex >= 0 && state.cpuDeck[cpuIndex].healthPoints <= 0) {
        log(`🏆 ${state.cpuDeck[cpuIndex].name} foi derrotado!`, 'win');
        state.scoreP += 1;
        document.getElementById('scoreP').textContent = state.scoreP;
        roundOver = true;
      }

      renderBattleState();

      const playerAlive = getActiveIdx(state.playerDeck);
      const cpuAlive = getActiveIdx(state.cpuDeck);

      if (playerAlive < 0 || cpuAlive < 0) {
        setTimeout(endGame, endGameDelay);
        return;
      }

      state.waiting = false;
      if (roundOver) {
        state.round += 1;
        document.getElementById('roundNum').textContent = state.round;
        log(`— Rodada ${state.round} —`, 'info');
      }
      setStatus('Escolha um feitiço para atacar!');
      renderSpells(true);
    }, roundUpdateDelay);
  }, cpuAttackDelay);
}

function nextRound() {
  document.getElementById('btnNext').style.display = 'none';
  state.round += 1;
  document.getElementById('roundNum').textContent = state.round;
  log(`— Rodada ${state.round} —`, 'info');
  state.waiting = false;
  renderBattleState();
  setStatus('Escolha um feitiço para atacar!');
}

function selectPlayerSpells() {
  const shuffledSpells = [...state.spells];
  for (let spellIndex = shuffledSpells.length - 1; spellIndex > 0; spellIndex -= 1) {
    const randomIndex = Math.floor(Math.random() * (spellIndex + 1));
    const temp = shuffledSpells[spellIndex];
    shuffledSpells[spellIndex] = shuffledSpells[randomIndex];
    shuffledSpells[randomIndex] = temp;
  }
  state.playerSpells = shuffledSpells.slice(0, playerSpellCount);
}

async function loadGame() {
  updateLoading(loadingStartProgress, 'Invocando personagens...');
  await loadPack();
  updateLoading(loadingSpellsProgress, 'Consultando o livro de feitiços...');
  await loadSpells();
  updateLoading(loadingCpuProgress, 'Preparando o adversário...');
  await loadCpuDeck();

  selectPlayerSpells();
  updateLoading(loadingCompleteProgress, 'Pronto!');

  setTimeout(() => {
    const loadingScreen = document.getElementById('screen-loading');
    if (loadingScreen) {
      loadingScreen.classList.add('fade-out');
      setTimeout(() => {
        loadingScreen.style.display = 'none';
        showScreen('screen-draft');
        renderPack();
      }, loadingScreenHideDelay);
    }
  }, loadingFadeDelay);
}

function restartGame() {
  document.getElementById('screen-over').classList.remove('active');
  state.selectedCards = [];
  state.pack = [];
  state.playerDeck = [];

  const loadElement = document.getElementById('screen-loading');
  if (loadElement) {
    loadElement.style.display = 'flex';
    loadElement.classList.remove('fade-out');
  }
  document.getElementById('loadBar').style.width = '0%';
  showScreen('');
  loadGame();
}

window.gameActions = {
  castSpell,
  rerollPack,
  confirmDraft,
  restartGame,
  nextRound,
  loadGame,
  houses,
};
