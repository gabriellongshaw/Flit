import { Game } from '../components/game.js';
import { mountSound } from '../components/sound.js';
import { onThemeChange, detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { countTo, hideEl, showEl } from '../core/motion.js';
import { initAudio, audio } from '../core/audio.js';
import { getBest, saveBest } from '../core/storage.js';
import { profile } from '../core/profile.js';
import { controls, createInput, initGamepadNav } from '../core/controls.js';
import { coinsFor } from '../game/quests.js';

const $ = id => document.getElementById(id);

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav({ enabled: () => game.state !== 'playing' });
  initAudio(0.6);
  profile.init();
  $('pause-btn').before(mountSound(document.querySelector('.hud-right'), { className: 'icon-button', link: 'controls' }));

  const coinPill = $('coin-pill');
  const coinEl = $('coin-count');
  const showCoins = extra => {
    coinPill.classList.toggle('hidden', !profile.ready);
    coinEl.textContent = profile.state.coins + extra;
  };
  profile.subscribe(() => {
    if (game.state !== 'playing' && game.state !== 'paused') {
      showCoins(0);
      game.best = profile.bestScore;
      bestEl.textContent = `Best ${game.best}`;
    }
  });

  const scoreEl = $('score');
  const bestEl = $('best');
  const hint = $('start-hint');
  const pauseOverlay = $('pause-overlay');
  const overOverlay = $('over-overlay');
  let overReady = false;
  let overTimer = 0;

  bestEl.textContent = `Best ${getBest()}`;

  const game = new Game($('game-canvas'), {
    best: getBest(),
    onScore(score) {
      scoreEl.textContent = score;
      if (score > 0 && game.state === 'playing') showCoins(coinsFor(score));
      if (score > 0) {
        scoreEl.classList.remove('bump');
        void scoreEl.offsetWidth;
        scoreEl.classList.add('bump');
      }
    },
    onOver(result) {
      if (result.isBest) saveBest(result.best);
      const earned = profile.recordRun({ score: result.score, flaps: result.flaps }) ? coinsFor(result.score) : 0;
      bestEl.textContent = `Best ${result.best}`;
      audio.duck(0.2);
      $('over-score').textContent = result.score;
      $('over-best').textContent = result.best;
      $('over-coins').textContent = earned;
      $('over-badge').classList.toggle('hidden', !result.isBest);
      overReady = false;
      overTimer = setTimeout(() => {
        showEl(overOverlay);
        if (result.isBest) audio.sfx('best');
        overReady = true;
        countTo($('over-score'), result.score, { duration: 650 });
        countTo($('over-best'), result.best, { duration: 650 });
        countTo($('over-coins'), earned, { duration: 650 });
      }, 600);
    }
  });

  function startRun() {
    clearTimeout(overTimer);
    overReady = false;
    hideEl(hint);
    hideEl(pauseOverlay);
    hideEl(overOverlay);
    audio.duck(0.6);
    profile.beginRun();
    game.start();
    showCoins(0);
  }

  function pauseGame() {
    if (game.pause()) {
      showEl(pauseOverlay);
      audio.duck(0.25);
    }
  }

  const countdown = $('countdown');
  const countdownNum = $('countdown-num');
  const COUNT_FROM = 3;
  const COUNT_STEP = 800;
  let counting = false;
  let countTimer = 0;

  function stopCountdown() {
    clearTimeout(countTimer);
    counting = false;
    countdown.classList.add('hidden');
  }

  function resumeGame() {
    if (counting || game.state !== 'paused') return;
    hideEl(pauseOverlay);
    counting = true;
    countdown.classList.remove('hidden');
    let n = COUNT_FROM;
    const step = () => {
      if (n === 0) {
        stopCountdown();
        audio.duck(0.6);
        game.resume();
        return;
      }
      countdownNum.textContent = n;
      countdownNum.style.animation = 'none';
      void countdownNum.offsetWidth;
      countdownNum.style.animation = '';
      audio.sfx('click');
      n -= 1;
      countTimer = setTimeout(step, COUNT_STEP);
    };
    step();
  }

  function cancelCountdown() {
    stopCountdown();
    showEl(pauseOverlay);
  }

  function togglePause() {
    if (counting) cancelCountdown();
    else if (game.state === 'paused') resumeGame();
    else pauseGame();
  }

  let waiting = false;
  const hintText = hint.textContent;

  async function startWhenReady() {
    if (waiting) return;
    waiting = true;
    if (!profile.settled) {
      hint.textContent = 'Getting ready…';
      await profile.whenSettled(4000);
      hint.textContent = hintText;
    }
    waiting = false;
    if (game.state === 'ready') startRun();
  }

  function action() {
    if (game.state === 'ready') startWhenReady();
    else if (game.state === 'playing') game.flap();
    else if (game.state === 'over' && overReady) startRun();
  }

  $('game-canvas').addEventListener('pointerdown', e => {
    e.preventDefault();
    action();
  });

  createInput({
    press(name) {
      if (name === 'flap') {
        if (game.state === 'paused') resumeGame();
        else action();
      } else if (name === 'pause') togglePause();
    },
    release() {}
  });

  window.addEventListener('keydown', e => {
    if (controls.capturing || e.repeat) return;
    if (e.code === 'Enter' && game.state === 'over' && overReady) startRun();
  });

  $('pause-btn').addEventListener('click', e => {
    e.currentTarget.blur();
    togglePause();
  });

  $('resume-btn').addEventListener('click', e => {
    e.currentTarget.blur();
    resumeGame();
  });

  $('again-btn').addEventListener('click', e => {
    e.currentTarget.blur();
    if (overReady) startRun();
  });

  ['menu-btn', 'quit-btn', 'over-menu-btn'].forEach(id => {
    $(id).addEventListener('click', () => navigateTo('../'));
  });

  document.querySelectorAll('.button, .secondary-button, .leave-button, .icon-button').forEach(el => {
    el.addEventListener('touchstart', () => el.classList.add('hover'), { passive: true });
    const remove = () => el.classList.remove('hover');
    el.addEventListener('touchend', remove, { passive: true });
    el.addEventListener('touchcancel', remove, { passive: true });
  });

  window.addEventListener('resize', () => game.resize());
  let lookKey = JSON.stringify(profile.state.equipped);
  profile.subscribe(() => {
    const next = JSON.stringify(profile.state.equipped);
    if (next === lookKey) return;
    lookKey = next;
    if (game.state === 'ready') game.setLook();
  });
  showCoins(0);
  onThemeChange(() => game.setPalette());
  document.addEventListener('game:controls-open', () => {
    if (counting) cancelCountdown();
    else pauseGame();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    if (counting) cancelCountdown();
    else pauseGame();
  });
  document.addEventListener('contextmenu', e => e.preventDefault());
});