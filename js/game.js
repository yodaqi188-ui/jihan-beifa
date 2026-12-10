/**
 * 《穿越之我是阿斗：季汉北伐》核心引擎与状态机
 * 自动存档、数值跳动与打击感、回合循环、黑科技、攻城战报、多结局与周目传承
 */

(function () {
  const DATA = window.GAME_DATA;
  const AUDIO = window.GAME_AUDIO;
  const PORTRAITS = window.PORTRAITS;

  const SAVE_KEY = 'adou_beifa_save_v1';
  const META_KEY = 'adou_beifa_meta_v1';

  const CN_NUMS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];

  // ==================== 跨周目传承数据 ====================
  function defaultMeta() {
    return {
      endings: [],          // 已解锁结局 id
      unlockedOrigins: ['commuter'],
      totalRuns: 0,
      bestTurns: null,
      maxFoodEver: 1000,
      maxTechsEver: 0,
      eventsSeen: []
    };
  }

  let meta = loadMeta();
  let state = null;
  let activeTab = 'court';
  let selectedOriginId = 'commuter';

  // 用于平滑数字跳动动画的展示缓存
  const displayedVals = { food: 1000, army: 800, health: 60, shock: 80 };
  const animFrames = {};

  function loadMeta() {
    try {
      const raw = localStorage.getItem(META_KEY);
      if (!raw) return defaultMeta();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultMeta(), parsed);
    } catch {
      return defaultMeta();
    }
  }

  function saveMeta() {
    try {
      localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch {}
  }

  function saveGame() {
    if (!state) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {}
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function clearSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {}
  }

  // ==================== 状态初始化 ====================
  function getOrigin(id) {
    return DATA.ORIGINS.find(o => o.id === id) || DATA.ORIGINS[0];
  }

  function createNewState(originId) {
    const origin = getOrigin(originId);
    const m = origin.mods;
    return {
      originId: origin.id,
      turn: 1,
      ap: 3,
      maxAp: 3,
      food: m.initFood,
      army: m.initArmy,
      health: m.initHealth,
      shock: m.initShock,
      farmLevel: 0,              // 汉中屯田累计次数
      techs: [],                 // 已研发科技 id 列表
      occupiedCount: 1,          // 1 = 已占汉中；7 = 占领洛阳
      siegedThisTurn: false,
      actionsThisTurn: { farm: 0, tech: 0, recruit: 0, rest: 0 },
      lazyStreak: 0,             // 连续摆烂计数（触发乐不思蜀结局）
      lazyChoices: 0,
      wolongNotified: m.initHealth > 85,
      usedEvents: [],
      usedVacations: [],
      pendingEventId: null,      // 若事件进行中被中断，刷新后恢复
      endingId: null,
      logs: [
        `你穿越成了建兴六年的大汉天子刘禅！身份：【${origin.name}】。`,
        '相父诸葛亮正于汉中整军北伐。请善用每月 3 点精力屯田、搞黑科技、整军并呵护相父健康！'
      ]
    };
  }

  // ==================== 数值与增益计算 ====================
  function hasTech(id) {
    return state && state.techs.includes(id);
  }

  function isWolongActive() {
    return state && state.health > 85;
  }

  function getTechModifiers() {
    const mod = {
      farmActionMult: 1,
      farmActionFlat: 0,
      monthlyFoodFlat: 0,
      recruitMult: 1,
      recruitFlat: 0,
      siegePowerBonus: 0,
      siegePowerMult: 1,
      siegeWinRateBonus: 0,
      siegeLossReduce: 0,
      healthDecayReduce: 0,
      eventShockMult: 1,
      monthlyArmyFlat: 0,
      monthlyShockFlat: 0,
      foodUpkeepReduce: 0,
      siegeFoodReduce: 0
    };
    if (!state) return mod;
    state.techs.forEach(tid => {
      const t = DATA.TECHS.find(x => x.id === tid);
      if (!t || !t.effects) return;
      const e = t.effects;
      if (e.farmActionMult) mod.farmActionMult *= e.farmActionMult;
      if (e.farmActionFlat) mod.farmActionFlat += e.farmActionFlat;
      if (e.monthlyFoodFlat) mod.monthlyFoodFlat += e.monthlyFoodFlat;
      if (e.recruitMult) mod.recruitMult *= e.recruitMult;
      if (e.recruitFlat) mod.recruitFlat += e.recruitFlat;
      if (e.siegePowerBonus) mod.siegePowerBonus += e.siegePowerBonus;
      if (e.siegePowerMult) mod.siegePowerMult *= e.siegePowerMult;
      if (e.siegeWinRateBonus) mod.siegeWinRateBonus += e.siegeWinRateBonus;
      if (e.siegeLossReduce) mod.siegeLossReduce = Math.min(0.65, mod.siegeLossReduce + e.siegeLossReduce);
      if (e.healthDecayReduce) mod.healthDecayReduce += e.healthDecayReduce;
      if (e.eventShockMult) mod.eventShockMult *= e.eventShockMult;
      if (e.monthlyArmyFlat) mod.monthlyArmyFlat += e.monthlyArmyFlat;
      if (e.monthlyShockFlat) mod.monthlyShockFlat += e.monthlyShockFlat;
      if (e.foodUpkeepReduce) mod.foodUpkeepReduce = Math.min(0.6, mod.foodUpkeepReduce + e.foodUpkeepReduce);
      if (e.siegeFoodReduce) mod.siegeFoodReduce = Math.min(0.6, mod.siegeFoodReduce + e.siegeFoodReduce);
    });
    return mod;
  }

  function getMonthlyEconomy() {
    const origin = getOrigin(state.originId).mods;
    const tm = getTechModifiers();

    let cityFoodBonus = 0;
    for (let i = 1; i < state.occupiedCount; i++) {
      const c = DATA.CITIES[i];
      if (c && c.reward && c.reward.monthlyFoodBonus) {
        cityFoodBonus += c.reward.monthlyFoodBonus;
      }
    }

    const baseIncome = 175 + state.farmLevel * 65 + tm.monthlyFoodFlat + cityFoodBonus;
    const wolongMult = isWolongActive() ? 1.2 : 1.0;
    const income = Math.round(baseIncome * origin.farmMult * wolongMult);

    const rawUpkeep = 115 + Math.round(state.army * 0.14);
    const upkeep = Math.round(rawUpkeep * (1 - tm.foodUpkeepReduce));
    const net = income - upkeep;
    return { income, upkeep, net };
  }

  function getFarmActionGain() {
    const origin = getOrigin(state.originId).mods;
    const tm = getTechModifiers();
    const wolongMult = isWolongActive() ? 1.15 : 1.0;
    const instantFood = Math.round((85 + tm.farmActionFlat) * tm.farmActionMult * origin.farmMult * wolongMult);
    const monthlyGain = Math.round(65 * origin.farmMult * (isWolongActive() ? 1.2 : 1.0));
    return { instantFood, monthlyGain };
  }

  function getRecruitActionStats() {
    const origin = getOrigin(state.originId).mods;
    const tm = getTechModifiers();
    const foodCost = Math.round(160 * origin.recruitFoodMult);
    const armyGain = Math.round((175 + tm.recruitFlat) * tm.recruitMult);
    return { foodCost, armyGain };
  }

  function getTechShockCost(tech) {
    const origin = getOrigin(state.originId).mods;
    return Math.max(20, Math.round(tech.costShock * origin.techDiscount));
  }

  function getEffectivePowerMultiplier() {
    const tm = getTechModifiers();
    return Number(((1 + tm.siegePowerBonus) * tm.siegePowerMult).toFixed(2));
  }

  function getSiegeEvaluation(city) {
    const tm = getTechModifiers();
    const powerMult = getEffectivePowerMultiplier();
    const effectiveArmy = Math.round(state.army * powerMult);
    const foodCost = Math.round(city.foodCost * (1 - tm.siegeFoodReduce));

    // 基础胜率由有效战力 / 城防决定
    const ratio = effectiveArmy / Math.max(1, city.defense);
    let winRate = Math.round(52 + (ratio - 1) * 95);
    winRate += tm.siegeWinRateBonus;
    if (isWolongActive()) winRate += 15;
    winRate = Math.max(12, Math.min(98, winRate));

    const canLaunch =
      !state.siegedThisTurn &&
      state.army >= Math.round(city.reqArmy * 0.85) &&
      state.food > foodCost;

    return {
      effectiveArmy,
      powerMult,
      foodCost,
      winRate,
      meetsReqArmy: state.army >= city.reqArmy,
      meetsMinArmy: state.army >= Math.round(city.reqArmy * 0.85),
      meetsFood: state.food > foodCost,
      canLaunch
    };
  }

  function formatEra(turn) {
    const yearOffset = Math.floor((turn - 1) / 12);
    const monthIdx = ((turn - 1) % 12) + 1;
    const yearNum = 6 + yearOffset;
    const yearText = yearNum <= 12 ? CN_NUMS[yearNum] : String(yearNum);
    return `建兴${yearText}年 · ${CN_NUMS[monthIdx]}月`;
  }

  // ==================== 数值变化、平滑跳动与打击感飘字 ====================
  function animateStatValue(key, target) {
    const el = document.getElementById(`val-${key}`);
    if (!el) return;
    const start = displayedVals[key];
    const diff = target - start;
    if (diff === 0) {
      el.textContent = Math.round(target);
      return;
    }

    if (animFrames[key]) cancelAnimationFrame(animFrames[key]);
    el.classList.remove('pop-up', 'pop-down');
    void el.offsetWidth;
    el.classList.add(diff > 0 ? 'pop-up' : 'pop-down');

    const duration = 380;
    const startTime = performance.now();
    function step(now) {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = Math.round(start + diff * eased);
      el.textContent = cur;
      if (p < 1) {
        animFrames[key] = requestAnimationFrame(step);
      } else {
        displayedVals[key] = target;
        el.textContent = Math.round(target);
        setTimeout(() => el.classList.remove('pop-up', 'pop-down'), 140);
      }
    }
    animFrames[key] = requestAnimationFrame(step);
  }

  function spawnFloatText(statKey, delta) {
    if (!delta) return;
    const card = document.getElementById(`stat-${statKey}-card`);
    const layer = document.getElementById('float-layer');
    if (!card || !layer) return;

    const rect = card.getBoundingClientRect();
    const div = document.createElement('div');
    const icons = { food: '🌾', army: '⚔️', health: '🪶', shock: '⚡' };
    const sign = delta > 0 ? '+' : '';
    let cls = delta > 0 ? 'pos' : 'neg';
    if (statKey === 'health' && delta > 0) cls = 'heal';
    if (statKey === 'shock' && delta > 0) cls = 'shock';

    div.className = `float-text ${cls}`;
    div.textContent = `${sign}${delta} ${icons[statKey] || ''}`;
    div.style.left = `${rect.left + rect.width / 2 + (Math.random() * 24 - 12)}px`;
    div.style.top = `${rect.top + rect.height * 0.55}px`;
    layer.appendChild(div);
    setTimeout(() => div.remove(), 1200);
  }

  function shakeScreen() {
    const app = document.getElementById('app');
    if (!app) return;
    app.classList.remove('shake-screen');
    void app.offsetWidth;
    app.classList.add('shake-screen');
  }

  function applyDeltas(deltas, opts = {}) {
    const origin = getOrigin(state.originId).mods;
    const tm = getTechModifiers();
    const actual = { food: 0, army: 0, health: 0, shock: 0 };

    if (deltas.food) {
      let val = deltas.food;
      if (opts.isEvent && val > 0) val = Math.round(val * origin.eventBonus);
      state.food = Math.max(0, Math.round(state.food + val));
      actual.food = val;
    }
    if (deltas.army) {
      let val = deltas.army;
      if (opts.isEvent && val > 0) val = Math.round(val * origin.eventBonus);
      state.army = Math.max(0, Math.round(state.army + val));
      actual.army = val;
    }
    if (deltas.health) {
      const before = state.health;
      state.health = Math.max(0, Math.min(100, Math.round(state.health + deltas.health)));
      actual.health = state.health - before;
    }
    if (deltas.shock) {
      let val = deltas.shock;
      if (val > 0) {
        const wolongBoost = isWolongActive() ? 1.2 : 1.0;
        const eventMult = opts.isEvent ? tm.eventShockMult * origin.eventBonus : 1.0;
        val = Math.round(val * origin.shockMult * wolongBoost * eventMult);
      }
      state.shock = Math.max(0, Math.round(state.shock + val));
      actual.shock = val;
    }

    // 记录峰值用于跨周目解锁
    if (state.food > meta.maxFoodEver) {
      meta.maxFoodEver = state.food;
      checkMetaUnlocks();
    }

    // 飘字与打击感
    ['food', 'army', 'health', 'shock'].forEach(k => {
      if (actual[k]) spawnFloatText(k, actual[k]);
    });

    if (actual.shock >= 50) {
      AUDIO.playShock();
      shakeScreen();
    }

    // 检测是否新激活【满血卧龙】
    if (state.health > 85 && !state.wolongNotified) {
      state.wolongNotified = true;
      AUDIO.playHeal();
      addLog('✨ 相父神采奕奕！全局增益【满血卧龙】已激活（粮产+20%，攻城胜率+15%，震惊+20%）！');
    } else if (state.health <= 85) {
      state.wolongNotified = false;
    }

    saveGame();
    renderAll();
    return actual;
  }

  function addLog(text) {
    state.logs.unshift(`[${formatEra(state.turn)}] ${text}`);
    if (state.logs.length > 14) state.logs.pop();
  }

  function checkMetaUnlocks() {
    let newlyUnlocked = [];
    const unlock = (id, name) => {
      if (!meta.unlockedOrigins.includes(id)) {
        meta.unlockedOrigins.push(id);
        newlyUnlocked.push(name);
      }
    };
    const clearedAny = meta.endings.length > 0;
    if (clearedAny || state.techs.length >= 4 || meta.maxTechsEver >= 4) unlock('engineer', '工科博士');
    if (clearedAny || meta.eventsSeen.length >= 15) unlock('historian', '历史教授');
    if (clearedAny || meta.maxFoodEver >= 2400) unlock('tycoon', '商业大亨');
    saveMeta();
    return newlyUnlocked;
  }

  // ==================== 内政调度动作 ====================
  function doFarm() {
    if (state.ap <= 0 || state.endingId) return;
    AUDIO.playGuqin(2);
    const { instantFood, monthlyGain } = getFarmActionGain();
    state.ap -= 1;
    state.farmLevel += 1;
    state.actionsThisTurn.farm += 1;

    applyDeltas({ food: instantFood, shock: 10 });
    addLog(`🌾 督办汉中屯田（第 ${state.farmLevel} 期）：立刻入库 <strong>+${instantFood} 粮草</strong>，下月起产粮再增 <strong>+${monthlyGain}/月</strong>！`);
    saveGame();
    renderAll();
  }

  function doRecruit() {
    if (state.ap <= 0 || state.endingId) return;
    const { foodCost, armyGain } = getRecruitActionStats();
    if (state.food <= foodCost) {
      AUDIO.playDefeat();
      addLog('⚠️ 粮草不足以支撑大规模整军，请先汉中屯田！');
      renderAll();
      return;
    }
    AUDIO.playDrum(false);
    state.ap -= 1;
    state.actionsThisTurn.recruit += 1;

    applyDeltas({ food: -foodCost, army: armyGain, shock: 12 });
    addLog(`⚔️ 校场整军备战：耗粮 ${foodCost}，新练精锐 <strong>+${armyGain} 军力</strong>，三军士气如虹！`);
    saveGame();
    renderAll();
  }

  function doRestZhuge() {
    if (state.ap <= 0 || state.endingId) return;
    AUDIO.playHeal();
    state.ap -= 1;
    state.actionsThisTurn.rest += 1;

    // 抽取不重复的休假彩蛋
    let pool = DATA.VACATION_EGGS.filter((_, idx) => !state.usedVacations.includes(idx));
    if (pool.length === 0) {
      state.usedVacations = [];
      pool = DATA.VACATION_EGGS;
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const idx = DATA.VACATION_EGGS.indexOf(chosen);
    state.usedVacations.push(idx);

    const actual = applyDeltas({ health: chosen.healthGain, shock: chosen.shockGain });
    addLog(`🍵 强制相父休假【${chosen.title}】：相父健康 <strong>+${actual.health}</strong>，朝堂震惊 +${actual.shock}！`);

    openStoryModal({
      tag: '强制休假 · 温馨彩蛋',
      title: chosen.title,
      portrait: chosen.portrait,
      speaker: chosen.speaker,
      sub: '汉中相府 · 陛下强制放假令',
      lines: [{ text: chosen.text, cls: '' }],
      deltas: actual,
      btnText: '相父安康，朕心甚慰'
    });
    saveGame();
  }

  function doBuildTech(techId) {
    if (state.endingId) return;
    const tech = DATA.TECHS.find(t => t.id === techId);
    if (!tech) return;
    if (hasTech(techId)) return;
    if (tech.require && !hasTech(tech.require)) return;
    const cost = getTechShockCost(tech);
    if (state.ap <= 0 || state.shock < cost) return;

    AUDIO.playShock();
    shakeScreen();
    state.ap -= 1;
    state.actionsThisTurn.tech += 1;
    state.techs.push(techId);

    if (state.techs.length > meta.maxTechsEver) {
      meta.maxTechsEver = state.techs.length;
      checkMetaUnlocks();
    }

    const origin = getOrigin(state.originId).mods;
    const healBonus = 3 + (origin.techHealBonus || 0);
    const netShock = -cost + tech.unlockShockBonus;
    const actual = applyDeltas({ shock: netShock, health: healBonus });

    addLog(`⚙️ 天工坊告捷！跨时代黑科技【${tech.name}】问世：${tech.effectDesc}`);

    openStoryModal({
      tag: `天工坊大捷 · ${tech.era}`,
      title: `${tech.icon} ${tech.name} 研发成功！`,
      portrait: 'artisan',
      speaker: '大汉天工坊',
      sub: '跨时代黑科技永久生效',
      lines: [
        { text: tech.flavor, cls: 'tech-special' },
        { text: `【永久国力增益】${tech.effectDesc}`, cls: 'victory' }
      ],
      deltas: { shock: tech.unlockShockBonus, health: actual.health },
      btnText: '降维打击，大汉威武！'
    });

    saveGame();
    renderAll();
  }

  // ==================== 北伐攻城战报推演 ====================
  function doSiege() {
    if (state.endingId || state.siegedThisTurn) return;
    const city = DATA.CITIES[state.occupiedCount];
    if (!city) return;
    const evalInfo = getSiegeEvaluation(city);
    if (!evalInfo.canLaunch) return;

    AUDIO.playDrum(true);
    shakeScreen();
    state.siegedThisTurn = true;

    const tm = getTechModifiers();
    const roll = Math.random() * 100;
    const isWin = roll < evalInfo.winRate;

    const lines = [];
    // 战前推演
    lines.push({ text: city.battleLog[0], cls: '' });
    lines.push({ text: city.battleLog[1], cls: '' });

    // 检查是否触发专属黑科技名场面战报
    if (city.techLog) {
      Object.keys(city.techLog).forEach(tid => {
        if (hasTech(tid)) {
          lines.push({ text: `⚡【黑科技降维】${city.techLog[tid]}`, cls: 'tech-special' });
        }
      });
    }

    if (isWolongActive()) {
      lines.push({
        text: '✨【满血卧龙加持】相父羽扇轻挥、算无遗策，魏军动向尽在掌握，汉军士气如天兵降临！',
        cls: 'tech-special'
      });
    }

    let deltaSummary = {};
    if (isWin) {
      lines.push({ text: city.battleLog[2], cls: '' });
      lines.push({ text: `🚩【大捷】${city.battleLog[3]}`, cls: 'victory' });

      const rawLoss = Math.round(city.defense * (0.14 + Math.random() * 0.06));
      const armyLoss = Math.round(rawLoss * (1 - tm.siegeLossReduce));
      state.occupiedCount += 1;

      deltaSummary = applyDeltas({
        food: -evalInfo.foodCost + city.reward.food,
        army: -armyLoss,
        shock: city.reward.shock,
        health: city.reward.health
      });

      AUDIO.playVictory();
      addLog(`🚩 北伐大捷！成功克复【${city.name}】！缴获粮草 +${city.reward.food}，朝堂震惊 +${deltaSummary.shock}！`);
    } else {
      lines.push({
        text: `魏将 ${city.commander} 依托坚城拼死抵抗，汉军强攻数日未能破城，只得暂且鸣金收兵，重整旗鼓。`,
        cls: 'defeat'
      });

      const rawLoss = Math.round(state.army * 0.16);
      const armyLoss = Math.round(rawLoss * (1 - tm.siegeLossReduce));
      deltaSummary = applyDeltas({
        food: -evalInfo.foodCost,
        army: -armyLoss,
        health: -4
      });
      AUDIO.playDefeat();
      addLog(`🛡️ 攻打【${city.name}】受挫暂退：耗粮 ${evalInfo.foodCost}，折损军力 ${armyLoss}。建议研发黑科技或充实军力再战！`);
    }

    const reachedLuoyang = state.occupiedCount >= DATA.CITIES.length;

    openStoryModal({
      tag: isWin ? `北伐捷报 · 胜率 ${evalInfo.winRate}%` : `前线战报 · 胜率 ${evalInfo.winRate}%`,
      title: isWin ? `🚩 光复 ${city.name}！` : `⚔️ ${city.name} 攻城受挫`,
      portrait: isWin ? 'adou' : 'zhuge_tired',
      speaker: isWin ? '大汉天子 · 刘禅' : '相父 · 诸葛亮',
      sub: isWin ? `已克 ${state.occupiedCount} / ${DATA.CITIES.length} 城` : '胜败乃兵家常事，整军再战',
      lines,
      deltas: deltaSummary,
      btnText: reachedLuoyang ? '还于旧都 · 见证大汉终章 🏆' : '传令三军，记入史册',
      onClose: () => {
        checkEndings();
      }
    });

    saveGame();
    renderAll();
  }

  // ==================== 短剧名场面事件阶段 ====================
  function pickNextEvent() {
    // 优先保证首回合出现经典“谯周劝降”或“街亭挂帅”这类高燃打脸开局
    if (state.turn === 1 && !state.usedEvents.includes('qiaozhou_surrender')) {
      return DATA.EVENTS.find(e => e.id === 'qiaozhou_surrender');
    }
    let pool = DATA.EVENTS.filter(e => !state.usedEvents.includes(e.id));
    if (pool.length === 0) {
      state.usedEvents = [];
      pool = DATA.EVENTS;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function startEventPhase() {
    if (state.endingId) return;
    AUDIO.playDrum(false);

    let ev = state.pendingEventId
      ? DATA.EVENTS.find(e => e.id === state.pendingEventId)
      : pickNextEvent();
    if (!ev) ev = DATA.EVENTS[0];

    state.pendingEventId = ev.id;
    if (!state.usedEvents.includes(ev.id)) state.usedEvents.push(ev.id);
    if (!meta.eventsSeen.includes(ev.id)) {
      meta.eventsSeen.push(ev.id);
      checkMetaUnlocks();
    }
    saveGame();

    renderEventModal(ev);
  }

  function renderEventModal(ev) {
    const origin = getOrigin(state.originId).mods;
    document.getElementById('event-tag').textContent = ev.tag;
    document.getElementById('event-month').textContent = formatEra(state.turn);
    document.getElementById('event-title').textContent = ev.title;
    document.getElementById('event-portrait').innerHTML = PORTRAITS.get(ev.portrait);
    document.getElementById('event-speaker-name').textContent = ev.speaker;
    document.getElementById('event-speaker-role').textContent = ev.role;
    document.getElementById('event-dialogue').textContent = ev.dialogue;

    const choicesWrap = document.getElementById('event-choices');
    const resultWrap = document.getElementById('event-result');
    choicesWrap.innerHTML = '';
    choicesWrap.classList.remove('hidden');
    resultWrap.classList.add('hidden');

    ev.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      const hintBadge = origin.showHistoryHint && choice.hint
        ? '<span class="choice-hint-tag">📜 历史教授剧透：最优解</span>'
        : '';
      btn.innerHTML = `
        <div class="choice-top-tags">
          <span class="choice-tag">${choice.tag || '圣裁'}</span>
          ${hintBadge}
        </div>
        <div class="choice-text">${choice.text}</div>
      `;
      btn.addEventListener('click', () => handleEventChoice(ev, choice, idx));
      choicesWrap.appendChild(btn);
    });

    document.getElementById('modal-event').classList.remove('hidden');
  }

  function handleEventChoice(ev, choice) {
    AUDIO.playGuqin(4);
    if (choice.isLazy) {
      state.lazyChoices += 1;
    }

    const actual = applyDeltas(choice.effects || {}, { isEvent: true });

    // 执行月度自然结算
    const monthly = settleMonthEnd();

    // 展示打脸反馈与月度总结
    document.getElementById('event-choices').classList.add('hidden');
    const resultWrap = document.getElementById('event-result');
    resultWrap.classList.remove('hidden');

    const stampEl = document.getElementById('slap-stamp');
    stampEl.textContent = choice.isLazy
      ? '摆烂一时爽 · 朝堂叹息'
      : (actual.shock >= 60 ? '⚡ 满朝震惊 · 降维打脸！' : '📜 圣裁已下 · 君威大振');

    document.getElementById('result-feedback').textContent = choice.feedback;
    document.getElementById('result-deltas').innerHTML = buildDeltaChipsHtml(actual);

    const netSign = monthly.foodNet >= 0 ? '+' : '';
    const healthSign = monthly.healthDelta >= 0 ? '+' : '';
    const extraTechText = monthly.techArmy > 0 || monthly.techShock > 0
      ? `<br/>⚙️ <strong>天工坊月度产出：</strong>军力 +${monthly.techArmy}，震惊 +${monthly.techShock}`
      : '';
    const lazyWarnText = monthly.wasSlacker
      ? '<br/><span style="color:#ff847a;">⚠️ 本月未亲理内政，相父通宵批阅奏折，操劳大增！</span>'
      : '';

    document.getElementById('month-summary').innerHTML = `
      <strong>【月度自动结算】</strong><br/>
      🌾 屯田入库 +${monthly.income}，大军消耗 -${monthly.upkeep}（净变化 <strong>${netSign}${monthly.foodNet}</strong>）<br/>
      🪶 相父月度操劳：<strong>${healthSign}${monthly.healthDelta}</strong>（当前 ${state.health}/100${isWolongActive() ? ' · ✨满血卧龙生效' : ''}）
      ${extraTechText}
      ${lazyWarnText}
    `;

    addLog(`🎭 朝议【${ev.title}】：${choice.tag || '圣断'}，震惊 ${actual.shock >= 0 ? '+' : ''}${actual.shock}。`);
    state.pendingEventId = null;
    saveGame();
    renderAll();
  }

  function settleMonthEnd() {
    const econ = getMonthlyEconomy();
    const tm = getTechModifiers();

    // 判断本回合是否当了“甩手掌柜”
    const activeGovernance = state.actionsThisTurn.farm + state.actionsThisTurn.tech;
    const rested = state.actionsThisTurn.rest > 0;
    const totalActions = activeGovernance + state.actionsThisTurn.recruit + state.actionsThisTurn.rest;

    let healthDelta = 0;
    let wasSlacker = false;
    if (totalActions === 0) {
      // 完全摆烂
      wasSlacker = true;
      state.lazyStreak += 1;
      healthDelta = -Math.max(4, 8 - tm.healthDecayReduce);
    } else if (!rested && activeGovernance === 0) {
      // 只打仗不理内政也不让相父休假
      wasSlacker = true;
      state.lazyStreak += 1;
      healthDelta = -Math.max(3, 6 - tm.healthDecayReduce);
    } else {
      state.lazyStreak = 0;
      if (rested) {
        healthDelta = 0; // 已休假，本月不再掉健康
      } else if (activeGovernance >= 2) {
        healthDelta = -Math.max(0, 2 - tm.healthDecayReduce);
      } else {
        healthDelta = -Math.max(1, 4 - tm.healthDecayReduce);
      }
    }

    // 应用月度粮草、健康、黑科技被动产出
    state.food = Math.max(0, state.food + econ.net);
    state.health = Math.max(0, Math.min(100, state.health + healthDelta));

    const techArmy = tm.monthlyArmyFlat;
    const techShock = tm.monthlyShockFlat;
    if (techArmy > 0) state.army += techArmy;
    if (techShock > 0) state.shock += techShock;

    if (state.food > meta.maxFoodEver) {
      meta.maxFoodEver = state.food;
      checkMetaUnlocks();
    }

    return {
      income: econ.income,
      upkeep: econ.upkeep,
      foodNet: econ.net,
      healthDelta,
      wasSlacker,
      techArmy,
      techShock
    };
  }

  function finishTurnAndAdvance() {
    AUDIO.playGuqin(1);
    document.getElementById('modal-event').classList.add('hidden');

    if (checkEndings()) return;

    // 进入下一个月
    state.turn += 1;
    state.ap = state.maxAp;
    state.siegedThisTurn = false;
    state.actionsThisTurn = { farm: 0, tech: 0, recruit: 0, rest: 0 };

    saveGame();
    renderAll();
  }

  // ==================== 多结局检测与展示 ====================
  function checkEndings() {
    if (state.endingId) return true;

    let endingKey = null;
    if (state.occupiedCount >= DATA.CITIES.length) {
      endingKey = state.health >= 85 ? 'dual_sages' : 'han_restored';
    } else if (state.health <= 0) {
      endingKey = 'star_falls';
    } else if (state.food <= 0) {
      endingKey = 'out_of_food';
    } else if (state.lazyStreak >= 4 || state.lazyChoices >= 3) {
      endingKey = 'lebusishu';
    }

    if (!endingKey) return false;

    state.endingId = endingKey;
    meta.totalRuns += 1;
    const isNewEnding = !meta.endings.includes(endingKey);
    if (isNewEnding) meta.endings.push(endingKey);
    if (endingKey === 'dual_sages' || endingKey === 'han_restored') {
      if (!meta.bestTurns || state.turn < meta.bestTurns) meta.bestTurns = state.turn;
    }
    const newlyUnlockedOrigins = checkMetaUnlocks();
    saveMeta();
    saveGame();

    showEndingModal(endingKey, newlyUnlockedOrigins);
    return true;
  }

  function showEndingModal(endingKey, newlyUnlockedOrigins = []) {
    const end = DATA.ENDINGS[endingKey];
    if (!end) return;

    if (end.theme === 'gold') AUDIO.playVictory();
    else if (end.theme === 'crimson') AUDIO.playDefeat();
    else AUDIO.playShock();

    const card = document.getElementById('ending-card');
    card.classList.toggle('theme-crimson', end.theme === 'crimson');
    document.getElementById('ending-badge').textContent = end.badge;
    document.getElementById('ending-rank').textContent = end.rank;
    document.getElementById('ending-title').textContent = end.title;
    document.getElementById('ending-subtitle').textContent = end.subtitle;
    document.getElementById('ending-epilogue').textContent = end.epilogue;

    document.getElementById('ending-stats').innerHTML = `
      <div class="ending-stat-item">历经岁月<strong>${state.turn} 个月</strong></div>
      <div class="ending-stat-item">北伐战果<strong>${state.occupiedCount} / ${DATA.CITIES.length} 城</strong></div>
      <div class="ending-stat-item">黑科技研发<strong>${state.techs.length} / ${DATA.TECHS.length} 项</strong></div>
      <div class="ending-stat-item">相父最终健康<strong>${state.health} / 100</strong></div>
    `;

    const unlockBanner = document.getElementById('ending-unlock-banner');
    if (newlyUnlockedOrigins.length > 0) {
      unlockBanner.textContent = `🎉 周目传承解锁新穿越身份：${newlyUnlockedOrigins.join('、')}！`;
      unlockBanner.classList.remove('hidden');
    } else if (meta.unlockedOrigins.length > 1) {
      unlockBanner.textContent = `✨ 已解锁 ${meta.unlockedOrigins.length}/${DATA.ORIGINS.length} 种穿越身份，新周目可自由切换天赋！`;
      unlockBanner.classList.remove('hidden');
    } else {
      unlockBanner.classList.add('hidden');
    }

    document.getElementById('modal-ending').classList.remove('hidden');
  }

  // ==================== 通用弹窗与辅助渲染 ====================
  function buildDeltaChipsHtml(deltas) {
    const items = [];
    const push = (val, label, cls) => {
      if (!val) return;
      const sign = val > 0 ? '+' : '';
      items.push(`<span class="delta-chip ${cls}">${label} ${sign}${val}</span>`);
    };
    push(deltas.food, '🌾 粮草', deltas.food > 0 ? 'pos' : 'neg');
    push(deltas.army, '⚔️ 军力', deltas.army > 0 ? 'pos' : 'neg');
    push(deltas.health, '🪶 相父健康', deltas.health > 0 ? 'pos' : 'neg');
    push(deltas.shock, '⚡ 朝堂震惊', deltas.shock > 0 ? 'shock' : 'neg');
    return items.join('');
  }

  let storyCloseCb = null;
  function openStoryModal({ tag, title, portrait, speaker, sub, lines, deltas, btnText, onClose }) {
    document.getElementById('story-tag').textContent = tag;
    document.getElementById('story-title').textContent = title;

    const pRow = document.getElementById('story-portrait-row');
    if (portrait) {
      pRow.classList.remove('hidden');
      document.getElementById('story-portrait').innerHTML = PORTRAITS.get(portrait);
      document.getElementById('story-speaker').textContent = speaker || '';
      document.getElementById('story-sub').textContent = sub || '';
    } else {
      pRow.classList.add('hidden');
    }

    const body = document.getElementById('story-log-body');
    body.innerHTML = lines.map(l => `<div class="battle-line ${l.cls || ''}">${l.text}</div>`).join('');
    document.getElementById('story-deltas').innerHTML = buildDeltaChipsHtml(deltas || {});
    document.getElementById('btn-story-close').textContent = btnText || '朕已知晓';
    storyCloseCb = onClose || null;

    document.getElementById('modal-story').classList.remove('hidden');
  }

  // ==================== 开局身份选择 & 图鉴弹窗 ====================
  function openStartModal(allowResume = false) {
    selectedOriginId = state ? state.originId : 'commuter';
    if (!meta.unlockedOrigins.includes(selectedOriginId)) selectedOriginId = 'commuter';

    renderOriginList();
    const resumeBtn = document.getElementById('btn-resume-game');
    resumeBtn.classList.toggle('hidden', !allowResume || !state || Boolean(state.endingId));
    document.getElementById('modal-start').classList.remove('hidden');
  }

  function renderOriginList() {
    const wrap = document.getElementById('origin-list');
    wrap.innerHTML = '';
    DATA.ORIGINS.forEach(o => {
      const unlocked = meta.unlockedOrigins.includes(o.id);
      const isSelected = o.id === selectedOriginId;
      const card = document.createElement('div');
      card.className = `origin-card ${isSelected ? 'selected' : ''} ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `
        <div class="origin-head">
          <span class="origin-name">${o.icon} ${o.name} · ${o.title}</span>
          <span class="origin-tag">${unlocked ? (isSelected ? '✓ 已选' : o.tag) : '🔒 未解锁'}</span>
        </div>
        <div class="origin-desc">${o.desc}</div>
        ${unlocked
          ? `<ul class="origin-perks">${o.perks.map(p => `<li>${p}</li>`).join('')}</ul>`
          : `<div class="origin-lock-tip">解锁条件：${o.unlockCondition}</div>`
        }
      `;
      if (unlocked) {
        card.addEventListener('click', () => {
          AUDIO.playGuqin(3);
          selectedOriginId = o.id;
          renderOriginList();
        });
      }
      wrap.appendChild(card);
    });
  }

  function openCodexModal() {
    AUDIO.playGuqin(2);
    document.getElementById('codex-stats-row').innerHTML = `
      <div class="ending-stat-item">已达结局<strong>${meta.endings.length} / ${Object.keys(DATA.ENDINGS).length}</strong></div>
      <div class="ending-stat-item">穿越身份<strong>${meta.unlockedOrigins.length} / ${DATA.ORIGINS.length}</strong></div>
      <div class="ending-stat-item">最快统一<strong>${meta.bestTurns ? meta.bestTurns + '月' : '未达成'}</strong></div>
    `;

    const list = document.getElementById('codex-endings-list');
    list.innerHTML = Object.values(DATA.ENDINGS).map(end => {
      const done = meta.endings.includes(end.id);
      return `
        <div class="codex-ending-item ${done ? 'unlocked' : ''}">
          <div class="codex-ending-icon">${done ? end.badge : '❓'}</div>
          <div class="codex-ending-info">
            <strong>${done ? `${end.title}（${end.rank}）` : '？？？未解锁结局'}</strong>
            <small>${done ? end.subtitle : '继续探索不同北伐路线与相父命运以解锁'}</small>
          </div>
        </div>
      `;
    }).join('');

    document.getElementById('modal-codex').classList.remove('hidden');
  }

  // ==================== 界面全量渲染 ====================
  function renderHUD() {
    const origin = getOrigin(state.originId);
    const econ = getMonthlyEconomy();
    const wolong = isWolongActive();

    document.getElementById('era-text').textContent = formatEra(state.turn);
    document.getElementById('origin-pill').textContent = `${origin.icon} ${origin.name}`;
    document.getElementById('wolong-pill').classList.toggle('hidden', !wolong);

    animateStatValue('food', state.food);
    animateStatValue('army', state.army);
    animateStatValue('health', state.health);
    animateStatValue('shock', state.shock);

    // 粮草收支预览
    const netEl = document.getElementById('food-net-hint');
    netEl.textContent = `${econ.net >= 0 ? '+' : ''}${econ.net}/月`;
    netEl.className = `stat-delta-hint ${econ.net >= 0 ? 'pos' : 'neg'}`;

    // 战力倍率
    const pMult = getEffectivePowerMultiplier();
    document.getElementById('army-power-hint').textContent = `战力×${pMult.toFixed(2)}`;

    // 健康进度条与状态提示
    document.getElementById('health-bar-fill').style.width = `${state.health}%`;
    const hHint = document.getElementById('health-status-hint');
    if (wolong) {
      hHint.textContent = '满血卧龙';
      hHint.className = 'stat-delta-hint pos';
    } else if (state.health <= 25) {
      hHint.textContent = '病危告警';
      hHint.className = 'stat-delta-hint neg';
    } else if (state.health < 50) {
      hHint.textContent = '劳累过度';
      hHint.className = 'stat-delta-hint neg';
    } else {
      hHint.textContent = '精神尚可';
      hHint.className = 'stat-delta-hint';
    }

    document.getElementById('stat-food-card').classList.toggle('danger-pulse', state.food < 260);
    const hCard = document.getElementById('stat-health-card');
    hCard.classList.toggle('danger-pulse', state.health <= 25);
    hCard.classList.toggle('wolong-active', wolong);

    document.getElementById('btn-sound').textContent = AUDIO.isMuted() ? '🔇' : '🔊';
  }

  function renderCourtPane() {
    // 精力点
    const dotsWrap = document.getElementById('ap-dots');
    dotsWrap.innerHTML = '';
    for (let i = 0; i < state.maxAp; i++) {
      const d = document.createElement('span');
      d.className = `ap-dot ${i < state.ap ? 'filled' : ''}`;
      dotsWrap.appendChild(d);
    }
    document.getElementById('ap-num').textContent = `${state.ap}/${state.maxAp}`;

    // 相父头像与实时语录
    const isTired = state.health < 45;
    document.getElementById('advisor-avatar').innerHTML = PORTRAITS.get(isTired ? 'zhuge_tired' : 'zhuge_happy');
    let quote = '“陛下亲理万机，大汉中兴指日可待。请先屯田积粮、研发天工奇器。”';
    if (state.health > 85) {
      quote = '“得陛下强制休养，亮只觉神清气爽、宛如重回隆中！今日纵有十万魏军，亦不过土鸡瓦犬！”';
    } else if (state.health <= 25) {
      quote = '“咳咳……臣虽力竭，然北伐未成……陛下，若不介意，可否批臣一日休假？”';
    } else if (state.food < 300) {
      quote = '“陛下，粮仓已见告急！兵马未动粮草先行，当务之急乃汉中屯田！”';
    } else if (state.ap === 0) {
      quote = '“本月内政已悉数安排妥当，陛下可击鼓升朝，听取前线与朝堂急报！”';
    }
    document.getElementById('advisor-quote').textContent = quote;

    // 四个内政指令卡预览与可用态
    const farmGain = getFarmActionGain();
    const recStats = getRecruitActionStats();
    const noAp = state.ap <= 0;

    document.getElementById('preview-farm').textContent = `月产 +${farmGain.monthlyGain} · 现得 +${farmGain.instantFood} 粮`;
    document.getElementById('act-farm').disabled = noAp;

    const affordableTechCount = DATA.TECHS.filter(t =>
      !hasTech(t.id) &&
      (!t.require || hasTech(t.require)) &&
      state.shock >= getTechShockCost(t)
    ).length;

    document.getElementById('preview-tech').textContent = affordableTechCount > 0
      ? `✨ 有 ${affordableTechCount} 项黑科技可立刻研发！`
      : `已研发 ${state.techs.length}/${DATA.TECHS.length} 项 · 点此查看`;
    document.getElementById('nav-tech-badge').classList.toggle('hidden', affordableTechCount === 0 || noAp);

    document.getElementById('cost-recruit').textContent = `1 精力 · ${recStats.foodCost}粮`;
    document.getElementById('preview-recruit').textContent = `军力 +${recStats.armyGain} · 提升攻城胜率`;
    document.getElementById('act-recruit').disabled = noAp || state.food <= recStats.foodCost;

    document.getElementById('act-rest').disabled = noAp;
    document.getElementById('preview-rest').textContent = state.health > 85
      ? '维持满血卧龙 · 触发新彩蛋'
      : '健康 +12~16 · 冲击 >85 满血卧龙';

    // 迷你北伐条
    const nextCity = DATA.CITIES[state.occupiedCount];
    const miniBar = document.getElementById('mini-route-bar');
    if (nextCity) {
      const ev = getSiegeEvaluation(nextCity);
      document.getElementById('mini-next-city').textContent = `${nextCity.name}（${nextCity.subtitle}）`;
      document.getElementById('mini-route-status').textContent = ev.canLaunch
        ? `🔥 胜率 ${ev.winRate}% · 可发兵攻城 ▸`
        : `需军力 ${nextCity.reqArmy} / 粮 ${ev.foodCost} ▸`;
      miniBar.classList.toggle('ready', ev.canLaunch);
      document.getElementById('nav-siege-badge').classList.toggle('hidden', !ev.canLaunch);
    } else {
      document.getElementById('mini-next-city').textContent = '洛阳已克';
      document.getElementById('mini-route-status').textContent = '季汉中兴 🏆';
      miniBar.classList.remove('ready');
      document.getElementById('nav-siege-badge').classList.add('hidden');
    }

    // 甩手掌柜警告与推进按钮状态
    const totalUsed = state.actionsThisTurn.farm + state.actionsThisTurn.tech + state.actionsThisTurn.recruit + state.actionsThisTurn.rest;
    const warnEl = document.getElementById('lazy-warning');
    if (totalUsed === 0) {
      warnEl.textContent = '⚠️ 尚未批阅政务（直接下月相父健康大降）';
    } else {
      warnEl.textContent = `本月已理政 ${totalUsed} 次`;
    }

    const cta = document.getElementById('btn-next-phase');
    cta.classList.toggle('pulse-ready', state.ap === 0);
    document.getElementById('cta-main-title').textContent = state.ap === 0
      ? '🥁 精力已毕 · 击鼓升朝触发本月名场面！'
      : `🥁 击鼓升朝 · 进入本月事件（尚余 ${state.ap} 精力）`;

    // 渲染日志
    document.getElementById('log-list').innerHTML = state.logs
      .slice(0, 6)
      .map(l => `<li>${l}</li>`)
      .join('');
  }

  function renderTechPane() {
    document.getElementById('tech-count-text').textContent = `已研发 ${state.techs.length} / ${DATA.TECHS.length} 项发明`;
    const list = document.getElementById('tech-list');
    list.innerHTML = '';

    DATA.TECHS.forEach(tech => {
      const done = hasTech(tech.id);
      const reqTech = tech.require ? DATA.TECHS.find(t => t.id === tech.require) : null;
      const reqMet = !tech.require || hasTech(tech.require);
      const cost = getTechShockCost(tech);
      const canBuild = !done && reqMet && state.ap > 0 && state.shock >= cost;

      const card = document.createElement('div');
      card.className = `tech-card ${done ? 'researched' : ''} ${!reqMet ? 'locked' : ''}`;
      card.innerHTML = `
        <div class="tech-top">
          <div class="tech-title-wrap">
            <span class="tech-icon">${tech.icon}</span>
            <div>
              <span class="tech-name">${tech.name}</span>
              <span class="tech-era">${tech.era}</span>
            </div>
          </div>
          ${done ? '<span class="tech-stamp">已告成</span>' : ''}
        </div>
        <div class="tech-effect">✦ ${tech.effectDesc}</div>
        <div class="tech-flavor">${tech.flavor}</div>
        <div class="tech-bottom">
          <span class="tech-req">${
            done
              ? '永久国力加成生效中'
              : (reqTech ? `前置：${reqTech.name}${reqMet ? ' ✓' : ' (未研)'}` : '无前置要求 · 随时可研')
          }</span>
          ${done ? '' : `<button class="btn-tech-build" type="button" ${canBuild ? '' : 'disabled'}>
            ${!reqMet ? '需先研前置' : (state.ap <= 0 ? '本月精力不足' : `研发 · 1精力 + ${cost}⚡`)}
          </button>`}
        </div>
      `;

      const btn = card.querySelector('.btn-tech-build');
      if (btn) {
        btn.addEventListener('click', () => doBuildTech(tech.id));
      }
      list.appendChild(card);
    });
  }

  function renderMapPane() {
    document.getElementById('campaign-progress-text').textContent = `已克 ${state.occupiedCount} / ${DATA.CITIES.length} 城`;
    const mapWrap = document.getElementById('route-map');
    mapWrap.innerHTML = '';

    DATA.CITIES.forEach((city, idx) => {
      const isOccupied = idx < state.occupiedCount;
      const isTarget = idx === state.occupiedCount;
      const statusCls = isOccupied ? 'occupied' : (isTarget ? 'current-target' : 'future');

      const node = document.createElement('div');
      node.className = `city-node ${statusCls}`;
      node.innerHTML = `
        <div class="city-marker">${isOccupied ? '汉' : (idx + 1)}</div>
        <div class="city-info">
          <div class="city-name-row">
            <span class="city-name">${city.name}</span>
            <span class="city-sub">${city.subtitle}</span>
          </div>
          <div class="city-req-row">${
            idx === 0
              ? '北伐大本营 · 稳固后方'
              : (isOccupied
                ? `已光复 · 屯粮月贡 +${city.reward.monthlyFoodBonus}`
                : `守将：${city.commander} · 推荐军力 ${city.reqArmy}`)
          }</div>
        </div>
        ${isOccupied ? '<span class="city-status-pill done">已克复</span>' : ''}
        ${isTarget ? '<span class="city-status-pill target">当前目标</span>' : ''}
      `;
      mapWrap.appendChild(node);
    });

    const siegePanel = document.getElementById('siege-panel');
    const target = DATA.CITIES[state.occupiedCount];
    if (!target) {
      siegePanel.innerHTML = `
        <div class="siege-title">🏆 洛阳已克 · 天下归汉！</div>
        <p class="siege-desc">四百年大汉江山重归正统，九州清晏！</p>
      `;
      return;
    }

    const ev = getSiegeEvaluation(target);
    siegePanel.innerHTML = `
      <div class="siege-head">
        <span class="siege-title">⚔️ 攻略目标：${target.name}</span>
        <span class="siege-commander">敌将：${target.commander}</span>
      </div>
      <p class="siege-desc">${target.desc}</p>
      <div class="siege-metrics">
        <div class="siege-metric-box">
          <span>我方军力 / 门槛</span>
          <strong class="${ev.meetsReqArmy ? 'ok' : (ev.meetsMinArmy ? '' : 'warn')}">${state.army} / ${target.reqArmy}</strong>
        </div>
        <div class="siege-metric-box">
          <span>行军消耗粮草</span>
          <strong class="${ev.meetsFood ? 'ok' : 'warn'}">${ev.foodCost} 粮</strong>
        </div>
        <div class="siege-metric-box">
          <span>推演预估胜率</span>
          <strong class="${ev.winRate >= 75 ? 'ok' : (ev.winRate < 50 ? 'warn' : '')}">${ev.winRate}%</strong>
        </div>
      </div>
      <button class="btn-siege" id="btn-launch-siege" type="button" ${ev.canLaunch ? '' : 'disabled'}>
        ${state.siegedThisTurn
          ? '本月已出兵 · 请下月再战'
          : (!ev.meetsMinArmy
            ? `军力不足（至少需 ${Math.round(target.reqArmy * 0.85)} 军力）`
            : (!ev.meetsFood
              ? `粮草不足（需超过 ${ev.foodCost} 粮草）`
              : `🥁 击鼓出征 · 发兵攻打${target.name}（胜率 ${ev.winRate}%）`))}
      </button>
    `;

    const launchBtn = document.getElementById('btn-launch-siege');
    if (launchBtn) {
      launchBtn.addEventListener('click', doSiege);
    }
  }

  function renderAll() {
    if (!state) return;
    renderHUD();
    renderCourtPane();
    renderTechPane();
    renderMapPane();
  }

  // ==================== 导航与交互绑定 ====================
  function switchTab(tab) {
    AUDIO.playGuqin(0);
    activeTab = tab;
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.pane').forEach(p => {
      p.classList.remove('active');
    });
    const targetPane = document.getElementById(`pane-${tab}`);
    if (targetPane) targetPane.classList.add('active');
  }

  function bindEvents() {
    // 首次触摸解锁 iOS AudioContext
    document.addEventListener('pointerdown', () => AUDIO.unlock(), { once: true });

    // 底部导航
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // 手机端迷你北伐条点击切到北伐沙盘
    document.getElementById('mini-route-bar').addEventListener('click', () => switchTab('map'));

    // 四大内政按钮
    document.getElementById('act-farm').addEventListener('click', doFarm);
    document.getElementById('act-tech').addEventListener('click', () => switchTab('tech'));
    document.getElementById('act-recruit').addEventListener('click', doRecruit);
    document.getElementById('act-rest').addEventListener('click', doRestZhuge);

    // 进入事件阶段 / 完成本月
    document.getElementById('btn-next-phase').addEventListener('click', startEventPhase);
    document.getElementById('btn-finish-turn').addEventListener('click', finishTurnAndAdvance);

    // 战报/彩蛋弹窗关闭
    document.getElementById('btn-story-close').addEventListener('click', () => {
      AUDIO.playGuqin(1);
      document.getElementById('modal-story').classList.add('hidden');
      if (storyCloseCb) {
        const fn = storyCloseCb;
        storyCloseCb = null;
        fn();
      }
    });

    // 顶部控制按钮
    document.getElementById('btn-sound').addEventListener('click', () => {
      const m = AUDIO.toggleMute();
      document.getElementById('btn-sound').textContent = m ? '🔇' : '🔊';
    });
    document.getElementById('btn-codex').addEventListener('click', openCodexModal);
    document.getElementById('btn-menu').addEventListener('click', () => {
      AUDIO.playGuqin(1);
      openStartModal(true);
    });

    // 图鉴关闭与重开
    document.getElementById('btn-close-codex').addEventListener('click', () => {
      document.getElementById('modal-codex').classList.add('hidden');
    });
    document.getElementById('btn-close-codex-2').addEventListener('click', () => {
      document.getElementById('modal-codex').classList.add('hidden');
    });
    document.getElementById('btn-open-restart').addEventListener('click', () => {
      document.getElementById('modal-codex').classList.add('hidden');
      openStartModal(true);
    });

    // 结局弹窗按钮
    document.getElementById('btn-new-cycle').addEventListener('click', () => {
      document.getElementById('modal-ending').classList.add('hidden');
      openStartModal(false);
    });
    document.getElementById('btn-ending-codex').addEventListener('click', () => {
      openCodexModal();
    });

    // 开局选择身份按钮
    document.getElementById('btn-start-game').addEventListener('click', () => {
      AUDIO.unlock();
      AUDIO.playDrum(true);
      state = createNewState(selectedOriginId);
      displayedVals.food = state.food;
      displayedVals.army = state.army;
      displayedVals.health = state.health;
      displayedVals.shock = state.shock;
      saveGame();
      document.getElementById('modal-start').classList.add('hidden');
      document.getElementById('modal-ending').classList.add('hidden');
      switchTab('court');
      renderAll();
    });

    document.getElementById('btn-resume-game').addEventListener('click', () => {
      AUDIO.playGuqin(2);
      document.getElementById('modal-start').classList.add('hidden');
    });

    // 防止 iOS 双击缩放与手势缩放
    document.addEventListener('gesturestart', e => e.preventDefault());
    document.addEventListener('gesturechange', e => e.preventDefault());
    document.addEventListener('gestureend', e => e.preventDefault());
  }

  // ==================== 注册 Service Worker（100% 离线 PWA） ====================
  function registerSW() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  // ==================== 启动入口 ====================
  function init() {
    bindEvents();
    registerSW();

    const saved = loadGame();
    if (saved && saved.turn) {
      state = saved;
      displayedVals.food = state.food;
      displayedVals.army = state.army;
      displayedVals.health = state.health;
      displayedVals.shock = state.shock;
      renderAll();

      if (state.endingId) {
        showEndingModal(state.endingId, []);
      } else if (state.pendingEventId) {
        const ev = DATA.EVENTS.find(e => e.id === state.pendingEventId);
        if (ev) renderEventModal(ev);
      }
    } else {
      state = createNewState('commuter');
      displayedVals.food = state.food;
      displayedVals.army = state.army;
      displayedVals.health = state.health;
      displayedVals.shock = state.shock;
      renderAll();
      openStartModal(false);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
