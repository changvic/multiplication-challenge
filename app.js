/* =========================================================
   九九乘法大挑戰 - Kid-Friendly Multiplication Game Engine
   ========================================================= */

(() => {
  'use strict';

  const TOTAL_QUESTIONS = 10;
  const ALL_TABLES = [2, 3, 4, 5, 6, 7, 8, 9];

  const STICKERS = [
    { id: 'bear', emoji: '🐻', name: '探險小熊', reqText: '完成第 1 次挑戰', check: (p) => p.gamesPlayed >= 1 },
    { id: 'rabbit', emoji: '🐰', name: '跳跳小兔', reqText: '累積 3 顆星星', check: (p) => p.totalStars >= 3 },
    { id: 'fox', emoji: '🦊', name: '機靈小狐狸', reqText: '累積 6 顆星星', check: (p) => p.totalStars >= 6 },
    { id: 'panda', emoji: '🐼', name: '竹林熊貓', reqText: '累積 10 顆星星', check: (p) => p.totalStars >= 10 },
    { id: 'owl', emoji: '🦉', name: '智慧貓頭鷹', reqText: '完成中等難度', check: (p) => p.clearedModes.includes('medium') },
    { id: 'lion', emoji: '🦁', name: '勇敢小獅子', reqText: '完成困難難度', check: (p) => p.clearedModes.includes('hard') },
    { id: 'unicorn', emoji: '🦄', name: '彩虹獨角獸', reqText: '單局滿分 10/10', check: (p) => p.perfectGames >= 1 },
    { id: 'rocket', emoji: '🚀', name: '星際火箭', reqText: '累積 20 顆星星', check: (p) => p.totalStars >= 20 },
    { id: 'crown', emoji: '👑', name: '九九乘法王', reqText: '累積 35 顆星星', check: (p) => p.totalStars >= 35 },
  ];

  const CHEER_MESSAGES = [
    '太棒了！答對囉！🌟',
    '哇！你好聰明！👏',
    '超級厲害！繼續加油！🚀',
    '賓果！完全正確！🎉',
    '神算小天才就是你！✨',
  ];

  const ENCOURAGE_MESSAGES = [
    '沒關係，多練習一次就會囉！💪',
    '差一點點！看看正確答案記起來吧～🌈',
    '別氣餒，小熊老師陪你一起學！🐻',
  ];

  /* -------------------- SOUND ENGINE (Web Audio API) -------------------- */
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = localStorage.getItem('mul99_muted') === '1';
    }

    ensureContext() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    click() {
      this.tone(520, 0.07, 'triangle', 0.1);
    }

    correct() {
      this.tone(523.25, 0.12, 'triangle', 0.16, 0);
      this.tone(659.25, 0.12, 'triangle', 0.16, 0.08);
      this.tone(783.99, 0.22, 'triangle', 0.18, 0.16);
    }

    wrong() {
      this.tone(310, 0.14, 'sine', 0.12, 0);
      this.tone(260, 0.22, 'sine', 0.12, 0.12);
    }

    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.tone(n, idx === notes.length - 1 ? 0.42 : 0.14, 'triangle', 0.16, idx * 0.1);
      });
    }

    toggleMute() {
      this.muted = !this.muted;
      localStorage.setItem('mul99_muted', this.muted ? '1' : '0');
      if (!this.muted) this.click();
      return this.muted;
    }
  }

  const sfx = new SoundFX();

  /* -------------------- PERSISTENT PROGRESS -------------------- */
  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem('mul99_progress') || '{}');
      return {
        totalStars: Number(raw.totalStars) || 0,
        gamesPlayed: Number(raw.gamesPlayed) || 0,
        perfectGames: Number(raw.perfectGames) || 0,
        clearedModes: Array.isArray(raw.clearedModes) ? raw.clearedModes : [],
        unlockedStickers: Array.isArray(raw.unlockedStickers) ? raw.unlockedStickers : [],
      };
    } catch {
      return { totalStars: 0, gamesPlayed: 0, perfectGames: 0, clearedModes: [], unlockedStickers: [] };
    }
  }

  function saveProgress(p) {
    localStorage.setItem('mul99_progress', JSON.stringify(p));
  }

  let progress = loadProgress();

  /* -------------------- APP STATE -------------------- */
  const state = {
    isRandomAll: true,
    selectedTables: [], // when isRandomAll is false, stores subset of [2..9]
    difficulty: 'easy', // 'easy' | 'medium' | 'hard'
    questions: [],
    currentIndex: 0,
    correctCount: 0,
    streak: 0,
    maxStreak: 0,
    mistakes: [],
    typedInput: '',
    locked: false,
    autoNextTimer: null,
    activeChartTable: 2,
  };

  /* -------------------- DOM REFERENCES -------------------- */
  const el = {
    screens: {
      home: document.getElementById('screen-home'),
      game: document.getElementById('screen-game'),
      result: document.getElementById('screen-result'),
    },
    totalStars: document.getElementById('total-stars'),
    soundIcon: document.getElementById('sound-icon'),
    btnHomeLogo: document.getElementById('btn-home-logo'),
    btnOpenTable: document.getElementById('btn-open-table'),
    btnOpenStickers: document.getElementById('btn-open-stickers'),
    btnToggleSound: document.getElementById('btn-toggle-sound'),

    btnRandomAll: document.getElementById('btn-random-all'),
    tableButtons: document.querySelectorAll('.num-chip'),
    selectionSummary: document.getElementById('selection-summary'),
    diffCards: document.querySelectorAll('.diff-card'),
    btnStartGame: document.getElementById('btn-start-game'),

    btnExitGame: document.getElementById('btn-exit-game'),
    hudModeBadge: document.getElementById('hud-mode-badge'),
    hudQuestionCount: document.getElementById('hud-question-count'),
    progressFill: document.getElementById('progress-fill'),
    comboPill: document.getElementById('combo-pill'),
    comboCount: document.getElementById('combo-count'),
    gameMascot: document.getElementById('game-mascot'),
    gameMascotTalk: document.getElementById('game-mascot-talk'),
    btnHint: document.getElementById('btn-hint'),
    equationBox: document.getElementById('equation-box'),
    hintPanel: document.getElementById('hint-panel'),
    hintCaption: document.getElementById('hint-caption'),
    dotGroups: document.getElementById('dot-groups'),
    feedbackBanner: document.getElementById('feedback-banner'),
    feedbackText: document.getElementById('feedback-text'),
    btnNextQuestion: document.getElementById('btn-next-question'),
    choicesGrid: document.getElementById('choices-grid'),
    numpadArea: document.getElementById('numpad-area'),
    padKeys: document.querySelectorAll('.pad-key'),

    resultStars: document.getElementById('result-stars'),
    resultTitle: document.getElementById('result-title'),
    resultSubtitle: document.getElementById('result-subtitle'),
    resCorrect: document.getElementById('res-correct'),
    resStreak: document.getElementById('res-streak'),
    resEarned: document.getElementById('res-earned'),
    unlockBanner: document.getElementById('unlock-banner'),
    unlockIcon: document.getElementById('unlock-icon'),
    unlockName: document.getElementById('unlock-name'),
    mistakesBox: document.getElementById('mistakes-box'),
    mistakesList: document.getElementById('mistakes-list'),
    btnRetryMistakes: document.getElementById('btn-retry-mistakes'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    btnResultHome: document.getElementById('btn-result-home'),

    modalTable: document.getElementById('modal-table'),
    chartTabs: document.getElementById('chart-tabs'),
    chartList: document.getElementById('chart-list'),
    modalStickers: document.getElementById('modal-stickers'),
    stickersGrid: document.getElementById('stickers-grid'),
    confettiCanvas: document.getElementById('confetti-canvas'),
  };

  /* -------------------- HELPERS -------------------- */
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function showScreen(name) {
    clearTimeout(state.autoNextTimer);
    Object.entries(el.screens).forEach(([key, node]) => {
      node.classList.toggle('active', key === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderUI() {
    el.totalStars.textContent = String(progress.totalStars);
    el.soundIcon.textContent = sfx.muted ? '🔇' : '🔊';
  }

  /* -------------------- SETUP SCREEN LOGIC -------------------- */
  function updateTablePickerUI() {
    el.btnRandomAll.classList.toggle('selected', state.isRandomAll);
    el.tableButtons.forEach((btn) => {
      const num = Number(btn.dataset.table);
      const isSelected = !state.isRandomAll && state.selectedTables.includes(num);
      btn.classList.toggle('selected', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (state.isRandomAll) {
      el.selectionSummary.textContent = '目前選擇：🎲 完全隨機（2 到 9 全部）';
    } else {
      const sorted = state.selectedTables.slice().sort((a, b) => a - b);
      el.selectionSummary.textContent = `目前選擇：${sorted.join('、')} 的乘法`;
    }
  }

  function updateDifficultyUI() {
    el.diffCards.forEach((card) => {
      const active = card.dataset.diff === state.difficulty;
      card.classList.toggle('selected', active);
      card.setAttribute('aria-pressed', String(active));
    });
  }

  /* -------------------- QUESTION GENERATION -------------------- */
  function getActiveTables() {
    if (state.isRandomAll || state.selectedTables.length === 0) {
      return ALL_TABLES.slice();
    }
    return state.selectedTables.slice().sort((a, b) => a - b);
  }

  function generateDistractorsForProduct(a, b, count) {
    const answer = a * b;
    const candidates = new Set();

    // Pedagogically realistic nearby products
    const nearby = [
      a * Math.max(1, b - 1),
      a * Math.min(9, b + 1),
      Math.max(2, a - 1) * b,
      Math.min(9, a + 1) * b,
      answer + a,
      answer - a,
      answer + 2,
      answer - 2,
      answer + 1,
      answer - 1,
      answer + 10,
      answer - 10,
    ];

    shuffle(nearby).forEach((val) => {
      if (val > 0 && val !== answer && val <= 90) {
        candidates.add(val);
      }
    });

    while (candidates.size < count) {
      const fallback = Math.max(2, answer + Math.floor(Math.random() * 15) - 7);
      if (fallback !== answer) candidates.add(fallback);
    }

    return Array.from(candidates).slice(0, count);
  }

  function generateDistractorsForFactor(correctFactor, count) {
    const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => n !== correctFactor);
    // Prefer nearby numbers first so kids really think
    const nearby = pool.filter((n) => Math.abs(n - correctFactor) <= 2);
    const others = pool.filter((n) => Math.abs(n - correctFactor) > 2);
    const ordered = [...shuffle(nearby), ...shuffle(others)];
    return ordered.slice(0, count);
  }

  function buildQuestion(a, b, difficulty) {
    const product = a * b;

    if (difficulty === 'easy') {
      const distractors = generateDistractorsForProduct(a, b, 2);
      return {
        a,
        b,
        product,
        type: 'easy',
        missingSlot: 'product',
        answer: product,
        options: shuffle([product, ...distractors]),
      };
    }

    if (difficulty === 'medium') {
      // Missing Number Detective: hide either b or a (keep selected table visible most of the time, or alternate)
      const hideSecond = Math.random() < 0.7;
      const missingSlot = hideSecond ? 'b' : 'a';
      const answer = hideSecond ? b : a;
      const distractors = generateDistractorsForFactor(answer, 3);
      return {
        a,
        b,
        product,
        type: 'medium',
        missingSlot,
        answer,
        options: shuffle([answer, ...distractors]),
      };
    }

    // Hard: direct keyboard/numpad input
    return {
      a,
      b,
      product,
      type: 'hard',
      missingSlot: 'product',
      answer: product,
      options: [],
    };
  }

  function generateRoundQuestions(customPairs = null) {
    if (customPairs && customPairs.length > 0) {
      return shuffle(customPairs).map((p) => buildQuestion(p.a, p.b, state.difficulty));
    }

    const tables = getActiveTables();
    const allPairs = [];
    tables.forEach((a) => {
      for (let b = 1; b <= 9; b++) {
        allPairs.push({ a, b });
      }
    });

    const picked = [];
    let pool = shuffle(allPairs);
    while (picked.length < TOTAL_QUESTIONS) {
      if (pool.length === 0) {
        pool = shuffle(allPairs);
      }
      picked.push(pool.pop());
    }

    return picked.map((p) => buildQuestion(p.a, p.b, state.difficulty));
  }

  /* -------------------- GAMEPLAY FLOW -------------------- */
  function startGame(customMistakes = null) {
    sfx.click();
    state.questions = generateRoundQuestions(customMistakes);
    state.currentIndex = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.mistakes = [];
    state.typedInput = '';
    state.locked = false;

    const modeLabels = {
      easy: '🌱 簡單・三選一',
      medium: '🔍 中等・神秘空格',
      hard: '🚀 困難・自己作答',
    };
    el.hudModeBadge.textContent = modeLabels[state.difficulty];
    el.comboCount.textContent = '0';

    showScreen('game');
    renderCurrentQuestion();
  }

  function renderEquation(q, revealState = 'idle') {
    const makeNum = (val) => `<span class="eq-num">${val}</span>`;
    const makeOp = (op) => `<span class="eq-op">${op}</span>`;

    let blankContent = '❓';
    let blankClass = 'eq-blank';

    if (q.type === 'hard') {
      blankContent = state.typedInput === '' ? '?' : state.typedInput;
      if (state.typedInput !== '') blankClass += ' filled';
    }

    if (revealState === 'correct') {
      blankContent = String(q.answer);
      blankClass = 'eq-blank correct';
    } else if (revealState === 'wrong') {
      blankContent = String(q.answer);
      blankClass = 'eq-blank wrong';
    }

    const blankHtml = `<span class="${blankClass}" id="eq-blank">${blankContent}</span>`;

    if (q.missingSlot === 'a') {
      el.equationBox.innerHTML = `${blankHtml} ${makeOp('×')} ${makeNum(q.b)} ${makeOp('=')} ${makeNum(q.product)}`;
    } else if (q.missingSlot === 'b') {
      el.equationBox.innerHTML = `${makeNum(q.a)} ${makeOp('×')} ${blankHtml} ${makeOp('=')} ${makeNum(q.product)}`;
    } else {
      el.equationBox.innerHTML = `${makeNum(q.a)} ${makeOp('×')} ${makeNum(q.b)} ${makeOp('=')} ${blankHtml}`;
    }
  }

  function renderDotHint(q) {
    el.dotGroups.innerHTML = '';
    if (q.type === 'medium') {
      // Show total dots grouped by the known factor so kids can count groups or dots per group!
      if (q.missingSlot === 'b') {
        el.hintCaption.textContent = `總共有 ${q.product} 顆星星，分成 ${q.a} 組，數數看每組有幾顆？`;
      } else {
        el.hintCaption.textContent = `總共有 ${q.product} 顆星星，每組有 ${q.b} 顆，數數看共有幾組？`;
      }
    } else {
      el.hintCaption.textContent = `${q.a} × ${q.b} 就是「${q.a} 組」，每組有「${q.b} 顆」星星喔！`;
    }

    for (let g = 0; g < q.a; g++) {
      const groupDiv = document.createElement('div');
      groupDiv.className = 'dot-group';
      for (let d = 0; d < q.b; d++) {
        const dot = document.createElement('span');
        dot.className = 'dot';
        groupDiv.appendChild(dot);
      }
      el.dotGroups.appendChild(groupDiv);
    }
  }

  function renderCurrentQuestion() {
    clearTimeout(state.autoNextTimer);
    const q = state.questions[state.currentIndex];
    const total = state.questions.length;

    state.locked = false;
    state.typedInput = '';

    // HUD
    el.hudQuestionCount.textContent = `第 ${state.currentIndex + 1} / ${total} 題`;
    el.progressFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

    // Mascot prompt
    el.gameMascot.className = 'mini-mascot';
    el.gameMascot.textContent = '🐻';
    if (q.type === 'easy') {
      el.gameMascotTalk.textContent = '從下面 3 個答案裡，選出正確的數字吧！';
    } else if (q.type === 'medium') {
      el.gameMascotTalk.textContent = '偵探出動！找出藏在 ❓ 裡面的神秘數字！';
    } else {
      el.gameMascotTalk.textContent = '小神算加油！用數字鍵盤輸入你的答案吧！';
    }

    // Reset hint & feedback
    el.hintPanel.classList.add('hidden');
    renderDotHint(q);

    el.feedbackBanner.className = 'feedback-banner hidden';
    el.btnNextQuestion.classList.add('hidden');

    // Equation
    renderEquation(q, 'idle');

    // Controls
    if (q.type === 'easy' || q.type === 'medium') {
      el.numpadArea.classList.add('hidden');
      el.choicesGrid.classList.remove('hidden');
      el.choicesGrid.className = `choices-grid ${q.type === 'easy' ? 'cols-3' : 'cols-4'}`;
      el.choicesGrid.innerHTML = '';

      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.textContent = String(opt);
        btn.dataset.val = String(opt);
        btn.addEventListener('click', () => handleAnswer(opt, btn));
        el.choicesGrid.appendChild(btn);
      });
    } else {
      el.choicesGrid.classList.add('hidden');
      el.numpadArea.classList.remove('hidden');
      el.padKeys.forEach((k) => { k.disabled = false; });
    }
  }

  function handleAnswer(submittedValue, clickedButton = null) {
    if (state.locked) return;
    state.locked = true;

    const q = state.questions[state.currentIndex];
    const isCorrect = Number(submittedValue) === q.answer;

    // Disable choice buttons or numpad
    if (q.type === 'easy' || q.type === 'medium') {
      const allBtns = el.choicesGrid.querySelectorAll('.choice-btn');
      allBtns.forEach((btn) => {
        btn.disabled = true;
        if (Number(btn.dataset.val) === q.answer) {
          btn.classList.add('is-correct');
        }
      });
      if (!isCorrect && clickedButton) {
        clickedButton.classList.add('is-wrong');
      }
    } else {
      el.padKeys.forEach((k) => { k.disabled = true; });
    }

    if (isCorrect) {
      sfx.correct();
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;

      el.comboCount.textContent = String(state.streak);
      el.comboPill.classList.add('pop');
      setTimeout(() => el.comboPill.classList.remove('pop'), 240);

      el.gameMascot.textContent = '🥳';
      el.gameMascot.className = 'mini-mascot happy';
      el.gameMascotTalk.textContent = state.streak >= 3
        ? `哇！已經連對 ${state.streak} 題了！超強！🔥`
        : pickRandom(CHEER_MESSAGES);

      renderEquation(q, 'correct');

      el.feedbackBanner.className = 'feedback-banner correct';
      el.feedbackText.textContent = `✅ 答對了！${q.a} × ${q.b} = ${q.product}`;
      el.btnNextQuestion.classList.add('hidden');

      state.autoNextTimer = setTimeout(() => {
        advanceQuestion();
      }, 950);
    } else {
      sfx.wrong();
      state.streak = 0;
      el.comboCount.textContent = '0';

      // Record mistake once per pair
      const exists = state.mistakes.some((m) => m.a === q.a && m.b === q.b);
      if (!exists) state.mistakes.push({ a: q.a, b: q.b, product: q.product });

      el.gameMascot.textContent = '🤗';
      el.gameMascot.className = 'mini-mascot encourage';
      el.gameMascotTalk.textContent = pickRandom(ENCOURAGE_MESSAGES);

      renderEquation(q, 'wrong');

      // Show visual dot hint automatically on mistake to help kids learn
      el.hintPanel.classList.remove('hidden');

      el.feedbackBanner.className = 'feedback-banner wrong';
      el.feedbackText.textContent = `正確答案是 ${q.answer}喔！（${q.a} × ${q.b} = ${q.product}）`;
      el.btnNextQuestion.classList.remove('hidden');
    }
  }

  function advanceQuestion() {
    clearTimeout(state.autoNextTimer);
    if (state.currentIndex + 1 < state.questions.length) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      finishGame();
    }
  }

  /* -------------------- NUMPAD & KEYBOARD (HARD MODE) -------------------- */
  function handleNumpadKey(key) {
    if (state.locked) return;
    const q = state.questions[state.currentIndex];
    if (!q || q.type !== 'hard') return;

    if (key === 'clear') {
      sfx.click();
      state.typedInput = state.typedInput.slice(0, -1);
      renderEquation(q, 'idle');
      return;
    }

    if (key === 'submit') {
      if (state.typedInput === '') {
        el.gameMascotTalk.textContent = '先按數字輸入答案，再按「送出」喔！';
        return;
      }
      handleAnswer(Number(state.typedInput));
      return;
    }

    if (/^[0-9]$/.test(key)) {
      if (state.typedInput.length >= 2) return; // max 9*9 = 81 (2 digits)
      sfx.click();
      // Avoid leading zero like "05"
      if (state.typedInput === '0') {
        state.typedInput = key;
      } else {
        state.typedInput += key;
      }
      renderEquation(q, 'idle');
    }
  }

  /* -------------------- RESULT SCREEN & REWARDS -------------------- */
  function finishGame() {
    const total = state.questions.length;
    const ratio = state.correctCount / total;
    let earnedStars = 1;
    if (ratio === 1) earnedStars = 3;
    else if (ratio >= 0.7) earnedStars = 2;

    // Update persistent progress
    progress.totalStars += earnedStars;
    progress.gamesPlayed += 1;
    if (ratio === 1 && total >= TOTAL_QUESTIONS) {
      progress.perfectGames += 1;
    }
    if (!progress.clearedModes.includes(state.difficulty)) {
      progress.clearedModes.push(state.difficulty);
    }

    // Check for newly unlocked sticker
    let newlyUnlocked = null;
    STICKERS.forEach((st) => {
      if (!progress.unlockedStickers.includes(st.id) && st.check(progress)) {
        progress.unlockedStickers.push(st.id);
        if (!newlyUnlocked) newlyUnlocked = st;
      }
    });

    saveProgress(progress);
    updateHeaderUI();

    // Render Result UI
    showScreen('result');

    const starNodes = el.resultStars.querySelectorAll('.r-star');
    starNodes.forEach((node, idx) => {
      node.classList.remove('lit');
      if (idx < earnedStars) {
        setTimeout(() => node.classList.add('lit'), 180 + idx * 180);
      }
    });

    if (ratio === 1) {
      el.resultTitle.textContent = '滿分大勝利！太神啦！🎉';
      el.resultSubtitle.textContent = '每一題都答對，熊熊老師為你鼓掌！';
      sfx.fanfare();
      launchConfetti();
    } else if (ratio >= 0.7) {
      el.resultTitle.textContent = '表現超棒！過關囉！🌟';
      el.resultSubtitle.textContent = '你越來越熟悉九九乘法了，繼續保持！';
      sfx.fanfare();
      launchConfetti();
    } else {
      el.resultTitle.textContent = '挑戰完成！你很努力喔！💪';
      el.resultSubtitle.textContent = '看看下面的複習筆記，再試一次一定會更棒！';
      sfx.correct();
    }

    el.resCorrect.textContent = `${state.correctCount} / ${total}`;
    el.resStreak.textContent = `${state.maxStreak} 題`;
    el.resEarned.textContent = `+${earnedStars} ⭐`;

    if (newlyUnlocked) {
      el.unlockBanner.classList.remove('hidden');
      el.unlockIcon.textContent = newlyUnlocked.emoji;
      el.unlockName.textContent = newlyUnlocked.name;
    } else {
      el.unlockBanner.classList.add('hidden');
    }

    if (state.mistakes.length > 0) {
      el.mistakesBox.classList.remove('hidden');
      el.btnRetryMistakes.classList.remove('hidden');
      el.mistakesList.innerHTML = '';
      state.mistakes.forEach((m) => {
        const chip = document.createElement('div');
        chip.className = 'mistake-chip';
        chip.textContent = `${m.a} × ${m.b} = ${m.product}`;
        el.mistakesList.appendChild(chip);
      });
    } else {
      el.mistakesBox.classList.add('hidden');
      el.btnRetryMistakes.classList.add('hidden');
    }
  }

  /* -------------------- MODALS: MULTIPLICATION CHART & STICKERS -------------------- */
  function renderChartModal() {
    el.chartTabs.innerHTML = '';
    ALL_TABLES.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chart-tab ${t === state.activeChartTable ? 'active' : ''}`;
      btn.textContent = String(t);
      btn.addEventListener('click', () => {
        sfx.click();
        state.activeChartTable = t;
        renderChartModal();
      });
      el.chartTabs.appendChild(btn);
    });

    el.chartList.innerHTML = '';
    for (let b = 1; b <= 9; b++) {
      const row = document.createElement('div');
      row.className = 'chart-row';
      row.textContent = `${state.activeChartTable} × ${b} = ${state.activeChartTable * b}`;
      el.chartList.appendChild(row);
    }
  }

  function renderStickersModal() {
    el.stickersGrid.innerHTML = '';
    STICKERS.forEach((st) => {
      const unlocked = progress.unlockedStickers.includes(st.id);
      const item = document.createElement('div');
      item.className = `sticker-item ${unlocked ? 'unlocked' : ''}`;
      item.innerHTML = `
        <div class="sticker-emoji">${st.emoji}</div>
        <div class="sticker-name">${unlocked ? st.name : '？？？'}</div>
        <div class="sticker-req">${unlocked ? '✅ 已解鎖' : st.reqText}</div>
      `;
      el.stickersGrid.appendChild(item);
    });
  }

  function openModal(modalEl) {
    sfx.click();
    modalEl.classList.remove('hidden');
  }

  function closeModal(modalEl) {
    sfx.click();
    modalEl.classList.add('hidden');
  }

  /* -------------------- CONFETTI ANIMATION -------------------- */
  function launchConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#FF7A00', '#FBBF24', '#34D399', '#3B82F6', '#A78BFA', '#FB7185'];
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 7,
      h: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.16,
      color: pickRandom(colors),
    }));

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame += 1;
      if (frame < 120) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(step);
  }

  /* -------------------- EVENT LISTENERS -------------------- */
  function bindEvents() {
    el.btnHomeLogo.addEventListener('click', () => {
      sfx.click();
      showScreen('home');
    });

    el.btnToggleSound.addEventListener('click', () => {
      sfx.toggleMute();
      updateHeaderUI();
    });

    el.btnOpenTable.addEventListener('click', () => {
      renderChartModal();
      openModal(el.modalTable);
    });

    el.btnOpenStickers.addEventListener('click', () => {
      renderStickersModal();
      openModal(el.modalStickers);
    });

    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.close);
        if (target) closeModal(target);
      });
    });

    [el.modalTable, el.modalStickers].forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    // Random all toggle
    el.btnRandomAll.addEventListener('click', () => {
      sfx.click();
      state.isRandomAll = true;
      state.selectedTables = [];
      updateTablePickerUI();
    });

    // Individual 2~9 table chips (multi-select)
    el.tableButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.click();
        const num = Number(btn.dataset.table);
        if (state.isRandomAll) {
          state.isRandomAll = false;
          state.selectedTables = [num];
        } else {
          const idx = state.selectedTables.indexOf(num);
          if (idx >= 0) {
            state.selectedTables.splice(idx, 1);
            if (state.selectedTables.length === 0) {
              state.isRandomAll = true;
            }
          } else {
            state.selectedTables.push(num);
            if (state.selectedTables.length === ALL_TABLES.length) {
              state.isRandomAll = true;
              state.selectedTables = [];
            }
          }
        }
        updateTablePickerUI();
      });
    });

    // Difficulty cards
    el.diffCards.forEach((card) => {
      card.addEventListener('click', () => {
        sfx.click();
        state.difficulty = card.dataset.diff;
        updateDifficultyUI();
      });
    });

    // Start game
    el.btnStartGame.addEventListener('click', () => startGame());

    // Exit game
    el.btnExitGame.addEventListener('click', () => {
      sfx.click();
      showScreen('home');
    });

    // Hint toggle
    el.btnHint.addEventListener('click', () => {
      sfx.click();
      el.hintPanel.classList.toggle('hidden');
    });

    // Next question button (after wrong answer)
    el.btnNextQuestion.addEventListener('click', () => {
      sfx.click();
      advanceQuestion();
    });

    // Numpad clicks
    el.padKeys.forEach((btn) => {
      btn.addEventListener('click', () => handleNumpadKey(btn.dataset.key));
    });

    // Physical keyboard support for Hard mode & Next question
    document.addEventListener('keydown', (e) => {
      if (!el.screens.game.classList.contains('active')) return;
      if (!el.modalTable.classList.contains('hidden') || !el.modalStickers.classList.contains('hidden')) return;

      if (!el.btnNextQuestion.classList.contains('hidden') && e.key === 'Enter') {
        e.preventDefault();
        advanceQuestion();
        return;
      }

      if (state.difficulty === 'hard') {
        if (/^[0-9]$/.test(e.key)) {
          e.preventDefault();
          handleNumpadKey(e.key);
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          handleNumpadKey('clear');
        } else if (e.key === 'Enter') {
          e.preventDefault();
          handleNumpadKey('submit');
        }
      }
    });

    // Result actions
    el.btnPlayAgain.addEventListener('click', () => startGame());
    el.btnRetryMistakes.addEventListener('click', () => {
      if (state.mistakes.length > 0) {
        startGame(state.mistakes.slice());
      }
    });
    el.btnResultHome.addEventListener('click', () => {
      sfx.click();
      showScreen('home');
    });
  }

  /* -------------------- INIT -------------------- */
  function init() {
    updateHeaderUI();
    updateTablePickerUI();
    updateDifficultyUI();
    bindEvents();
  }

  init();
})();
