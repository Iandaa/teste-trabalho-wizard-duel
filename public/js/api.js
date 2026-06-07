/* global state, log */
/* eslint-disable no-unused-vars */

// ── CHAMADAS AO BACK-END (public/js/api.js) ───────────────────────────────

async function loadPack() {
  try {
    const response = await fetch('/api/pack');
    if (!response.ok) {
      throw new Error('Erro na resposta do servidor ao carregar o pack');
    }
    const data = await response.json();
    state.pack = data.cards;
  } catch (error) {
    if (typeof log === 'function') {
      log('Erro ao carregar o pack de bruxos do servidor.', 'error');
    }
  }
}

async function loadSpells() {
  try {
    const response = await fetch('/api/spells');
    if (!response.ok) {
      throw new Error('Erro na resposta do servidor ao carregar feitiços');
    }
    const data = await response.json();
    state.spells = data.spells;
  } catch (error) {
    if (typeof log === 'function') {
      log('Erro ao carregar os feitiços do livro mágico.', 'error');
    }
  }
}

async function loadCpuDeck() {
  try {
    const response = await fetch('/api/cpu-deck', { method: 'POST' });
    if (!response.ok) {
      throw new Error('Erro na resposta do servidor ao carregar deck da CPU');
    }
    const data = await response.json();
    state.cpuDeck = data.deck;
  } catch (error) {
    if (typeof log === 'function') {
      log('Erro ao invocar o deck do adversário.', 'error');
    }
  }
}
