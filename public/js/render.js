/* global houses, highHealthThreshold, mediumHealthThreshold, defaultCharacterImage */
/* global state, castSpell, window, document */
/* eslint-disable no-unused-vars */

// ── FUNÇÕES DE RENDERIZAÇÃO ─────────────────────────────

function getHouseColor(house) {
  if (houses && houses[house]) {
    return houses[house].color;
  }
  return '#1e1040';
}

function getHouseEmoji(house) {
  if (houses && houses[house]) {
    return houses[house].emoji;
  }
  return '✦';
}

function hpColor(healthPercentage) {
  if (healthPercentage > highHealthThreshold) {
    return 'linear-gradient(90deg,#0a4a2a,#22cc77)';
  }
  if (healthPercentage > mediumHealthThreshold) {
    return 'linear-gradient(90deg,#4a3a00,#ccaa22)';
  }
  return 'linear-gradient(90deg,#4a0a0a,#cc2222)';
}

function log(message, type) {
  const logType = type || 'info';
  const battleLogElement = document.getElementById('battleLog');
  if (!battleLogElement) return;

  const logEntry = document.createElement('span');
  logEntry.className = `log-entry ${logType}`;
  logEntry.textContent = message;

  battleLogElement.appendChild(logEntry);
  battleLogElement.scrollTop = battleLogElement.scrollHeight;
}

function setStatus(message) {
  const statusElement = document.getElementById('battleStatus');
  if (statusElement) {
    statusElement.textContent = message;
  }
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.classList.remove('active');
  });
  const screenElement = document.getElementById(screenId);
  if (screenElement) {
    screenElement.classList.add('active');
  }
}

function renderCard(character) {
  const healthPercentage = character.healthPoints / character.maxHealthPoints;
  const houseColor = getHouseColor(character.house);
  const houseEmoji = getHouseEmoji(character.house);
  const displayHp = Math.max(0, character.healthPoints);
  const hpFillWidth = Math.max(0, healthPercentage * 100);

  return `
    <div class="card-img">
      <img src="${character.image}" alt="${character.name}" onerror="this.src='${defaultCharacterImage}'">
      <div class="house-badge" style="background:${houseColor}">${houseEmoji}</div>
    </div>
    <div class="card-body">
      <div class="card-name">${character.name}</div>
      <div class="card-meta">${character.species} · ${character.house}</div>
      <div class="hp-bar-wrap">
        <span class="hp-label">HP</span>
        <div class="hp-track">
          <div class="hp-fill" style="width:${hpFillWidth}%; background:${hpColor(healthPercentage)}"></div>
        </div>
        <span class="hp-val">${displayHp}/${character.maxHealthPoints}</span>
      </div>
      <div class="mini-stats">
        <div class="mini-stat"><span class="mini-stat-icon">⚡</span><span class="mini-stat-val">${character.power}</span><span class="mini-stat-lbl">Poder</span></div>
        <div class="mini-stat"><span class="mini-stat-icon">🔮</span><span class="mini-stat-val">${character.magic}</span><span class="mini-stat-lbl">Magia</span></div>
        <div class="mini-stat"><span class="mini-stat-icon">🛡</span><span class="mini-stat-val">${character.defense}</span><span class="mini-stat-lbl">Defesa</span></div>
      </div>
    </div>
  `;
}

function renderDeckBadges(deck, activeCardIndex, elementId) {
  const deckElement = document.getElementById(elementId);
  if (!deckElement) return;

  deckElement.innerHTML = deck.map((card, cardIndex) => {
    let cardClass = 'deck-thumb';
    if (card.healthPoints <= 0) {
      cardClass = 'deck-thumb dead';
    } else if (cardIndex === activeCardIndex) {
      cardClass = 'deck-thumb active';
    }
    return `
      <div class="${cardClass}">
        <img src="${card.image}" onerror="this.src='${defaultCharacterImage}'">
      </div>
    `;
  }).join('');
}

function renderSpells(enabled) {
  const spellListElement = document.getElementById('spellList');
  if (!spellListElement) return;

  spellListElement.innerHTML = state.playerSpells.map((spell, spellIndex) => {
    const isHeal = spell.damage < 0;
    const damageLabel = isHeal ? `💚 +${Math.abs(spell.damage)} HP` : `💀 ${spell.damage} dmg`;
    const damageClass = isHeal ? 'spell-dmg heal' : 'spell-dmg attack';
    const disabledAttr = enabled ? '' : 'disabled';

    return `
      <button class="spell-btn" ${disabledAttr} onclick="castSpell(${spellIndex})">
        <div>
          <span class="spell-name">${spell.name}</span>
          <span class="spell-effect">${spell.effect}</span>
        </div>
        <span class="${damageClass}">${damageLabel}</span>
      </button>
    `;
  }).join('');
}

function updateLoading(progress, messageText) {
  const bar = document.getElementById('loadBar');
  const message = document.getElementById('loadmessage');
  if (bar) bar.style.width = progress;
  if (message) message.textContent = messageText;
}

function animateCard(cardId, animationClass, duration) {
  const card = document.getElementById(cardId);
  if (!card) return;
  card.classList.add(animationClass);
  setTimeout(() => card.classList.remove(animationClass), duration);
}

window.renderComponents = {
  getHouseColor,
  getHouseEmoji,
  hpColor,
  log,
  setStatus,
  showScreen,
  renderCard,
  renderDeckBadges,
  renderSpells,
  updateLoading,
  animateCard,
  castSpellTrigger: castSpell,
};
