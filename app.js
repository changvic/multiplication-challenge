/* =========================================================
   九九乘法大挑戰 - Kid-Friendly Multiplication Game Engine
   ========================================================= */

(() => {
  'use strict';

  const TOTAL_QUESTIONS = 10;
  const ALL_TABLES = [2, 3, 4, 5, 6, 7, 8, 9];

  const TIER_LABELS = {
    common: '🌿 新手',
    uncommon: '🌊 探險',
    rare: '🌟 高手',
    epic: '🔮 史詩',
    legendary: '👑 傳說',
  };

  const STICKERS = [
    // ==================== 🌿 新手 (20張) ====================
    { id: 'bear', tier: 'common', emoji: '🐻', name: '探險小熊', reqText: '完成第 1 次挑戰', check: (p) => p.gamesPlayed >= 1 },
    { id: 'chick', tier: 'common', emoji: '🐥', name: '破殼小雞', reqText: '累積 5 顆星星', check: (p) => p.totalStars >= 5 },
    { id: 'frog', tier: 'common', emoji: '🐸', name: '彈跳青蛙', reqText: '打出第 1 顆彈珠', check: (p) => p.totalMarblesShot >= 1 },
    { id: 'strawberry', tier: 'common', emoji: '🍓', name: '甜心草莓', reqText: '累積 10 顆星星', check: (p) => p.totalStars >= 10 },
    { id: 'rabbit', tier: 'common', emoji: '🐰', name: '跳跳小兔', reqText: '完成 2 次挑戰', check: (p) => p.gamesPlayed >= 2 },
    { id: 'cat', tier: 'common', emoji: '🐱', name: '乖巧小貓', reqText: '累積 18 顆星星', check: (p) => p.totalStars >= 18 },
    { id: 'dog', tier: 'common', emoji: '🐶', name: '元氣小狗', reqText: '完成 3 次挑戰', check: (p) => p.gamesPlayed >= 3 },
    { id: 'icecream', tier: 'common', emoji: '🍦', name: '甜筒冰淇淋', reqText: '打過 5 顆彈珠', check: (p) => p.totalMarblesShot >= 5 },
    { id: 'duck', tier: 'common', emoji: '🦆', name: '呱呱小鴨', reqText: '累積 25 顆星星', check: (p) => p.totalStars >= 25 },
    { id: 'apple', tier: 'common', emoji: '🍎', name: '紅通通蘋果', reqText: '完成 4 次挑戰', check: (p) => p.gamesPlayed >= 4 },
    { id: 'owl', tier: 'common', emoji: '🦉', name: '智慧貓頭鷹', reqText: '完成中等難度', check: (p) => p.clearedModes.includes('medium') },
    { id: 'lion', tier: 'common', emoji: '🦁', name: '勇敢小獅子', reqText: '完成困難難度', check: (p) => p.clearedModes.includes('hard') },
    { id: 'koala', tier: 'common', emoji: '🐨', name: '微笑無尾熊', reqText: '簡單難度拿到滿分', check: (p) => (p.modeStats?.easy?.perfect || 0) >= 1 },
    { id: 'penguin', tier: 'common', emoji: '🐧', name: '企鵝偵探', reqText: '中等難度拿到滿分', check: (p) => (p.modeStats?.medium?.perfect || 0) >= 1 },
    { id: 'tiger', tier: 'common', emoji: '🐯', name: '神算小老虎', reqText: '困難難度拿到滿分', check: (p) => (p.modeStats?.hard?.perfect || 0) >= 1 },
    { id: 'donut', tier: 'common', emoji: '🍩', name: '糖霜甜甜圈', reqText: '累積 35 顆星星', check: (p) => p.totalStars >= 35 },
    { id: 'hamster', tier: 'common', emoji: '🐹', name: '彈珠倉鼠', reqText: '累積打過 12 顆彈珠', check: (p) => p.totalMarblesShot >= 12 },
    { id: 'pig', tier: 'common', emoji: '🐷', name: '粉紅小豬', reqText: '完成 5 次挑戰', check: (p) => p.gamesPlayed >= 5 },
    { id: 'banana', tier: 'common', emoji: '🍌', name: '活力香蕉', reqText: '彈珠累積贏得 15 顆星', check: (p) => p.totalPachinkoStars >= 15 },
    { id: 'fox', tier: 'common', emoji: '🦊', name: '機靈小狐狸', reqText: '累積 45 顆星星', check: (p) => p.totalStars >= 45 },

    // ==================== 🌊 探險 (20張) ====================
    { id: 'master2', tier: 'uncommon', emoji: '✌️', name: '2的乘法大師', reqText: '練「2」的乘法拿滿分', check: (p) => p.masteredTables.includes(2) },
    { id: 'master3', tier: 'uncommon', emoji: '🍀', name: '3的乘法大師', reqText: '練「3」的乘法拿滿分', check: (p) => p.masteredTables.includes(3) },
    { id: 'master4', tier: 'uncommon', emoji: '🦋', name: '4的乘法大師', reqText: '練「4」的乘法拿滿分', check: (p) => p.masteredTables.includes(4) },
    { id: 'master5', tier: 'uncommon', emoji: '🖐️', name: '5的乘法大師', reqText: '練「5」的乘法拿滿分', check: (p) => p.masteredTables.includes(5) },
    { id: 'monkey', tier: 'uncommon', emoji: '🐵', name: '調皮小猴', reqText: '完成 8 次挑戰', check: (p) => p.gamesPlayed >= 8 },
    { id: 'squirrel', tier: 'uncommon', emoji: '🐿️', name: '收集松鼠', reqText: '彈珠累積贏得 35 顆星', check: (p) => p.totalPachinkoStars >= 35 },
    { id: 'cupcake', tier: 'uncommon', emoji: '🧁', name: '派對杯子蛋糕', reqText: '累積 60 顆星星', check: (p) => p.totalStars >= 60 },
    { id: 'turtle', tier: 'uncommon', emoji: '🐢', name: '穩重小烏龜', reqText: '簡單難度完成 5 次', check: (p) => (p.modeStats?.easy?.played || 0) >= 5 },
    { id: 'hedgehog', tier: 'uncommon', emoji: '🦔', name: '可愛刺蝟', reqText: '中等難度完成 5 次', check: (p) => (p.modeStats?.medium?.played || 0) >= 5 },
    { id: 'otter', tier: 'uncommon', emoji: '🦦', name: '聰明水獺', reqText: '困難難度完成 5 次', check: (p) => (p.modeStats?.hard?.played || 0) >= 5 },
    { id: 'panda', tier: 'uncommon', emoji: '🐼', name: '竹林熊貓', reqText: '累積 80 顆星星', check: (p) => p.totalStars >= 80 },
    { id: 'pizza', tier: 'uncommon', emoji: '🍕', name: '起司披薩', reqText: '累積打過 25 顆彈珠', check: (p) => p.totalMarblesShot >= 25 },
    { id: 'dolphin', tier: 'uncommon', emoji: '🐬', name: '海洋海豚', reqText: '完成 12 次挑戰', check: (p) => p.gamesPlayed >= 12 },
    { id: 'watermelon', tier: 'uncommon', emoji: '🍉', name: '清涼西瓜', reqText: '累積 100 顆星星', check: (p) => p.totalStars >= 100 },
    { id: 'unicorn', tier: 'uncommon', emoji: '🦄', name: '彩虹獨角獸', reqText: '累積 3 次滿分', check: (p) => p.perfectGames >= 3 },
    { id: 'elephant', tier: 'uncommon', emoji: '🐘', name: '大力小象', reqText: '累積 125 顆星星', check: (p) => p.totalStars >= 125 },
    { id: 'lollipop', tier: 'uncommon', emoji: '🍭', name: '七彩棒棒糖', reqText: '單局彈珠贏得 15 顆星', check: (p) => p.bestPachinkoStars >= 15 },
    { id: 'sheep', tier: 'uncommon', emoji: '🐑', name: '軟綿小羊', reqText: '累積打過 40 顆彈珠', check: (p) => p.totalMarblesShot >= 40 },
    { id: 'dino', tier: 'uncommon', emoji: '🦖', name: '數學小恐龍', reqText: '累積 150 顆星星', check: (p) => p.totalStars >= 150 },
    { id: 'giraffe', tier: 'uncommon', emoji: '🦒', name: '高高長頸鹿', reqText: '完成 16 次挑戰', check: (p) => p.gamesPlayed >= 16 },

    // ==================== 🌟 高手 (20張) ====================
    { id: 'master6', tier: 'rare', emoji: '🎲', name: '6的乘法大師', reqText: '練「6」的乘法拿滿分', check: (p) => p.masteredTables.includes(6) },
    { id: 'master7', tier: 'rare', emoji: '🌈', name: '7的乘法大師', reqText: '練「7」的乘法拿滿分', check: (p) => p.masteredTables.includes(7) },
    { id: 'master8', tier: 'rare', emoji: '🐙', name: '8的乘法大師', reqText: '練「8」的乘法拿滿分', check: (p) => p.masteredTables.includes(8) },
    { id: 'master9', tier: 'rare', emoji: '🦊', name: '9的乘法大師', reqText: '練「9」的乘法拿滿分', check: (p) => p.masteredTables.includes(9) },
    { id: 'random_pro', tier: 'rare', emoji: '🎰', name: '完全隨機大師', reqText: '完全隨機模式拿到滿分', check: (p) => p.randomPerfect >= 1 },
    { id: 'pancake', tier: 'rare', emoji: '🥞', name: '蜂蜜鬆餅', reqText: '彈珠累積贏得 80 顆星', check: (p) => p.totalPachinkoStars >= 80 },
    { id: 'octopus', tier: 'rare', emoji: '🦑', name: '深海烏賊', reqText: '單局彈珠贏得 22 顆星', check: (p) => p.bestPachinkoStars >= 22 },
    { id: 'hippo', tier: 'rare', emoji: '🦛', name: '微笑河馬', reqText: '累積 190 顆星星', check: (p) => p.totalStars >= 190 },
    { id: 'bee', tier: 'rare', emoji: '🐝', name: '勤勞小蜜蜂', reqText: '完成 22 次挑戰', check: (p) => p.gamesPlayed >= 22 },
    { id: 'boba', tier: 'rare', emoji: '🧋', name: '珍珠奶茶', reqText: '累積打過 60 顆彈珠', check: (p) => p.totalMarblesShot >= 60 },
    { id: 'whale', tier: 'rare', emoji: '🐳', name: '噴水小鯨魚', reqText: '累積 8 次滿分', check: (p) => p.perfectGames >= 8 },
    { id: 'butterfly', tier: 'rare', emoji: '🌸', name: '櫻花精靈', reqText: '累積 240 顆星星', check: (p) => p.totalStars >= 240 },
    { id: 'rainbow', tier: 'rare', emoji: '🌠', name: '許願流星', reqText: '彈珠累積贏得 140 顆星', check: (p) => p.totalPachinkoStars >= 140 },
    { id: 'deer', tier: 'rare', emoji: '🦌', name: '森林小鹿', reqText: '簡單難度完成 15 次', check: (p) => (p.modeStats?.easy?.played || 0) >= 15 },
    { id: 'raccoon', tier: 'rare', emoji: '🦝', name: '機智浣熊', reqText: '中等難度完成 15 次', check: (p) => (p.modeStats?.medium?.played || 0) >= 15 },
    { id: 'wolf', tier: 'rare', emoji: '🐺', name: '銀月小狼', reqText: '困難難度完成 12 次', check: (p) => (p.modeStats?.hard?.played || 0) >= 12 },
    { id: 'burger', tier: 'rare', emoji: '🍔', name: '超級漢堡', reqText: '累積 300 顆星星', check: (p) => p.totalStars >= 300 },
    { id: 'fries', tier: 'rare', emoji: '🍟', name: '金黃薯條', reqText: '累積打過 90 顆彈珠', check: (p) => p.totalMarblesShot >= 90 },
    { id: 'flamingo', tier: 'rare', emoji: '🦩', name: '粉紅紅鶴', reqText: '完成 30 次挑戰', check: (p) => p.gamesPlayed >= 30 },
    { id: 'rocket', tier: 'rare', emoji: '🚀', name: '星際火箭', reqText: '累積 380 顆星星', check: (p) => p.totalStars >= 380 },

    // ==================== 🔮 史詩 (20張) ====================
    { id: 'ufo', tier: 'epic', emoji: '🛸', name: '神秘飛碟', reqText: '完成 40 次挑戰', check: (p) => p.gamesPlayed >= 40 },
    { id: 'astronaut', tier: 'epic', emoji: '🧑‍🚀', name: '小小太空人', reqText: '累積打過 130 顆彈珠', check: (p) => p.totalMarblesShot >= 130 },
    { id: 'moon', tier: 'epic', emoji: '🌙', name: '月亮仙子', reqText: '累積 480 顆星星', check: (p) => p.totalStars >= 480 },
    { id: 'sun', tier: 'epic', emoji: '☀️', name: '光芒太陽', reqText: '累積 15 次滿分', check: (p) => p.perfectGames >= 15 },
    { id: 'magicstar', tier: 'epic', emoji: '🌟', name: '魔法大星星', reqText: '彈珠累積贏得 250 顆星', check: (p) => p.totalPachinkoStars >= 250 },
    { id: 'shark', tier: 'epic', emoji: '🦈', name: '海洋大白鯊', reqText: '單局彈珠贏得 30 顆星', check: (p) => p.bestPachinkoStars >= 30 },
    { id: 'eagle', tier: 'epic', emoji: '🦅', name: '天空老鷹', reqText: '困難難度滿分 5 次', check: (p) => (p.modeStats?.hard?.perfect || 0) >= 5 },
    { id: 'peacock', tier: 'epic', emoji: '🦚', name: '華麗孔雀', reqText: '中等難度滿分 10 次', check: (p) => (p.modeStats?.medium?.perfect || 0) >= 10 },
    { id: 'sushi', tier: 'epic', emoji: '🍣', name: '豪華壽司', reqText: '累積 600 顆星星', check: (p) => p.totalStars >= 600 },
    { id: 'ramen', tier: 'epic', emoji: '🍜', name: '元氣拉麵', reqText: '完成 55 次挑戰', check: (p) => p.gamesPlayed >= 55 },
    { id: 'cake', tier: 'epic', emoji: '🎂', name: '慶典大蛋糕', reqText: '累積 25 次滿分', check: (p) => p.perfectGames >= 25 },
    { id: 'robot', tier: 'epic', emoji: '🤖', name: '計算機器人', reqText: '完全隨機滿分 5 次', check: (p) => p.randomPerfect >= 5 },
    { id: 'mermaid', tier: 'epic', emoji: '🧜‍♀️', name: '人魚公主', reqText: '累積 750 顆星星', check: (p) => p.totalStars >= 750 },
    { id: 'wizard', tier: 'epic', emoji: '🧙', name: '數學大法師', reqText: '累積打過 180 顆彈珠', check: (p) => p.totalMarblesShot >= 180 },
    { id: 'comet', tier: 'epic', emoji: '☄️', name: '火焰彗星', reqText: '彈珠累積贏得 420 顆星', check: (p) => p.totalPachinkoStars >= 420 },
    { id: 'trex', tier: 'epic', emoji: '🦕', name: '長頸腕龍', reqText: '完成 70 次挑戰', check: (p) => p.gamesPlayed >= 70 },
    { id: 'castle', tier: 'epic', emoji: '🏰', name: '夢幻城堡', reqText: '累積 900 顆星星', check: (p) => p.totalStars >= 900 },
    { id: 'carousel', tier: 'epic', emoji: '🎠', name: '旋轉木馬', reqText: '單局彈珠贏得 40 顆星', check: (p) => p.bestPachinkoStars >= 40 },
    { id: 'ferris', tier: 'epic', emoji: '🎡', name: '星光摩天輪', reqText: '累積打過 240 顆彈珠', check: (p) => p.totalMarblesShot >= 240 },
    { id: 'treasure', tier: 'epic', emoji: '💎', name: '鑽石寶藏', reqText: '累積 1100 顆星星', check: (p) => p.totalStars >= 1100 },

    // ==================== 👑 傳說 (20張) ====================
    { id: 'all_tables', tier: 'legendary', emoji: '📜', name: '九九全制霸卷軸', reqText: '2～9 乘法全部拿過滿分', check: (p) => ALL_TABLES.every((t) => p.masteredTables.includes(t)) },
    { id: 'trophy', tier: 'legendary', emoji: '🏆', name: '超級獎盃', reqText: '完成 90 次挑戰', check: (p) => p.gamesPlayed >= 90 },
    { id: 'dragon', tier: 'legendary', emoji: '🐉', name: '傳說神龍', reqText: '累積 40 次滿分', check: (p) => p.perfectGames >= 40 },
    { id: 'phoenix', tier: 'legendary', emoji: '🔥', name: '不死鳳凰', reqText: '困難難度滿分 15 次', check: (p) => (p.modeStats?.hard?.perfect || 0) >= 15 },
    { id: 'saturn', tier: 'legendary', emoji: '🪐', name: '土星光環', reqText: '累積 1350 顆星星', check: (p) => p.totalStars >= 1350 },
    { id: 'galaxy', tier: 'legendary', emoji: '🌌', name: '銀河守護者', reqText: '彈珠累積贏得 700 顆星', check: (p) => p.totalPachinkoStars >= 700 },
    { id: 'circus', tier: 'legendary', emoji: '🎪', name: '夜市彈珠大王', reqText: '累積打過 320 顆彈珠', check: (p) => p.totalMarblesShot >= 320 },
    { id: 'medal', tier: 'legendary', emoji: '🏅', name: '百場榮譽勳章', reqText: '完成 110 次挑戰', check: (p) => p.gamesPlayed >= 110 },
    { id: 'genie', tier: 'legendary', emoji: '🧞', name: '神燈精靈', reqText: '完全隨機滿分 15 次', check: (p) => p.randomPerfect >= 15 },
    { id: 'crystal', tier: 'legendary', emoji: '🔮', name: '預言水晶球', reqText: '累積 1650 顆星星', check: (p) => p.totalStars >= 1650 },
    { id: 'superhero', tier: 'legendary', emoji: '🦸', name: '數學超人', reqText: '累積 60 次滿分', check: (p) => p.perfectGames >= 60 },
    { id: 'golden_egg', tier: 'legendary', emoji: '🥚', name: '黃金奇蹟蛋', reqText: '單局彈珠贏得 55 顆星', check: (p) => p.bestPachinkoStars >= 55 },
    { id: 'lightning', tier: 'legendary', emoji: '⚡', name: '閃電神算手', reqText: '困難難度滿分 30 次', check: (p) => (p.modeStats?.hard?.perfect || 0) >= 30 },
    { id: 'aurora', tier: 'legendary', emoji: '🎇', name: '極光煙火', reqText: '累積 2000 顆星星', check: (p) => p.totalStars >= 2000 },
    { id: 'pachinko_god', tier: 'legendary', emoji: '🎯', name: '百發百中彈珠神', reqText: '累積打過 450 顆彈珠', check: (p) => p.totalMarblesShot >= 450 },
    { id: 'million_star', tier: 'legendary', emoji: '💫', name: '千星彈珠傳奇', reqText: '彈珠累積贏得 1200 顆星', check: (p) => p.totalPachinkoStars >= 1200 },
    { id: 'grandmaster', tier: 'legendary', emoji: '🎓', name: '小小數學博士', reqText: '完成 160 次挑戰', check: (p) => p.gamesPlayed >= 160 },
    { id: 'century_perfect', tier: 'legendary', emoji: '💯', name: '百次滿分王者', reqText: '累積 100 次滿分', check: (p) => p.perfectGames >= 100 },
    { id: 'cosmos', tier: 'legendary', emoji: '🌍', name: '宇宙探險家', reqText: '累積 2800 顆星星', check: (p) => p.totalStars >= 2800 },
    { id: 'crown', tier: 'legendary', emoji: '👑', name: '終極九九乘法王', reqText: '累積 3500 顆星星', check: (p) => p.totalStars >= 3500 },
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

    launch() {
      this.tone(240, 0.08, 'triangle', 0.14, 0);
      this.tone(420, 0.12, 'triangle', 0.14, 0.05);
      this.tone(680, 0.14, 'sine', 0.12, 0.1);
    }

    pegHit(pitchIdx = 0) {
      const scale = [587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
      const freq = scale[pitchIdx % scale.length];
      this.tone(freq, 0.075, 'sine', 0.085, 0);
    }

    jackpot() {
      const notes = [659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, idx) => {
        this.tone(n, idx === 3 ? 0.36 : 0.11, 'triangle', 0.16, idx * 0.08);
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

  /* -------------------- PERSISTENT MULTI-PROFILE PROGRESS -------------------- */
  const PROFILES_STORAGE_KEY = 'mul99_profiles_v1';

  function defaultModeStat() {
    return { played: 0, bestScore: 0, bestStreak: 0, perfect: 0 };
  }

  function createEmptyProgress() {
    return {
      totalStars: 0,
      gamesPlayed: 0,
      perfectGames: 0,
      clearedModes: [],
      unlockedStickers: [],
      totalMarblesShot: 0,
      totalPachinkoStars: 0,
      bestPachinkoStars: 0,
      savedMarbles: [],
      masteredTables: [],
      randomPerfect: 0,
      modeStats: {
        easy: defaultModeStat(),
        medium: defaultModeStat(),
        hard: defaultModeStat(),
      },
      history: [],
    };
  }

  function normalizeProgress(raw = {}) {
    const ms = raw.modeStats || {};
    return {
      totalStars: Number(raw.totalStars) || 0,
      gamesPlayed: Number(raw.gamesPlayed) || 0,
      perfectGames: Number(raw.perfectGames) || 0,
      clearedModes: Array.isArray(raw.clearedModes) ? raw.clearedModes : [],
      unlockedStickers: Array.isArray(raw.unlockedStickers) ? raw.unlockedStickers : [],
      totalMarblesShot: Number(raw.totalMarblesShot) || 0,
      totalPachinkoStars: Number(raw.totalPachinkoStars) || 0,
      bestPachinkoStars: Number(raw.bestPachinkoStars) || 0,
      savedMarbles: Array.isArray(raw.savedMarbles) ? raw.savedMarbles : [],
      masteredTables: Array.isArray(raw.masteredTables) ? raw.masteredTables : [],
      randomPerfect: Number(raw.randomPerfect) || 0,
      modeStats: {
        easy: { ...defaultModeStat(), ...(ms.easy || {}) },
        medium: { ...defaultModeStat(), ...(ms.medium || {}) },
        hard: { ...defaultModeStat(), ...(ms.hard || {}) },
      },
      history: Array.isArray(raw.history) ? raw.history : [],
    };
  }

  function loadProfilesStore() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROFILES_STORAGE_KEY) || 'null');
      if (saved && Array.isArray(saved.profiles) && saved.profiles.length > 0) {
        saved.profiles = saved.profiles.map((prof) => ({
          id: String(prof.id || `p_${Date.now()}`),
          name: String(prof.name || '小冒險家'),
          avatar: String(prof.avatar || '🐻'),
          progress: normalizeProgress(prof.progress),
        }));
        if (!saved.profiles.some((p) => p.id === saved.activeId)) {
          saved.activeId = saved.profiles[0].id;
        }
        return saved;
      }
    } catch {
      // Fallback to migration/default below
    }

    // Migrate legacy single-user progress if present
    let legacyProgress = createEmptyProgress();
    try {
      const legacyRaw = JSON.parse(localStorage.getItem('mul99_progress') || 'null');
      if (legacyRaw) legacyProgress = normalizeProgress(legacyRaw);
    } catch {
      // ignore
    }

    const store = {
      activeId: 'p_default',
      profiles: [
        {
          id: 'p_default',
          name: '小冒險家',
          avatar: '🐻',
          progress: legacyProgress,
        },
      ],
    };
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(store));
    return store;
  }

  let profilesStore = loadProfilesStore();

  function getActiveProfile() {
    return profilesStore.profiles.find((p) => p.id === profilesStore.activeId) || profilesStore.profiles[0];
  }

  let progress = getActiveProfile().progress;

  function saveProfilesStore() {
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profilesStore));
  }

  function saveProgress() {
    const active = getActiveProfile();
    active.progress = progress;
    saveProfilesStore();
  }

  function switchProfile(profileId) {
    const target = profilesStore.profiles.find((p) => p.id === profileId);
    if (!target) return;
    profilesStore.activeId = target.id;
    progress = target.progress;
    state.lastHistoryId = null;
    saveProfilesStore();
    updateHeaderUI();
    showScreen('home');
  }

  function resetProfileProgress(profileId) {
    const target = profilesStore.profiles.find((p) => p.id === profileId);
    if (!target) return;
    target.progress = createEmptyProgress(); // Clears stars, unlockedStickers, marbles, modeStats, and history
    localStorage.removeItem('mul99_progress');
    if (target.id === profilesStore.activeId) {
      progress = target.progress;
      state.lastHistoryId = null;
    }
    saveProfilesStore();
    updateHeaderUI();
    renderStickersModal();
  }

  function formatNowShort() {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${mm}/${dd} ${hh}:${min}`;
  }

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
    pachinkoMarbles: 0,
    pachinkoHasRainbow: false,
    pachinkoPlayed: false,
    lastHistoryId: null,
    selectedNewAvatar: '🐻',
    activeStickerTier: 'all',
  };

  /* -------------------- DOM REFERENCES -------------------- */
  const el = {
    screens: {
      home: document.getElementById('screen-home'),
      game: document.getElementById('screen-game'),
      result: document.getElementById('screen-result'),
      pachinko: document.getElementById('screen-pachinko'),
    },
    totalStars: document.getElementById('total-stars'),
    btnOpenPachinko: document.getElementById('btn-open-pachinko'),
    totalMarblesBadge: document.getElementById('total-marbles-badge'),
    soundIcon: document.getElementById('sound-icon'),
    btnHomeLogo: document.getElementById('btn-home-logo'),
    btnOpenProfiles: document.getElementById('btn-open-profiles'),
    activePlayerAvatar: document.getElementById('active-player-avatar'),
    activePlayerName: document.getElementById('active-player-name'),
    homeGreeting: document.getElementById('home-greeting'),
    btnOpenTable: document.getElementById('btn-open-table'),
    btnOpenRecords: document.getElementById('btn-open-records'),
    btnOpenStickers: document.getElementById('btn-open-stickers'),
    btnToggleSound: document.getElementById('btn-toggle-sound'),

    savedMarblesBanner: document.getElementById('saved-marbles-banner'),
    savedMarblesLabel: document.getElementById('saved-marbles-label'),
    btnHomePachinko: document.getElementById('btn-home-pachinko'),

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
    btnGoPachinko: document.getElementById('btn-go-pachinko'),
    btnPachinkoLabel: document.getElementById('btn-pachinko-label'),
    btnRetryMistakes: document.getElementById('btn-retry-mistakes'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    btnResultHome: document.getElementById('btn-result-home'),

    btnPachinkoBack: document.getElementById('btn-pachinko-back'),
    pachinkoWonStars: document.getElementById('pachinko-won-stars'),
    pachinkoMarblesLeft: document.getElementById('pachinko-marbles-left'),
    pachinkoStatusText: document.getElementById('pachinko-status-text'),
    pachinkoCanvas: document.getElementById('pachinko-canvas'),
    pachinkoControls: document.getElementById('pachinko-controls'),
    powerFill: document.getElementById('power-fill'),
    btnLaunchMarble: document.getElementById('btn-launch-marble'),
    pachinkoUnlockBanner: document.getElementById('pachinko-unlock-banner'),
    pachinkoUnlockIcon: document.getElementById('pachinko-unlock-icon'),
    pachinkoUnlockName: document.getElementById('pachinko-unlock-name'),
    pachinkoDoneActions: document.getElementById('pachinko-done-actions'),
    pachinkoSummary: document.getElementById('pachinko-summary'),
    btnPachinkoAgain: document.getElementById('btn-pachinko-again'),
    btnPachinkoHome: document.getElementById('btn-pachinko-home'),

    modalTable: document.getElementById('modal-table'),
    chartTabs: document.getElementById('chart-tabs'),
    chartList: document.getElementById('chart-list'),
    modalStickers: document.getElementById('modal-stickers'),
    modalStickersTitle: document.getElementById('modal-stickers-title'),
    stickersProgressText: document.getElementById('stickers-progress-text'),
    stickerTabs: document.querySelectorAll('.sticker-tab'),
    stickersGrid: document.getElementById('stickers-grid'),
    modalRecords: document.getElementById('modal-records'),
    modalRecordsTitle: document.getElementById('modal-records-title'),
    recordsOverview: document.getElementById('records-overview'),
    modeRecordsGrid: document.getElementById('mode-records-grid'),
    historyList: document.getElementById('history-list'),
    btnResetRecords: document.getElementById('btn-reset-records'),
    modalProfiles: document.getElementById('modal-profiles'),
    profilesList: document.getElementById('profiles-list'),
    avatarOpts: document.querySelectorAll('.avatar-opt'),
    inputPlayerName: document.getElementById('input-player-name'),
    btnAddProfile: document.getElementById('btn-add-profile'),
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
    if (name !== 'pachinko' && pachinko) {
      pachinko.stop();
    }
    Object.entries(el.screens).forEach(([key, node]) => {
      node.classList.toggle('active', key === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderUI() {
    const active = getActiveProfile();
    el.activePlayerAvatar.textContent = active.avatar;
    el.activePlayerName.textContent = active.name;
    el.homeGreeting.textContent = `嗨！${active.name}！選好要挑戰的數字和難度，我們一起收集星星吧！✨`;
    el.totalStars.textContent = String(progress.totalStars);
    el.soundIcon.textContent = sfx.muted ? '🔇' : '🔊';

    // Update top bar marble badge & Home saved marbles bank banner
    const savedCount = progress.savedMarbles.length;
    el.totalMarblesBadge.textContent = String(savedCount);
    el.btnOpenPachinko.classList.toggle('has-marbles', savedCount > 0);
    if (savedCount > 0) {
      el.savedMarblesBanner.classList.remove('hidden');
      const rainbowCount = progress.savedMarbles.filter((m) => m.rainbow).length;
      el.savedMarblesLabel.textContent = rainbowCount > 0
        ? `你還有 ${savedCount} 顆彈珠可以打！（含 ${rainbowCount} 顆🌈彩虹珠）`
        : `你還有 ${savedCount} 顆彈珠還沒打喔！`;
    } else {
      el.savedMarblesBanner.classList.add('hidden');
    }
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

  /* -------------------- DIFFICULTY REWARD PLANNER -------------------- */
  function computeMarbleReward(difficulty, correctCount, total) {
    const ratio = total > 0 ? correctCount / total : 0;
    // Guaranteed minimum: 2 marbles across all difficulties
    let count = 2;
    let rainbowCount = 0;
    let boosted = false;

    if (difficulty === 'easy') {
      if (ratio === 1) count = 4;
      else if (ratio >= 0.7) count = 3;
      else count = 2;
    } else if (difficulty === 'medium') {
      if (ratio === 1) {
        count = 5;
        rainbowCount = 1;
      } else if (ratio >= 0.7) {
        count = 4;
      } else {
        count = 2;
      }
    } else {
      // hard
      if (ratio === 1) {
        count = 7;
        rainbowCount = 2;
        boosted = true; // Upgrades outer jackpot slots to +8⭐
      } else if (ratio >= 0.7) {
        count = 5;
        rainbowCount = 1;
      } else {
        count = 2;
      }
    }

    const marbles = [];
    const normalCount = Math.max(0, count - rainbowCount);
    for (let i = 0; i < normalCount; i++) {
      marbles.push({ rainbow: false, boosted });
    }
    for (let i = 0; i < rainbowCount; i++) {
      marbles.push({ rainbow: true, boosted });
    }
    return { count, rainbowCount, boosted, marbles };
  }

  /* -------------------- RESULT SCREEN & REWARDS -------------------- */
  function finishGame() {
    const total = state.questions.length;
    const ratio = state.correctCount / total;
    let earnedStars = 1;
    if (ratio === 1) earnedStars = 3;
    else if (ratio >= 0.7) earnedStars = 2;

    // Compute difficulty-based marble reward (min 2 guaranteed)
    const reward = computeMarbleReward(state.difficulty, state.correctCount, total);

    // Update persistent progress & mode stats
    progress.totalStars += earnedStars;
    progress.gamesPlayed += 1;
    if (ratio === 1 && total >= TOTAL_QUESTIONS) {
      progress.perfectGames += 1;
      if (state.isRandomAll) {
        progress.randomPerfect += 1;
      } else if (state.selectedTables.length <= 2) {
        state.selectedTables.forEach((t) => {
          if (!progress.masteredTables.includes(t)) {
            progress.masteredTables.push(t);
          }
        });
      }
    }
    if (!progress.clearedModes.includes(state.difficulty)) {
      progress.clearedModes.push(state.difficulty);
    }

    const ms = progress.modeStats[state.difficulty] || defaultModeStat();
    ms.played += 1;
    if (state.correctCount > ms.bestScore) ms.bestScore = state.correctCount;
    if (state.maxStreak > ms.bestStreak) ms.bestStreak = state.maxStreak;
    if (ratio === 1) ms.perfect += 1;
    progress.modeStats[state.difficulty] = ms;

    // Deposit earned marbles into persistent marble bank (no cap!)
    progress.savedMarbles = progress.savedMarbles.concat(reward.marbles);

    // Append to recent history (keep latest 15)
    const historyId = Date.now();
    state.lastHistoryId = historyId;
    const tablesText = state.isRandomAll
      ? '完全隨機'
      : `${state.selectedTables.slice().sort((a, b) => a - b).join('、')} 的乘法`;
    progress.history.unshift({
      id: historyId,
      time: formatNowShort(),
      difficulty: state.difficulty,
      tablesText,
      correct: state.correctCount,
      total,
      quizStars: earnedStars,
      marblesEarned: reward.count,
      pachinkoStars: 0,
    });
    if (progress.history.length > 15) {
      progress.history = progress.history.slice(0, 15);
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

    // Prepare Pachinko Bonus Game button label
    state.pachinkoPlayed = false;
    state.pachinkoMarbles = reward.count;
    state.pachinkoHasRainbow = reward.rainbowCount > 0;

    let bonusDesc = `送 ${reward.count} 顆彈珠`;
    if (reward.boosted) {
      bonusDesc = `送 ${reward.count} 顆（含 ${reward.rainbowCount} 顆🌈＋大獎+8⭐）`;
    } else if (reward.rainbowCount > 0) {
      bonusDesc = `送 ${reward.count} 顆（含 ${reward.rainbowCount} 顆🌈雙倍珠）`;
    }
    el.btnPachinkoLabel.textContent = `去玩打彈珠！（${bonusDesc}）`;
    el.btnGoPachinko.classList.remove('hidden');
  }

  /* -------------------- PACHINKO BONUS MINI-GAME -------------------- */
  class PachinkoGame {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.W = 380;
      this.H = 540;
      this.LEFT = 16;
      this.RIGHT_PLAY = 326;
      this.DIVIDER_X = 330;
      this.RIGHT_OUTER = 364;
      this.ARCH_CX = 190;
      this.ARCH_CY = 126;
      this.ARCH_RX = 174;
      this.ARCH_RY = 108;
      this.LANE_X = 347;
      this.PLUNGER_BASE_Y = 486;
      this.BALL_R = 9.5;
      this.SLOT_TOP = 450;
      this.SLOT_BOTTOM = 524;

      // Randomized 6-slot rewards generated every time the pachinko board opens
      // (strictly at most 2 extra-marble slots, 1 marble per slot)
      this.slots = this.generateRandomSlots();

      this.pegs = this.buildPegs();
      this.bumpers = [
        { x: 118, y: 205, r: 16, glow: 0 },
        { x: 224, y: 205, r: 16, glow: 0 },
      ];
      this.bgStars = Array.from({ length: 26 }, () => ({
        x: 24 + Math.random() * 332,
        y: 34 + Math.random() * 420,
        r: 1 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
      }));

      this.queue = [];
      this.activeBall = null;
      this.floatingTexts = [];
      this.wonStars = 0;
      this.charging = false;
      this.chargeDir = 1;
      this.power = 0;
      this.running = false;
      this.rafId = null;
      this.lastPegSoundAt = 0;
      this.pegSoundIdx = 0;
      this.newSticker = null;
    }

    buildPegs() {
      const pegs = [];
      const rows = [
        { y: 150, count: 6, pad: 44 },
        { y: 194, count: 5, pad: 58 },
        { y: 248, count: 7, pad: 36 },
        { y: 294, count: 6, pad: 48 },
        { y: 340, count: 7, pad: 36 },
        { y: 386, count: 6, pad: 48 },
        { y: 424, count: 7, pad: 38 },
      ];
      rows.forEach((row) => {
        const span = this.RIGHT_PLAY - this.LEFT - row.pad * 2;
        for (let i = 0; i < row.count; i++) {
          const x = this.LEFT + row.pad + (span * i) / (row.count - 1);
          // Skip pegs too close to the 2 star bumpers
          if (Math.hypot(x - 118, row.y - 205) < 30 || Math.hypot(x - 224, row.y - 205) < 30) {
            continue;
          }
          pegs.push({ x, y: row.y, r: 5.2, glow: 0 });
        }
      });
      return pegs;
    }

    resizeHiDPI() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = this.W * dpr;
      this.canvas.height = this.H * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    generateRandomSlots() {
      // Choose 1 or 2 extra-marble slots randomly (strictly max 2 slots, 1 marble each)
      const marbleSlotCount = Math.random() < 0.65 ? 2 : 1;
      const starSlotCount = 6 - marbleSlotCount;

      const colorForStars = (s) => {
        if (s >= 6) return '#EC4899';
        if (s >= 5) return '#F43F5E';
        if (s === 4) return '#8B5CF6';
        if (s === 3) return '#F59E0B';
        if (s === 2) return '#3B82F6';
        return '#10B981';
      };

      const built = [];
      for (let i = 0; i < marbleSlotCount; i++) {
        built.push({
          baseStars: 0,
          stars: 0,
          extraMarbles: 1,
          isJackpot: false,
          label: '+1🎯',
          color: '#06B6D4',
        });
      }

      // Always include 1 big jackpot star slot (+5 or +6) so every board feels exciting
      const jackpotBase = pickRandom([5, 5, 6]);
      built.push({
        baseStars: jackpotBase,
        stars: jackpotBase,
        extraMarbles: 0,
        isJackpot: true,
        label: `+${jackpotBase}⭐`,
        color: colorForStars(jackpotBase),
      });

      // Fill remaining star slots with varied random star values
      const starPool = [1, 1, 2, 2, 3, 3, 4, 5];
      for (let i = 1; i < starSlotCount; i++) {
        const val = pickRandom(starPool);
        built.push({
          baseStars: val,
          stars: val,
          extraMarbles: 0,
          isJackpot: val >= 5,
          label: `+${val}⭐`,
          color: colorForStars(val),
        });
      }

      return shuffle(built);
    }

    startFromBank() {
      this.stop();
      this.resizeHiDPI();
      // Fresh random rewards every time the pachinko board is opened!
      this.slots = this.generateRandomSlots();
      this.queue = progress.savedMarbles.slice();
      this.wonStars = 0;
      this.floatingTexts = [];
      this.charging = false;
      this.power = 0;
      this.chargeDir = 1;
      this.newSticker = null;

      el.pachinkoWonStars.textContent = '0';
      el.pachinkoUnlockBanner.classList.add('hidden');
      el.powerFill.style.width = '0%';

      if (this.queue.length === 0) {
        this.activeBall = null;
        this.applySlotBoost(false);
        this.renderMarbleDots();
        el.pachinkoControls.classList.add('hidden');
        el.pachinkoDoneActions.classList.remove('hidden');
        el.pachinkoStatusText.textContent = '目前還沒有彈珠喔！';
        el.pachinkoSummary.textContent = '🎯 完成任何一場九九乘法挑戰（保底送 2 顆彈珠），就能隨時來打彈珠囉！';
      } else {
        el.pachinkoDoneActions.classList.add('hidden');
        el.pachinkoControls.classList.remove('hidden');
        el.btnLaunchMarble.disabled = false;
        this.loadNextMarble();
      }

      this.running = true;
      this.loop();
    }

    applySlotBoost(isBoosted) {
      this.slots.forEach((slot) => {
        if (slot.extraMarbles > 0) return;
        if (slot.isJackpot) {
          const val = isBoosted ? slot.baseStars + 3 : slot.baseStars;
          slot.stars = val;
          slot.label = `+${val}⭐`;
        } else {
          slot.stars = slot.baseStars;
          slot.label = `+${slot.baseStars}⭐`;
        }
      });
    }

    stop() {
      this.running = false;
      this.charging = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    loadNextMarble() {
      if (this.queue.length === 0) {
        this.activeBall = null;
        this.renderMarbleDots();
        this.finishBonus();
        return;
      }
      const next = this.queue[0];
      this.applySlotBoost(Boolean(next.boosted));
      this.activeBall = {
        x: this.LANE_X,
        y: this.PLUNGER_BASE_Y - this.BALL_R,
        vx: 0,
        vy: 0,
        rainbow: Boolean(next.rainbow),
        boosted: Boolean(next.boosted),
        state: 'ready', // 'ready' | 'flying'
        inPlayfield: false,
        stuckFrames: 0,
      };
      this.renderMarbleDots();
      el.btnLaunchMarble.disabled = false;
      if (next.rainbow && next.boosted) {
        el.pachinkoStatusText.textContent = '🌈 神算彩虹珠！進洞 ×2，大獎洞再加碼！';
      } else if (next.rainbow) {
        el.pachinkoStatusText.textContent = '🌈 彩虹加倍彈珠！進洞星星直接 ×2 喔！';
      } else if (next.boosted) {
        el.pachinkoStatusText.textContent = '🚀 困難滿分升級台！大獎洞獎勵再加碼 +3⭐ 喔！';
      } else {
        el.pachinkoStatusText.textContent = '按住下方按鈕蓄力，放開發射彈珠！';
      }
    }

    renderMarbleDots() {
      el.pachinkoMarblesLeft.innerHTML = '';
      const total = this.queue.length;
      if (total === 0) {
        el.pachinkoMarblesLeft.textContent = '0 顆';
        return;
      }
      if (total > 12) {
        const rainbowCount = this.queue.filter((m) => m.rainbow).length;
        const normalCount = total - rainbowCount;
        const summary = document.createElement('span');
        summary.textContent = rainbowCount > 0
          ? `共 ${total} 顆（🔵 ${normalCount} ＋ 🌈 ${rainbowCount}）`
          : `🔵 共 ${total} 顆`;
        el.pachinkoMarblesLeft.appendChild(summary);
        return;
      }
      this.queue.forEach((m) => {
        const dot = document.createElement('span');
        dot.className = `marble-dot ${m.rainbow ? 'rainbow' : ''}`;
        el.pachinkoMarblesLeft.appendChild(dot);
      });
    }

    beginCharge() {
      if (!this.running || !this.activeBall || this.activeBall.state !== 'ready') return;
      this.charging = true;
      this.power = 0.15;
      this.chargeDir = 1;
      el.btnLaunchMarble.classList.add('charging');
    }

    releaseCharge() {
      if (!this.charging) return;
      this.charging = false;
      el.btnLaunchMarble.classList.remove('charging');

      if (!this.activeBall || this.activeBall.state !== 'ready') {
        this.power = 0;
        el.powerFill.style.width = '0%';
        return;
      }

      const p = Math.max(0.22, this.power);
      this.activeBall.state = 'flying';
      this.activeBall.vx = (Math.random() - 0.5) * 0.35;
      this.activeBall.vy = -(13.8 + p * 7.8);
      this.activeBall.inPlayfield = false;
      this.activeBall.stuckFrames = 0;

      sfx.launch();
      this.power = 0;
      el.powerFill.style.width = '0%';
      el.btnLaunchMarble.disabled = true;
      el.pachinkoStatusText.textContent = '咻～！看看彈珠會掉進哪一個大獎洞！✨';
    }

    playPegSound() {
      const now = performance.now();
      if (now - this.lastPegSoundAt > 55) {
        this.lastPegSoundAt = now;
        sfx.pegHit(this.pegSoundIdx++);
      }
    }

    stepPhysics() {
      // Update charge bar
      if (this.charging && this.activeBall && this.activeBall.state === 'ready') {
        this.power += 0.024 * this.chargeDir;
        if (this.power >= 1) {
          this.power = 1;
          this.chargeDir = -1;
        } else if (this.power <= 0.18) {
          this.power = 0.18;
          this.chargeDir = 1;
        }
        el.powerFill.style.width = `${Math.round(this.power * 100)}%`;
        this.activeBall.y = this.PLUNGER_BASE_Y - this.BALL_R + this.power * 20;
      }

      // Fade glows
      this.pegs.forEach((p) => { if (p.glow > 0) p.glow = Math.max(0, p.glow - 0.05); });
      this.bumpers.forEach((b) => { if (b.glow > 0) b.glow = Math.max(0, b.glow - 0.045); });

      // Update floating texts
      this.floatingTexts.forEach((ft) => {
        ft.y -= 1.1;
        ft.life -= 0.018;
      });
      this.floatingTexts = this.floatingTexts.filter((ft) => ft.life > 0);

      const ball = this.activeBall;
      if (!ball || ball.state !== 'flying') return;

      const SUBSTEPS = 3;
      const gravity = 0.34 / SUBSTEPS;

      for (let s = 0; s < SUBSTEPS; s++) {
        ball.vy += gravity;
        ball.x += ball.vx / SUBSTEPS;
        ball.y += ball.vy / SUBSTEPS;

        // Track if ball entered playfield
        if (ball.x < this.DIVIDER_X - this.BALL_R) {
          ball.inPlayfield = true;
        }

        // Top curved arch collision (ellipse centered at ARCH_CX, ARCH_CY)
        if (ball.y < this.ARCH_CY) {
          const rx = this.ARCH_RX - this.BALL_R;
          const ry = this.ARCH_RY - this.BALL_R;
          const dx = ball.x - this.ARCH_CX;
          const dy = ball.y - this.ARCH_CY;
          const normDist = Math.hypot(dx / rx, dy / ry);
          if (normDist > 1) {
            // Pull back onto ellipse surface
            const angle = Math.atan2(dy / ry, dx / rx);
            ball.x = this.ARCH_CX + Math.cos(angle) * rx;
            ball.y = this.ARCH_CY + Math.sin(angle) * ry;
            // Inward normal of ellipse
            let nx = -(dx / (rx * rx));
            let ny = -(dy / (ry * ry));
            const nLen = Math.hypot(nx, ny) || 1;
            nx /= nLen;
            ny /= nLen;
            const dot = ball.vx * nx + ball.vy * ny;
            if (dot < 0) {
              ball.vx -= 1.72 * dot * nx;
              ball.vy -= 1.72 * dot * ny;
              // Gently guide leftward when near the right top curve
              if (ball.x > this.DIVIDER_X - 30) {
                ball.vx -= 0.35;
              }
            }
          }
        }

        // Left wall
        if (ball.x < this.LEFT + this.BALL_R) {
          ball.x = this.LEFT + this.BALL_R;
          ball.vx = Math.abs(ball.vx) * 0.78;
        }

        // Right outer wall
        if (ball.x > this.RIGHT_OUTER - this.BALL_R) {
          ball.x = this.RIGHT_OUTER - this.BALL_R;
          ball.vx = -Math.abs(ball.vx) * 0.78;
        }

        // Divider wall between playfield and launch lane (y >= ARCH_CY)
        if (ball.y >= this.ARCH_CY - 4) {
          if (ball.inPlayfield) {
            if (ball.x > this.RIGHT_PLAY - this.BALL_R) {
              ball.x = this.RIGHT_PLAY - this.BALL_R;
              ball.vx = -Math.abs(ball.vx) * 0.78;
            }
          } else {
            if (ball.x < this.DIVIDER_X + this.BALL_R) {
              ball.x = this.DIVIDER_X + this.BALL_R;
              ball.vx = Math.abs(ball.vx) * 0.6;
            }
          }
        } else if (ball.inPlayfield && ball.x > this.RIGHT_PLAY - this.BALL_R && ball.vx > 0) {
          // One-way gate at top of divider so marble can't re-enter launch lane
          ball.x = this.RIGHT_PLAY - this.BALL_R;
          ball.vx = -Math.abs(ball.vx) * 0.75;
        }

        // If marble falls back onto plunger without entering playfield, allow re-shoot!
        if (!ball.inPlayfield && ball.x >= this.DIVIDER_X && ball.y >= this.PLUNGER_BASE_Y - this.BALL_R && ball.vy > 0) {
          ball.x = this.LANE_X;
          ball.y = this.PLUNGER_BASE_Y - this.BALL_R;
          ball.vx = 0;
          ball.vy = 0;
          ball.state = 'ready';
          el.btnLaunchMarble.disabled = false;
          el.pachinkoStatusText.textContent = '力道太輕囉！按住久一點再放開發射！💪';
          return;
        }

        // Peg collisions
        for (let i = 0; i < this.pegs.length; i++) {
          const peg = this.pegs[i];
          const dx = ball.x - peg.x;
          const dy = ball.y - peg.y;
          const dist = Math.hypot(dx, dy);
          const minDist = this.BALL_R + peg.r;
          if (dist < minDist && dist > 0.001) {
            const nx = dx / dist;
            const ny = dy / dist;
            ball.x = peg.x + nx * minDist;
            ball.y = peg.y + ny * minDist;
            const dot = ball.vx * nx + ball.vy * ny;
            if (dot < 0) {
              const bounce = 0.76;
              ball.vx = (ball.vx - (1 + bounce) * dot * nx) + (Math.random() - 0.5) * 0.35;
              ball.vy = (ball.vy - (1 + bounce) * dot * ny);
              peg.glow = 1;
              this.playPegSound();
            }
          }
        }

        // Star bumper collisions (extra lively!)
        for (let i = 0; i < this.bumpers.length; i++) {
          const bmp = this.bumpers[i];
          const dx = ball.x - bmp.x;
          const dy = ball.y - bmp.y;
          const dist = Math.hypot(dx, dy);
          const minDist = this.BALL_R + bmp.r;
          if (dist < minDist && dist > 0.001) {
            const nx = dx / dist;
            const ny = dy / dist;
            ball.x = bmp.x + nx * minDist;
            ball.y = bmp.y + ny * minDist;
            ball.vx = nx * 6.5 + (Math.random() - 0.5) * 1.2;
            ball.vy = ny * 6.5;
            bmp.glow = 1;
            this.playPegSound();
          }
        }

        // Bottom slot divider walls
        if (ball.inPlayfield && ball.y > this.SLOT_TOP - this.BALL_R) {
          const slotW = (this.RIGHT_PLAY - this.LEFT) / this.slots.length;
          for (let i = 1; i < this.slots.length; i++) {
            const wallX = this.LEFT + i * slotW;
            // Top rounded tip of divider
            const dx = ball.x - wallX;
            const dy = ball.y - this.SLOT_TOP;
            if (ball.y < this.SLOT_TOP) {
              const dist = Math.hypot(dx, dy);
              if (dist < this.BALL_R + 3 && dist > 0.001) {
                const nx = dx / dist;
                const ny = dy / dist;
                ball.x = wallX + nx * (this.BALL_R + 3);
                ball.y = this.SLOT_TOP + ny * (this.BALL_R + 3);
                const dot = ball.vx * nx + ball.vy * ny;
                if (dot < 0) {
                  ball.vx -= 1.65 * dot * nx;
                  ball.vy -= 1.65 * dot * ny;
                }
              }
            } else if (Math.abs(dx) < this.BALL_R + 2.5) {
              ball.x = wallX + (dx >= 0 ? 1 : -1) * (this.BALL_R + 2.5);
              ball.vx = -ball.vx * 0.5;
            }
          }
        }
      }

      // Clamp max speed & anti-stuck safeguard
      const speed = Math.hypot(ball.vx, ball.vy);
      if (speed > 18) {
        ball.vx = (ball.vx / speed) * 18;
        ball.vy = (ball.vy / speed) * 18;
      }
      if (ball.inPlayfield && ball.y < this.SLOT_TOP && speed < 0.35) {
        ball.stuckFrames += 1;
        if (ball.stuckFrames > 25) {
          ball.vx += (Math.random() < 0.5 ? -1 : 1) * 1.8;
          ball.vy -= 1.2;
          ball.stuckFrames = 0;
        }
      } else {
        ball.stuckFrames = 0;
      }

      // Check landing in a bottom prize slot
      if (ball.inPlayfield && ball.y >= this.SLOT_BOTTOM - this.BALL_R - 4) {
        const slotW = (this.RIGHT_PLAY - this.LEFT) / this.slots.length;
        let idx = Math.floor((ball.x - this.LEFT) / slotW);
        idx = Math.max(0, Math.min(this.slots.length - 1, idx));
        const slot = this.slots[idx];
        const extraMarbles = slot.extraMarbles || 0;
        let gainedStars = ball.rainbow ? slot.stars * 2 : slot.stars;
        // Rainbow marble on a +1 marble slot still strictly awards 1 marble, plus +2⭐ bonus
        if (extraMarbles > 0 && ball.rainbow) {
          gainedStars += 2;
        }

        this.onMarbleScored(ball.x, this.SLOT_TOP - 10, gainedStars, extraMarbles, ball.rainbow);
      }
    }

    onMarbleScored(x, y, gainedStars, extraMarbles, wasRainbow) {
      this.wonStars += gainedStars;
      progress.totalStars += gainedStars;
      progress.totalMarblesShot += 1;
      progress.totalPachinkoStars += gainedStars;
      if (this.wonStars > progress.bestPachinkoStars) {
        progress.bestPachinkoStars = this.wonStars;
      }

      // Consume current marble from both live queue and persistent marble bank immediately
      this.queue.shift();
      progress.savedMarbles.shift();

      // If landed in a +1 marble slot, grant strictly 1 normal marble
      if (extraMarbles > 0) {
        const bonusMarble = { rainbow: false, boosted: false };
        this.queue.push(bonusMarble);
        progress.savedMarbles.push(bonusMarble);
      }

      // Update latest history item with pachinko bonus stars
      if (state.lastHistoryId && gainedStars > 0) {
        const rec = progress.history.find((h) => h.id === state.lastHistoryId);
        if (rec) rec.pachinkoStars = (rec.pachinkoStars || 0) + gainedStars;
      }

      // Check if bonus stars / marbles unlocked a new sticker!
      STICKERS.forEach((st) => {
        if (!progress.unlockedStickers.includes(st.id) && st.check(progress)) {
          progress.unlockedStickers.push(st.id);
          if (!this.newSticker) this.newSticker = st;
        }
      });

      saveProgress(progress);
      updateHeaderUI();
      el.pachinkoWonStars.textContent = String(this.wonStars);

      let floatLabel = wasRainbow ? `🌈 +${gainedStars} ⭐` : `+${gainedStars} ⭐`;
      if (extraMarbles > 0) {
        floatLabel = gainedStars > 0 ? `+1 🎯 +${gainedStars}⭐` : '+1 🎯 彈珠！';
      }

      this.floatingTexts.push({
        x: Math.max(65, Math.min(this.RIGHT_PLAY - 65, x)),
        y,
        text: floatLabel,
        life: 1,
      });

      if (extraMarbles > 0) {
        sfx.jackpot();
        el.pachinkoStatusText.textContent = gainedStars > 0
          ? `太幸運了！再送 1 顆彈珠，彩虹加碼 +${gainedStars}⭐！🎯`
          : '太幸運了！中了彈珠獎勵，再送 1 顆彈珠！🎯';
      } else if (gainedStars >= 5) {
        sfx.jackpot();
        launchConfetti();
        el.pachinkoStatusText.textContent = `哇！！中了超級大獎 +${gainedStars} 顆星星！🎉`;
      } else {
        sfx.correct();
        el.pachinkoStatusText.textContent = `太棒了！獲得 +${gainedStars} 顆星星！⭐`;
      }

      this.activeBall = null;
      this.renderMarbleDots();

      setTimeout(() => {
        if (this.running) {
          this.loadNextMarble();
        }
      }, 650);
    }

    finishBonus() {
      state.pachinkoPlayed = true;
      el.pachinkoControls.classList.add('hidden');
      el.pachinkoDoneActions.classList.remove('hidden');
      el.pachinkoStatusText.textContent = '所有彈珠都打完囉！太好玩啦！🎪';
      el.pachinkoSummary.textContent = `🎉 打彈珠大豐收！一共贏得 +${this.wonStars} 顆加碼星星！`;

      if (this.newSticker) {
        el.pachinkoUnlockBanner.classList.remove('hidden');
        el.pachinkoUnlockIcon.textContent = this.newSticker.emoji;
        el.pachinkoUnlockName.textContent = this.newSticker.name;
      }

      sfx.fanfare();
      launchConfetti();
    }

    draw() {
      const ctx = this.ctx;
      const t = performance.now() / 1000;

      // Background starry night gradient
      const bg = ctx.createLinearGradient(0, 0, 0, this.H);
      bg.addColorStop(0, '#1E1B4B');
      bg.addColorStop(0.6, '#312E81');
      bg.addColorStop(1, '#1E293B');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, this.W, this.H);

      // Twinkling background stars
      this.bgStars.forEach((st) => {
        const alpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.5 + st.phase));
        ctx.fillStyle = `rgba(253, 224, 71, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Top arch decorative neon guide
      ctx.save();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(this.ARCH_CX, this.ARCH_CY, this.ARCH_RX, this.ARCH_RY, 0, Math.PI, 0, false);
      ctx.stroke();

      // Playfield side walls & launch lane divider
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 4;
      ctx.beginPath();
      // Left wall
      ctx.moveTo(this.LEFT, this.ARCH_CY);
      ctx.lineTo(this.LEFT, this.SLOT_BOTTOM);
      // Right outer wall
      ctx.moveTo(this.RIGHT_OUTER, this.ARCH_CY);
      ctx.lineTo(this.RIGHT_OUTER, this.SLOT_BOTTOM);
      // Divider wall
      ctx.moveTo(this.DIVIDER_X, this.ARCH_CY);
      ctx.lineTo(this.DIVIDER_X, this.SLOT_BOTTOM);
      ctx.stroke();

      // Launch lane background tint
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(this.DIVIDER_X + 2, this.ARCH_CY, this.RIGHT_OUTER - this.DIVIDER_X - 4, this.SLOT_BOTTOM - this.ARCH_CY);
      ctx.restore();

      // Draw bottom prize slots
      const slotW = (this.RIGHT_PLAY - this.LEFT) / this.slots.length;
      this.slots.forEach((slot, i) => {
        const sx = this.LEFT + i * slotW;
        ctx.fillStyle = slot.color;
        ctx.globalAlpha = 0.24;
        ctx.fillRect(sx + 2, this.SLOT_TOP, slotW - 4, this.SLOT_BOTTOM - this.SLOT_TOP);
        ctx.globalAlpha = 1;

        // Slot border line
        if (i > 0) {
          ctx.strokeStyle = '#FDE68A';
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(sx, this.SLOT_TOP);
          ctx.lineTo(sx, this.SLOT_BOTTOM);
          ctx.stroke();
        }

        // Slot prize label
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 13px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(slot.label, sx + slotW / 2, this.SLOT_TOP + 38);
      });

      // Bottom floor bar
      ctx.fillStyle = '#B45309';
      ctx.fillRect(this.LEFT - 2, this.SLOT_BOTTOM, this.RIGHT_OUTER - this.LEFT + 4, 16);

      // Draw pegs
      this.pegs.forEach((peg) => {
        if (peg.glow > 0) {
          ctx.fillStyle = `rgba(253, 224, 71, ${(peg.glow * 0.6).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(peg.x, peg.y, peg.r + 7 * peg.glow, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = peg.glow > 0.2 ? '#FEF08A' : '#FCD34D';
        ctx.beginPath();
        ctx.arc(peg.x, peg.y, peg.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Draw bouncy star bumpers
      this.bumpers.forEach((bmp) => {
        const scale = 1 + bmp.glow * 0.25;
        ctx.save();
        ctx.translate(bmp.x, bmp.y);
        ctx.scale(scale, scale);
        ctx.fillStyle = bmp.glow > 0.2 ? '#FDE047' : '#F472B6';
        ctx.beginPath();
        ctx.arc(0, 0, bmp.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 15px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★', 0, 1);
        ctx.restore();
      });

      // Draw plunger spring in launch lane
      const plungerTop = this.PLUNGER_BASE_Y + (this.charging ? this.power * 20 : 0);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      const coils = 5;
      const springBottom = this.SLOT_BOTTOM;
      for (let i = 0; i <= coils; i++) {
        const sy = plungerTop + ((springBottom - plungerTop) * i) / coils;
        const sx = this.LANE_X + (i % 2 === 0 ? -7 : 7);
        if (i === 0) ctx.moveTo(this.LANE_X, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Plunger head
      ctx.fillStyle = '#F43F5E';
      ctx.fillRect(this.DIVIDER_X + 4, plungerTop, this.RIGHT_OUTER - this.DIVIDER_X - 8, 9);

      // Draw active marble
      if (this.activeBall) {
        const b = this.activeBall;
        ctx.save();
        if (b.rainbow) {
          const grad = ctx.createRadialGradient(b.x - 3, b.y - 3, 2, b.x, b.y, this.BALL_R);
          grad.addColorStop(0, '#FFFFFF');
          grad.addColorStop(0.4, '#F472B6');
          grad.addColorStop(0.75, '#FACC15');
          grad.addColorStop(1, '#38BDF8');
          ctx.fillStyle = grad;
          ctx.shadowColor = '#FACC15';
          ctx.shadowBlur = 12;
        } else {
          const grad = ctx.createRadialGradient(b.x - 3, b.y - 3, 2, b.x, b.y, this.BALL_R);
          grad.addColorStop(0, '#FFFFFF');
          grad.addColorStop(0.45, '#38BDF8');
          grad.addColorStop(1, '#0284C7');
          ctx.fillStyle = grad;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, this.BALL_R, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw floating reward texts
      this.floatingTexts.forEach((ft) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, ft.life);
        ctx.font = '900 22px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FEF08A';
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 4;
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      });
    }

    loop() {
      if (!this.running) return;
      this.stepPhysics();
      this.draw();
      this.rafId = requestAnimationFrame(() => this.loop());
    }
  }

  const pachinko = new PachinkoGame(el.pachinkoCanvas);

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
    const active = getActiveProfile();
    el.modalStickersTitle.textContent = `🏆 ${active.avatar} ${active.name} 的榮譽貼紙簿`;
    const unlockedCount = progress.unlockedStickers.filter((id) => STICKERS.some((s) => s.id === id)).length;
    el.stickersProgressText.textContent = `已收集 ${unlockedCount} / ${STICKERS.length} 張貼紙`;

    el.stickerTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.tier === state.activeStickerTier);
    });

    const filtered = state.activeStickerTier === 'all'
      ? STICKERS
      : STICKERS.filter((st) => st.tier === state.activeStickerTier);

    el.stickersGrid.innerHTML = '';
    filtered.forEach((st) => {
      const unlocked = progress.unlockedStickers.includes(st.id);
      const item = document.createElement('div');
      item.className = `sticker-item ${unlocked ? `unlocked tier-${st.tier}` : ''}`;
      item.innerHTML = `
        <div class="sticker-tier-tag">${TIER_LABELS[st.tier] || ''}</div>
        <div class="sticker-emoji">${st.emoji}</div>
        <div class="sticker-name">${unlocked ? st.name : '？？？'}</div>
        <div class="sticker-req">${unlocked ? '✅ 已解鎖' : st.reqText}</div>
      `;
      el.stickersGrid.appendChild(item);
    });
  }

  function renderRecordsModal() {
    const active = getActiveProfile();
    el.modalRecordsTitle.textContent = `📊 ${active.avatar} ${active.name} 的冒險紀錄`;
    el.recordsOverview.innerHTML = `
      <div class="rec-stat-card">
        <div class="rec-stat-label">累積挑戰次數</div>
        <div class="rec-stat-val">${progress.gamesPlayed} 次</div>
      </div>
      <div class="rec-stat-card">
        <div class="rec-stat-label">累積獲得星星</div>
        <div class="rec-stat-val">⭐ ${progress.totalStars}</div>
      </div>
      <div class="rec-stat-card">
        <div class="rec-stat-label">彈珠累積贏得</div>
        <div class="rec-stat-val">🎯 +${progress.totalPachinkoStars} ⭐</div>
      </div>
      <div class="rec-stat-card">
        <div class="rec-stat-label">單局彈珠最高紀錄</div>
        <div class="rec-stat-val">🏆 +${progress.bestPachinkoStars} ⭐</div>
      </div>
    `;

    const modeMeta = [
      { key: 'easy', label: '🌱 簡單' },
      { key: 'medium', label: '🔍 中等' },
      { key: 'hard', label: '🚀 困難' },
    ];
    el.modeRecordsGrid.innerHTML = modeMeta.map((m) => {
      const st = progress.modeStats[m.key] || defaultModeStat();
      return `
        <div class="mode-rec-box ${m.key}">
          <div class="mode-rec-title">${m.label}</div>
          <div class="mode-rec-line">過關：${st.played} 次</div>
          <div class="mode-rec-line">最高：${st.bestScore} / 10</div>
          <div class="mode-rec-line">滿分：${st.perfect} 次</div>
        </div>
      `;
    }).join('');

    const diffNames = { easy: '🌱 簡單', medium: '🔍 中等', hard: '🚀 困難' };
    if (progress.history.length === 0) {
      el.historyList.innerHTML = '<div class="history-empty">還沒有挑戰紀錄，快去完成第一場挑戰吧！🚀</div>';
    } else {
      el.historyList.innerHTML = progress.history.map((h) => {
        const pachinkoText = h.pachinkoStars > 0 ? ` ＋ 彈珠 +${h.pachinkoStars}⭐` : '';
        return `
          <div class="history-row">
            <div class="history-left">
              <div>${diffNames[h.difficulty] || h.difficulty}・${h.tablesText}（答對 ${h.correct}/${h.total}）</div>
              <div class="history-meta">${h.time}・送 ${h.marblesEarned} 顆彈珠</div>
            </div>
            <div class="history-right">+${h.quizStars}⭐${pachinkoText}</div>
          </div>
        `;
      }).join('');
    }
  }

  function renderProfilesModal() {
    el.profilesList.innerHTML = '';
    const canDelete = profilesStore.profiles.length > 1;

    profilesStore.profiles.forEach((prof) => {
      const isActive = prof.id === profilesStore.activeId;
      const item = document.createElement('div');
      item.className = `profile-item ${isActive ? 'active' : ''}`;

      const mainBtn = document.createElement('button');
      mainBtn.type = 'button';
      mainBtn.className = 'profile-main';

      const avatarSpan = document.createElement('span');
      avatarSpan.className = 'profile-avatar';
      avatarSpan.textContent = prof.avatar;

      const textWrap = document.createElement('div');
      const nameDiv = document.createElement('div');
      nameDiv.className = 'profile-name';
      nameDiv.textContent = `${prof.name}${isActive ? '（挑戰中）' : ''}`;
      const subDiv = document.createElement('div');
      subDiv.className = 'profile-sub';
      subDiv.textContent = `⭐ ${prof.progress.totalStars} 顆星・過關 ${prof.progress.gamesPlayed} 次`;
      textWrap.appendChild(nameDiv);
      textWrap.appendChild(subDiv);

      mainBtn.appendChild(avatarSpan);
      mainBtn.appendChild(textWrap);
      mainBtn.addEventListener('click', () => {
        sfx.click();
        switchProfile(prof.id);
        renderProfilesModal();
        closeModal(el.modalProfiles);
      });

      const actions = document.createElement('div');
      actions.className = 'profile-actions';

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn-profile-sm reset';
      resetBtn.textContent = '🔄 重置';
      resetBtn.title = `重置 ${prof.name} 的所有紀錄`;
      resetBtn.addEventListener('click', () => {
        if (window.confirm(`確定要重置「${prof.name}」的星星、貼紙、彈珠與所有戰績嗎？`)) {
          sfx.click();
          resetProfileProgress(prof.id);
          renderProfilesModal();
        }
      });
      actions.appendChild(resetBtn);

      if (canDelete) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn-profile-sm delete';
        delBtn.textContent = '🗑️';
        delBtn.title = `刪除挑戰者 ${prof.name}`;
        delBtn.addEventListener('click', () => {
          if (window.confirm(`確定要刪除挑戰者「${prof.name}」嗎？他的所有紀錄也會一起刪除喔！`)) {
            sfx.click();
            profilesStore.profiles = profilesStore.profiles.filter((p) => p.id !== prof.id);
            if (profilesStore.activeId === prof.id) {
              profilesStore.activeId = profilesStore.profiles[0].id;
              progress = profilesStore.profiles[0].progress;
              state.lastHistoryId = null;
            }
            saveProfilesStore();
            updateHeaderUI();
            renderProfilesModal();
          }
        });
        actions.appendChild(delBtn);
      }

      item.appendChild(mainBtn);
      item.appendChild(actions);
      el.profilesList.appendChild(item);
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

    el.btnOpenPachinko.addEventListener('click', () => {
      sfx.click();
      showScreen('pachinko');
      pachinko.startFromBank();
    });

    el.btnOpenProfiles.addEventListener('click', () => {
      renderProfilesModal();
      openModal(el.modalProfiles);
    });

    el.avatarOpts.forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.click();
        state.selectedNewAvatar = btn.dataset.avatar;
        el.avatarOpts.forEach((b) => b.classList.toggle('selected', b === btn));
      });
    });

    function createNewChallenger() {
      const name = el.inputPlayerName.value.trim();
      if (!name) {
        el.inputPlayerName.focus();
        return;
      }
      sfx.correct();
      const newProfile = {
        id: `p_${Date.now()}`,
        name,
        avatar: state.selectedNewAvatar || '🐻',
        progress: createEmptyProgress(),
      };
      profilesStore.profiles.push(newProfile);
      profilesStore.activeId = newProfile.id;
      progress = newProfile.progress;
      state.lastHistoryId = null;
      saveProfilesStore();
      el.inputPlayerName.value = '';
      updateHeaderUI();
      renderProfilesModal();
      closeModal(el.modalProfiles);
      showScreen('home');
    }

    el.btnAddProfile.addEventListener('click', createNewChallenger);
    el.inputPlayerName.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        createNewChallenger();
      }
    });

    el.btnOpenTable.addEventListener('click', () => {
      renderChartModal();
      openModal(el.modalTable);
    });

    el.btnOpenRecords.addEventListener('click', () => {
      renderRecordsModal();
      openModal(el.modalRecords);
    });

    el.btnOpenStickers.addEventListener('click', () => {
      renderStickersModal();
      openModal(el.modalStickers);
    });

    el.stickerTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        sfx.click();
        state.activeStickerTier = tab.dataset.tier;
        renderStickersModal();
      });
    });

    el.btnResetRecords.addEventListener('click', () => {
      const active = getActiveProfile();
      if (window.confirm(`確定要重置「${active.name}」的星星、貼紙、彈珠與所有冒險紀錄嗎？重置後無法復原喔！`)) {
        sfx.click();
        resetProfileProgress(active.id);
        renderRecordsModal();
      }
    });

    el.btnHomePachinko.addEventListener('click', () => {
      sfx.click();
      showScreen('pachinko');
      pachinko.startFromBank();
    });

    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.close);
        if (target) closeModal(target);
      });
    });

    [el.modalTable, el.modalStickers, el.modalRecords, el.modalProfiles].forEach((overlay) => {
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
      if (
        !el.modalTable.classList.contains('hidden') ||
        !el.modalStickers.classList.contains('hidden') ||
        !el.modalRecords.classList.contains('hidden') ||
        !el.modalProfiles.classList.contains('hidden')
      ) return;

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
    el.btnGoPachinko.addEventListener('click', () => {
      sfx.click();
      showScreen('pachinko');
      pachinko.startFromBank();
    });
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

    // Pachinko controls (pointer events for silky-smooth iPad touch + desktop mouse)
    el.btnLaunchMarble.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      pachinko.beginCharge();
    });
    window.addEventListener('pointerup', () => {
      pachinko.releaseCharge();
    });
    window.addEventListener('pointercancel', () => {
      pachinko.releaseCharge();
    });

    // Desktop Space bar support for Pachinko
    document.addEventListener('keydown', (e) => {
      if (!el.screens.pachinko.classList.contains('active')) return;
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        pachinko.beginCharge();
      }
    });
    document.addEventListener('keyup', (e) => {
      if (!el.screens.pachinko.classList.contains('active')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        pachinko.releaseCharge();
      }
    });

    el.btnPachinkoBack.addEventListener('click', () => {
      sfx.click();
      showScreen('home');
    });
    el.btnPachinkoAgain.addEventListener('click', () => startGame());
    el.btnPachinkoHome.addEventListener('click', () => {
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
