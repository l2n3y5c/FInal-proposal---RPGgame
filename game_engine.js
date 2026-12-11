/* ==========================================================================
   Ashes of Aurelia — Core Tactical Engine, Ecosystem AI, Typing Incantations & Meta UI Curses (game_engine.js)
   Requires: game_data.js (window.GAME_DATA, window.GAME_HELPERS)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.GAME_DATA;
  const HELPERS = window.GAME_HELPERS;
  const CFG = DATA.CONFIG;

  /* ==============================
     RUNTIME & META STATE
     ============================== */
  let lang = "ZH";
  let selectedDiff = "1";
  let guideOpen = false;
  let legendOpen = false;
  let soundEnabled = true;
  let audioCtx = null;

  let gameState = null;
  let activeCombat = null;
  let activeModal = null; // { type, data }
  let trapFlashTimer = null;
  let incantState = null; // { mode: "pick"|"typing", spell, typed, endTime, totalMs, timerId }
  let testerUnlocked = sessionStorage.getItem("aoa_tester_unlocked") === "1";
  let testerMode = sessionStorage.getItem("aoa_tester_mode") === "1";
  let titleTapCount = 0;
  let titleTapTimer = null;
  let autoDemoActive = false;
  let autoDemoRunId = 0;
  let autoDemoMode = null;

  function clearIncantTimer() {
    if (incantState && incantState.timerId) {
      clearInterval(incantState.timerId);
      incantState.timerId = null;
    }
  }

  /* ==============================
     8-BIT WEB AUDIO SYNTHESIZER
     ============================== */
  function playTone(freq, duration = 0.08, type = "square", delay = 0, vol = 0.055) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + delay);
      osc.stop(audioCtx.currentTime + delay + duration);
    } catch (_) {}
  }

  const SFX = {
    step: () => playTone(200, 0.035, "triangle", 0, 0.038),
    wall: () => playTone(105, 0.075, "sawtooth", 0, 0.045),
    hit: () => { playTone(310, 0.06, "square", 0); playTone(175, 0.085, "sawtooth", 0.04); },
    crit: () => { playTone(520, 0.07, "square", 0); playTone(790, 0.12, "square", 0.05); playTone(140, 0.16, "sawtooth", 0.08, 0.075); },
    hurt: () => { playTone(165, 0.11, "sawtooth", 0, 0.065); playTone(110, 0.14, "sawtooth", 0.06, 0.065); },
    dodge: () => { playTone(480, 0.05, "sine", 0); playTone(640, 0.06, "sine", 0.04); },
    chest: () => { playTone(523, 0.07, "triangle", 0); playTone(659, 0.07, "triangle", 0.07); playTone(784, 0.14, "triangle", 0.14); },
    heal: () => { playTone(440, 0.08, "sine", 0); playTone(660, 0.13, "sine", 0.07); },
    levelUp: () => { [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.095, "square", i * 0.075)); },
    boom: () => { playTone(120, 0.22, "sawtooth", 0, 0.09); playTone(68, 0.28, "square", 0.05, 0.08); },
    stealth: () => { playTone(380, 0.09, "sine", 0, 0.04); playTone(260, 0.12, "sine", 0.06, 0.04); },
    lever: () => { playTone(280, 0.07, "square", 0); playTone(420, 0.11, "square", 0.08); },
    afflict: () => { [220, 196, 175, 130].forEach((f, i) => playTone(f, 0.15, "sawtooth", i * 0.1, 0.07)); },
    portal: () => { [330, 440, 660, 880].forEach((f, i) => playTone(f, 0.1, "sine", i * 0.07, 0.06)); },
    trapPing: () => playTone(880, 0.05, "sine", 0, 0.03),
    chantOk: () => { [440, 554, 659, 880].forEach((f, i) => playTone(f, 0.08, "triangle", i * 0.05, 0.06)); },
    sheep: () => { playTone(520, 0.14, "sawtooth", 0, 0.06); playTone(460, 0.18, "sawtooth", 0.14, 0.06); },
    glitch: () => { playTone(95, 0.1, "sawtooth", 0, 0.07); playTone(620, 0.06, "square", 0.05, 0.05); playTone(120, 0.14, "sawtooth", 0.1, 0.07); },
    heartbeat: () => { playTone(72, 0.12, "sine", 0, 0.09); playTone(64, 0.14, "sine", 0.16, 0.07); },
    death: () => { [290, 230, 170, 110].forEach((f, i) => playTone(f, 0.2, "sawtooth", i * 0.16, 0.075)); }
  };

  /* ==============================
     META PERSISTENCE (VAULT, LORE, NEMESIS, GRAVES, ACHIEVEMENTS)
     ============================== */
  function defaultMeta() {
    return {
      lang: "ZH",
      vault: { gold: 0, gear: [] },
      lore: [],
      achievements: [],
      equippedTitle: "novice",
      nemeses: [],
      graves: [],
      discoveredGear: [],
      puzzlesSolved: 0,
      vaultsCracked: 0,
      totalKills: 0,
      mimicsSlain: 0,
      barrelsDetonated: 0,
      infightKills: 0,
      forbiddenCasts: 0,
      sheepCount: 0,
      endings: [],
      deepestFloor: 0,
      lastCommanderName: "",
      leaderboard: [],
      hideWelcome: false
    };
  }

  function loadMeta() {
    try {
      const raw = localStorage.getItem(CFG.META_KEY);
      if (!raw) return defaultMeta();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaultMeta(), parsed, {
        vault: Object.assign({ gold: 0, gear: [] }, parsed.vault || {})
      });
      if (!Array.isArray(merged.discoveredGear)) merged.discoveredGear = [];
      for (const gId of merged.vault.gear) {
        if (!merged.discoveredGear.includes(gId)) merged.discoveredGear.push(gId);
      }
      if (!DATA.TITLES[merged.equippedTitle]) merged.equippedTitle = "novice";
      if (!Array.isArray(merged.leaderboard)) merged.leaderboard = [];
      if (typeof merged.lastCommanderName !== "string") merged.lastCommanderName = "";
      return merged;
    } catch (_) {
      return defaultMeta();
    }
  }

  let meta = loadMeta();
  lang = meta.lang || "ZH";

  function saveMeta() {
    meta.lang = lang;
    try { localStorage.setItem(CFG.META_KEY, JSON.stringify(meta)); } catch (_) {}
  }

  /* ==============================
     TRANSLATION & TOAST HELPERS
     ============================== */
  function tr(key, vars = {}) {
    let s = (DATA.I18N[lang] && DATA.I18N[lang][key]) || DATA.I18N.EN[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      s = s.replaceAll(`{${k}}`, String(v));
    }
    return s;
  }

  function showToast(text, cls = "") {
    const box = document.getElementById("toast-container");
    if (!box) return;
    const el = document.createElement("div");
    el.className = `toast ${cls}`.trim();
    el.textContent = text;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function addLog(text, color = "") {
    if (!gameState) return;
    gameState.logs.unshift({ text, color });
    if (gameState.logs.length > 45) gameState.logs.pop();
  }

  function unlockAchievement(id) {
    if (!DATA.ACHIEVEMENTS[id]) return;
    if (meta.achievements.includes(id)) return;
    meta.achievements.push(id);
    saveMeta();
    SFX.levelUp();
    const title = DATA.ACHIEVEMENTS[id].title[lang];
    showToast(`🏆 ${lang === "ZH" ? "解鎖成就" : "Achievement"}: ${title}`, "");
  }

  function unlockLoreShard(shardId) {
    const shard = DATA.LORE_SHARDS.find(s => s.id === shardId);
    if (!shard) return false;
    if (!meta.lore.includes(shardId)) {
      meta.lore.push(shardId);
      saveMeta();
      showToast(`📜 ${lang === "ZH" ? "收錄故事碎片" : "Lore Shard"}: ${shard.title[lang]}`, "toast-lore");
      if (meta.lore.length >= DATA.LORE_SHARDS.length) unlockAchievement("lore_collector");
      return true;
    }
    return false;
  }

  function pickRandomUnownedLore() {
    const curFloor = (gameState && gameState.campaign) ? gameState.campaign.floor : 1;
    // Strictly enforce minFloor so early floors NEVER spoil late-game shards
    const missing = DATA.LORE_SHARDS.filter(s => !meta.lore.includes(s.id) && (s.minFloor || 1) <= curFloor);
    if (!missing.length) return null;
    return missing[Math.floor(Math.random() * missing.length)];
  }

  function countLoreByCat(cat) {
    return DATA.LORE_SHARDS.filter(s => s.cat === cat && meta.lore.includes(s.id)).length;
  }

  /* ==============================
     STAT & BUILD CALCULATORS
     ============================== */
  function getDiffCfg(c = null) {
    const k = c ? (c.diff_key || "1") : selectedDiff;
    return DATA.DIFFICULTIES[k] || DATA.DIFFICULTIES["1"];
  }

  function getSkillLv(skillId) {
    if (!gameState) return 0;
    return gameState.campaign.skills[skillId] || 0;
  }

  function hasGear(gearId) {
    return !!(gameState && gameState.player.gear.includes(gearId));
  }

  function hasPact(pactId) {
    return !!(gameState && gameState.campaign.pacts.includes(pactId));
  }

  function getPlayerAtk() {
    const { player, campaign } = gameState;
    let atk = player.atk + player.str * 2;
    if (hasPact("blood_chalice")) atk = Math.round(atk * 1.65);
    if (campaign.affliction === "fearful") atk = Math.round(atk * 0.85);
    if (campaign.affliction === "frenzied") atk = Math.round(atk * 1.30);
    return Math.max(1, atk);
  }

  function getPlayerDodge() {
    const { player } = gameState;
    let dodge = Math.min(0.45, player.agi * 0.02);
    const keen = getSkillLv("r_keen");
    dodge += [0, 0.05, 0.10, 0.14, 0.18][Math.min(4, keen)];
    return Math.min(0.60, dodge);
  }

  function getPlayerCritChance() {
    return Math.min(0.65, 0.14 + gameState.player.agi * 0.02);
  }

  function getPlayerCritMult() {
    let mult = 1.85 + gameState.player.str * 0.04;
    if (meta.equippedTitle === "madking" && gameState.campaign.stress >= 60) {
      mult += 0.20;
    }
    return mult;
  }

  function getEffectiveVision(c = gameState.campaign) {
    if (c.pacts.includes("blind_prophet")) return 1;
    const cfg = getDiffCfg(c);
    let vis = c.vision;
    if (c.skills && (c.skills.r_keen || 0) >= 4) vis += 1;
    if (gameState && hasGear("eternal_torch")) {
      vis += 2;
      return vis; // Everflame Torch dispels miasma
    }
    if (c.floor >= cfg.miasma_floor) vis -= 1;
    return Math.max(1, vis);
  }

  function isBloodlust(c = gameState.campaign) {
    return c.floor >= getDiffCfg(c).hunter_frenzy_floor;
  }

  function getShopQuotaMax(c = gameState.campaign) {
    let q = getDiffCfg(c).shop_quota + Math.floor(Math.max(0, (c.floor || 1) - 1) / 3);
    if ((c.skills && (c.skills.a_transmute || 0) >= 2)) q += 1;
    return q;
  }

  function getBagLimit() {
    return (gameState && gameState.player && gameState.player.bagLimit) ? gameState.player.bagLimit : CFG.BAG_LIMIT;
  }

  function getCommanderName(c = gameState.campaign) {
    const cls = DATA.CLASSES[c.class_id].name[lang];
    const base = (c && c.commander_name && c.commander_name.trim()) ? c.commander_name.trim() : tr("defaultCmdName");
    return lang === "ZH" ? `${base}（${cls}）` : `${base} (${cls})`;
  }

  function addStress(rawAmt) {
    if (!gameState || rawAmt === 0) return;
    const { player, campaign } = gameState;
    if (rawAmt > 0) {
      let mult = getDiffCfg(campaign).stress_mult;
      mult *= Math.max(0.55, 1 - player.int * 0.02);
      const ward = getSkillLv("a_ward");
      mult *= (1 - [0, 0.12, 0.22, 0.32, 0.40][Math.min(4, ward)]);
      if (meta.equippedTitle === "chronicler") mult *= 0.85;
      if (countLoreByCat("pact") >= 4) mult *= 0.85;
      const finalAmt = Math.max(1, Math.round(rawAmt * mult));
      campaign.stress = Math.min(CFG.STRESS_MAX, campaign.stress + finalAmt);
      if (campaign.stress >= CFG.STRESS_MAX && !campaign.affliction) {
        const keys = Object.keys(DATA.AFFLICTIONS);
        const pick = keys[Math.floor(Math.random() * keys.length)];
        campaign.affliction = pick;
        SFX.afflict();
        addLog(tr("afflictTrigger", { aff: DATA.AFFLICTIONS[pick].name[lang] }), "log-magenta");
        showToast(`🧠 ${DATA.AFFLICTIONS[pick].name[lang]}!`, "toast-purple");
      }
    } else {
      campaign.stress = Math.max(0, campaign.stress + rawAmt);
      if (campaign.affliction && campaign.stress < 70) {
        const old = DATA.AFFLICTIONS[campaign.affliction].name[lang];
        campaign.affliction = null;
        addLog(tr("afflictCure", { aff: old }), "log-teal");
      }
    }
  }

  function gainGold(rawAmt) {
    const mult = hasPact("gilded_burden") ? 2 : 1;
    const gained = Math.round(rawAmt * mult);
    gameState.player.gold += gained;
    return gained;
  }

  function getExpToNextLevel(lv) {
    return 80 + lv * 35;
  }

  function gainExp(amount) {
    const { player, campaign } = gameState;
    campaign.exp += amount;
    while (campaign.exp >= getExpToNextLevel(campaign.level)) {
      campaign.exp -= getExpToNextLevel(campaign.level);
      campaign.level += 1;
      const gotTp = (campaign.level % 2 === 0);
      if (gotTp) campaign.talent_points += 1;
      campaign.attr_points += 1;
      player.max_hp += 8;
      player.hp = Math.min(player.max_hp, player.hp + 15);
      SFX.levelUp();
      const tpBonus = gotTp ? (lang === "ZH" ? "、天賦點 +1" : ", +1 TP") : "";
      addLog(tr("lvlUp", { lv: campaign.level, tpBonus }), "log-cyan");
    }
  }

  function addToBag(itemId) {
    const { player } = gameState;
    if (player.inventory.length >= getBagLimit()) return false;
    player.inventory.push(itemId);
    return true;
  }

  /* ==============================
     PROCEDURAL DUNGEON GENERATOR (10x10 -> 14x14)
     ============================== */
  function getDepthHpMult(floor) {
    return 1 + (floor - 1) * 0.14 + Math.pow(Math.max(0, floor - 3), 1.45) * 0.06;
  }

  function generateSolvableLightsBoard(floor) {
    // Start from solved (all true) and apply 3-5 distinct toggles so it is guaranteed solvable
    const board = Array(9).fill(true);
    const steps = floor >= 6 ? 5 : (floor >= 4 ? 4 : 3);
    const picks = [0,1,2,3,4,5,6,7,8].sort(() => Math.random() - 0.5).slice(0, steps);
    const flip = idx => {
      const r = Math.floor(idx / 3), c = idx % 3;
      const targets = [[r, c], [r-1, c], [r+1, c], [r, c-1], [r, c+1]];
      for (const [nr, nc] of targets) {
        if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) board[nr * 3 + nc] = !board[nr * 3 + nc];
      }
    };
    picks.forEach(flip);
    if (board.every(Boolean)) flip(4);
    return board;
  }

  function generateRuneSecret(len) {
    const runes = ["🔥", "❄️", "⚡", "🌙"];
    const secret = [];
    for (let i = 0; i < len; i++) secret.push(runes[Math.floor(Math.random() * runes.length)]);
    return secret;
  }

  function generateFloor(floor, diffCfg) {
    const size = HELPERS.getMapSizeForFloor(floor);
    const grid = Array.from({ length: size }, () => Array(size).fill("#"));
    const maxC = size - 2;

    // 1. Primary winding spine from (1,1) to (maxC, maxC)
    let cx = 1, cy = 1;
    grid[cy][cx] = ".";
    while (cx !== maxC || cy !== maxC) {
      const moves = [];
      if (cx < maxC) moves.push([1, 0]);
      if (cy < maxC) moves.push([0, 1]);
      if (cx > 1 && Math.random() < 0.28) moves.push([-1, 0]);
      if (cy > 1 && Math.random() < 0.28) moves.push([0, -1]);
      const [dx, dy] = moves[Math.floor(Math.random() * moves.length)];
      cx = Math.max(1, Math.min(maxC, cx + dx));
      cy = Math.max(1, Math.min(maxC, cy + dy));
      grid[cy][cx] = ".";
    }

    // 2. Carve interconnected rooms & tactical corridors for kiting/flanking
    const roomCount = 4 + Math.floor(size / 3);
    for (let r = 0; r < roomCount; r++) {
      const rw = 2 + Math.floor(Math.random() * 2);
      const rh = 2 + Math.floor(Math.random() * 2);
      const rx = 1 + Math.floor(Math.random() * (size - rw - 2));
      const ry = 1 + Math.floor(Math.random() * (size - rh - 2));
      for (let y = ry; y < ry + rh; y++) {
        for (let x = rx; x < rx + rw; x++) grid[y][x] = ".";
      }
      // Connect room center to (1,1) or spine via L-corridor
      let tx = rx, ty = ry;
      const targetX = Math.max(1, Math.min(maxC, Math.floor(size / 2)));
      const targetY = Math.max(1, Math.min(maxC, Math.floor(size / 2)));
      while (tx !== targetX) { tx += tx < targetX ? 1 : -1; grid[ty][tx] = "."; }
      while (ty !== targetY) { ty += ty < targetY ? 1 : -1; grid[ty][tx] = "."; }
    }

    // 3. Carve a central rectangular patrol loop (for FOE from Floor 2+)
    const loopMin = 3;
    const loopMax = size - 4;
    const foeLoop = [];
    for (let x = loopMin; x <= loopMax; x++) { grid[loopMin][x] = "."; foeLoop.push([x, loopMin]); }
    for (let y = loopMin + 1; y <= loopMax; y++) { grid[y][loopMax] = "."; foeLoop.push([loopMax, y]); }
    for (let x = loopMax - 1; x >= loopMin; x--) { grid[loopMax][x] = "."; foeLoop.push([x, loopMax]); }
    for (let y = loopMax - 1; y > loopMin; y--) { grid[y][loopMin] = "."; foeLoop.push([loopMin, y]); }

    // 4. Carve a Spatial Puzzle Vault alcove in top-right corner: locked door + treasure tile
    const doorPos = [maxC - 1, 1];
    const vaultPos = [maxC, 1];
    grid[1][maxC - 2] = ".";
    grid[2][maxC - 2] = ".";
    grid[doorPos[1]][doorPos[0]] = "L"; // Sealed stone door until lever is pulled
    grid[vaultPos[1]][vaultPos[0]] = ".";
    grid[2][maxC] = "#";
    grid[2][maxC - 1] = "#";
    // Ensure corridor connects to (maxC-2, 1)
    let bx = maxC - 2, by = 1;
    while (by < loopMin) { by += 1; grid[by][bx] = "."; }
    while (bx > loopMin) { bx -= 1; grid[by][bx] = "."; }

    // Gather walkable tiles excluding start, vault alcove, and door
    const excluded = new Set([`1,1`, `${doorPos[0]},${doorPos[1]}`, `${vaultPos[0]},${vaultPos[1]}`]);
    const open = [];
    for (let y = 1; y <= maxC; y++) {
      for (let x = 1; x <= maxC; x++) {
        if (grid[y][x] === "." && !excluded.has(`${x},${y}`)) open.push([x, y]);
      }
    }
    open.sort(() => Math.random() - 0.5);

    // Place Exit & Boss far from (1,1)
    const far = [...open].sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]));
    const exitPos = far[0];
    const bossPos = far[1];
    grid[exitPos[1]][exitPos[0]] = "D";
    grid[bossPos[1]][bossPos[0]] = "B";

    const used = new Set([`1,1`, `${exitPos[0]},${exitPos[1]}`, `${bossPos[0]},${bossPos[1]}`, `${doorPos[0]},${doorPos[1]}`, `${vaultPos[0]},${vaultPos[1]}`]);
    const takeTile = (preferFar = false, minDistFromStart = 0) => {
      const avail = open.filter(p => !used.has(`${p[0]},${p[1]}`) && (Math.abs(p[0] - 1) + Math.abs(p[1] - 1) >= minDistFromStart));
      if (!avail.length) return null;
      if (preferFar) avail.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]));
      const pick = avail[0];
      used.add(`${pick[0]},${pick[1]}`);
      return pick;
    };

    // 1. Optional Side-Vault Rune Lever (opens top-right secret treasure vault)
    const leverPos = takeTile(false);
    const lever = leverPos ? { x: leverPos[0], y: leverPos[1], pulled: false } : null;

    // 2. Upgraded Tactical Seal Lever(s) (Floor 3+: 1 lever; Floor 6+: 2 levers with timed sync!)
    const sealLevers = [];
    if (floor >= 3) {
      const s1 = takeTile(false);
      if (s1) sealLevers.push({ id: 1, x: s1[0], y: s1[1], pulled: false });
      if (floor >= 6) {
        const s2 = takeTile(false);
        if (s2) sealLevers.push({ id: 2, x: s2[0], y: s2[1], pulled: false });
      }
    }

    // Extraction Portal
    const portal = takeTile(false);

    // Black Market Smuggler
    const merchant = takeTile(false);

    // Blood Altar (Floors 2, 5, 8, 11 or 40% in Endless)
    let altar = null;
    if ([2, 5, 8, 11].includes(floor) || (floor >= 13 && Math.random() < 0.4)) {
      const ap = takeTile(false);
      if (ap) altar = { x: ap[0], y: ap[1] };
    }

    // Ancestral Gravestone (70% own grave if available, 30% stranger grave with epitaph)
    let shrine = null;
    const hasOwnGraves = meta.graves && meta.graves.length > 0;
    const spawnShrine = hasOwnGraves ? (floor % 2 === 1 || meta.graves.some(g => g.floor === floor)) : (floor >= 2 && floor % 2 === 0);
    if (spawnShrine) {
      const sp = takeTile(false);
      if (sp) {
        const useOwn = hasOwnGraves && Math.random() < 0.70;
        if (useOwn) {
          const ownG = meta.graves.find(g => g.floor === floor) || meta.graves[Math.floor(Math.random() * meta.graves.length)];
          shrine = { x: sp[0], y: sp[1], used: false, isOwn: true, grave: ownG };
        } else {
          const poolS = DATA.STRANGER_GRAVES || [];
          const stG = poolS[Math.floor(Math.random() * poolS.length)] || {
            nameEN: "Unknown First-Legion Captain", nameZH: "無名先鋒軍百夫長",
            floor, causeKey: "causeStarve", epitaphEN: "They died before they could utter a final word.", epitaphZH: "這人臨死之前沒說上話。"
          };
          shrine = { x: sp[0], y: sp[1], used: false, isOwn: false, grave: stG };
        }
      }
    }

    // Ultra-rare Easter Egg: Tester's Monument (~8% chance per floor)
    let monument = null;
    if (Math.random() < 0.08) {
      const mp = takeTile(false, 2);
      if (mp) monument = { x: mp[0], y: mp[1], used: false };
    }

    // Chests (1 guaranteed high-tier chest inside locked vault + 2 normal chests with 18% Mimic chance)
    const chests = [{ x: vaultPos[0], y: vaultPos[1], isMimic: false, isVault: true }];
    for (let i = 0; i < 2; i++) {
      const cp = takeTile(false);
      if (cp) chests.push({ x: cp[0], y: cp[1], isMimic: Math.random() < 0.18, isVault: false });
    }

    // Powder Barrels (2-3 per floor)
    const barrels = [];
    const barrelCount = 2 + (size >= 12 ? 1 : 0);
    for (let i = 0; i < barrelCount; i++) {
      const bp = takeTile(false);
      if (bp) barrels.push({ x: bp[0], y: bp[1] });
    }

    // Flashing Vanishing Traps (never within 2 tiles of start 1,1!)
    const traps = [];
    const trapCount = 2 + Math.floor(floor / 2);
    for (let i = 0; i < trapCount; i++) {
      const tp = takeTile(false, 3);
      if (tp) traps.push({ x: tp[0], y: tp[1], flashed: false, flashUntil: 0, revealed: false });
    }

    // Ancient Rune Stele Puzzle (Floor 2+)
    let puzzleStele = null;
    if (floor >= 2) {
      const qp = takeTile(false);
      if (qp) {
        const initBoard = generateSolvableLightsBoard(floor);
        puzzleStele = {
          x: qp[0],
          y: qp[1],
          solved: false,
          initialBoard: [...initBoard],
          board: [...initBoard],
          moves: 0
        };
      }
    }

    // Probabilistic Merchant Relic Stock (Floor 4+: 35% chance to stock 1 random relic)
    let shopRelicId = null;
    if (floor >= 4 && Math.random() < 0.35) {
      const rKeys = Object.keys(DATA.LEGENDARY_GEAR).filter(id => !DATA.LEGENDARY_GEAR[id].exclusive);
      shopRelicId = rKeys[Math.floor(Math.random() * rKeys.length)];
    }

    // Roaming Multi-Faction Monsters (stronger high-floor HP & armor so they are never one-shot!)
    const pool = Object.values(DATA.MONSTERS).filter(m => floor >= m.minFloor);
    const roamers = [];
    const roamerCount = 4 + Math.floor(floor * 0.65);
    const mult = diffCfg.stat_mult;
    const hpMult = getDepthHpMult(floor);
    const bonusArmor = floor >= 4 ? Math.floor((floor - 2) / 2) : 0;
    for (let i = 0; i < roamerCount; i++) {
      const mp = takeTile(false, 3);
      if (!mp) break;
      const proto = i === 0
        ? DATA.MONSTERS.goblin_raider
        : (i === 1 ? DATA.MONSTERS.skeleton_knight : pool[Math.floor(Math.random() * pool.length)]);
      const hp = Math.round((proto.hpBase + floor * proto.hpScale) * mult * hpMult);
      const atk = Math.round((proto.atkBase + floor * proto.atkScale * 0.92) * mult);
      roamers.push({
        uid: `mob_${floor}_${i}_${Math.random().toString(36).slice(2, 6)}`,
        monsterId: proto.id,
        faction: proto.faction,
        x: mp[0],
        y: mp[1],
        hp,
        maxHp: hp,
        atk,
        armor: (proto.armor || 0) + bonusArmor,
        stressAtk: proto.stressAtk || 2,
        gold: proto.gold + floor * 2,
        lastDx: 0,
        lastDy: 1
      });
    }

    // Multiple Shadow Stalkers (1 on F1-3, 2 on F4-7, 3 on F8+)
    const stalkerCount = floor >= 8 ? 3 : (floor >= 4 ? 2 : 1);
    const stalkers = [];
    for (let i = 0; i < stalkerCount; i++) {
      const hpPos = takeTile(true);
      if (!hpPos) break;
      const shHp = Math.round((58 + floor * 13) * mult * hpMult);
      const shAtk = Math.round((13 + floor * 2.2) * mult);
      stalkers.push({
        uid: `stalker_${floor}_${i}`,
        x: hpPos[0],
        y: hpPos[1],
        hp: shHp,
        maxHp: shHp,
        atk: shAtk,
        armor: bonusArmor + 1
      });
    }

    // FOE Visualized Patrolling Super-Enemy (from Floor 2+)
    let foe = null;
    if (floor >= 2 && foeLoop.length >= 8) {
      const startIdx = Math.floor(foeLoop.length / 2);
      const [fx, fy] = foeLoop[startIdx];
      const fHp = Math.round((220 + floor * 52) * mult * (1 + (floor - 1) * 0.1));
      const fAtk = Math.round((26 + floor * 4.2) * mult);
      foe = {
        x: fx,
        y: fy,
        hp: fHp,
        maxHp: fHp,
        atk: fAtk,
        armor: 4 + bonusArmor,
        path: foeLoop,
        pathIdx: startIdx
      };
    }

    // Nemesis Spawn (check meta.nemeses for matching floor or oldest active on floor >= 2)
    let nemesis = null;
    const nemRecord = meta.nemeses.find(n => n.floor === floor) || (floor >= 2 ? meta.nemeses[0] : null);
    if (nemRecord) {
      const np = takeTile(true);
      if (np) {
        nemesis = Object.assign({}, nemRecord, { x: np[0], y: np[1] });
      }
    }

    // Stranded Survivors / Companions (Floor 4+: 1-2 per floor)
    const strays = [];
    if (floor >= 4 && DATA.COMPANIONS && DATA.COMPANIONS.length) {
      const strayCount = floor >= 7 ? 2 : 1;
      for (let i = 0; i < strayCount; i++) {
        const sp = takeTile(false, 2);
        if (!sp) break;
        const tpl = DATA.COMPANIONS[Math.floor(Math.random() * DATA.COMPANIONS.length)];
        const hp = Math.round((tpl.hpBase + floor * tpl.hpScale) * mult);
        const atk = Math.round((tpl.atkBase + floor * tpl.atkScale) * mult);
        strays.push({
          uid: `ally_${floor}_${i}_${Math.random().toString(36).slice(2, 6)}`,
          id: tpl.id,
          icon: tpl.icon,
          name: tpl.name,
          role: tpl.role,
          x: sp[0],
          y: sp[1],
          hp,
          maxHp: hp,
          atk,
          pierce: !!tpl.pierce,
          range: tpl.range || 1,
          upkeepGold: tpl.upkeepGold,
          upkeepHunger: tpl.upkeepHunger
        });
      }
    }

    return {
      size,
      grid,
      entities: {
        strays,
        lever,
        sealLevers,
        sealSyncTimer: 0,
        wardenWeakened: false,
        wardenArmorBroken: false,
        vaultCipherSolved: false,
        vaultCipherSecret: generateRuneSecret(floor >= 4 ? 4 : 3),
        puzzleStele,
        shopRelicId,
        lockedDoor: doorPos,
        portal,
        merchant,
        altar,
        shrine,
        monument,
        chests,
        barrels,
        traps,
        roamers,
        stalkers,
        foe,
        nemesis,
        decoy: null
      }
    };
  }

  function bfsNextStep(grid, size, start, goal) {
    if (start[0] === goal[0] && start[1] === goal[1]) return start;
    const queue = [[start, []]];
    const visited = new Set([`${start[0]},${start[1]}`]);
    const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
    while (queue.length) {
      const [[cx, cy], path] = queue.shift();
      for (const [dx, dy] of dirs) {
        const nx = cx + dx, ny = cy + dy;
        if (nx === goal[0] && ny === goal[1]) return path.length ? path[0] : goal;
        const key = `${nx},${ny}`;
        if (ny >= 0 && ny < size && nx >= 0 && nx < size && !visited.has(key)) {
          const cell = grid[ny][nx];
          if (cell !== "#" && cell !== "L") {
            visited.add(key);
            queue.push([[nx, ny], [...path, [nx, ny]]]);
          }
        }
      }
    }
    return start;
  }

  function buildVialMapping() {
    const effects = Object.keys(DATA.MYSTERY_EFFECTS).sort(() => Math.random() - 0.5);
    const map = {};
    DATA.MYSTERY_VIALS.forEach((v, idx) => { map[v.id] = effects[idx % effects.length]; });
    return map;
  }

  /* ==============================
     START, SAVE, LOAD, MENU
     ============================== */
  function startExpedition(classId) {
    SFX.chest();
    const cfg = DATA.CLASSES[classId];
    const diffCfg = DATA.DIFFICULTIES[selectedDiff];
    const { size, grid, entities } = generateFloor(1, diffCfg);

    let maxHp = cfg.hp;
    let str = cfg.str;
    const inv = [...cfg.items];

    // Permanent Lore Category Bonus (5/5 Empire -> +15 Max HP)
    if (countLoreByCat("empire") >= 5) maxHp += 15;
    // Equipped Title Perks
    let initInt = cfg.int;
    let initGold = cfg.gold;
    if (meta.equippedTitle === "slayer") { maxHp += 15; }
    if (meta.equippedTitle === "sage") { initInt += 2; }
    if (meta.equippedTitle === "connoisseur") { initGold += 25; }

    gameState = {
      player: {
        hp: maxHp,
        max_hp: maxHp,
        atk: cfg.atk,
        str,
        agi: cfg.agi,
        int: initInt,
        gold: initGold,
        x: 1,
        y: 1,
        inventory: inv,
        bagLimit: CFG.BAG_LIMIT,
        gear: [],
        companions: []
      },
      campaign: {
        lang,
        diff_key: selectedDiff,
        class_id: classId,
        class_name: cfg.name.EN,
        commander_name: (meta.lastCommanderName || "").trim(),
        is_debug: !!testerMode,
        lb_recorded: false,
        floor: 1,
        mapSize: size,
        turns: 0,
        hunger: cfg.hunger,
        max_hunger: cfg.hunger,
        stress: 0,
        affliction: null,
        vision: cfg.vision,
        exp: 0,
        level: 1,
        talent_points: 1, // Start with 1 TP so player can test Class Skill immediately!
        attr_points: 0,
        skills: {},
        cooldowns: {},
        stealthTurns: 0,
        pacts: [],
        order: 0,
        compassion: 0,
        abyss: 0,
        boss_defeated: false,
        campRested: false,
        captured_floors: [],
        dilemmasDone: [],
        vialMap: buildVialMapping(),
        identifiedVials: [],
        kills: 0,
        crits: 0,
        wallBonks: 0,
        endlessTurns: 0,
        uiDevoured: { map: false, hp: false, devouredBy: null },
        shop_buys_left: diffCfg.shop_quota,
        explored: ["1,1"],
        ...entities
      },
      dungeon: grid,
      logs: []
    };

    if (1 > meta.deepestFloor) { meta.deepestFloor = 1; saveMeta(); }
    updateExplored();
    addLog(tr("descended", { f: 1, name: HELPERS.getStrongholdName(1, lang), size }), "log-cyan");
    renderAll();
  }

  function saveRun() {
    if (!gameState) return;
    SFX.heal();
    try { localStorage.setItem(CFG.SAVE_KEY, JSON.stringify(gameState)); } catch (_) {}
    addLog(tr("savedMsg"), "log-green");
    renderAll();
  }

  function resumeRun() {
    const raw = localStorage.getItem(CFG.SAVE_KEY);
    if (!raw) return;
    SFX.chest();
    gameState = JSON.parse(raw);
    if (!gameState.campaign.uiDevoured) {
      gameState.campaign.uiDevoured = { map: false, hp: false, devouredBy: null };
    }
    if (!Array.isArray(gameState.player.companions)) gameState.player.companions = [];
    if (!Array.isArray(gameState.campaign.strays)) gameState.campaign.strays = [];
    lang = gameState.campaign.lang || lang;
    selectedDiff = gameState.campaign.diff_key || "1";
    renderAll();
  }

  function returnToMenu() {
    clearIncantTimer();
    incantState = null;
    gameState = null;
    activeCombat = null;
    closeModal();
    document.body.classList.remove("stress-high", "afflicted", "stealth-active", "hp-blind-critical");
    renderAll();
  }

  function updateExplored() {
    const { player, campaign } = gameState;
    const size = campaign.mapSize;
    const vis = getEffectiveVision(campaign);
    const set = new Set(campaign.explored);
    const now = Date.now();
    const flashDur = (campaign.class_id === "2" || getSkillLv("r_keen") >= 2) ? 2300 : 1500;
    let newlyFlashed = false;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (Math.abs(x - player.x) + Math.abs(y - player.y) <= vis) {
          set.add(`${x},${y}`);
        }
      }
    }
    campaign.explored = Array.from(set);

    // Trigger Flashing Traps when entering vision!
    for (const trap of campaign.traps) {
      if (trap.revealed || hasPact("blind_prophet")) continue;
      const dist = Math.abs(trap.x - player.x) + Math.abs(trap.y - player.y);
      if (dist <= vis && !trap.flashed) {
        trap.flashed = true;
        trap.flashUntil = now + flashDur;
        newlyFlashed = true;
      }
    }

    if (newlyFlashed) {
      SFX.trapPing();
      addLog(tr("trapFlash"), "log-red");
      if (trapFlashTimer) clearTimeout(trapFlashTimer);
      trapFlashTimer = setTimeout(() => {
        if (gameState && !activeModal) renderAll();
      }, flashDur + 80);
    }
  }

  /* ==============================
     MOVEMENT, INTERACTIONS & WORLD TURN
     ============================== */
  function tickCooldownsAndEffects() {
    const { campaign } = gameState;
    for (const k of Object.keys(campaign.cooldowns)) {
      if (campaign.cooldowns[k] > 0) campaign.cooldowns[k] -= 1;
    }
    if (campaign.stealthTurns > 0) campaign.stealthTurns -= 1;
    if (campaign.decoy) {
      campaign.decoy.turns -= 1;
      if (campaign.decoy.turns <= 0) campaign.decoy = null;
    }
    if (campaign.sealSyncTimer > 0 && !campaign.wardenWeakened) {
      campaign.sealSyncTimer -= 1;
      if (campaign.sealSyncTimer <= 0 && campaign.sealLevers) {
        campaign.sealLevers.forEach(sl => { sl.pulled = false; });
        SFX.wall();
        addLog(tr("leverSealReset"), "log-red");
      }
    }
  }

  function handleWait() {
    if (!gameState || activeCombat || activeModal) return;
    SFX.step();
    advanceWorldTurn(0, 0, true);
  }

  function handleMove(dx, dy) {
    if (!gameState || activeCombat || activeModal) return;
    const { player, campaign, dungeon } = gameState;
    const size = campaign.mapSize;

    // Affliction: Fearful -> 22% chance to recoil backward!
    if (campaign.affliction === "fearful" && Math.random() < 0.22) {
      const rx = player.x - dx;
      const ry = player.y - dy;
      if (rx >= 0 && rx < size && ry >= 0 && ry < size && dungeon[ry][rx] !== "#" && dungeon[ry][rx] !== "L") {
        dx = -dx;
        dy = -dy;
        addLog(tr("fearfulFlee"), "log-magenta");
      }
    }

    const nx = player.x + dx;
    const ny = player.y + dy;

    if (nx < 0 || nx >= size || ny < 0 || ny >= size || dungeon[ny][nx] === "#") {
      SFX.wall();
      campaign.wallBonks = (campaign.wallBonks || 0) + 1;
      if (campaign.wallBonks >= 25) {
        unlockAchievement("wall_bonk");
      } else if (campaign.wallBonks >= 12) {
        addLog(tr("wallBonkHint", { n: campaign.wallBonks }), "log-yellow");
      } else {
        addLog(tr("blocked"), "log-yellow");
      }
      renderAll();
      return;
    }

    if (dungeon[ny][nx] === "L") {
      if (campaign.lever && !campaign.lever.pulled) {
        SFX.wall();
        addLog(tr("vaultHintDoorLocked"), "log-magenta");
        renderAll();
        return;
      }
      // Outer mechanical bolt is disengaged -> open Mastermind Rune Cipher Lock!
      openVaultCipherModal();
      renderAll();
      return;
    }

    // Check Powder Barrel detonation on bump!
    const barrelIdx = campaign.barrels.findIndex(b => b.x === nx && b.y === ny);
    if (barrelIdx !== -1) {
      campaign.barrels.splice(barrelIdx, 1);
      detonateBarrel(nx, ny);
      advanceWorldTurn(0, 0, true);
      return;
    }

    // Check moving directly onto an Enemy -> initiate combat (with Ambush detection!)
    const hitRoamer = campaign.roamers.find(m => m.x === nx && m.y === ny);
    if (hitRoamer) {
      const isFlank = (campaign.stealthTurns > 0) || !(dx === -hitRoamer.lastDx && dy === -hitRoamer.lastDy);
      player.x = nx; player.y = ny;
      updateExplored();
      startCombatFromRoamer(hitRoamer, isFlank);
      return;
    }

    const hitStalker = campaign.stalkers.find(s => s.x === nx && s.y === ny);
    if (hitStalker) {
      const isAmbush = campaign.stealthTurns > 0;
      player.x = nx; player.y = ny;
      updateExplored();
      startCombat("stalker", hitStalker, isAmbush);
      return;
    }

    if (campaign.nemesis && campaign.nemesis.x === nx && campaign.nemesis.y === ny) {
      const isAmbush = campaign.stealthTurns > 0;
      player.x = nx; player.y = ny;
      updateExplored();
      startCombat("nemesis", campaign.nemesis, isAmbush);
      return;
    }

    if (campaign.foe && campaign.foe.x === nx && campaign.foe.y === ny) {
      const isAmbush = campaign.stealthTurns > 0;
      player.x = nx; player.y = ny;
      updateExplored();
      startCombat("foe", campaign.foe, isAmbush);
      return;
    }

    SFX.step();
    player.x = nx;
    player.y = ny;
    updateExplored();
    advanceWorldTurn(dx, dy, false);
  }

  function advanceWorldTurn(dx, dy, isWait) {
    const { player, campaign, dungeon } = gameState;
    const diffCfg = getDiffCfg(campaign);

    campaign.turns += 1;
    tickCooldownsAndEffects();

    // Hunger drain (balanced: normal -1/turn, Ranger -1 every 2 turns)
    const drain = campaign.class_name === "Shadow Ranger" ? (campaign.turns % 2 === 0 ? 1 : 0) : 1;
    if (campaign.hunger > 0) {
      if (drain > 0) {
        campaign.hunger = Math.max(0, campaign.hunger - drain);
        if (campaign.hunger === 0) addLog(tr("starveWarn"), "log-red");
      }
    } else {
      const starveDmg = 3;
      player.hp -= starveDmg;
      SFX.hurt();
      addLog(tr("starveDmg", { dmg: starveDmg }), "log-red");
      if (player.hp <= 0) return triggerPermadeath("causeStarve");
    }

    // Darkness & Pact Stress
    if (campaign.turns % 3 === 0) {
      const darkStress = hasGear("eternal_torch") ? 1 : 2;
      addStress(darkStress);
    }
    if (hasPact("gilded_burden") && player.gold > 150 && campaign.turns % 4 === 0) {
      addStress(3);
    }

    // Tile Interactions (if moved)
    if (!isWait) {
      const px = player.x, py = player.y;

      // Track Endless Abyss survival turns for achievement
      if (campaign.floor >= 13) {
        campaign.endlessTurns = (campaign.endlessTurns || 0) + 1;
        if (campaign.floor >= 16) unlockAchievement("abyss_walker");
      }

      // 1. Optional Side-Vault Lever (disengages outer lock; player must still crack Rune Cipher at L!)
      if (campaign.lever && !campaign.lever.pulled && campaign.lever.x === px && campaign.lever.y === py) {
        campaign.lever.pulled = true;
        SFX.lever();
        addLog(tr("vaultOuterUnlocked"), "log-cyan");
        showToast(tr("vaultOuterUnlocked"), "toast-lore");
      }

      // 1b. Ancient Rune Stele Puzzle (Q)
      if (campaign.puzzleStele && !campaign.puzzleStele.solved && campaign.puzzleStele.x === px && campaign.puzzleStele.y === py) {
        openStelePuzzleModal();
        renderAll();
        return;
      }

      // 2. Upgraded Tactical Seal Lever(s)
      if (campaign.sealLevers && !campaign.wardenWeakened) {
        const hitSeal = campaign.sealLevers.find(sl => !sl.pulled && sl.x === px && sl.y === py);
        if (hitSeal) {
          hitSeal.pulled = true;
          SFX.lever();
          const allPulled = campaign.sealLevers.every(sl => sl.pulled);
          if (allPulled) {
            campaign.wardenWeakened = true;
            campaign.sealSyncTimer = 0;
            // Disarm half of remaining traps on this floor
            campaign.traps.splice(0, Math.ceil(campaign.traps.length / 2));
            addStress(-10);
            const msg = campaign.sealLevers.length >= 2 ? tr("leverSealSyncDone") : tr("leverSealPullSingle");
            addLog(msg, "log-yellow");
            showToast(msg, "toast-lore");
          } else {
            const syncLimit = Math.max(12, campaign.mapSize + 2);
            campaign.sealSyncTimer = syncLimit;
            addLog(tr("leverSealFirst", { turns: syncLimit }), "log-yellow");
          }
        }
      }

      // Traps
      const trapIdx = campaign.traps.findIndex(t => t.x === px && t.y === py);
      if (trapIdx !== -1) {
        campaign.traps.splice(trapIdx, 1);
        SFX.hurt();
        let dmg = diffCfg.trap_base + campaign.floor * diffCfg.trap_scale;
        const fortLv = getSkillLv("v_fortitude"); if (fortLv > 0) dmg = Math.round(dmg * (1 - fortLv * 0.10));
        const hLoss = diffCfg.trap_hunger;
        player.hp -= dmg;
        campaign.hunger = Math.max(0, campaign.hunger - hLoss);
        addStress(10);
        addLog(tr("trapHit", { dmg, hLoss, st: 10 }), "log-red");
        if (player.hp <= 0) return triggerPermadeath("causeTrap");
      }

      // Chests & Mimics
      const chestIdx = campaign.chests.findIndex(c => c.x === px && c.y === py);
      if (chestIdx !== -1) {
        const chest = campaign.chests.splice(chestIdx, 1)[0];
        if (chest.isMimic) {
          SFX.hurt();
          addStress(18);
          addLog(tr("mimicAmbush"), "log-red");
          const mult = diffCfg.stat_mult;
          startCombat("mimic", {
            hp: Math.round((46 + campaign.floor * 11) * mult),
            maxHp: Math.round((46 + campaign.floor * 11) * mult),
            atk: Math.round((13 + campaign.floor * 2.5) * mult)
          }, false);
          return;
        }
        openChestReward(chest.isVault);
      }

      // Extraction Portal
      if (campaign.portal && campaign.portal[0] === px && campaign.portal[1] === py) {
        openPortalModal();
        renderAll();
        return;
      }

      // Stranded Companion Encounter (Floor 4+)
      if (campaign.strays && campaign.strays.length) {
        const hitStray = campaign.strays.find(s => s.x === px && s.y === py);
        if (hitStray) {
          openStrayModal(hitStray.uid);
          renderAll();
          return;
        }
      }

      // Passive Rubber Duck #404 stray gold
      if (hasGear("rubber_duck") && Math.random() < 0.08) {
        const dg = gainGold(3 + Math.floor(Math.random() * 6));
        addLog(tr("duckGoldLog", { gold: dg }), "log-yellow");
      }

      // Ultra-Rare Tester's Monument
      if (campaign.monument && !campaign.monument.used && campaign.monument.x === px && campaign.monument.y === py) {
        openMonumentModal();
        renderAll();
        return;
      }

      // Ancestral Gravestone
      if (campaign.shrine && !campaign.shrine.used && campaign.shrine.x === px && campaign.shrine.y === py) {
        openShrineModal();
        renderAll();
        return;
      }

      // Blood Altar
      if (campaign.altar && campaign.altar.x === px && campaign.altar.y === py) {
        openAltarModal();
        renderAll();
        return;
      }

      // Black Market Smuggler
      if (campaign.merchant && campaign.merchant[0] === px && campaign.merchant[1] === py) {
        openMarketModal(false, "supplies");
        renderAll();
        return;
      }

      // Boss Tile
      if (dungeon[py][px] === "B") {
        const fl = campaign.floor;
        const mult = diffCfg.stat_mult;
        const hpMult = getDepthHpMult(fl);
        const debuff = campaign.wardenWeakened ? (campaign.sealLevers && campaign.sealLevers.length >= 2 ? 0.70 : 0.75) : 1.0;
        const steleAtkDebuff = campaign.wardenArmorBroken ? 0.85 : 1.0;
        const bHp = Math.round((115 + fl * 22) * mult * hpMult * debuff);
        const bAtk = Math.round((17 + fl * 2.8) * mult * debuff * steleAtkDebuff);
        const bArmor = campaign.wardenArmorBroken ? 0 : (2 + Math.floor(fl / 2));
        startCombat("boss", { hp: bHp, maxHp: bHp, atk: bAtk, armor: bArmor, floor: fl }, campaign.stealthTurns > 0);
        return;
      }

      // Exit Gate
      if (dungeon[py][px] === "D") {
        if (!campaign.boss_defeated) {
          SFX.wall();
          addLog(tr("exitLocked"), "log-yellow");
        } else if (campaign.floor === CFG.MAIN_FLOORS) {
          openEndingChoiceModal();
          renderAll();
          return;
        } else {
          captureAndOpenCamp();
          return;
        }
      }
    }

    // Autonomous Companion Upkeep & Field Intercept
    if (processCompanionsWorldTurn()) return;

    // Ecosystem AI Phase: Roamers & Faction Infighting -> FOE Patrol -> Stalkers -> Nemesis
    updateEcosystemAI();
    renderAll();
  }

  function openChestReward(isVault) {
    SFX.chest();
    const { campaign, player } = gameState;
    const roll = Math.random();

    if (isVault) {
      // Secret Cipher Vault: Rare Relic (F3+ 12%, F7+ 18%, +5% with Vault Sovereign title)
      const unownedGear = Object.keys(DATA.LEGENDARY_GEAR).filter(id => !DATA.LEGENDARY_GEAR[id].exclusive && !player.gear.includes(id));
      const relicChance = campaign.floor >= 3
        ? (campaign.floor >= 7 ? 0.18 : 0.12) + (meta.equippedTitle === "connoisseur" ? 0.05 : 0)
        : 0;
      if (unownedGear.length && roll < relicChance) {
        const gId = unownedGear[Math.floor(Math.random() * unownedGear.length)];
        equipLegendaryGear(gId);
        addLog(tr("chestRelic", { gear: HELPERS.getItemName(gId, lang) }), "log-yellow");
        return;
      }
      const shard = pickRandomUnownedLore();
      if (shard && roll < 0.55) {
        unlockLoreShard(shard.id);
        addLog(tr("chestLore", { title: shard.title[lang] }), "log-cyan");
        gainGold(45 + campaign.floor * 8);
        return;
      }
      if (roll < 0.82) {
        const g = gainGold(55 + campaign.floor * 10);
        addToBag("Greater Potion");
        addLog(`${tr("chestGold", { gold: g })} + ${HELPERS.getItemName("Greater Potion", lang)}`, "log-yellow");
        return;
      }
      campaign.talent_points += 1;
      campaign.attr_points += 1;
      addLog(tr("chestTome"), "log-cyan");
      return;
    }

    // Varied Normal Chest Loot Table (12% lore shard, strict minFloor)
    if (roll < 0.28) {
      const g = gainGold(28 + campaign.floor * 6);
      addLog(tr("chestGold", { gold: g }), "log-yellow");
    } else if (roll < 0.54) {
      const pool = ["Health Potion", "Ration", "Calming Incense", "Decoy Stone", "Flare Scroll", "Blink Scroll", "Power Tonic"];
      const item = pool[Math.floor(Math.random() * pool.length)];
      if (addToBag(item)) addLog(tr("chestItem", { item: HELPERS.getItemName(item, lang) }), "log-yellow");
      else { gainGold(25); addLog(tr("chestFull"), "log-yellow"); }
    } else if (roll < 0.78) {
      const vial = DATA.MYSTERY_VIALS[Math.floor(Math.random() * DATA.MYSTERY_VIALS.length)];
      if (addToBag(vial.id)) {
        if (getSkillLv("a_transmute") >= 1 && !campaign.identifiedVials.includes(vial.id)) {
          campaign.identifiedVials.push(vial.id);
        }
        addLog(tr("chestVial", { vial: vial.name[lang] }), "log-magenta");
      } else { gainGold(25); addLog(tr("chestFull"), "log-yellow"); }
    } else if (roll < 0.90) {
      const shard = pickRandomUnownedLore();
      if (shard) {
        unlockLoreShard(shard.id);
        addLog(tr("chestLore", { title: shard.title[lang] }), "log-cyan");
      } else {
        const g = gainGold(35 + campaign.floor * 6);
        addLog(tr("chestGold", { gold: g }), "log-yellow");
      }
    } else {
      campaign.talent_points += 1;
      campaign.attr_points += 1;
      addLog(tr("chestTome"), "log-cyan");
    }
  }

  function detonateBarrel(bx, by) {
    SFX.boom();
    const { campaign } = gameState;
    const dmg = 38 + campaign.floor * 11;
    let hits = 0;

    for (let i = campaign.roamers.length - 1; i >= 0; i--) {
      const m = campaign.roamers[i];
      if (Math.abs(m.x - bx) + Math.abs(m.y - by) <= 2) {
        m.hp -= dmg;
        hits++;
        if (m.hp <= 0) {
          campaign.roamers.splice(i, 1);
          campaign.kills += 1;
          gainGold(m.gold);
          gainExp(30);
        }
      }
    }
    for (let i = campaign.stalkers.length - 1; i >= 0; i--) {
      const s = campaign.stalkers[i];
      if (Math.abs(s.x - bx) + Math.abs(s.y - by) <= 2) {
        s.hp -= dmg;
        hits++;
        if (s.hp <= 0) {
          campaign.stalkers.splice(i, 1);
          campaign.kills += 1;
          gainGold(35);
          gainExp(45);
        }
      }
    }
    if (campaign.foe && Math.abs(campaign.foe.x - bx) + Math.abs(campaign.foe.y - by) <= 2) {
      campaign.foe.hp = Math.max(1, campaign.foe.hp - dmg);
      hits++;
    }
    if (campaign.nemesis && Math.abs(campaign.nemesis.x - bx) + Math.abs(campaign.nemesis.y - by) <= 2) {
      campaign.nemesis.hp = Math.max(1, campaign.nemesis.hp - dmg);
      hits++;
    }

    meta.barrelsDetonated = (meta.barrelsDetonated || 0) + 1;
    saveMeta();
    if (hits > 0) {
      if (hits >= 3 || meta.barrelsDetonated >= 10) unlockAchievement("barrel_boom");
      addLog(tr("barrelBoom", { count: hits, dmg }), "log-amber");
    } else {
      addLog(tr("barrelEmpty"), "log-yellow");
    }
  }

  /* ==============================
     DYNAMIC AI: ROAMING, FACTION INFIGHTING, FOE PATROL, STALKERS, NEMESIS
     ============================== */
  function updateEcosystemAI() {
    if (!gameState || activeCombat) return;
    const { player, campaign, dungeon } = gameState;
    const size = campaign.mapSize;
    const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
    const decoyRange = countLoreByCat("underfolk") >= 5 ? 7 : 5;

    // 1. Autonomous Roaming Monsters + Hostile Faction Infighting
    for (let i = campaign.roamers.length - 1; i >= 0; i--) {
      const m = campaign.roamers[i];
      if (!m || m.hp <= 0) continue;

      // Check adjacent hostile faction monster first!
      const rival = campaign.roamers.find(
        other => other !== m && other.hp > 0 &&
          HELPERS.areFactionsHostile(m.faction, other.faction) &&
          (Math.abs(other.x - m.x) + Math.abs(other.y - m.y) === 1)
      );
      if (rival) {
        const dmg = Math.max(2, m.atk - (rival.armor || 0) + Math.floor(Math.random() * 5) - 2);
        rival.hp -= dmg;
        const mName = DATA.MONSTERS[m.monsterId].name[lang];
        const rName = DATA.MONSTERS[rival.monsterId].name[lang];
        if (rival.hp <= 0) {
          addLog(tr("infightKill", { a: mName, b: rName }), "log-amber");
          meta.infightKills = (meta.infightKills || 0) + 1;
          saveMeta();
          if (meta.infightKills >= 5) unlockAchievement("infight_watch");
        } else {
          addLog(tr("infightHit", { a: mName, b: rName, dmg }), "log-amber");
        }
        continue;
      }

      // Move toward active Decoy Stone if within hearing range, else wander autonomously (NOT chasing player!)
      let nx = m.x, ny = m.y;
      if (campaign.decoy && (Math.abs(m.x - campaign.decoy.x) + Math.abs(m.y - campaign.decoy.y) <= decoyRange)) {
        [nx, ny] = bfsNextStep(dungeon, size, [m.x, m.y], [campaign.decoy.x, campaign.decoy.y]);
      } else if (Math.random() < 0.72) {
        const shuffled = [...dirs].sort(() => Math.random() - 0.5);
        for (const [dx, dy] of shuffled) {
          const tx = m.x + dx, ty = m.y + dy;
          if (tx <= 0 || tx >= size - 1 || ty <= 0 || ty >= size - 1) continue;
          const cell = dungeon[ty][tx];
          if (cell === "#" || cell === "L" || cell === "B" || cell === "D") continue;
          if (tx === player.x && ty === player.y) continue; // Roamers don't actively charge player
          if (campaign.roamers.some(o => o.hp > 0 && o.x === tx && o.y === ty)) continue;
          nx = tx; ny = ty;
          break;
        }
      }

      if (nx !== m.x || ny !== m.y) {
        if (!campaign.roamers.some(o => o.hp > 0 && o.x === nx && o.y === ny)) {
          m.lastDx = nx - m.x;
          m.lastDy = ny - m.y;
          m.x = nx;
          m.y = ny;
          if (m.x === player.x && m.y === player.y) {
            campaign.roamers = campaign.roamers.filter(mob => mob.hp > 0);
            startCombat("roamer", m, false);
            return;
          }
        }
      }
    }
    // Remove slain roamers from infighting
    campaign.roamers = campaign.roamers.filter(m => m.hp > 0);

    const overlapMob = campaign.roamers.find(m => m.x === player.x && m.y === player.y);
    if (overlapMob) {
      startCombat("roamer", overlapMob, false);
      return;
    }

    // 2. FOE Visualized Fixed-Loop Patrol
    if (campaign.foe) {
      const f = campaign.foe;
      f.pathIdx = (f.pathIdx + 1) % f.path.length;
      const [fx, fy] = f.path[f.pathIdx];
      f.x = fx;
      f.y = fy;

      // Crushes any weaker roamer standing on its patrol tile!
      const crushedIdx = campaign.roamers.findIndex(m => m.x === fx && m.y === fy);
      if (crushedIdx !== -1) {
        const crushed = campaign.roamers.splice(crushedIdx, 1)[0];
        addLog(tr("foeCrush", { name: DATA.MONSTERS[crushed.monsterId].name[lang] }), "log-red");
      }

      // Dread stress if standing adjacent to FOE
      if (Math.abs(fx - player.x) + Math.abs(fy - player.y) === 1) {
        addStress(4);
      }

      if (fx === player.x && fy === player.y && campaign.stealthTurns <= 0) {
        startCombat("foe", f, false);
        return;
      }
    }

    // 3. Multiple Shadow Stalkers (BFS pursuit unless Stealthed)
    const stalkerMoves = isBloodlust(campaign) || (campaign.turns % 2 === 0);
    if (stalkerMoves) {
      for (const s of campaign.stalkers) {
        const target = campaign.decoy
          ? [campaign.decoy.x, campaign.decoy.y]
          : (campaign.stealthTurns > 0 ? null : [player.x, player.y]);
        if (target && (s.x !== target[0] || s.y !== target[1])) {
          const [nx, ny] = bfsNextStep(dungeon, size, [s.x, s.y], target);
          if (!campaign.stalkers.some(o => o !== s && o.x === nx && o.y === ny)) {
            s.x = nx; s.y = ny;
          }
          if (!campaign.decoy && Math.abs(s.x - player.x) + Math.abs(s.y - player.y) <= getEffectiveVision(campaign) + 1) {
            addLog(tr("hunterNear"), "log-red");
          }
        }
        if (s.x === player.x && s.y === player.y && campaign.stealthTurns <= 0) {
          startCombat("stalker", s, false);
          return;
        }
      }
    }

    // 4. Nemesis Pursuit (moves every 2 turns toward player unless Stealthed)
    if (campaign.nemesis && campaign.turns % 2 === 0 && campaign.stealthTurns <= 0) {
      const n = campaign.nemesis;
      if (n.x !== player.x || n.y !== player.y) {
        const [nx, ny] = bfsNextStep(dungeon, size, [n.x, n.y], [player.x, player.y]);
        n.x = nx; n.y = ny;
      }
      if (n.x === player.x && n.y === player.y) {
        startCombat("nemesis", n, false);
        return;
      }
    }
  }

  /* ==============================
     ITEMS, MYSTERY VIALS, SKILLS & LEGENDARY RELICS
     ============================== */
  function equipLegendaryGear(gearId) {
    const { player } = gameState;
    if (player.gear.includes(gearId)) return false;
    player.gear.push(gearId);
    if (!meta.discoveredGear.includes(gearId)) {
      meta.discoveredGear.push(gearId);
      saveMeta();
      showToast(tr("relicDiscoveredToast", { gear: HELPERS.getItemName(gearId, lang) }), "");
      if (meta.discoveredGear.length >= Object.keys(DATA.LEGENDARY_GEAR).length) {
        unlockAchievement("relic_hoarder");
      }
    }
    if (gearId === "oath_aegis") {
      player.max_hp += 40;
      player.hp += 40;
    }
    return true;
  }

  function drinkPotionInternal(inCombat = false) {
    const { player, campaign } = gameState;
    if (player.hp >= player.max_hp) return { ok: false, reason: "noHeal" };

    // Affliction: Paranoid 35% chance to refuse
    if (campaign.affliction === "paranoid" && Math.random() < 0.35) {
      SFX.afflict();
      return { ok: false, reason: "paranoidRefuse" };
    }

    let idx = player.inventory.indexOf("Health Potion");
    let itemId = "Health Potion";
    let baseHeal = 35;
    if (idx === -1) {
      idx = player.inventory.indexOf("Greater Potion");
      itemId = "Greater Potion";
      baseHeal = 70;
    }
    if (idx === -1) return { ok: false, reason: "noHeal" };

    SFX.heal();
    player.inventory.splice(idx, 1);
    let heal = baseHeal + player.int * 3;
    if (campaign.class_id === "3") heal = Math.round(heal * 1.40);
    if (getSkillLv("a_transmute") >= 3) heal = Math.round(heal * 1.20);
    if (hasPact("blood_chalice")) heal = Math.round(heal * 0.50);
    player.hp = Math.min(player.max_hp, player.hp + Math.max(1, heal));
    return { ok: true, itemId };
  }

  function useHealAction() {
    if (!gameState || activeCombat || activeModal) return;
    const res = drinkPotionInternal(false);
    if (res.ok) addLog(tr("healedMsg", { item: HELPERS.getItemName(res.itemId, lang), hp: gameState.player.hp, maxHp: gameState.player.max_hp }), "log-green");
    else addLog(tr(res.reason), res.reason === "paranoidRefuse" ? "log-magenta" : "log-yellow");
    renderAll();
  }

  function useRationAction() {
    if (!gameState || activeCombat || activeModal) return;
    const { player, campaign } = gameState;
    const idx = player.inventory.indexOf("Ration");
    if (idx === -1 || campaign.hunger >= campaign.max_hunger) {
      addLog(tr("noRation"), "log-yellow");
      return renderAll();
    }
    if (campaign.affliction === "paranoid" && Math.random() < 0.35) {
      SFX.afflict();
      addLog(tr("paranoidRefuse"), "log-magenta");
      return renderAll();
    }
    SFX.heal();
    player.inventory.splice(idx, 1);
    campaign.hunger = Math.min(campaign.max_hunger, campaign.hunger + 45);
    addLog(tr("ateMsg", { hg: campaign.hunger, maxHg: campaign.max_hunger }), "log-green");
    renderAll();
  }

  function useIncenseAction() {
    if (!gameState || activeCombat || activeModal) return;
    const { player, campaign } = gameState;
    const idx = player.inventory.indexOf("Calming Incense");
    if (idx === -1 || campaign.stress <= 0) {
      addLog(tr("noIncense"), "log-yellow");
      return renderAll();
    }
    SFX.heal();
    player.inventory.splice(idx, 1);
    let calm = 32 + player.int * 2;
    if (campaign.class_id === "3") calm = Math.round(calm * 1.40);
    addStress(-calm);
    addLog(tr("incenseMsg", { st: campaign.stress }), "log-teal");
    renderAll();
  }

  function useBagItem(index) {
    if (!gameState || activeCombat || activeModal) return;
    const { player, campaign, dungeon } = gameState;
    const itemId = player.inventory[index];
    if (!itemId) return;

    if (itemId === "Health Potion" || itemId === "Greater Potion") return useHealAction();
    if (itemId === "Ration") return useRationAction();
    if (itemId === "Calming Incense") return useIncenseAction();

    if (itemId === "Power Tonic") {
      SFX.chest();
      player.inventory.splice(index, 1);
      player.atk += 4;
      addLog(tr("tonicMsg"), "log-cyan");
      return renderAll();
    }

    if (itemId === "Decoy Stone") {
      SFX.lever();
      player.inventory.splice(index, 1);
      campaign.decoy = { x: player.x, y: player.y, turns: 4 };
      addLog(tr("decoyDrop"), "log-yellow");
      return renderAll();
    }

    if (itemId === "Flare Scroll") {
      SFX.portal();
      player.inventory.splice(index, 1);
      const size = campaign.mapSize;
      const all = [];
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) all.push(`${x},${y}`);
      campaign.explored = all;
      campaign.traps.forEach(t => { t.revealed = true; });
      addLog(tr("flareUse"), "log-cyan");
      return renderAll();
    }

    if (itemId === "Blink Scroll") {
      SFX.portal();
      player.inventory.splice(index, 1);
      const size = campaign.mapSize;
      const safe = [];
      for (let y = 1; y < size - 1; y++) {
        for (let x = 1; x < size - 1; x++) {
          if (dungeon[y][x] === "." && !(x === player.x && y === player.y)) {
            if (!campaign.foe || (campaign.foe.x !== x || campaign.foe.y !== y)) safe.push([x, y]);
          }
        }
      }
      safe.sort((a, b) => (Math.abs(b[0] - player.x) + Math.abs(b[1] - player.y)) - (Math.abs(a[0] - player.x) + Math.abs(a[1] - player.y)));
      if (safe.length) {
        player.x = safe[0][0];
        player.y = safe[0][1];
        updateExplored();
      }
      addLog(tr("blinkUse"), "log-cyan");
      return renderAll();
    }

    // Mystery Vial!
    const vialObj = DATA.MYSTERY_VIALS.find(v => v.id === itemId);
    if (vialObj) {
      player.inventory.splice(index, 1);
      const effKey = campaign.vialMap[itemId] || "miracle_heal";
      if (!campaign.identifiedVials.includes(itemId)) campaign.identifiedVials.push(itemId);
      const eff = DATA.MYSTERY_EFFECTS[effKey];
      addLog(tr("mysteryDrink", { vial: vialObj.name[lang], eff: eff.name[lang], desc: eff.desc[lang] }), effKey === "abyssal_bile" ? "log-red" : "log-magenta");

      if (effKey === "miracle_heal") {
        SFX.heal();
        player.hp = Math.min(player.max_hp, player.hp + Math.round(player.max_hp * 0.85));
        campaign.hunger = Math.min(campaign.max_hunger, campaign.hunger + 30);
      } else if (effKey === "essence_surge") {
        SFX.levelUp();
        player.str += 2; player.agi += 2; player.int += 2;
      } else if (effKey === "tranquil_draught") {
        SFX.heal();
        addStress(-55);
      } else if (effKey === "abyssal_bile") {
        SFX.hurt();
        player.hp -= 18;
        addStress(22);
        if (player.hp <= 0) return triggerPermadeath("causeVial");
      }
      renderAll();
    }
  }

  function useExploreClassSkill() {
    if (!gameState || activeCombat || activeModal) return;
    const { player, campaign } = gameState;
    if (campaign.class_id === "2") {
      const lv = getSkillLv("r_smoke");
      if (lv <= 0) { addLog(tr("skillNotUnlocked"), "log-yellow"); return renderAll(); }
      const cd = campaign.cooldowns.r_smoke || 0;
      if (cd > 0) { addLog(tr("skillOnCd", { cd }), "log-yellow"); return renderAll(); }
      SFX.stealth();
      const dur = [0, 1, 2, 2, 3][Math.min(4, lv)];
      const cdSet = [0, 5, 4, 4, 3][Math.min(4, lv)];
      campaign.stealthTurns = Math.max(campaign.stealthTurns, dur);
      campaign.cooldowns.r_smoke = cdSet;
      addLog(tr("smokeVeilUse", { t: dur }), "log-teal");
      renderAll();
    } else if (campaign.class_id === "3") {
      const lv = getSkillLv("a_incense");
      if (lv <= 0) { addLog(tr("skillNotUnlocked"), "log-yellow"); return renderAll(); }
      const cd = campaign.cooldowns.a_incense || 0;
      if (cd > 0) { addLog(tr("skillOnCd", { cd }), "log-yellow"); return renderAll(); }
      SFX.heal();
      const amt = [0, 20, 30, 40, 50][Math.min(4, lv)] + player.int * 2;
      addStress(-amt);
      campaign.cooldowns.a_incense = 4;
      addLog(tr("censerUse", { amt }), "log-teal");
      renderAll();
    } else {
      openBuildModal("skills");
    }
  }

  function useLegendaryActive(gearId) {
    if (!gameState || activeCombat || activeModal) return;
    const { player, campaign } = gameState;
    const gear = DATA.LEGENDARY_GEAR[gearId];
    if (!gear || gear.type !== "active" || !hasGear(gearId)) return;
    const cd = campaign.cooldowns[gearId] || 0;
    if (cd > 0) { addLog(tr("skillOnCd", { cd }), "log-yellow"); return renderAll(); }

    if (gearId === "ash_cleaver") {
      SFX.boom();
      campaign.cooldowns[gearId] = gear.cd;
      let killed = 0;
      for (let i = campaign.roamers.length - 1; i >= 0; i--) {
        const m = campaign.roamers[i];
        if (Math.abs(m.x - player.x) + Math.abs(m.y - player.y) <= 2) {
          campaign.roamers.splice(i, 1);
          killed++;
          campaign.kills += 1;
          gainGold(m.gold);
          gainExp(35);
        }
      }
      for (let i = campaign.stalkers.length - 1; i >= 0; i--) {
        const s = campaign.stalkers[i];
        if (Math.abs(s.x - player.x) + Math.abs(s.y - player.y) <= 2) {
          campaign.stalkers.splice(i, 1);
          killed++;
          campaign.kills += 1;
          gainGold(35);
          gainExp(45);
        }
      }
      const eliteDmg = 55 + player.int * 4;
      if (campaign.foe && Math.abs(campaign.foe.x - player.x) + Math.abs(campaign.foe.y - player.y) <= 2) {
        campaign.foe.hp = Math.max(1, campaign.foe.hp - eliteDmg);
      }
      if (campaign.nemesis && Math.abs(campaign.nemesis.x - player.x) + Math.abs(campaign.nemesis.y - player.y) <= 2) {
        campaign.nemesis.hp = Math.max(1, campaign.nemesis.hp - eliteDmg);
      }
      addLog(tr("ashCleaverUse", { killed }), "log-yellow");
    } else if (gearId === "void_cloak") {
      SFX.stealth();
      campaign.cooldowns[gearId] = gear.cd;
      campaign.stealthTurns = Math.max(campaign.stealthTurns, 5);
      addLog(tr("voidCloakUse"), "log-teal");
    } else if (gearId === "rubber_duck") {
      SFX.sheep();
      campaign.cooldowns[gearId] = gear.cd;
      addStress(-15);
      let count = 0;
      const dmg = 18 + campaign.floor * 4;
      for (let i = campaign.roamers.length - 1; i >= 0; i--) {
        const m = campaign.roamers[i];
        if (Math.abs(m.x - player.x) + Math.abs(m.y - player.y) <= 3) {
          m.hp -= dmg;
          count++;
          if (m.hp <= 0) {
            campaign.roamers.splice(i, 1);
            campaign.kills += 1;
            gainGold(m.gold);
            gainExp(28);
          } else {
            relocateEntityAway(m);
          }
        }
      }
      for (const s of campaign.stalkers) {
        if (Math.abs(s.x - player.x) + Math.abs(s.y - player.y) <= 3) {
          s.hp = Math.max(1, s.hp - dmg);
          relocateEntityAway(s);
          count++;
        }
      }
      addLog(tr("duckUseLog", { count }), "log-yellow");
    }
    renderAll();
  }

  /* ==============================
     TACTICAL COMBAT ENGINE (AMBUSH, CLASS SKILLS, NEMESIS, FOE, MIMIC)
     ============================== */
  function startCombatFromRoamer(mob, isAmbush) {
    startCombat("roamer", mob, isAmbush);
  }

  function getCombatEnemyName(cb) {
    if (cb.isGoldenSlime) return tr("slimeName");
    if (cb.kind === "roamer") return DATA.MONSTERS[cb.ref.monsterId].name[lang];
    if (cb.kind === "stalker") return lang === "ZH" ? "暗影獵手" : "Shadow Stalker";
    if (cb.kind === "mimic") return lang === "ZH" ? "擬態寶箱怪" : "Abyssal Mimic";
    if (cb.kind === "foe") return lang === "ZH" ? "深淵處刑者 (FOE)" : "Abyssal Executioner (FOE)";
    if (cb.kind === "boss") return HELPERS.getBossName(cb.ref.floor, lang);
    if (cb.kind === "nemesis") return lang === "ZH" ? cb.ref.nameZH : cb.ref.nameEN;
    if (cb.kind === "betrayed_ally") return tr("betrayedAllyPrefix", { name: cb.ref.name[lang] });
    return "Foe";
  }

  function rollEnemyIntent(cb) {
    if (!cb || cb.isGoldenSlime) return "strike";
    const fl = gameState ? gameState.campaign.floor : 1;
    const r = Math.random();
    if (["boss", "foe", "nemesis"].includes(cb.kind)) {
      if (r < 0.28) return "heavy";
      if (r < 0.50 && fl >= 3) return "guard";
      if (r < 0.66 && cb.stressAtk >= 6) return "stress";
      return "strike";
    }
    if (fl >= 4 && r < 0.24) return "guard";
    if (fl >= 5 && r < 0.42) return "heavy";
    if (cb.stressAtk >= 8 && r < 0.62) return "stress";
    return "strike";
  }

  function startCombat(kind, ref, isAmbush) {
    const { campaign } = gameState;
    clearIncantTimer();
    incantState = null;
    campaign.stealthTurns = 0; // Engaging breaks stealth
    activeCombat = {
      kind,
      ref,
      enemyUid: ref.uid || ref.id || `${kind}_f${campaign.floor}`,
      enemyHp: ref.hp,
      maxEnemyHp: ref.maxHp || ref.hp,
      enemyAtk: ref.atk,
      armor: ref.armor || (kind === "nemesis" && ref.traitId === "plated" ? 6 : 0),
      stressAtk: ref.stressAtk || (kind === "foe" ? 10 : kind === "boss" ? 6 : 3),
      faction: ref.faction || null,
      shieldTurns: 0,
      enemyWeaken: 0,
      sheepTurns: 0,
      isGoldenSlime: false,
      rounds: 0,
      dmgDealt: 0,
      dmgTaken: 0,
      battleCrits: 0,
      battleLogs: [],
      lastFloat: null,
      ambushed: !!isAmbush,
      ambushOneShot: false,
      intent: "strike"
    };
    activeCombat.intent = rollEnemyIntent(activeCombat);
    activeModal = { type: "combat", data: {} };

    // Tactical Ambush Opening Strike (1.35x; if it kills in one hit, open Battle Settlement immediately!)
    if (isAmbush) {
      SFX.crit();
      const eName = getCombatEnemyName(activeCombat);
      let dmg = Math.round(getPlayerAtk() * 1.35);
      const scavLv = getSkillLv("r_scav");
      if (scavLv > 0) dmg = Math.round(dmg * (1 + scavLv * 0.10));
      activeCombat.enemyHp -= dmg;
      activeCombat.rounds += 1;
      activeCombat.dmgDealt += dmg;
      activeCombat.battleCrits += 1;
      gameState.campaign.crits += 1;
      activeCombat.lastFloat = { text: `-${dmg} ${lang === "ZH" ? "伏擊!" : "AMBUSH!"}`, color: "#2dd4bf" };
      activeCombat.battleLogs.unshift({ text: tr("ambushNotice"), cls: "log-teal" });
      activeCombat.battleLogs.unshift({ text: tr("critMsg", { enemy: eName, dmg }), cls: "log-yellow" });
      if (activeCombat.enemyHp <= 0) {
        activeCombat.ambushOneShot = true;
        return resolveCombatVictory();
      }
    } else {
      SFX.hurt();
    }

    renderCombatModal(false);
    renderAll();
  }

  function calcPlayerDamage(baseMult = 1.0, ignoreArmor = false, forceCrit = false, bonusCrit = 0) {
    const { campaign } = gameState;
    let dmg = getPlayerAtk() * baseMult + Math.floor(Math.random() * 5) - 2;

    // Underfolk 5/5 Lore bonus vs Goblin/Beast
    if (countLoreByCat("underfolk") >= 5 && (activeCombat.faction === "goblin" || activeCombat.faction === "beast")) {
      dmg *= 1.12;
    }
    // Executioner's Ruin Title bonus
    if (meta.equippedTitle === "slayer" && ["stalker", "boss", "nemesis"].includes(activeCombat.kind)) {
      dmg *= 1.12;
    }

    let isCrit = forceCrit || (Math.random() < Math.min(0.80, getPlayerCritChance() + bonusCrit));
    if (isCrit) {
      dmg *= getPlayerCritMult();
      campaign.crits += 1;
    }

    if (!ignoreArmor) dmg -= activeCombat.armor;
    return { dmg: Math.max(1, Math.round(dmg)), isCrit };
  }

  function tickCombatCooldowns(skipKey = null) {
    if (!gameState) return;
    const cds = gameState.campaign.cooldowns;
    for (const k of Object.keys(cds)) {
      if ((["v_shield", "v_oath", "r_snipe", "a_acid"].includes(k) || k.startsWith("incant_")) && k !== skipKey && cds[k] > 0) {
        cds[k] -= 1;
      }
    }
  }

  function combatAttack(skillId = null) {
    if (!activeCombat) return;
    const { player, campaign } = gameState;
    const eName = getCombatEnemyName(activeCombat);

    // Affliction: Frenzied self-damage
    if (campaign.affliction === "frenzied") {
      const selfDmg = Math.max(1, Math.round(player.max_hp * 0.05));
      player.hp -= selfDmg;
      if (player.hp <= 0) {
        activeCombat = null;
        return triggerPermadeath("causeFrenzy");
      }
    }

    if (skillId === "v_shield") {
      const lv = getSkillLv("v_shield");
      campaign.cooldowns.v_shield = 3;
      activeCombat.shieldTurns = 2;
      activeCombat.rounds += 1;
      SFX.lever();
      activeCombat.battleLogs.unshift({
        text: lang === "ZH" ? `🛡️ 發動【誓約盾牆 Lv.${lv}】！減傷並準備反彈傷害！` : `🛡️ Raised Shield Wall Lv.${lv}!`,
        cls: "log-cyan"
      });
      tickCombatCooldowns("v_shield");
      if (enemyCounterattack()) { renderCombatModal(true); renderAll(); }
      return;
    }

    let mult = 1.0, ignoreArmor = false, forceCrit = false, bonusCrit = 0;
    if (skillId === "v_oath") {
      const lv = getSkillLv("v_oath");
      campaign.cooldowns.v_oath = 2;
      mult = [0, 1.25, 1.45, 1.65, 1.85][Math.min(4, lv)];
      if (player.hp < player.max_hp * 0.5) mult *= 1.30;
    } else if (skillId === "r_snipe") {
      const lv = getSkillLv("r_snipe");
      campaign.cooldowns.r_snipe = 3;
      mult = [0, 1.20, 1.35, 1.50, 1.65][Math.min(4, lv)] * (1 + player.agi * 0.012);
      ignoreArmor = true;
      bonusCrit = 0.20;
    } else if (skillId === "a_acid") {
      const lv = getSkillLv("a_acid");
      campaign.cooldowns.a_acid = 2;
      mult = [0, 1.15, 1.35, 1.55, 1.75][Math.min(4, lv)] * (1 + player.int * 0.025);
      ignoreArmor = true;
      activeCombat.enemyWeaken = Math.max(activeCombat.enemyWeaken, [0, 0.15, 0.22, 0.29, 0.35][Math.min(4, lv)]);
    }

    let { dmg, isCrit } = calcPlayerDamage(mult, ignoreArmor, forceCrit, bonusCrit);
    if (!skillId && activeCombat.intent === "guard") {
      dmg = Math.max(1, Math.round(dmg * 0.40));
      activeCombat.battleLogs.unshift({ text: tr("guardReducedMsg", { enemy: eName }), cls: "log-yellow" });
    }
    if (isCrit) SFX.crit(); else SFX.hit();

    activeCombat.enemyHp -= dmg;
    activeCombat.rounds += 1;
    activeCombat.dmgDealt += dmg;
    if (isCrit) activeCombat.battleCrits += 1;
    activeCombat.lastFloat = {
      text: isCrit ? `-${dmg} ${lang === "ZH" ? "暴擊!" : "CRIT!"}` : `-${dmg}`,
      color: isCrit ? "#f2cc60" : "#f85149"
    };
    activeCombat.battleLogs.unshift({
      text: isCrit ? tr("critMsg", { enemy: eName, dmg }) : tr("hitMsg", { enemy: eName, dmg }),
      cls: isCrit ? "log-yellow" : "log-cyan"
    });

    if (activeCombat.enemyHp <= 0) {
      return resolveCombatVictory();
    }
    if (applyCompanionsCombatAssist()) {
      return resolveCombatVictory();
    }

    tickCombatCooldowns(skillId);

    if (enemyCounterattack()) {
      renderCombatModal(true);
      renderAll();
    }
  }

  function enemyCounterattack() {
    const { player, campaign } = gameState;
    const eName = getCombatEnemyName(activeCombat);

    // Dodge Check
    if (Math.random() < getPlayerDodge()) {
      SFX.dodge();
      activeCombat.battleLogs.unshift({ text: tr("dodgeMsg", { enemy: eName }), cls: "log-teal" });
      return true;
    }

    let raw = Math.max(1, activeCombat.enemyAtk + Math.floor(Math.random() * 5) - 2);
    if (activeCombat.enemyWeaken > 0) raw = Math.max(1, Math.round(raw * (1 - activeCombat.enemyWeaken)));

    const curIntent = activeCombat.intent || "strike";
    let isFrenzy = false;
    if (curIntent === "heavy") {
      raw = Math.round(raw * 1.45);
      isFrenzy = true;
    } else if (curIntent === "guard") {
      raw = Math.max(1, Math.round(raw * 0.65));
    }

    if (hasGear("oath_aegis")) raw = Math.max(1, Math.round(raw * 0.80));

    // Shield Wall reduction & reflection
    if (activeCombat.shieldTurns > 0) {
      const lv = getSkillLv("v_shield");
      const cut = [0, 0.40, 0.50, 0.60, 0.70][Math.min(4, lv)];
      const refPct = [0, 0.20, 0.30, 0.40, 0.50][Math.min(4, lv)];
      const reduced = Math.max(1, Math.round(raw * (1 - cut)));
      const reflected = Math.max(1, Math.round(raw * refPct));
      activeCombat.shieldTurns -= 1;
      player.hp -= reduced;
      activeCombat.dmgTaken += reduced;
      activeCombat.enemyHp -= reflected;
      activeCombat.dmgDealt += reflected;
      SFX.hit();
      activeCombat.battleLogs.unshift({ text: tr("shieldReflectMsg", { dmg: reduced, ref: reflected }), cls: "log-cyan" });
      if (activeCombat.enemyHp <= 0 && player.hp > 0) {
        resolveCombatVictory();
        return false;
      }
    } else {
      player.hp -= raw;
      activeCombat.dmgTaken += raw;
      SFX.hurt();
      activeCombat.battleLogs.unshift({
        text: isFrenzy ? tr("frenzyHitMsg", { enemy: eName, dmg: raw }) : tr("enemyHitMsg", { enemy: eName, dmg: raw }),
        cls: isFrenzy ? "log-magenta" : "log-red"
      });
    }

    // Nemesis Traits (Vampiric / Dread)
    if (activeCombat.kind === "nemesis") {
      if (activeCombat.ref.traitId === "vampiric") {
        activeCombat.enemyHp = Math.min(activeCombat.maxEnemyHp, activeCombat.enemyHp + Math.max(2, Math.round(raw * 0.25)));
      }
      if (activeCombat.ref.traitId === "dread") {
        addStress(8);
        activeCombat.battleLogs.unshift({ text: tr("enemyStressMsg", { enemy: eName, st: 8 }), cls: "log-magenta" });
      }
    }

    // Enemy Stress Attack
    if (activeCombat.stressAtk >= 6) {
      addStress(activeCombat.stressAtk);
      activeCombat.battleLogs.unshift({ text: tr("enemyStressMsg", { enemy: eName, st: activeCombat.stressAtk }), cls: "log-magenta" });
    }

    // Meta UI Devour Curse (Floor 8+ Elites & Bosses)
    if (
      player.hp > 0 &&
      campaign.floor >= 8 &&
      !activeCombat.isGoldenSlime &&
      ["boss", "foe", "nemesis", "stalker"].includes(activeCombat.kind)
    ) {
      campaign.uiDevoured = campaign.uiDevoured || { map: false, hp: false, devouredBy: null };
      const slots = [];
      if (!campaign.uiDevoured.map) slots.push("map");
      if (!campaign.uiDevoured.hp) slots.push("hp");
      if (slots.length > 0 && Math.random() < 0.34) {
        const slot = slots[Math.floor(Math.random() * slots.length)];
        campaign.uiDevoured[slot] = true;
        campaign.uiDevoured.devouredBy = activeCombat.enemyUid;
        SFX.glitch();
        const msg = tr(slot === "map" ? "devourMapTrigger" : "devourHpTrigger", { enemy: eName });
        activeCombat.battleLogs.unshift({ text: msg, cls: "log-red" });
        addLog(msg, "log-red");
        showToast(msg, "toast-warn");
      }
    }

    // Heartbeat audio cue if HP bar is devoured and player is critically wounded
    if (player.hp > 0 && campaign.uiDevoured && campaign.uiDevoured.hp && (player.hp / player.max_hp <= 0.35)) {
      SFX.heartbeat();
    }

    if (player.hp <= 0) {
      player.hp = 0;
      const killerKind = activeCombat.kind;
      const killerRef = activeCombat.ref;
      const killerName = eName;
      activeCombat = null;
      promoteNemesisIfEligible(killerKind, killerRef);
      triggerPermadeath("causeEnemy", { enemy: killerName });
      return false;
    }
    activeCombat.intent = rollEnemyIntent(activeCombat);
    return true;
  }

  function combatHeal() {
    if (!activeCombat) return;
    const res = drinkPotionInternal(true);
    if (!res.ok) {
      activeCombat.battleLogs.unshift({ text: tr(res.reason), cls: res.reason === "paranoidRefuse" ? "log-magenta" : "log-yellow" });
      return renderCombatModal(false);
    }
    activeCombat.lastFloat = null;
    activeCombat.battleLogs.unshift({
      text: tr("healedMsg", { item: HELPERS.getItemName(res.itemId, lang), hp: gameState.player.hp, maxHp: gameState.player.max_hp }),
      cls: "log-green"
    });
    tickCombatCooldowns(null);
    if (enemyCounterattack()) { renderCombatModal(true); renderAll(); }
  }

  function combatEscape() {
    if (!activeCombat) return;
    const { player, campaign, dungeon } = gameState;
    if (campaign.affliction === "frenzied") {
      SFX.afflict();
      activeCombat.battleLogs.unshift({ text: tr("frenziedRefuseRun"), cls: "log-magenta" });
      return renderCombatModal(false);
    }

    const diffCfg = getDiffCfg(campaign);
    let rate = (activeCombat.kind === "stalker" || activeCombat.kind === "foe" ? diffCfg.escape_hunter : diffCfg.escape_normal) + player.agi * 0.02;
    rate = Math.min(0.92, rate);
    const eName = getCombatEnemyName(activeCombat);

    if (Math.random() < rate) {
      SFX.step();
      if (activeCombat.kind === "stalker") {
        if (hasGear("oath_aegis")) {
          addLog(tr("escapeAegisMsg"), "log-cyan");
        } else {
          const backstab = Math.max(1, Math.round(player.max_hp * 0.15));
          player.hp -= backstab;
          if (player.hp <= 0) {
            player.hp = 0;
            activeCombat = null;
            return triggerPermadeath("causeBackstab");
          }
          addLog(tr("escapeHunterMsg", { dmg: backstab }), "log-red");
        }
        // Relocate stalker away
        relocateEntityAway(activeCombat.ref);
      } else {
        // Save remaining HP back onto entity
        activeCombat.ref.hp = activeCombat.enemyHp;
        addLog(tr("escapeNormalMsg", { enemy: eName }), "log-cyan");
      }
      activeCombat = null;
      closeModal();
      renderAll();
    } else {
      SFX.hurt();
      activeCombat.lastFloat = null;
      activeCombat.battleLogs.unshift({ text: tr("escapeFailMsg", { enemy: eName }), cls: "log-red" });
      if (enemyCounterattack()) { renderCombatModal(true); renderAll(); }
    }
  }

  function relocateEntityAway(ent) {
    const { player, campaign, dungeon } = gameState;
    const size = campaign.mapSize;
    const tiles = [];
    for (let y = 1; y < size - 1; y++) {
      for (let x = 1; x < size - 1; x++) {
        if (dungeon[y][x] === "." && (x !== player.x || y !== player.y)) tiles.push([x, y]);
      }
    }
    tiles.sort((a, b) => (Math.abs(b[0] - player.x) + Math.abs(b[1] - player.y)) - (Math.abs(a[0] - player.x) + Math.abs(a[1] - player.y)));
    if (tiles.length) { ent.x = tiles[0][0]; ent.y = tiles[0][1]; }
  }

  function resolveCombatVictory() {
    const { player, campaign, dungeon } = gameState;
    const cb = activeCombat;
    const eName = getCombatEnemyName(cb);
    const levelBefore = campaign.level;
    const tpBefore = campaign.talent_points;
    const hpBefore = player.hp;
    const stressBefore = campaign.stress;

    campaign.kills += 1;
    meta.totalKills = (meta.totalKills || 0) + 1;
    saveMeta();
    if (meta.totalKills >= 50) unlockAchievement("first_blood");

    // Post-kill Class & Skill passives
    if (campaign.class_id === "1") player.hp = Math.min(player.max_hp, player.hp + 10);
    const resLv = getSkillLv("v_resolve");
    if (resLv > 0) {
      addStress(-[0, 3, 5, 7, 10][Math.min(4, resLv)]);
      const resHeal = [0, 0, 0, 6, 12][Math.min(4, resLv)];
      if (resHeal > 0) player.hp = Math.min(player.max_hp, player.hp + resHeal);
    }

    const hpRecovered = Math.max(0, player.hp - hpBefore);
    const stressReduced = Math.max(0, stressBefore - campaign.stress);

    const scavLv = getSkillLv("r_scav");
    let bonusGold = [0, 8, 14, 20, 26][Math.min(4, scavLv)];

    let totalGold = 0;
    let totalExp = 0;
    const drops = []; // { type: "relic"|"reclaim"|"item"|"lore"|"ui"|"boss", id?, text? }

    if (cb.kind === "roamer") {
      campaign.roamers = campaign.roamers.filter(m => m !== cb.ref);
      totalGold = gainGold((cb.ref.gold || 14) + bonusGold);
      totalExp = 42;
      gainExp(totalExp);
      addLog(tr("defeatEnemyMsg", { enemy: eName, gold: totalGold }), "log-green");
    } else if (cb.kind === "stalker") {
      campaign.stalkers = campaign.stalkers.filter(s => s !== cb.ref);
      totalGold = gainGold(40 + campaign.floor * 5 + bonusGold);
      totalExp = 65;
      gainExp(totalExp);
      addLog(tr("defeatEnemyMsg", { enemy: eName, gold: totalGold }), "log-yellow");
    } else if (cb.kind === "mimic") {
      meta.mimicsSlain = (meta.mimicsSlain || 0) + 1; saveMeta(); if (meta.mimicsSlain >= 3) unlockAchievement("mimic_slayer");
      totalGold = gainGold(45 + campaign.floor * 6 + bonusGold);
      totalExp = 65;
      gainExp(totalExp);
      const unowned = Object.keys(DATA.LEGENDARY_GEAR).filter(id => !DATA.LEGENDARY_GEAR[id].exclusive && !player.gear.includes(id));
      if (campaign.floor >= 2 && unowned.length && Math.random() < 0.10) {
        const gId = unowned[Math.floor(Math.random() * unowned.length)];
        equipLegendaryGear(gId);
        drops.push({ type: "relic", id: gId });
        addLog(tr("chestRelic", { gear: HELPERS.getItemName(gId, lang) }), "log-yellow");
      } else {
        if (addToBag("Greater Potion")) drops.push({ type: "item", id: "Greater Potion" });
      }
      addLog(tr("defeatEnemyMsg", { enemy: eName, gold: totalGold }), "log-yellow");
    } else if (cb.kind === "foe") {
      campaign.foe = null;
      unlockAchievement("foe_breaker");
      totalGold = gainGold(110 + campaign.floor * 15 + bonusGold);
      totalExp = 140;
      gainExp(totalExp);
      const unownedFoe = Object.keys(DATA.LEGENDARY_GEAR).filter(id => !DATA.LEGENDARY_GEAR[id].exclusive && !player.gear.includes(id));
      if (unownedFoe.length && Math.random() < 0.25) {
        const gId = unownedFoe[Math.floor(Math.random() * unownedFoe.length)];
        equipLegendaryGear(gId);
        drops.push({ type: "relic", id: gId });
        addLog(tr("chestRelic", { gear: HELPERS.getItemName(gId, lang) }), "log-yellow");
      }
      const shard = pickRandomUnownedLore();
      if (shard) {
        unlockLoreShard(shard.id);
        drops.push({ type: "lore", id: shard.id });
      }
      addLog(tr("defeatEnemyMsg", { enemy: eName, gold: totalGold }), "log-yellow");
    } else if (cb.kind === "nemesis") {
      const nem = cb.ref;
      campaign.nemesis = null;
      meta.nemeses = meta.nemeses.filter(n => n.id !== nem.id);
      saveMeta();
      totalGold = gainGold(75 + campaign.floor * 10 + bonusGold);
      totalExp = 100;
      gainExp(totalExp);
      if (nem.stolenGear) {
        unlockAchievement("blood_debt");
        equipLegendaryGear(nem.stolenGear);
        drops.push({ type: "reclaim", id: nem.stolenGear });
        addLog(tr("nemesisReclaimMsg", { name: eName, gear: HELPERS.getItemName(nem.stolenGear, lang), gold: totalGold }), "log-yellow");
      } else {
        addLog(tr("defeatEnemyMsg", { enemy: eName, gold: totalGold }), "log-yellow");
      }
      const shard = pickRandomUnownedLore();
      if (shard) {
        unlockLoreShard(shard.id);
        drops.push({ type: "lore", id: shard.id });
      }
    } else if (cb.kind === "betrayed_ally") {
      totalGold = gainGold(35 + campaign.floor * 6 + bonusGold);
      totalExp = 60;
      gainExp(totalExp);
      addLog(tr("defeatEnemyMsg", { enemy: eName, gold: totalGold }), "log-yellow");
    } else if (cb.kind === "boss") {
      dungeon[player.y][player.x] = ".";
      campaign.boss_defeated = true;
      if (campaign.affliction && campaign.stress >= 100) unlockAchievement("mad_king");
      if (campaign.hunger === 0) unlockAchievement("iron_stomach");
      if (cb.dmgTaken === 0 && campaign.floor >= 6) unlockAchievement("flawless_warden");
      totalGold = gainGold(45 + campaign.floor * 10 + bonusGold);
      totalExp = 100;
      gainExp(totalExp);
      const shard = Math.random() < 0.55 ? pickRandomUnownedLore() : null;
      if (shard) {
        unlockLoreShard(shard.id);
        drops.push({ type: "lore", id: shard.id });
        addLog(tr("chestLore", { title: shard.title[lang] }), "log-cyan");
      }
      drops.push({ type: "boss" });
      addLog(tr("bossWin", { boss: eName }), "log-green");
    }

    // Bonus gold if foe was transmuted into Giant Golden Slime
    if (cb.isGoldenSlime) {
      const slimeBonus = gainGold(65 + campaign.floor * 12);
      totalGold += slimeBonus;
      addLog(`✨ ${tr("slimeName")} (+${slimeBonus} ${tr("gold")})!`, "log-yellow");
    }

    // Reclaim stolen UI if this foe devoured Map or HP Bar
    if (campaign.uiDevoured && (campaign.uiDevoured.map || campaign.uiDevoured.hp)) {
      if (campaign.uiDevoured.devouredBy === cb.enemyUid || ["boss", "foe", "nemesis"].includes(cb.kind)) {
        campaign.uiDevoured = { map: false, hp: false, devouredBy: null };
        const restoreMsg = tr("devourRestored", { enemy: eName });
        drops.push({ type: "ui" });
        addLog(restoreMsg, "log-cyan");
        showToast(restoreMsg, "toast-lore");
      }
    }

    const summary = {
      cbSnapshot: { kind: cb.kind, ref: cb.ref, isGoldenSlime: cb.isGoldenSlime },
      ambushed: cb.ambushed,
      ambushOneShot: !!cb.ambushOneShot,
      rounds: Math.max(1, cb.rounds),
      dmgDealt: cb.dmgDealt,
      dmgTaken: cb.dmgTaken,
      battleCrits: cb.battleCrits,
      goldEarned: totalGold,
      expEarned: totalExp,
      leveledUp: campaign.level > levelBefore,
      gotTp: campaign.talent_points > tpBefore,
      newLevel: campaign.level,
      hpRecovered,
      stressReduced,
      drops
    };

    clearIncantTimer();
    incantState = null;
    activeCombat = null;
    SFX.chest();
    renderAll();
    openBattleSummaryModal(summary);
  }

  function openBattleSummaryModal(summary) {
    activeModal = { type: "battleSummary", data: summary };
    const { campaign } = gameState;
    const eName = getCombatEnemyName(summary.cbSnapshot);
    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";

    const tags = [];
    if (summary.ambushOneShot) tags.push(`<span class="victory-badge teal">${tr("victoryTagAmbushKill")}</span>`);
    else if (summary.ambushed) tags.push(`<span class="victory-badge teal">${tr("victoryTagAmbush")}</span>`);
    if (summary.cbSnapshot.isGoldenSlime) tags.push(`<span class="victory-badge">${tr("victoryTagSlime")}</span>`);
    if (summary.cbSnapshot.kind === "boss") tags.push(`<span class="victory-badge purple">${tr("victoryTagBoss")}</span>`);
    if (summary.cbSnapshot.kind === "foe") tags.push(`<span class="victory-badge">${tr("victoryTagFoe")}</span>`);
    if (summary.cbSnapshot.kind === "nemesis") tags.push(`<span class="victory-badge">${tr("victoryTagNemesis")}</span>`);

    const expMax = getExpToNextLevel(campaign.level);
    const tpBonus = summary.gotTp ? (lang === "ZH" ? "、天賦點 +1" : ", +1 TP") : "";
    const titleStr = summary.ambushOneShot
      ? tr("victoryTitleAmbushKill", { enemy: eName })
      : tr("victoryTitle", { enemy: eName });

    const lootRows = [
      `<div class="victory-loot-item">${tr("victoryGold", { gold: summary.goldEarned })}</div>`,
      `<div class="victory-loot-item cyan">${tr("victoryExp", { exp: summary.expEarned, cur: campaign.exp, max: expMax })}</div>`
    ];
    if (summary.hpRecovered > 0) {
      lootRows.push(`<div class="victory-loot-item green">${tr("victoryPassiveHeal", { hp: summary.hpRecovered })}</div>`);
    }
    if (summary.stressReduced > 0) {
      lootRows.push(`<div class="victory-loot-item teal">${tr("victoryPassiveStress", { st: summary.stressReduced })}</div>`);
    }
    for (const d of summary.drops) {
      if (d.type === "relic") lootRows.push(`<div class="victory-loot-item">${tr("victoryLootRelic", { gear: HELPERS.getItemName(d.id, lang) })}</div>`);
      else if (d.type === "reclaim") lootRows.push(`<div class="victory-loot-item">${tr("victoryLootReclaim", { gear: HELPERS.getItemName(d.id, lang) })}</div>`);
      else if (d.type === "item") lootRows.push(`<div class="victory-loot-item green">${tr("victoryLootItem", { item: HELPERS.getItemName(d.id, lang) })}</div>`);
      else if (d.type === "lore") {
        const sh = DATA.LORE_SHARDS.find(s => s.id === d.id);
        if (sh) lootRows.push(`<div class="victory-loot-item cyan">${tr("victoryLootLore", { title: sh.title[lang] })}</div>`);
      } else if (d.type === "ui") {
        lootRows.push(`<div class="victory-loot-item cyan">${tr("devourRestored", { enemy: eName })}</div>`);
      } else if (d.type === "boss") {
        lootRows.push(`<div class="victory-loot-item green">${tr("victoryBossGate")}</div>`);
      }
    }

    const hasPts = campaign.attr_points > 0 || campaign.talent_points > 0;

    m.innerHTML = `
      <h2 class="text-gold">${summary.ambushOneShot ? "🗡️" : "⚔️"} ${titleStr}</h2>
      ${tags.length ? `<div class="victory-badge-row">${tags.join("")}</div>` : ""}
      <div class="victory-stats-grid mono">
        <div class="victory-stat-card">
          <span class="victory-stat-label">${tr("victoryRounds")}</span>
          <span class="victory-stat-val text-cyan">${summary.rounds}</span>
        </div>
        <div class="victory-stat-card">
          <span class="victory-stat-label">${tr("victoryDmgDealt")}</span>
          <span class="victory-stat-val text-gold">${summary.dmgDealt}</span>
        </div>
        <div class="victory-stat-card">
          <span class="victory-stat-label">${tr("victoryDmgTaken")}</span>
          <span class="victory-stat-val text-red">${summary.dmgTaken}</span>
        </div>
        <div class="victory-stat-card">
          <span class="victory-stat-label">${tr("victoryCrits")}</span>
          <span class="victory-stat-val text-magenta">${summary.battleCrits}</span>
        </div>
      </div>
      ${summary.leveledUp ? `<div class="victory-levelup-banner">${tr("victoryLevelUp", { lv: summary.newLevel, tpBonus })}</div>` : ""}
      <div class="modal-section">
        <div style="font-size:0.78rem; color:var(--muted); font-weight:700;">${tr("victoryRewardsHeader")}</div>
        <div class="victory-loot-list">${lootRows.join("")}</div>
      </div>
      <div class="modal-actions">
        ${hasPts ? `<button class="purple" onclick="window.AOA.openBuildModal('attrs', false)">${tr("victoryBuildBtn", { ap: campaign.attr_points, tp: campaign.talent_points })}</button>` : ""}
        <button class="success" onclick="window.AOA.closeModal()">${tr("victoryContinueBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  /* ==============================
     NEMESIS PROMOTION ON PLAYER DEATH
     ============================== */
  function promoteNemesisIfEligible(killerKind, killerRef) {
    if (!gameState || !["roamer", "stalker", "mimic", "nemesis"].includes(killerKind)) return;
    const { player, campaign } = gameState;

    // Steal player's most expensive Legendary Gear if carrying any!
    let stolenGear = null;
    if (player.gear.length > 0) {
      const sorted = [...player.gear].sort((a, b) => (DATA.LEGENDARY_GEAR[b]?.price || 0) - (DATA.LEGENDARY_GEAR[a]?.price || 0));
      stolenGear = sorted[0];
    }

    if (killerKind === "nemesis") {
      // Existing nemesis grows even stronger!
      const idx = meta.nemeses.findIndex(n => n.id === killerRef.id);
      if (idx !== -1) {
        meta.nemeses[idx].hp = Math.round(meta.nemeses[idx].maxHp * 1.25);
        meta.nemeses[idx].maxHp = meta.nemeses[idx].hp;
        meta.nemeses[idx].atk = Math.round(meta.nemeses[idx].atk * 1.2);
        meta.nemeses[idx].kills = (meta.nemeses[idx].kills || 1) + 1;
        if (stolenGear && !meta.nemeses[idx].stolenGear) meta.nemeses[idx].stolenGear = stolenGear;
        saveMeta();
      }
      return;
    }

    const nIdx = Math.floor(Math.random() * DATA.NEMESIS_NAMES.EN.length);
    const eIdx = Math.floor(Math.random() * DATA.NEMESIS_EPITHETS.EN.length);
    const trait = DATA.NEMESIS_TRAITS[Math.floor(Math.random() * DATA.NEMESIS_TRAITS.length)];
    const mult = getDiffCfg(campaign).stat_mult;
    const hp = Math.round((85 + campaign.floor * 16) * mult);
    const atk = Math.round((15 + campaign.floor * 3) * mult);

    const nem = {
      id: `nem_${Date.now()}`,
      nameEN: `${DATA.NEMESIS_NAMES.EN[nIdx]} ${DATA.NEMESIS_EPITHETS.EN[eIdx]}`,
      nameZH: `${DATA.NEMESIS_EPITHETS.ZH[eIdx]}・${DATA.NEMESIS_NAMES.ZH[nIdx]}`,
      floor: Math.max(2, campaign.floor),
      hp,
      maxHp: hp,
      atk,
      traitId: trait.id,
      stolenGear,
      kills: 1
    };
    meta.nemeses.unshift(nem);
    if (meta.nemeses.length > 4) meta.nemeses.pop();
    saveMeta();
  }

  /* ==============================
     TERMINAL TYPING INCANTATIONS & BACKFIRES
     ============================== */
  function generateRandomIncantPhrase(len = 8) {
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // Omit I/O lookalikes for crisp readability
    let out = "";
    for (let i = 0; i < len; i++) {
      out += letters[Math.floor(Math.random() * letters.length)];
    }
    return out;
  }

  function openIncantPicker() {
    if (!activeCombat || activeCombat.sheepTurns > 0) return;
    clearIncantTimer();
    SFX.step();
    incantState = { mode: "pick", spell: null, typed: "", endTime: 0, totalMs: 0, timerId: null };
    renderCombatModal(false);
  }

  function cancelIncant() {
    clearIncantTimer();
    incantState = null;
    SFX.step();
    renderCombatModal(false);
  }

  function beginIncant(tierKey, spellId) {
    if (!activeCombat || activeCombat.sheepTurns > 0) return;
    const list = DATA.INCANTATIONS[tierKey] || [];
    const baseSpell = list.find(s => s.id === spellId);
    if (!baseSpell) return;
    const cdKey = `incant_${baseSpell.id}`;
    if ((gameState.campaign.cooldowns[cdKey] || 0) > 0) {
      SFX.wall();
      return;
    }

    // Clone spell so random letter phrases are freshly rolled on every cast
    const spell = Object.assign({}, baseSpell);
    if (spell.randomLen) {
      spell.phrase = generateRandomIncantPhrase(spell.randomLen);
    }

    clearIncantTimer();
    SFX.lever();
    const totalMs = Math.round(spell.timeSec * 1000);
    incantState = {
      mode: "typing",
      spell,
      typed: "",
      totalMs,
      endTime: Date.now() + totalMs,
      timerId: null
    };
    renderCombatModal(false);

    incantState.timerId = setInterval(() => {
      if (!incantState || incantState.mode !== "typing" || !activeCombat) {
        clearIncantTimer();
        return;
      }
      const rem = incantState.endTime - Date.now();
      const fillEl = document.getElementById("incant-timer-fill");
      const txtEl = document.getElementById("incant-time-txt");
      if (rem <= 0) {
        triggerIncantBackfire("timeout");
        return;
      }
      const pct = Math.max(0, Math.min(100, (rem / incantState.totalMs) * 100));
      if (fillEl) {
        fillEl.style.width = `${pct}%`;
        fillEl.classList.toggle("urgent", pct <= 30);
      }
      if (txtEl) {
        txtEl.textContent = tr("incantTimeLeft", { sec: (rem / 1000).toFixed(1) });
      }
    }, 60);
  }

  function buildIncantPromptHtml(phrase, typed) {
    let html = "";
    for (let i = 0; i < phrase.length; i++) {
      const ch = phrase[i] === " " ? "&nbsp;" : phrase[i];
      if (i < typed.length) {
        const ok = typed[i] === phrase[i];
        html += `<span class="${ok ? "char-ok" : "char-err"}">${ch}</span>`;
      } else {
        html += `<span class="char-rem">${ch}</span>`;
      }
    }
    return html;
  }

  function evaluateIncantTyped(upper) {
    if (!incantState || incantState.mode !== "typing" || !activeCombat) return;
    const phrase = incantState.spell.phrase;
    incantState.typed = upper;

    const inp = document.getElementById("incant-input");
    if (inp && inp.value.toUpperCase() !== upper) inp.value = upper;

    const promptEl = document.getElementById("incant-prompt");
    if (promptEl) promptEl.innerHTML = buildIncantPromptHtml(phrase, upper);

    // Immediate typo detection (case-insensitive because both phrase & upper are uppercase)
    if (upper.length > 0 && !phrase.startsWith(upper)) {
      if (inp) inp.classList.add("input-err");
      triggerIncantBackfire("typo");
      return;
    }

    if (upper === phrase) {
      completeIncantSuccess();
    }
  }

  function handleIncantInput(val) {
    if (!incantState || incantState.mode !== "typing" || !activeCombat) return;
    // Fallback for mobile/virtual keyboards (keeps only A-Z and space, case-insensitive)
    const cleaned = val.toUpperCase().replace(/[^A-Z ]/g, "");
    if (cleaned === incantState.typed) return;
    evaluateIncantTyped(cleaned);
  }

  function handleIncantKeydown(e) {
    if (!incantState || incantState.mode !== "typing") return;
    if (e.key === "Escape") {
      e.preventDefault();
      cancelIncant();
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (incantState.typed === incantState.spell.phrase) completeIncantSuccess();
      else triggerIncantBackfire("typo");
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    // Physical keycode capture (KeyA-KeyZ & Space): bypasses Chinese IME so players never need to manually switch keyboard language!
    const keyMatch = /^Key([A-Z])$/.exec(e.code || "");
    if (keyMatch) {
      e.preventDefault();
      evaluateIncantTyped(incantState.typed + keyMatch[1]);
      return;
    }
    if (e.code === "Space") {
      e.preventDefault();
      evaluateIncantTyped(incantState.typed + " ");
      return;
    }
    if (e.key === "Backspace") {
      e.preventDefault();
      evaluateIncantTyped(incantState.typed.slice(0, -1));
    }
  }

  function completeIncantSuccess() {
    if (!incantState || !activeCombat) return;
    const spell = incantState.spell;
    const cdKey = `incant_${spell.id}`;
    clearIncantTimer();
    incantState = null;

    const { player, campaign } = gameState;
    const eName = getCombatEnemyName(activeCombat);
    SFX.chantOk();

    if (spell.cd > 0) campaign.cooldowns[cdKey] = spell.cd;
    if (spell.tier === 3) {
      meta.forbiddenCasts = (meta.forbiddenCasts || 0) + 1;
      saveMeta();
      if (meta.forbiddenCasts >= 3) unlockAchievement("spell_master");
    }

    const intMult = 1 + player.int * 0.035;
    const { dmg, isCrit } = calcPlayerDamage(spell.dmgMult * intMult, spell.ignoreArmor, false);
    activeCombat.enemyHp -= dmg;
    activeCombat.rounds += 1;
    activeCombat.dmgDealt += dmg;
    if (isCrit) activeCombat.battleCrits += 1;
    activeCombat.lastFloat = {
      text: `-${dmg} ✨${isCrit ? "!" : ""}`,
      color: "#39c5cf"
    };
    activeCombat.battleLogs.unshift({
      text: tr("incantSuccess", { spell: spell.name[lang], enemy: eName, dmg }),
      cls: "log-cyan"
    });

    // Secondary Spell Effects
    let hpHealAmt = 0;
    if (spell.hpHealPct > 0) hpHealAmt += Math.max(1, Math.round(player.max_hp * spell.hpHealPct));
    if (spell.lifesteal > 0) hpHealAmt += Math.max(1, Math.round(dmg * spell.lifesteal));
    if (hpHealAmt > 0) {
      player.hp = Math.min(player.max_hp, player.hp + hpHealAmt);
      activeCombat.battleLogs.unshift({ text: tr("incantSuccessHp", { spell: spell.name[lang], hp: hpHealAmt }), cls: "log-green" });
    }
    if (spell.weaken > 0) {
      activeCombat.enemyWeaken = Math.max(activeCombat.enemyWeaken, spell.weaken);
      activeCombat.battleLogs.unshift({ text: tr("incantSuccessWeaken", { spell: spell.name[lang], enemy: eName }), cls: "log-cyan" });
    }
    if (spell.shatterArmor && activeCombat.armor > 0) {
      activeCombat.armor = 0;
      activeCombat.battleLogs.unshift({ text: tr("incantSuccessShatter", { spell: spell.name[lang], enemy: eName }), cls: "log-yellow" });
    }
    if (spell.stressHeal > 0) {
      addStress(-spell.stressHeal);
      activeCombat.battleLogs.unshift({
        text: tr("incantSuccessHeal", { spell: spell.name[lang], st: spell.stressHeal }),
        cls: "log-teal"
      });
    }
    if (spell.shieldTurns > 0) {
      activeCombat.shieldTurns = Math.max(activeCombat.shieldTurns, spell.shieldTurns);
      activeCombat.battleLogs.unshift({
        text: tr("incantSuccessWard", { spell: spell.name[lang] }),
        cls: "log-cyan"
      });
    }
    if (spell.randomBonus) {
      const r = Math.floor(Math.random() * 3);
      if (r === 0) {
        const bonusHp = Math.max(1, Math.round(player.max_hp * 0.18));
        player.hp = Math.min(player.max_hp, player.hp + bonusHp);
        activeCombat.battleLogs.unshift({ text: tr("incantSuccessHp", { spell: spell.name[lang], hp: bonusHp }), cls: "log-green" });
      } else if (r === 1) {
        addStress(-22);
        activeCombat.battleLogs.unshift({ text: tr("incantSuccessHeal", { spell: spell.name[lang], st: 22 }), cls: "log-teal" });
      } else {
        activeCombat.shieldTurns = Math.max(activeCombat.shieldTurns, 1);
        activeCombat.battleLogs.unshift({ text: tr("incantSuccessWard", { spell: spell.name[lang] }), cls: "log-cyan" });
      }
    }

    if (activeCombat.enemyHp <= 0) {
      return resolveCombatVictory();
    }
    if (applyCompanionsCombatAssist()) {
      return resolveCombatVictory();
    }
    tickCombatCooldowns(cdKey);
    if (enemyCounterattack()) {
      renderCombatModal(true);
      renderAll();
    }
  }

  function triggerIncantBackfire(reason, forcedBackfire = null) {
    if (!activeCombat) return;
    const failedSpell = incantState ? incantState.spell : null;
    const cdKey = failedSpell ? `incant_${failedSpell.id}` : null;
    clearIncantTimer();
    incantState = null;

    const { player, campaign } = gameState;
    if (failedSpell && failedSpell.cd > 0) {
      campaign.cooldowns[cdKey] = Math.max(1, Math.ceil(failedSpell.cd / 2));
    }

    const allowSlime = !["boss", "foe", "nemesis"].includes(activeCombat.kind) && !activeCombat.isGoldenSlime;
    const pool = allowSlime
      ? ["sheep", "golden_slime", "self_scorch", "confetti_heal"]
      : ["sheep", "self_scorch", "confetti_heal"];
    const bfKey = (forcedBackfire && DATA.INCANT_BACKFIRES[forcedBackfire]) ? forcedBackfire : pool[Math.floor(Math.random() * pool.length)];
    const bf = DATA.INCANT_BACKFIRES[bfKey];

    activeCombat.battleLogs.unshift({
      text: tr(reason === "typo" ? "incantFailTypo" : "incantFailTimeout", { backfire: bf.name[lang] }),
      cls: "log-red"
    });
    activeCombat.battleLogs.unshift({ text: bf.desc[lang], cls: "log-yellow" });

    if (bfKey === "sheep") {
      SFX.sheep();
      activeCombat.sheepTurns = 1;
      meta.sheepCount = (meta.sheepCount || 0) + 1; saveMeta(); if (meta.sheepCount >= 3) unlockAchievement("baaa_mistake");
      activeCombat.lastFloat = { text: "🐑 BAA!", color: "#f2cc60" };
    } else if (bfKey === "golden_slime") {
      SFX.chest();
      activeCombat.isGoldenSlime = true;
      activeCombat.enemyHp = activeCombat.maxEnemyHp;
      activeCombat.enemyAtk = Math.max(2, Math.round(activeCombat.enemyAtk * 0.45));
      activeCombat.armor = 0;
      activeCombat.stressAtk = 0;
      activeCombat.lastFloat = { text: "✨ SLIME!", color: "#3fb950" };
    } else if (bfKey === "self_scorch") {
      SFX.boom();
      const selfDmg = Math.max(1, Math.round(player.max_hp * 0.15));
      player.hp -= selfDmg;
      activeCombat.dmgTaken += selfDmg;
      activeCombat.rounds += 1;
      addStress(12);
      activeCombat.lastFloat = { text: `-${selfDmg} 💥`, color: "#f85149" };
      if (player.hp <= 0) {
        player.hp = 0;
        activeCombat = null;
        return triggerPermadeath("causeEnemy", { enemy: bf.name[lang] });
      }
    } else if (bfKey === "confetti_heal") {
      SFX.heal();
      const healAmt = Math.max(5, Math.round(activeCombat.maxEnemyHp * 0.18));
      activeCombat.enemyHp = Math.min(activeCombat.maxEnemyHp, activeCombat.enemyHp + healAmt);
      activeCombat.lastFloat = { text: `+${healAmt} 💐`, color: "#3fb950" };
    }

    tickCombatCooldowns(cdKey);
    if (enemyCounterattack()) {
      renderCombatModal(true);
      renderAll();
    }
  }

  function combatSheepBaa() {
    if (!activeCombat) return;
    SFX.sheep();
    activeCombat.sheepTurns = Math.max(0, activeCombat.sheepTurns - 1);
    activeCombat.rounds += 1;
    activeCombat.lastFloat = { text: "🐑 BAAA!", color: "#f2cc60" };
    activeCombat.battleLogs.unshift({ text: tr("sheepBaaLog"), cls: "log-yellow" });
    tickCombatCooldowns(null);
    if (enemyCounterattack()) {
      renderCombatModal(true);
      renderAll();
    }
  }

  /* ==============================
     MODALS RENDERERS
     ============================== */
  function renderCombatModal(triggerShake = false) {
    if (!activeCombat) return;
    const m = document.getElementById("modal-content");
    m.className = "modal modal-danger";
    const { player, campaign } = gameState;
    const eName = getCombatEnemyName(activeCombat);
    const diffCfg = getDiffCfg(campaign);
    const rate = Math.min(92, Math.round(((activeCombat.kind === "stalker" || activeCombat.kind === "foe" ? diffCfg.escape_hunter : diffCfg.escape_normal) + player.agi * 0.02) * 100));
    const hasPotion = player.inventory.includes("Health Potion") || player.inventory.includes("Greater Potion");
    const hpDevoured = !!(campaign.uiDevoured && campaign.uiDevoured.hp);
    const f = activeCombat.lastFloat;

    const heroHpDisplay = hpDevoured
      ? `<strong class="hp-devoured">${tr("blindHpText")}</strong>`
      : `<strong class="text-green">${player.hp}/${player.max_hp}</strong>`;
    const blindCritWarn = hpDevoured && (player.hp / player.max_hp <= 0.35)
      ? `<div style="font-size:0.78rem; color:var(--red); margin-top:0.3rem;">${tr("blindHpHeartHint")}</div>`
      : "";

    // Class Combat Active Skills
    const combatSkills = DATA.CLASS_SKILLS[campaign.class_id].filter(s => s.type === "active" && s.inCombat);
    const skillBtnsHtml = combatSkills.map(s => {
      const lv = getSkillLv(s.id);
      if (lv <= 0) return "";
      const cd = campaign.cooldowns[s.id] || 0;
      return `<button class="purple" ${cd > 0 ? "disabled" : ""} onclick="window.AOA.combatAttack('${s.id}')">⚡ ${s.name[lang]} ${cd > 0 ? `(CD ${cd})` : ""}</button>`;
    }).join("");

    const traitLine = activeCombat.kind === "nemesis" && !activeCombat.isGoldenSlime
      ? `<div style="font-size:0.78rem; color:var(--gold); margin-top:0.25rem;">☠️ ${DATA.NEMESIS_TRAITS.find(t => t.id === activeCombat.ref.traitId)?.name[lang] || ""}${activeCombat.ref.stolenGear ? ` • 🎁 ${HELPERS.getItemName(activeCombat.ref.stolenGear, lang)}` : ""}</div>`
      : "";

    // Build bottom action area: Sheep -> Incantation Picker -> Incantation Typing -> Standard Combat Actions
    let controlsHtml = "";
    if (activeCombat.sheepTurns > 0) {
      controlsHtml = `
        <div class="sheep-banner">${tr("sheepBanner")}</div>
        <div class="modal-actions">
          <button class="gold" onclick="window.AOA.combatSheepBaa()">${tr("sheepBaaBtn")}</button>
        </div>
      `;
    } else if (incantState && incantState.mode === "pick") {
      const renderTier = (tierKey, tierLabel) => (DATA.INCANTATIONS[tierKey] || []).map(sp => {
        const cdLeft = campaign.cooldowns[`incant_${sp.id}`] || 0;
        const btnCls = tierKey === "tier3" ? "purple" : (tierKey === "chaos" ? "gold" : (tierKey === "tier2" ? "primary" : ""));
        const phraseLabel = sp.randomLen ? tr("incantRandomPreview") : sp.phrase;
        const cdBadge = cdLeft > 0 ? tr("incantCdWait", { cd: cdLeft }) : tr("incantCdReady", { cd: sp.cd || 0 });
        return `
          <button class="${btnCls}" ${cdLeft > 0 ? "disabled" : ""} style="justify-content:space-between; width:100%;" onclick="window.AOA.beginIncant('${tierKey}', '${sp.id}')">
            <span><strong>${sp.name[lang]}</strong> <span class="mono text-gold">[${phraseLabel}]</span></span>
            <span class="incant-tier">${tierLabel} • ${sp.timeSec}s • ${cdBadge}</span>
          </button>
          <div style="font-size:0.76rem; color:var(--muted); margin:-0.25rem 0 0.35rem 0.25rem;">${sp.desc[lang]}</div>
        `;
      }).join("");

      controlsHtml = `
        <div class="incant-panel">
          <div class="incant-header">
            <strong class="text-cyan">⌨️ ${tr("incantPickTitle")}</strong>
            <button class="btn-sm" onclick="window.AOA.cancelIncant()">${tr("incantCancel")}</button>
          </div>
          <p style="font-size:0.78rem; color:var(--muted); margin-bottom:0.55rem;">${tr("incantPickHint")}</p>
          <div class="modal-actions" style="margin-top:0.35rem; max-height:260px; overflow-y:auto; padding-right:4px;">
            ${renderTier("tier1", tr("incantTier1"))}
            ${renderTier("tier2", tr("incantTier2"))}
            ${renderTier("chaos", tr("incantTierChaos"))}
            ${renderTier("tier3", tr("incantTier3"))}
          </div>
        </div>
      `;
    } else if (incantState && incantState.mode === "typing") {
      const sp = incantState.spell;
      const tierLabel = sp.randomLen ? tr("incantTierChaos") : (sp.tier === 3 ? tr("incantTier3") : (sp.tier === 2 ? tr("incantTier2") : tr("incantTier1")));
      const remSec = Math.max(0, (incantState.endTime - Date.now()) / 1000).toFixed(1);
      const pct = Math.max(0, Math.min(100, ((incantState.endTime - Date.now()) / incantState.totalMs) * 100));
      controlsHtml = `
        <div class="incant-panel">
          <div class="incant-header">
            <span><strong class="text-cyan">⌨️ ${sp.name[lang]}</strong> <span class="incant-tier">${tierLabel}</span></span>
            <span id="incant-time-txt" class="mono text-gold">${tr("incantTimeLeft", { sec: remSec })}</span>
          </div>
          <div id="incant-prompt" class="incant-prompt mono">${buildIncantPromptHtml(sp.phrase, incantState.typed)}</div>
          <input id="incant-input" class="incant-input mono" type="text" lang="en" inputmode="latin" autocapitalize="characters" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${tr("incantInputPlaceholder")}" value="${incantState.typed}" />
          <div class="incant-timer-track"><div id="incant-timer-fill" class="incant-timer-fill ${pct <= 30 ? "urgent" : ""}" style="width:${pct}%;"></div></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.45rem; gap:0.5rem;">
            <span style="font-size:0.74rem; color:var(--muted);">${tr("incantTypeHint")}</span>
            <button class="btn-sm" onclick="window.AOA.cancelIncant()">${tr("incantCancel")}</button>
          </div>
        </div>
      `;
    } else {
      const healDisabled = !hasPotion || (!hpDevoured && player.hp >= player.max_hp);
      controlsHtml = `
        <div class="modal-actions-row">
          <button class="danger" onclick="window.AOA.combatAttack()">${tr("attackBtn")}</button>
          <button class="primary" onclick="window.AOA.openIncantPicker()">${tr("incantBtn")}</button>
          ${skillBtnsHtml}
          <button class="success" ${healDisabled ? "disabled" : ""} onclick="window.AOA.combatHeal()">${tr("combatHealBtn")}</button>
          <button onclick="window.AOA.combatEscape()">${tr("runBtn", { rate })}</button>
        </div>
      `;
    }

    m.innerHTML = `
      <h2 class="text-red">${tr("combatTitle", { enemy: eName })}</h2>
      ${(() => {
        const it = activeCombat.intent || "strike";
        const est = Math.max(1, Math.round(activeCombat.enemyAtk * (1 - activeCombat.enemyWeaken)));
        let txt = tr("intentStrike", { dmg: est });
        let cls = "";
        if (it === "heavy") { txt = tr("intentHeavy", { dmg: Math.round(est * 1.45) }); cls = "intent-heavy"; }
        else if (it === "guard") { txt = tr("intentGuard"); cls = "intent-guard"; }
        else if (it === "stress") { txt = tr("intentStress", { st: Math.max(6, activeCombat.stressAtk) }); cls = "intent-stress"; }
        return `<div class="intent-banner ${cls}"><span>${tr("intentLabel")}</span><span>${txt}</span></div>`;
      })()}
      ${activeCombat.ambushed ? `<div class="ambush-banner">${tr("ambushNotice")}</div>` : ""}
      ${activeCombat.isGoldenSlime ? `<div class="slime-banner">${tr("slimeBanner")}</div>` : ""}
      <div class="modal-section mono">
        ${f ? `<div class="float-dmg" style="color:${f.color};">${f.text}</div>` : ""}
        <div>${tr("heroStat")}: ${heroHpDisplay} | ${tr("atk")}: ${getPlayerAtk()} | ${tr("stress")}: <strong class="text-magenta">${campaign.stress}/100</strong></div>
        <div style="margin-top:0.35rem;">${tr("enemyStat")}: <strong class="text-red">${activeCombat.enemyHp}/${activeCombat.maxEnemyHp}</strong> | ${tr("atk")}: ${activeCombat.enemyAtk}${activeCombat.armor ? ` | ARM: ${activeCombat.armor}` : ""}</div>
        ${traitLine}
        ${blindCritWarn}
      </div>
      <div class="log-box" style="height:120px;">
        ${activeCombat.battleLogs.map(l => `<div class="log-item ${l.cls || ""}">${l.text}</div>`).join("")}
      </div>
      ${controlsHtml}
    `;

    if (incantState && incantState.mode === "typing") {
      const inp = document.getElementById("incant-input");
      if (inp) {
        inp.addEventListener("input", e => handleIncantInput(e.target.value));
        inp.addEventListener("keydown", handleIncantKeydown);
        setTimeout(() => inp.focus(), 10);
      }
    }

    if (triggerShake) {
      m.classList.remove("shake");
      void m.offsetWidth;
      m.classList.add("shake");
    }
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  /* Market Modal (Supplies / Legendary Relics / Services) */
  function openMarketModal(fromCamp, tab = "supplies", note = "") {
    activeModal = { type: "market", data: { fromCamp, tab, note } };
    const { player, campaign } = gameState;
    const inflation = 1.0 + Math.floor(campaign.turns / 8) * 0.20;
    const discount = campaign.class_id === "3" ? 0.80 : 1.0;
    const maxQ = getShopQuotaMax(campaign);
    const left = campaign.shop_buys_left;
    const loc = fromCamp ? tr("marketLocCamp") : tr("marketLocFloor");
    const calcP = base => Math.max(5, Math.round(base * inflation * discount));

    // Group current satchel items with counts for quick visibility while shopping
    const bagCounts = {};
    const bagOrder = [];
    for (const id of player.inventory) {
      if (!bagCounts[id]) bagOrder.push(id);
      bagCounts[id] = (bagCounts[id] || 0) + 1;
    }
    const bagChipsHtml = bagOrder.length
      ? bagOrder.map(id => {
          const cnt = bagCounts[id];
          const isVial = DATA.MYSTERY_VIALS.some(v => v.id === id);
          let label = HELPERS.getItemName(id, lang);
          let extraCls = "";
          if (isVial) {
            extraCls = "bag-item-mystery";
            if (campaign.identifiedVials.includes(id)) {
              const eff = DATA.MYSTERY_EFFECTS[campaign.vialMap[id]];
              label = `🧪 ${eff.name[lang]}`;
            } else {
              label = `❓ ${label}`;
            }
          } else if (DATA.ITEMS[id]) {
            label = `${DATA.ITEMS[id].icon} ${label}`;
          }
          return `<span class="bag-item ${extraCls}" style="cursor:default;">${label}${cnt > 1 ? ` ×${cnt}` : ""}</span>`;
        }).join("")
      : `<span class="text-muted" style="font-size:0.78rem;">${tr("bagEmpty")}</span>`;

    const gearChipsHtml = player.gear.length
      ? `<div style="margin-top:0.45rem; padding-top:0.45rem; border-top:1px solid var(--border); display:flex; flex-wrap:wrap; align-items:center; gap:0.35rem;">
           <span style="font-size:0.74rem; color:var(--gold); font-weight:700;">✨ ${tr("marketGearHeader")}：</span>
           ${player.gear.map(gId => {
             const g = DATA.LEGENDARY_GEAR[gId];
             return g ? `<span class="bag-item bag-item-relic" style="cursor:default;">${g.icon} ${g.name[lang]}</span>` : "";
           }).join("")}
         </div>`
      : "";

    const satchelPanelHtml = `
      <div class="modal-section" style="padding:0.6rem 0.75rem;">
        <div style="font-size:0.76rem; color:var(--muted); font-weight:700;">🎒 ${tr("marketBagHeader", { cur: player.inventory.length, max: getBagLimit() })}</div>
        <div class="bag-list" style="margin-top:0.35rem;">${bagChipsHtml}</div>
        ${gearChipsHtml}
      </div>
    `;

    let bodyHtml = "";
    if (tab === "supplies") {
      const supplyIds = ["Ration", "Health Potion", "Calming Incense", "Decoy Stone", "Flare Scroll", "Blink Scroll", "Power Tonic"];
      bodyHtml = `
        <div style="font-size:0.82rem; margin-bottom:0.45rem; color:${left > 0 ? "var(--cyan)" : "var(--red)"};">${tr("marketQuota", { left, max: maxQ })}</div>
        <div class="modal-actions">
          ${supplyIds.map(id => {
            const it = DATA.ITEMS[id];
            const cost = calcP(it.price);
            const ownCnt = bagCounts[id] || 0;
            const ownTag = ownCnt > 0 ? ` [${tr("marketOwnedQty", { n: ownCnt })}]` : "";
            return `<button ${left <= 0 ? "disabled" : ""} onclick="window.AOA.buySupply('${id}', ${cost}, ${fromCamp})">${it.icon} ${it.name[lang]}${ownTag} (${it.desc[lang]}) — ${cost}G</button>`;
          }).join("")}
        </div>
      `;
    } else if (tab === "relics") {
      const codexDisc = meta.discoveredGear.length >= Object.keys(DATA.LEGENDARY_GEAR).length ? 0.90 : 1.0;
      if (campaign.floor < 4) {
        bodyHtml = `<div class="modal-section text-muted" style="font-size:0.85rem;">${tr("relicNoStockEarly")}</div>`;
      } else if (!campaign.shopRelicId || !DATA.LEGENDARY_GEAR[campaign.shopRelicId]) {
        bodyHtml = `<div class="modal-section text-muted" style="font-size:0.85rem;">${tr("relicNoStockToday")}</div>`;
      } else {
        const g = DATA.LEGENDARY_GEAR[campaign.shopRelicId];
        const owned = hasGear(g.id);
        const cost = Math.round(g.price * discount * codexDisc);
        bodyHtml = `
          <div style="font-size:0.82rem; color:var(--gold); margin-bottom:0.45rem; font-weight:700;">${tr("relicStockBanner")}</div>
          <div class="modal-section" style="border-color:var(--gold);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
              <strong class="text-gold">${g.icon} ${g.name[lang]}</strong>
              <button class="gold btn-sm" ${owned ? "disabled" : ""} onclick="window.AOA.buyRelic('${g.id}', ${cost}, ${fromCamp})">
                ${owned ? tr("alreadyOwned") : `${cost} ${tr("gold")}`}
              </button>
            </div>
            <p style="font-size:0.8rem; color:var(--muted); margin-top:0.3rem;">${g.desc[lang]}</p>
          </div>
        `;
      }
    } else {
      const curMax = getBagLimit();
      const bagUpgrades = Math.max(0, Math.floor((curMax - CFG.BAG_LIMIT) / 4));
      const bagMaxed = curMax >= 28;
      const expandCost = Math.round((90 + bagUpgrades * 55) * discount);
      bodyHtml = `
        <div class="modal-actions">
          <button class="teal" ${bagMaxed ? "disabled" : ""} onclick="window.AOA.buyBagExpansion(${expandCost}, ${fromCamp})">
            ${bagMaxed ? tr("bagExpandMax", { max: curMax }) : tr("bagExpandBtn", { cost: expandCost })}
          </button>
          <button class="purple" onclick="window.AOA.appraiseVials(${fromCamp})">${tr("appraiseBtn")}</button>
          <button class="gold" onclick="window.AOA.gambleDice(${fromCamp})">${tr("gambleBtn")}</button>
        </div>
      `;
    }

    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";
    m.innerHTML = `
      <h2 class="text-green">${tr("marketTitle", { loc, inf: inflation.toFixed(2) })}</h2>
      <div style="font-size:0.88rem; color:var(--gold); font-weight:700;">🪙 ${tr("gold")}: ${player.gold} | 🎒 ${player.inventory.length}/${getBagLimit()}</div>
      ${satchelPanelHtml}
      <div class="modal-tabs">
        <button class="modal-tab ${tab === "supplies" ? "active" : ""}" onclick="window.AOA.openMarketModal(${fromCamp}, 'supplies')">${tr("tabSupplies")}</button>
        <button class="modal-tab ${tab === "relics" ? "active" : ""}" onclick="window.AOA.openMarketModal(${fromCamp}, 'relics')">${tr("tabRelics")}</button>
        <button class="modal-tab ${tab === "services" ? "active" : ""}" onclick="window.AOA.openMarketModal(${fromCamp}, 'services')">${tr("tabServices")}</button>
      </div>
      ${note ? `<div class="modal-section text-cyan" style="font-size:0.84rem;">${note}</div>` : ""}
      ${bodyHtml}
      <div class="modal-actions">
        <button class="primary" onclick="${fromCamp ? "window.AOA.openCampModal()" : "window.AOA.closeModal()"}">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function buySupply(itemId, cost, fromCamp) {
    const { player, campaign } = gameState;
    if (campaign.shop_buys_left <= 0) { SFX.wall(); return openMarketModal(fromCamp, "supplies", tr("quotaExhausted")); }
    if (player.gold < cost || !addToBag(itemId)) { SFX.wall(); return openMarketModal(fromCamp, "supplies", tr("noGoldBag")); }
    SFX.chest();
    player.gold -= cost;
    campaign.shop_buys_left -= 1;
    renderAll();
    openMarketModal(fromCamp, "supplies", tr("boughtMsg", { item: HELPERS.getItemName(itemId, lang) }));
  }

  function buyRelic(gearId, cost, fromCamp) {
    const { player } = gameState;
    if (hasGear(gearId)) return openMarketModal(fromCamp, "relics", tr("alreadyOwned"));
    if (player.gold < cost) { SFX.wall(); return openMarketModal(fromCamp, "relics", tr("noGoldBag")); }
    SFX.levelUp();
    player.gold -= cost;
    equipLegendaryGear(gearId);
    renderAll();
    openMarketModal(fromCamp, "relics", tr("boughtMsg", { item: HELPERS.getItemName(gearId, lang) }));
  }

  function appraiseVials(fromCamp) {
    const { player, campaign } = gameState;
    const unid = player.inventory.filter(id => DATA.MYSTERY_VIALS.some(v => v.id === id) && !campaign.identifiedVials.includes(id));
    if (!unid.length) return openMarketModal(fromCamp, "services", tr("appraiseNone"));
    if (player.gold < 20) { SFX.wall(); return openMarketModal(fromCamp, "services", tr("noGoldBag")); }
    SFX.chest();
    player.gold -= 20;
    unid.forEach(id => { if (!campaign.identifiedVials.includes(id)) campaign.identifiedVials.push(id); });
    renderAll();
    openMarketModal(fromCamp, "services", tr("appraiseDone"));
  }

  function buyBagExpansion(cost, fromCamp) {
    const { player } = gameState;
    const curMax = getBagLimit();
    if (curMax >= 28) return;
    if (player.gold < cost) { SFX.wall(); return openMarketModal(fromCamp, "services", tr("noGoldBag")); }
    SFX.levelUp();
    player.gold -= cost;
    player.bagLimit = curMax + 4;
    renderAll();
    openMarketModal(fromCamp, "services", tr("bagExpandDone", { max: player.bagLimit }));
  }

  function gambleDice(fromCamp) {
    const { player } = gameState;
    if (player.gold < 25) { SFX.wall(); return openMarketModal(fromCamp, "services", tr("need25g")); }
    player.gold -= 25;
    if (Math.random() < 0.5) {
      SFX.levelUp();
      player.gold += 55;
      renderAll();
      openMarketModal(fromCamp, "services", tr("gambleWin"));
    } else {
      SFX.hurt();
      renderAll();
      openMarketModal(fromCamp, "services", tr("gambleLose"));
    }
  }

  /* ==============================
     AUTONOMOUS COMPANION SYSTEM (FLOOR 4+)
     ============================== */
  function processCompanionsWorldTurn() {
    const { player, campaign } = gameState;
    if (!player.companions || !player.companions.length) return false;

    // 1. Resource Upkeep every 5 turns
    if (campaign.turns > 0 && campaign.turns % 5 === 0) {
      for (let i = player.companions.length - 1; i >= 0; i--) {
        const ally = player.companions[i];
        if (player.gold >= ally.upkeepGold && campaign.hunger >= ally.upkeepHunger) {
          player.gold -= ally.upkeepGold;
          campaign.hunger = Math.max(0, campaign.hunger - ally.upkeepHunger);
          addLog(tr("allyUpkeepPaid", { g: ally.upkeepGold, h: ally.upkeepHunger }), "log-teal");
        } else {
          player.companions.splice(i, 1);
          if (Math.random() < 0.45) {
            SFX.afflict();
            const msg = tr("allyStarveBetray", { name: ally.name[lang] });
            addLog(msg, "log-red");
            showToast(msg, "toast-warn");
            startCombat("betrayed_ally", {
              uid: ally.uid,
              name: ally.name,
              hp: ally.maxHp,
              maxHp: ally.maxHp,
              atk: ally.atk,
              armor: 2,
              stressAtk: 6
            }, false);
            return true;
          } else {
            SFX.wall();
            const msg = tr("allyStarveLeave", { name: ally.name[lang] });
            addLog(msg, "log-yellow");
            showToast(msg, "toast-warn");
          }
        }
      }
    }

    // 2. Autonomous Field Intercept: strike nearby roaming monsters
    for (const ally of player.companions) {
      const range = ally.range || 1;
      const targetIdx = campaign.roamers.findIndex(
        m => m.hp > 0 && (Math.abs(m.x - player.x) + Math.abs(m.y - player.y) <= range + 1)
      );
      if (targetIdx !== -1) {
        const mob = campaign.roamers[targetIdx];
        const dmg = Math.max(2, ally.atk - (ally.pierce ? 0 : (mob.armor || 0)));
        mob.hp -= dmg;
        const mName = DATA.MONSTERS[mob.monsterId].name[lang];
        if (mob.hp <= 0) {
          campaign.roamers.splice(targetIdx, 1);
          campaign.kills += 1;
          const g = gainGold(mob.gold || 12);
          gainExp(32);
          addLog(tr("allyFieldKill", { ally: ally.name[lang], enemy: mName, gold: g }), "log-teal");
        } else {
          addLog(tr("allyFieldHit", { ally: ally.name[lang], enemy: mName, dmg }), "log-teal");
        }
      }
    }
    return false;
  }

  function applyCompanionsCombatAssist() {
    if (!activeCombat || !gameState.player.companions || !gameState.player.companions.length) return false;
    const eName = getCombatEnemyName(activeCombat);
    for (const ally of gameState.player.companions) {
      if (activeCombat.enemyHp <= 0) break;
      let dmg = Math.max(2, ally.atk + Math.floor(Math.random() * 4) - 1);
      if (!ally.pierce) dmg = Math.max(1, dmg - activeCombat.armor);
      activeCombat.enemyHp -= dmg;
      activeCombat.dmgDealt += dmg;
      activeCombat.battleLogs.unshift({
        text: tr("allyCombatHit", { ally: ally.name[lang], enemy: eName, dmg }),
        cls: "log-teal"
      });
    }
    return activeCombat.enemyHp <= 0;
  }

  function openStrayModal(uid) {
    const stray = (gameState.campaign.strays || []).find(s => s.uid === uid);
    if (!stray) return;
    activeModal = { type: "stray", data: { uid } };
    const cur = (gameState.player.companions || []).length;
    const full = cur >= 2;
    const m = document.getElementById("modal-content");
    m.className = "modal";
    m.innerHTML = `
      <h2 class="text-teal">${stray.icon} ${tr("strayModalTitle", { name: stray.name[lang] })}</h2>
      <div class="modal-section">
        <p style="font-size:0.86rem;">${tr("strayModalDesc", { g: stray.upkeepGold, h: stray.upkeepHunger })}</p>
        <div class="mono" style="font-size:0.8rem; color:var(--cyan); margin-top:0.45rem;">
          ⚔️ ${tr("atk")}: ${stray.atk} • ❤️ ${tr("hp")}: ${stray.maxHp} • ${stray.role[lang]}
        </div>
      </div>
      <div class="modal-actions">
        <button class="teal" ${full ? "disabled" : ""} onclick="window.AOA.recruitStray('${stray.uid}')">
          ${full ? tr("strayFullBtn") : tr("strayRecruitBtn", { cur })}
        </button>
        <button class="danger" onclick="window.AOA.refuseStray('${stray.uid}')">${tr("strayRefuseBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function recruitStray(uid) {
    const { player, campaign } = gameState;
    const idx = (campaign.strays || []).findIndex(s => s.uid === uid);
    if (idx === -1 || player.companions.length >= 2) return closeModal();
    const stray = campaign.strays.splice(idx, 1)[0];
    player.companions.push(stray);
    SFX.chest();
    addLog(tr("strayJoinedLog", { name: stray.name[lang], g: stray.upkeepGold, h: stray.upkeepHunger }), "log-teal");
    closeModal();
    renderAll();
  }

  function refuseStray(uid) {
    const { campaign } = gameState;
    const idx = (campaign.strays || []).findIndex(s => s.uid === uid);
    if (idx === -1) return closeModal();
    const stray = campaign.strays.splice(idx, 1)[0];
    closeModal();
    if (Math.random() < 0.70) {
      SFX.afflict();
      const msg = tr("strayRefuseBetray", { name: stray.name[lang] });
      addLog(msg, "log-red");
      showToast(msg, "toast-warn");
      startCombat("betrayed_ally", {
        uid: stray.uid,
        name: stray.name,
        hp: stray.maxHp,
        maxHp: stray.maxHp,
        atk: stray.atk,
        armor: 2,
        stressAtk: 6
      }, false);
    } else {
      addStress(10);
      addLog(tr("strayRefuseCalm", { name: stray.name[lang] }), "log-yellow");
      renderAll();
    }
  }

  function abandonCompanion(uid) {
    if (!gameState || activeCombat || activeModal) return;
    const { player } = gameState;
    const idx = (player.companions || []).findIndex(a => a.uid === uid);
    if (idx === -1) return;
    const ally = player.companions.splice(idx, 1)[0];
    if (Math.random() < 0.75) {
      SFX.afflict();
      const msg = tr("allyAbandonBetray", { name: ally.name[lang] });
      addLog(msg, "log-red");
      showToast(msg, "toast-warn");
      startCombat("betrayed_ally", {
        uid: ally.uid,
        name: ally.name,
        hp: ally.maxHp,
        maxHp: ally.maxHp,
        atk: ally.atk,
        armor: 2,
        stressAtk: 6
      }, false);
    } else {
      addStress(8);
      addLog(tr("allyAbandonCalm", { name: ally.name[lang] }), "log-yellow");
      renderAll();
    }
  }

  /* Complex Secret Vault: Mastermind Rune Cipher Lock */
  const RUNE_SYMBOLS = ["🔥", "❄️", "⚡", "🌙"];

  function openVaultCipherModal(state = null) {
    const { campaign } = gameState;
    const secret = campaign.vaultCipherSecret || generateRuneSecret(campaign.floor >= 4 ? 4 : 3);
    campaign.vaultCipherSecret = secret;
    const maxTries = (secret.length === 4 ? 5 : 4) + (meta.equippedTitle === "sage" ? 1 : 0);
    const data = state || { guess: [], history: [], maxTries, note: "", revealedSlots: [] };
    if (!Array.isArray(data.revealedSlots)) data.revealedSlots = [];
    activeModal = { type: "vaultCipher", data };

    const hintCost = 140 + campaign.floor * 25;
    const skipCost = 380 + campaign.floor * 60;
    const left = Math.max(0, data.maxTries - data.history.length);
    const slotsHtml = Array.from({ length: secret.length }, (_, i) => {
      const val = data.guess[i] || "";
      return `<div class="rune-slot ${val ? "filled" : ""}">${val || "?"}</div>`;
    }).join("");

    const historyHtml = data.history.map((h, idx) => `
      <div class="rune-history-row mono">
        <span>#${idx + 1} &nbsp; ${h.guess.join(" ")}</span>
        <span>
          <span class="clue-badge clue-a">${h.a}A</span>
          <span class="clue-badge clue-b">${h.b}B</span>
        </span>
      </div>
    `).join("");

    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";
    m.innerHTML = `
      <h2 class="text-gold">${tr("vaultCipherTitle")}</h2>
      <p style="font-size:0.82rem; color:var(--muted);">${tr("vaultCipherDesc", { len: secret.length, left })}</p>
      ${data.note ? `<div class="modal-section text-red" style="font-size:0.82rem;">${data.note}</div>` : ""}
      <div class="puzzle-box">
        <div class="rune-slots-row">${slotsHtml}</div>
        <div class="rune-picker-row">
          ${RUNE_SYMBOLS.map(r => `<button class="rune-btn" ${data.guess.length >= secret.length ? "disabled" : ""} onclick="window.AOA.pickCipherRune('${r}')">${r}</button>`).join("")}
        </div>
        <div style="display:flex; justify-content:center; gap:0.5rem; margin-top:0.55rem;">
          <button class="success" ${data.guess.length < secret.length ? "disabled" : ""} onclick="window.AOA.submitCipherGuess()">${tr("vaultCipherSubmit")}</button>
          <button onclick="window.AOA.clearCipherGuess()">${tr("vaultCipherClear")}</button>
        </div>
        <div class="puzzle-pay-row">
          <button class="gold btn-sm" onclick="window.AOA.buyVaultHint(${hintCost})">${tr("puzzleHintBtn", { cost: hintCost })}</button>
          <button class="purple btn-sm" onclick="window.AOA.buyVaultBackdoor(${skipCost})">${tr("puzzleSkipBtn", { cost: skipCost })}</button>
        </div>
        ${historyHtml ? `<div class="rune-history">${historyHtml}</div>` : ""}
      </div>
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function pickCipherRune(rune) {
    if (!activeModal || activeModal.type !== "vaultCipher") return;
    const len = gameState.campaign.vaultCipherSecret.length;
    if (activeModal.data.guess.length >= len) return;
    SFX.step();
    activeModal.data.guess.push(rune);
    openVaultCipherModal(activeModal.data);
  }

  function clearCipherGuess() {
    if (!activeModal || activeModal.type !== "vaultCipher") return;
    SFX.step();
    activeModal.data.guess = [];
    openVaultCipherModal(activeModal.data);
  }

  function submitCipherGuess() {
    if (!activeModal || activeModal.type !== "vaultCipher") return;
    const { player, campaign, dungeon } = gameState;
    const secret = campaign.vaultCipherSecret;
    const guess = [...activeModal.data.guess];
    if (guess.length < secret.length) return;

    let a = 0, b = 0;
    const secRem = [], gRem = [];
    for (let i = 0; i < secret.length; i++) {
      if (guess[i] === secret[i]) a++;
      else { secRem.push(secret[i]); gRem.push(guess[i]); }
    }
    for (const g of gRem) {
      const idx = secRem.indexOf(g);
      if (idx !== -1) { b++; secRem.splice(idx, 1); }
    }

    activeModal.data.history.push({ guess, a, b });
    activeModal.data.guess = [];

    if (a === secret.length) {
      SFX.levelUp();
      campaign.vaultCipherSolved = true;
      if (campaign.lockedDoor) dungeon[campaign.lockedDoor[1]][campaign.lockedDoor[0]] = ".";
      meta.vaultsCracked = (meta.vaultsCracked || 0) + 1; saveMeta(); if (meta.vaultsCracked >= 5) unlockAchievement("vault_cracker");
      addLog(tr("vaultCipherSuccess"), "log-yellow");
      showToast(tr("vaultCipherSuccess"), "toast-lore");
      closeModal();
      renderAll();
      return;
    }

    if (activeModal.data.history.length >= activeModal.data.maxTries) {
      SFX.hurt();
      player.hp = Math.max(1, player.hp - 6);
      addStress(8);
      campaign.vaultCipherSecret = generateRuneSecret(secret.length);
      addLog(tr("vaultCipherFail"), "log-red");
      closeModal();
      renderAll();
      return;
    }

    SFX.lever();
    openVaultCipherModal(activeModal.data);
  }

  function buyVaultHint(cost) {
    if (!activeModal || activeModal.type !== "vaultCipher") return;
    const { player, campaign } = gameState;
    const secret = campaign.vaultCipherSecret;
    const unrevealed = [];
    for (let i = 0; i < secret.length; i++) {
      if (!activeModal.data.revealedSlots.includes(i)) unrevealed.push(i);
    }
    if (!unrevealed.length) {
      activeModal.data.note = tr("vaultHintAllRevealed");
      return openVaultCipherModal(activeModal.data);
    }
    if (player.gold < cost) {
      SFX.wall();
      activeModal.data.note = tr("puzzleNoGold", { cost });
      return openVaultCipherModal(activeModal.data);
    }
    SFX.chest();
    player.gold -= cost;
    const pick = unrevealed[0];
    activeModal.data.revealedSlots.push(pick);
    activeModal.data.note = tr("vaultHintMsg", { slot: pick + 1, rune: secret[pick] });
    renderAll();
    openVaultCipherModal(activeModal.data);
  }

  function buyVaultBackdoor(cost) {
    if (!activeModal || activeModal.type !== "vaultCipher") return;
    const { player, campaign, dungeon } = gameState;
    if (player.gold < cost) {
      SFX.wall();
      activeModal.data.note = tr("puzzleNoGold", { cost });
      return openVaultCipherModal(activeModal.data);
    }
    SFX.levelUp();
    player.gold -= cost;
    campaign.vaultCipherSolved = true;
    if (campaign.lockedDoor) dungeon[campaign.lockedDoor[1]][campaign.lockedDoor[0]] = ".";
    meta.vaultsCracked = (meta.vaultsCracked || 0) + 1;
    saveMeta();
    if (meta.vaultsCracked >= 5) unlockAchievement("vault_cracker");
    const msg = tr("vaultBackdoorLog", { cost });
    addLog(msg, "log-yellow");
    showToast(msg, "toast-lore");
    closeModal();
    renderAll();
  }

  /* Ancient Rune Stele: 3x3 Lights-Out Matrix Puzzle */
  function solveLightsOutNextMove(board) {
    // Brute-force 512 toggle masks to find the minimum-step exact solution for any 3x3 Lights-Out state
    let bestMask = -1, bestBits = 99;
    for (let mask = 1; mask < 512; mask++) {
      const test = [...board];
      let bits = 0;
      for (let i = 0; i < 9; i++) {
        if ((mask >> i) & 1) {
          bits++;
          const r = Math.floor(i / 3), c = i % 3;
          for (const [nr, nc] of [[r, c], [r-1, c], [r+1, c], [r, c-1], [r, c+1]]) {
            if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) test[nr * 3 + nc] = !test[nr * 3 + nc];
          }
        }
      }
      if (test.every(Boolean) && bits < bestBits) {
        bestBits = bits;
        bestMask = mask;
      }
    }
    if (bestMask === -1) return 4;
    for (let i = 0; i < 9; i++) if ((bestMask >> i) & 1) return i;
    return 4;
  }

  function grantSteleReward(bypassCost = 0) {
    const { player, campaign } = gameState;
    const st = campaign.puzzleStele;
    st.solved = true;
    SFX.levelUp();
    meta.puzzlesSolved = (meta.puzzlesSolved || 0) + 1;
    saveMeta();
    if (meta.puzzlesSolved >= 8) unlockAchievement("puzzle_sage");

    const rewardIdx = campaign.floor % 4;
    let rewardMsg = "";
    if (rewardIdx === 0) {
      const size = campaign.mapSize;
      const all = [];
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) all.push(`${x},${y}`);
      campaign.explored = all;
      campaign.traps.forEach(t => { t.revealed = true; });
      gainExp(45);
      rewardMsg = tr("steleRewardMap");
    } else if (rewardIdx === 1) {
      campaign.wardenArmorBroken = true;
      campaign.attr_points += 1;
      rewardMsg = tr("steleRewardWarden");
    } else if (rewardIdx === 2) {
      player.hp = Math.min(player.max_hp, player.hp + 30);
      addStress(-28);
      gainExp(50);
      rewardMsg = tr("steleRewardHeal");
    } else {
      gainGold(65);
      addToBag("Decoy Stone");
      gainExp(45);
      rewardMsg = tr("steleRewardGold");
    }
    const fullLog = bypassCost > 0
      ? tr("steleBackdoorLog", { cost: bypassCost, reward: rewardMsg })
      : tr("steleSolvedLog", { reward: rewardMsg });
    addLog(fullLog, "log-magenta");
    showToast(fullLog, "toast-purple");
    closeModal();
    renderAll();
  }

  function openStelePuzzleModal(note = "", hintIdx = -1) {
    const { campaign } = gameState;
    const st = campaign.puzzleStele;
    if (!st || st.solved) return;
    activeModal = { type: "stelePuzzle", data: { note, hintIdx } };
    const hintCost = 130 + campaign.floor * 22;
    const skipCost = 350 + campaign.floor * 55;
    const m = document.getElementById("modal-content");
    m.className = "modal modal-purple";
    m.innerHTML = `
      <h2 class="text-magenta">${tr("steleTitle")}</h2>
      <p style="font-size:0.83rem; color:var(--muted);">${tr("steleLightsDesc", { moves: st.moves })}</p>
      ${note ? `<div class="modal-section text-gold" style="font-size:0.82rem;">${note}</div>` : ""}
      <div class="puzzle-box">
        <div class="lights-grid">
          ${st.board.map((on, i) => `
            <button class="light-cell ${on ? "on" : ""} ${hintIdx === i ? "hint" : ""}" onclick="window.AOA.toggleSteleCell(${i})">
              ${on ? "✦" : "·"}
            </button>
          `).join("")}
        </div>
        <div style="text-align:center; margin-top:0.5rem;">
          <button class="btn-sm" onclick="window.AOA.resetSteleBoard()">${tr("steleResetBtn")}</button>
        </div>
        <div class="puzzle-pay-row">
          <button class="gold btn-sm" onclick="window.AOA.buySteleHint(${hintCost})">${tr("puzzleHintBtn", { cost: hintCost })}</button>
          <button class="purple btn-sm" onclick="window.AOA.buySteleBackdoor(${skipCost})">${tr("puzzleSkipBtn", { cost: skipCost })}</button>
        </div>
      </div>
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function buySteleHint(cost) {
    const { player, campaign } = gameState;
    const st = campaign.puzzleStele;
    if (!st || st.solved) return;
    if (player.gold < cost) {
      SFX.wall();
      return openStelePuzzleModal(tr("puzzleNoGold", { cost }), -1);
    }
    SFX.chest();
    player.gold -= cost;
    const nextCell = solveLightsOutNextMove(st.board);
    const r = Math.floor(nextCell / 3) + 1;
    const c = (nextCell % 3) + 1;
    renderAll();
    openStelePuzzleModal(tr("steleHintMsg", { r, c }), nextCell);
  }

  function buySteleBackdoor(cost) {
    const { player, campaign } = gameState;
    const st = campaign.puzzleStele;
    if (!st || st.solved) return;
    if (player.gold < cost) {
      SFX.wall();
      return openStelePuzzleModal(tr("puzzleNoGold", { cost }), -1);
    }
    player.gold -= cost;
    grantSteleReward(cost);
  }

  function resetSteleBoard() {
    const st = gameState.campaign.puzzleStele;
    if (!st || st.solved) return;
    SFX.step();
    st.board = [...st.initialBoard];
    st.moves = 0;
    openStelePuzzleModal();
  }

  function toggleSteleCell(idx) {
    const { player, campaign } = gameState;
    const st = campaign.puzzleStele;
    if (!st || st.solved) return;
    SFX.lever();
    const r = Math.floor(idx / 3), c = idx % 3;
    for (const [nr, nc] of [[r, c], [r-1, c], [r+1, c], [r, c-1], [r, c+1]]) {
      if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) st.board[nr * 3 + nc] = !st.board[nr * 3 + nc];
    }
    st.moves += 1;

    if (st.board.every(Boolean)) {
      grantSteleReward(0);
      return;
    }
    openStelePuzzleModal();
  }

  /* Extraction Portal Modal */
  function openPortalModal() {
    activeModal = { type: "portal", data: {} };
    const { player, campaign } = gameState;
    const pct = meta.equippedTitle === "extractor" ? 92 : 80;
    const bankGold = Math.round(player.gold * (pct / 100));
    const m = document.getElementById("modal-content");
    m.className = "modal";
    m.innerHTML = `
      <h2 class="text-cyan">${tr("portalTitle")}</h2>
      <div class="modal-section">
        <p style="font-size:0.88rem;">${tr("portalDesc", { pct, bankGold })}</p>
        ${campaign.floor >= 10 ? `<p class="text-gold" style="font-size:0.84rem; margin-top:0.5rem;">✨ ${tr("portalEndNote")}</p>` : ""}
      </div>
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.confirmExtract()">${tr("portalConfirm")}</button>
        <button onclick="window.AOA.closeModal()">${tr("portalStay")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function confirmExtract() {
    SFX.portal();
    const { player, campaign } = gameState;
    const pct = meta.equippedTitle === "extractor" ? 0.92 : 0.80;
    const bankGold = Math.round(player.gold * pct);
    meta.vault.gold += bankGold;
    for (const gId of player.gear) {
      if (!meta.vault.gear.includes(gId)) meta.vault.gear.push(gId);
    }
    if (player.gold >= 350 || player.gear.length >= 2) unlockAchievement("clean_extract");
    saveMeta();
    localStorage.removeItem(CFG.SAVE_KEY);

    if (campaign.floor >= 10) {
      showEndingScreen("wanderer", false);
    } else {
      recordRunToLeaderboard("extract", "");
      showToast(`🌀 +${bankGold} ${tr("gold")} -> ${tr("vaultBtn")}!`, "toast-lore");
      returnToMenu();
    }
  }

  /* Ancestral Gravestone Modal */
  function openShrineModal() {
    activeModal = { type: "shrine", data: {} };
    const sh = gameState.campaign.shrine;
    const g = sh.grave;
    const gName = lang === "ZH" ? g.nameZH : g.nameEN;
    const causeTxt = g.causeKey === "causeEnemy" ? tr("causeEnemy", { enemy: g.causeEnemy || "Foe" }) : tr(g.causeKey || "causeStarve");
    const epitaph = (lang === "ZH" ? (g.epitaphZH || g.epitaph) : (g.epitaphEN || g.epitaph)) || tr("epitaphDefault");
    const tagTxt = sh.isOwn ? tr("shrineOwnTag") : tr("shrineStrangerTag");
    const m = document.getElementById("modal-content");
    m.className = "modal";
    m.innerHTML = `
      <h2>${tr("shrineTitle")} <span class="region-chip" style="font-size:0.72rem;">${tagTxt}</span></h2>
      <div class="modal-section">
        <p style="font-size:0.88rem;">${tr("shrineDesc", { name: gName, floor: g.floor, cause: causeTxt })}</p>
        <div class="lore-quote" style="margin-top:0.55rem;">
          <div style="font-size:0.74rem; color:var(--gold); margin-bottom:0.2rem;">${tr("shrineEpitaphTitle")}</div>
          「${epitaph}」
        </div>
      </div>
      <div class="modal-actions">
        <button class="teal" onclick="window.AOA.resolveShrine('pray')">${tr("shrinePray")}</button>
        <button class="gold" onclick="window.AOA.resolveShrine('loot')">${tr("shrineLoot")}</button>
        <button onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function resolveShrine(act) {
    const { player, campaign } = gameState;
    if (campaign.shrine) campaign.shrine.used = true;
    closeModal();
    if (act === "pray") {
      SFX.heal();
      addStress(-30);
      player.hp = Math.min(player.max_hp, player.hp + 15);
      addLog(lang === "ZH" ? "🙏 你向先祖遺骸默哀致敬，心神大定（壓力 -30、生命 +15）。" : "🙏 You honor the fallen commander (-30 Stress, +15 HP).", "log-teal");
    } else {
      SFX.chest();
      gainGold(40);
      addToBag("Health Potion");
      addStress(24);
      addLog(lang === "ZH" ? "⛏️ 你挖出了前任的遺物（+40 金幣、治療藥水），但背脊發涼（壓力 +24）！" : "⛏️ Excavated ancestral relics (+40 Gold, Potion), chilling your spine (+24 Stress)!", "log-magenta");
      if (Math.random() < 0.45) {
        const mult = getDiffCfg(campaign).stat_mult;
        const w = DATA.MONSTERS.soul_wraith;
        startCombat("roamer", {
          monsterId: w.id, faction: w.faction,
          hp: Math.round((w.hpBase + campaign.floor * w.hpScale) * mult),
          maxHp: Math.round((w.hpBase + campaign.floor * w.hpScale) * mult),
          atk: Math.round((w.atkBase + campaign.floor * w.atkScale) * mult),
          stressAtk: w.stressAtk, gold: w.gold
        }, false);
        return;
      }
    }
    renderAll();
  }

  /* Abyssal Pact Blood Altar Modal */
  function openAltarModal() {
    activeModal = { type: "altar", data: {} };
    const m = document.getElementById("modal-content");
    m.className = "modal modal-danger";
    const cards = Object.values(DATA.PACTS).map(p => {
      const signed = hasPact(p.id);
      return `
        <div class="modal-section">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong class="text-red">${p.icon} ${p.name[lang]}</strong>
            <button class="danger btn-sm" ${signed ? "disabled" : ""} onclick="window.AOA.signPact('${p.id}')">
              ${signed ? tr("pactSigned") : tr("pactSign")}
            </button>
          </div>
          <div style="font-size:0.8rem; color:var(--green); margin-top:0.3rem;">＋ ${p.boon[lang]}</div>
          <div style="font-size:0.8rem; color:var(--red); margin-top:0.15rem;">－ ${p.curse[lang]}</div>
        </div>
      `;
    }).join("");
    m.innerHTML = `
      <h2 class="text-red">${tr("altarTitle")}</h2>
      <p style="font-size:0.84rem; color:var(--muted);">${tr("altarDesc")}</p>
      ${cards}
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function signPact(pactId) {
    if (hasPact(pactId)) return;
    SFX.afflict();
    gameState.campaign.pacts.push(pactId);
    gameState.campaign.abyss += 2;
    updateExplored();
    renderAll();
    openAltarModal();
  }

  /* Build / Attributes / Class Skills / Titles Modal */
  function openBuildModal(tab = "attrs", returnToCamp = false) {
    activeModal = { type: "build", data: { tab, returnToCamp } };
    const { player, campaign } = gameState;
    const m = document.getElementById("modal-content");
    m.className = "modal";

    let body = "";
    if (tab === "attrs") {
      body = `
        <div class="modal-section">
          <div class="attr-alloc-row">
            <div><strong class="text-red">${tr("str")}: ${player.str}</strong><div style="font-size:0.78rem; color:var(--muted);">${tr("strDesc")}</div></div>
            <button class="primary btn-sm" ${campaign.attr_points <= 0 ? "disabled" : ""} onclick="window.AOA.allocAttr('str', ${returnToCamp})">+1</button>
          </div>
          <div class="attr-alloc-row">
            <div><strong class="text-green">${tr("agi")}: ${player.agi}</strong><div style="font-size:0.78rem; color:var(--muted);">${tr("agiDesc")}</div></div>
            <button class="primary btn-sm" ${campaign.attr_points <= 0 ? "disabled" : ""} onclick="window.AOA.allocAttr('agi', ${returnToCamp})">+1</button>
          </div>
          <div class="attr-alloc-row">
            <div><strong class="text-cyan">${tr("int")}: ${player.int}</strong><div style="font-size:0.78rem; color:var(--muted);">${tr("intDesc")}</div></div>
            <button class="primary btn-sm" ${campaign.attr_points <= 0 ? "disabled" : ""} onclick="window.AOA.allocAttr('int', ${returnToCamp})">+1</button>
          </div>
        </div>
      `;
    } else if (tab === "skills") {
      const list = DATA.CLASS_SKILLS[campaign.class_id];
      body = list.map(s => {
        const lv = getSkillLv(s.id);
        return `
          <div class="modal-section">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong>${s.type === "active" ? "⚡" : "🔹"} ${s.name[lang]} (Lv.${lv}/${s.maxLv})</strong>
              <button class="purple btn-sm" ${campaign.talent_points <= 0 || lv >= s.maxLv ? "disabled" : ""} onclick="window.AOA.upgradeSkill('${s.id}', ${returnToCamp})">
                ${lv >= s.maxLv ? tr("maxBtn") : tr("upgradeBtn")}
              </button>
            </div>
            <div style="font-size:0.8rem; color:var(--muted); margin-top:0.25rem;">${s.desc[lang]}</div>
          </div>
        `;
      }).join("");
    } else {
      body = Object.values(DATA.TITLES).map(t => {
        const unlocked = !t.unlockAch || meta.achievements.includes(t.unlockAch);
        const equipped = meta.equippedTitle === t.id;
        return `
          <div class="modal-section" style="opacity:${unlocked ? 1 : 0.5};">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong class="text-gold">🎖️ ${t.name[lang]}</strong>
              <button class="gold btn-sm" ${!unlocked || equipped ? "disabled" : ""} onclick="window.AOA.equipTitle('${t.id}', ${returnToCamp})">
                ${equipped ? tr("equippedBtn") : (unlocked ? tr("equipBtn") : tr("lockedBtn"))}
              </button>
            </div>
            <div style="font-size:0.79rem; color:var(--muted); margin-top:0.2rem;">${t.perk[lang]}</div>
          </div>
        `;
      }).join("");
    }

    m.innerHTML = `
      <h2 class="text-cyan">${tr("buildTitle")}</h2>
      <div class="modal-tabs">
        <button class="modal-tab ${tab === "attrs" ? "active" : ""}" onclick="window.AOA.openBuildModal('attrs', ${returnToCamp})">${tr("tabAttrs", { ap: campaign.attr_points })}</button>
        <button class="modal-tab ${tab === "skills" ? "active" : ""}" onclick="window.AOA.openBuildModal('skills', ${returnToCamp})">${tr("tabSkills", { tp: campaign.talent_points })}</button>
        <button class="modal-tab ${tab === "titles" ? "active" : ""}" onclick="window.AOA.openBuildModal('titles', ${returnToCamp})">${tr("tabTitles")}</button>
      </div>
      ${body}
      <div class="modal-actions">
        <button class="primary" onclick="${returnToCamp ? "window.AOA.openCampModal()" : "window.AOA.closeModal()"}">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function allocAttr(attr, returnToCamp) {
    const { player, campaign } = gameState;
    if (campaign.attr_points <= 0) return;
    SFX.chest();
    player[attr] += 1;
    campaign.attr_points -= 1;
    renderAll();
    openBuildModal("attrs", returnToCamp);
  }

  function upgradeSkill(skillId, returnToCamp) {
    const { player, campaign } = gameState;
    if (campaign.talent_points <= 0) return;
    const def = DATA.CLASS_SKILLS[campaign.class_id].find(s => s.id === skillId);
    const cur = getSkillLv(skillId);
    if (!def || cur >= def.maxLv) return;
    SFX.levelUp();
    campaign.skills[skillId] = cur + 1;
    campaign.talent_points -= 1;

    // Immediate passive stat hooks (4-level scaling)
    if (skillId === "v_fortitude") { player.max_hp += 15; player.hp += 15; }
    if (skillId === "a_ward" && (cur + 1 === 3 || cur + 1 === 4)) { player.max_hp += 10; player.hp += 10; }
    if (skillId === "a_transmute" && cur + 1 === 2) { campaign.shop_buys_left += 1; }
    updateExplored();
    renderAll();
    openBuildModal("skills", returnToCamp);
  }

  function equipTitle(titleId, returnToCamp) {
    meta.equippedTitle = titleId;
    saveMeta();
    SFX.chest();
    renderAll();
    openBuildModal("titles", returnToCamp);
  }

  /* Bastion Camp, Moral Dilemmas & Floor Descent */
  function captureAndOpenCamp() {
    SFX.levelUp();
    const { campaign } = gameState;
    const fl = campaign.floor;
    campaign.captured_floors.push(fl);
    campaign.campRested = false;

    let tribute = 40 + fl * 12;
    if (getSkillLv("a_transmute") >= 4) tribute = Math.round(tribute * 1.6);
    if (countLoreByCat("empire") >= 5) tribute = Math.round(tribute * 1.1);
    const earned = gainGold(tribute);
    campaign.lastTribute = earned;
    openCampModal();
  }

  function openCampModal() {
    activeModal = { type: "camp", data: {} };
    const { campaign } = gameState;
    const sName = HELPERS.getStrongholdName(campaign.floor, lang);
    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";
    m.innerHTML = `
      <h2 class="text-gold">${tr("campTitle", { name: sName })}</h2>
      <div class="modal-section">
        <div class="text-green" style="font-weight:700;">${tr("campTax", { gold: campaign.lastTribute || 0 })}</div>
        <div style="font-size:0.84rem; color:var(--muted); margin-top:0.25rem;">
          ${tr("ap")}: <strong class="text-cyan">${campaign.attr_points}</strong> • ${tr("tp")}: <strong class="text-magenta">${campaign.talent_points}</strong>
        </div>
      </div>
      <div class="modal-actions">
        <button class="teal" ${campaign.campRested ? "disabled" : ""} onclick="window.AOA.campFireRest()">${tr("campHeal")}</button>
        <button class="primary" onclick="window.AOA.openBuildModal('attrs', true)">${tr("campBuild")}</button>
        <button class="gold" onclick="window.AOA.openMarketModal(true, 'supplies')">${tr("campMarket")}</button>
        <button class="success" onclick="window.AOA.advanceNextFloor()">${tr("marchBtn", { next: campaign.floor + 1 })}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function campFireRest() {
    const { player, campaign } = gameState;
    if (campaign.campRested) return;
    SFX.heal();
    campaign.campRested = true;
    player.hp = Math.min(player.max_hp, player.hp + Math.round(player.max_hp * 0.25));
    addStress(-20);
    renderAll();
    openCampModal();
  }

  function advanceNextFloor() {
    const { player, campaign } = gameState;
    const diffCfg = getDiffCfg(campaign);
    campaign.floor += 1;
    campaign.boss_defeated = false;
    campaign.uiDevoured = { map: false, hp: false, devouredBy: null };
    campaign.shop_buys_left = getShopQuotaMax(campaign);
    player.x = 1;
    player.y = 1;

    const { size, grid, entities } = generateFloor(campaign.floor, diffCfg);
    campaign.mapSize = size;
    campaign.explored = ["1,1"];
    gameState.dungeon = grid;
    Object.assign(campaign, entities);

    if (campaign.floor > meta.deepestFloor) {
      meta.deepestFloor = campaign.floor;
      saveMeta();
    }

    updateExplored();
    closeModal();
    addLog(tr("descended", { f: campaign.floor, name: HELPERS.getStrongholdName(campaign.floor, lang), size }), "log-cyan");
    // Auto-issue 1 free Travel Ration on every new floor so players don't unfairly starve on larger puzzle floors
    if (addToBag("Ration")) {
      addLog(tr("floorRationAuto", { f: campaign.floor }), "log-green");
      showToast(tr("floorRationAuto", { f: campaign.floor }), "toast-lore");
    } else {
      campaign.hunger = Math.min(campaign.max_hunger, campaign.hunger + 45);
      addLog(tr("floorRationEatAuto", { f: campaign.floor }), "log-green");
    }
    if (campaign.floor === diffCfg.miasma_floor && !hasGear("eternal_torch")) {
      addLog(tr("miasmaEnter"), "log-magenta");
    }
    if (campaign.stalkers.length >= 2) {
      addLog(tr("stalkerCount", { n: campaign.stalkers.length }), "log-red");
    }
    renderAll();

    // Check Moral Dilemma trigger for this floor
    const dil = DATA.DILEMMAS.find(d => d.floorTrigger === campaign.floor && !campaign.dilemmasDone.includes(d.id));
    if (dil) openDilemmaModal(dil.id);
  }

  /* Moral Dilemma Modal */
  function openDilemmaModal(dilId) {
    const dil = DATA.DILEMMAS.find(d => d.id === dilId);
    if (!dil) return;
    activeModal = { type: "dilemma", data: { dilId } };
    const m = document.getElementById("modal-content");
    m.className = "modal modal-purple";
    m.innerHTML = `
      <h2 class="text-gold">⚖️ ${dil.title[lang]}</h2>
      <div class="lore-quote">${dil.text[lang]}</div>
      <div class="modal-actions">
        ${dil.choices.map((ch, idx) => `
          <button onclick="window.AOA.resolveDilemma('${dil.id}', ${idx})">
            ${ch.label[lang]}
          </button>
        `).join("")}
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function resolveDilemma(dilId, idx) {
    const dil = DATA.DILEMMAS.find(d => d.id === dilId);
    if (!dil) return closeModal();
    const ch = dil.choices[idx];
    const { player, campaign } = gameState;
    SFX.chest();
    campaign.dilemmasDone.push(dilId);

    campaign.order += ch.order || 0;
    campaign.compassion += ch.compassion || 0;
    campaign.abyss += ch.abyss || 0;
    if (ch.gold) gainGold(ch.gold);
    if (ch.hp) player.hp = Math.max(1, Math.min(player.max_hp, player.hp + ch.hp));
    if (ch.maxHp) { player.max_hp += ch.maxHp; player.hp += ch.maxHp; }
    if (ch.atk) player.atk += ch.atk;
    if (ch.hunger) campaign.hunger = Math.min(campaign.max_hunger, campaign.hunger + ch.hunger);
    if (ch.stress) addStress(ch.stress);
    if (ch.exp) gainExp(ch.exp);
    if (ch.tp) campaign.talent_points += ch.tp;
    if (ch.allAttr) { player.str += ch.allAttr; player.agi += ch.allAttr; player.int += ch.allAttr; }
    if (ch.item) addToBag(ch.item);
    if (ch.revealTraps) campaign.traps.forEach(t => { t.revealed = true; });
    if (ch.lore) unlockLoreShard(ch.lore);

    closeModal();
    renderAll();
  }

  /* Twelfth Gate Final Verdict & 5 Endings + Endless Abyss */
  function openEndingChoiceModal() {
    activeModal = { type: "endingChoice", data: {} };
    const { campaign } = gameState;
    const pactLoreCount = countLoreByCat("pact");
    const canCoexist = pactLoreCount >= 4 && campaign.compassion >= 4;
    const canResonate = campaign.abyss >= 5 || campaign.stress >= 80;

    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";
    m.innerHTML = `
      <h2 class="text-gold">👑 ${tr("endingChoiceTitle")}</h2>
      <p style="font-size:0.86rem; color:var(--muted); margin-bottom:0.65rem;">${tr("endingChoiceDesc")}</p>
      <div class="modal-section mono" style="font-size:0.82rem;">
        ${tr("order")}: ${campaign.order} | ${tr("compassion")}: ${campaign.compassion} | ${tr("abyss")}: ${campaign.abyss} | 📜 ${DATA.LORE_CATEGORIES.pact.name[lang]}: ${pactLoreCount}/5
      </div>
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.showEndingScreen('order', true)">
          ${DATA.ENDINGS.order.title[lang]}
        </button>
        <button class="success" ${!canCoexist ? "disabled" : ""} onclick="window.AOA.showEndingScreen('coexistence', true)">
          ${DATA.ENDINGS.coexistence.title[lang]} ${!canCoexist ? (lang === "ZH" ? "（需同情 ≥4 且古約碎片 ≥4/5）" : " (Needs Compassion ≥4 & Covenant Shards ≥4/5)") : ""}
        </button>
        <button class="teal" onclick="window.AOA.showEndingScreen('sacrifice', true)">
          ${DATA.ENDINGS.sacrifice.title[lang]}
        </button>
        <button class="purple" ${!canResonate ? "disabled" : ""} onclick="window.AOA.showEndingScreen('resonance', true)">
          ${DATA.ENDINGS.resonance.title[lang]} ${!canResonate ? (lang === "ZH" ? "（需深淵共鳴 ≥5 或壓力 ≥80）" : " (Needs Abyss ≥5 or Stress ≥80)") : ""}
        </button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function showEndingScreen(endingId, allowEndless) {
    SFX.levelUp();
    unlockAchievement("aurelia_savior");
    if (gameState && gameState.campaign.pacts.length >= 2) unlockAchievement("pact_bearer");
    if (!meta.endings.includes(endingId)) {
      meta.endings.push(endingId);
      saveMeta();
    }
    recordRunToLeaderboard("ending", endingId);
    const end = DATA.ENDINGS[endingId];
    activeModal = { type: "endingView", data: { endingId, allowEndless } };
    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";
    m.innerHTML = `
      <h2 class="text-gold">✨ ${end.title[lang]}</h2>
      <div style="font-size:0.86rem; color:var(--cyan); margin-bottom:0.5rem;">${end.subtitle[lang]}</div>
      <div class="lore-quote">${end.body[lang]}</div>
      <div class="modal-actions">
        ${allowEndless ? `<button class="purple" onclick="window.AOA.enterEndlessAbyss()">${tr("enterEndlessBtn")}</button>` : ""}
        <button class="success" onclick="window.AOA.finishAndReturnTitle()">${tr("returnTitleBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function enterEndlessAbyss() {
    advanceNextFloor();
  }

  function finishAndReturnTitle() {
    localStorage.removeItem(CFG.SAVE_KEY);
    returnToMenu();
  }

  /* Permadeath Modal */
  function triggerPermadeath(causeKey, causeMeta = {}) {
    SFX.death();
    const { campaign } = gameState;
    const cls = DATA.CLASSES[campaign.class_id];

    // Record Ancestral Grave & Hall of Fame (skipped if Tester/Debug run)
    if (!testerMode && !campaign.is_debug) {
      const customBase = (campaign.commander_name || "").trim();
      meta.graves.unshift({
        id: `grave_${Date.now()}`,
        nameEN: `${customBase || "Commander"} (${cls.name.EN})`,
        nameZH: `${customBase || "無名指揮官"}（${cls.name.ZH}）`,
        floor: campaign.floor,
        causeKey,
        causeEnemy: causeMeta.enemy || "",
        epitaph: "",
        turns: campaign.turns
      });
      if (meta.graves.length > 6) meta.graves.pop();
      saveMeta();
    }
    recordRunToLeaderboard("fallen", causeKey === "causeEnemy" ? (causeMeta.enemy || "") : causeKey);
    localStorage.removeItem(CFG.SAVE_KEY);

    activeModal = { type: "permadeath", data: { causeKey, causeMeta } };
    renderPermadeathModal();
  }

  function renderPermadeathModal() {
    const { causeKey, causeMeta } = activeModal.data;
    const { campaign } = gameState;
    const diffName = getDiffCfg(campaign).name[lang];
    const causeTxt = causeKey === "causeEnemy" ? tr("causeEnemy", { enemy: causeMeta.enemy }) : tr(causeKey);
    const m = document.getElementById("modal-content");
    m.className = "modal modal-danger";
    m.innerHTML = `
      <h2 class="text-red">💀 ${tr("permadeath")}</h2>
      <div class="modal-section">
        <p>${tr("pdLine", { name: `<strong>${getCommanderName(campaign)}</strong>`, floor: campaign.floor, cause: causeTxt })}</p>
        <p style="margin-top:0.45rem; font-size:0.83rem; color:var(--muted);">
          ${tr("pdStats", { diff: diffName, floor: campaign.floor, kills: campaign.kills, crits: campaign.crits, turns: campaign.turns })}
        </p>
        <p style="margin-top:0.45rem; font-size:0.82rem; color:var(--gold);">${tr("pdPurge")}</p>
      </div>
      ${(!testerMode && !campaign.is_debug && meta.graves.length) ? `
        <div class="modal-section">
          <div style="font-size:0.8rem; color:var(--cyan); font-weight:700; margin-bottom:0.4rem;">${tr("epitaphLabel")}</div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <input id="input-epitaph" class="cmd-name-input" type="text" maxlength="60" placeholder="${tr("epitaphPlaceholder")}" value="${meta.graves[0].epitaph || ""}" />
            <button class="teal btn-sm" onclick="window.AOA.saveLatestEpitaph()">${tr("epitaphSaveBtn")}</button>
          </div>
        </div>
      ` : ""}
      <div class="modal-actions">
        <button class="danger" onclick="window.AOA.saveLatestEpitaph(true); window.AOA.returnToMenu()">${tr("returnTitleBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  /* ==============================
     COMMANDER NAME, HALL OF FAME & SECRET TESTER CHANNEL
     ============================== */
  function setCommanderNameInput(val) {
    meta.lastCommanderName = (val || "").slice(0, 18);
    saveMeta();
  }

  function calculateRunScore(outcome) {
    if (!gameState) return 0;
    const { player, campaign } = gameState;
    const diffMult = campaign.diff_key === "2" ? 1.35 : 1.0;
    const outcomeBonus = outcome === "ending" ? 800 : (outcome === "extract" ? 250 : 0);
    const parTurns = Math.max(15, campaign.floor * 32);
    const speedMult = Math.max(0.65, Math.min(1.40, 1.25 - (campaign.turns / parTurns) * 0.25));
    const raw =
      campaign.floor * 150 +
      campaign.kills * 12 +
      campaign.crits * 5 +
      player.gold +
      player.gear.length * 120 +
      outcomeBonus;
    return Math.round(raw * diffMult * speedMult);
  }

  function recordRunToLeaderboard(outcome, detail = "") {
    if (!gameState) return;
    const { player, campaign } = gameState;
    if (campaign.lb_recorded) return;
    campaign.lb_recorded = true;

    if (testerMode || campaign.is_debug) {
      showToast(tr("lbSkippedTester"), "toast-purple");
      return;
    }

    const score = calculateRunScore(outcome);
    const nameStr = (campaign.commander_name || "").trim() || tr("defaultCmdName");
    const entry = {
      id: `lb_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      name: nameStr,
      classId: campaign.class_id,
      diffKey: campaign.diff_key,
      floor: campaign.floor,
      kills: campaign.kills,
      gold: player.gold,
      relics: player.gear.length,
      turns: campaign.turns,
      outcome,
      detail,
      score,
      date: new Date().toISOString().slice(0, 10)
    };
    meta.leaderboard.push(entry);
    meta.leaderboard.sort((a, b) => b.score - a.score);
    if (meta.leaderboard.length > 15) meta.leaderboard.length = 15;
    saveMeta();
    showToast(tr("lbRecordedToast", { score }), "");
  }

  function openLeaderboardModal() {
    activeModal = { type: "leaderboard", data: {} };
    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";

    const listHtml = meta.leaderboard.length
      ? `<div class="lb-list">${meta.leaderboard.map((e, idx) => {
          const rank = idx + 1;
          const rankCls = rank <= 3 ? `rank-${rank}` : "";
          const medal = rank === 1 ? "🥇" : (rank === 2 ? "🥈" : (rank === 3 ? "🥉" : `#${rank}`));
          const clsName = DATA.CLASSES[e.classId] ? DATA.CLASSES[e.classId].name[lang] : e.classId;
          const diffName = DATA.DIFFICULTIES[e.diffKey] ? DATA.DIFFICULTIES[e.diffKey].name[lang] : e.diffKey;
          const outLabel = e.outcome === "ending" ? tr("lbOutcomeEnding") : (e.outcome === "extract" ? tr("lbOutcomeExtract") : tr("lbOutcomeFallen"));
          return `
            <div class="lb-row ${rankCls}">
              <div style="display:flex; align-items:center; gap:0.55rem; flex:1; min-width:190px;">
                <span class="lb-rank-badge mono">${medal}</span>
                <div>
                  <div><strong>${e.name}</strong> <span class="text-cyan" style="font-size:0.78rem;">(${clsName})</span></div>
                  <div class="text-muted mono" style="font-size:0.72rem;">
                    ${diffName} • F${e.floor} • ⏱️${e.turns}T • ${outLabel} • ⚔️${e.kills} • 🪙${e.gold} • ${e.date}
                  </div>
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:0.4rem;">
                <strong class="text-gold mono" style="font-size:0.95rem;">${e.score}</strong>
                <button class="btn-sm" onclick="window.AOA.copyLeaderboardEntry('${e.id}')">${tr("lbCopyBtn")}</button>
                ${testerUnlocked ? `<button class="danger btn-sm" onclick="window.AOA.deleteLeaderboardEntry('${e.id}')">${tr("testerDeleteRow")}</button>` : ""}
              </div>
            </div>
          `;
        }).join("")}</div>`
      : `<div class="modal-section text-muted" style="font-size:0.85rem;">${tr("lbEmpty")}</div>`;

    m.innerHTML = `
      ${buildHubNavHtml("leaderboard")}
      <h2 class="text-gold">${tr("lbTitle")}</h2>
      <p style="font-size:0.78rem; color:var(--muted);">${tr("lbSub")}</p>
      ${listHtml}
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function copyLeaderboardEntry(id) {
    const e = meta.leaderboard.find(x => x.id === id);
    if (!e) return;
    const clsName = DATA.CLASSES[e.classId] ? DATA.CLASSES[e.classId].name[lang] : e.classId;
    const diffName = DATA.DIFFICULTIES[e.diffKey] ? DATA.DIFFICULTIES[e.diffKey].name[lang] : e.diffKey;
    const outLabel = e.outcome === "ending" ? tr("lbOutcomeEnding") : (e.outcome === "extract" ? tr("lbOutcomeExtract") : tr("lbOutcomeFallen"));
    const txt = `[${tr("title")}] ${e.name} (${clsName}) | ${diffName} | Floor ${e.floor} | ${e.turns} Turns | ${outLabel} | Score: ${e.score}`;
    try {
      navigator.clipboard.writeText(txt);
      showToast(tr("lbCopiedToast"), "toast-lore");
    } catch (_) {
      window.prompt("Copy:", txt);
    }
  }

  function deleteLeaderboardEntry(id) {
    if (!testerUnlocked) return;
    meta.leaderboard = meta.leaderboard.filter(x => x.id !== id);
    saveMeta();
    renderAll();
    openLeaderboardModal();
  }

  /* Secret Tester / Debug Channel (Hidden from normal players) */
  function handleTitleSecretTap() {
    titleTapCount += 1;
    if (titleTapTimer) clearTimeout(titleTapTimer);
    if (titleTapCount >= 5) {
      titleTapCount = 0;
      openTesterModal();
      return;
    }
    titleTapTimer = setTimeout(() => { titleTapCount = 0; }, 2200);
  }

  function openTesterModal(errNote = "") {
    if (!testerUnlocked) {
      activeModal = { type: "testerPass", data: { errNote } };
      const m = document.getElementById("modal-content");
      m.className = "modal modal-purple";
      m.innerHTML = `
        <h2 class="text-magenta">${tr("testerPassTitle")}</h2>
        <p style="font-size:0.82rem; color:var(--muted);">${tr("testerPassDesc")}</p>
        ${errNote ? `<div class="modal-section text-red" style="font-size:0.82rem;">${errNote}</div>` : ""}
        <div class="modal-section">
          <input id="tester-pass-input" class="cmd-name-input mono" style="width:100%;" type="password" placeholder="${tr("testerPassPlaceholder")}" />
        </div>
        <div class="modal-actions">
          <button class="purple" onclick="window.AOA.submitTesterPasscode()">${tr("testerPassUnlock")}</button>
          <button onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
        </div>
      `;
      document.getElementById("modal-backdrop").classList.remove("hidden");
      setTimeout(() => {
        const inp = document.getElementById("tester-pass-input");
        if (inp) {
          inp.focus();
          inp.addEventListener("keydown", e => { if (e.key === "Enter") submitTesterPasscode(); });
        }
      }, 20);
      return;
    }

    activeModal = { type: "tester", data: {} };
    const inRun = !!gameState;
    const m = document.getElementById("modal-content");
    m.className = "modal modal-purple";
    m.innerHTML = `
      <h2 class="text-magenta">${tr("testerTitle")}</h2>
      <div class="modal-section" style="border-color:${testerMode ? "var(--green)" : "var(--border)"};">
        <div style="font-size:0.84rem; font-weight:700; color:${testerMode ? "var(--green)" : "var(--muted)"};">
          ${testerMode ? tr("testerModeOn") : tr("testerModeOff")}
        </div>
        <div style="margin-top:0.5rem;">
          <button class="${testerMode ? "success" : "purple"} btn-sm" onclick="window.AOA.toggleTesterMode()">${tr("testerToggleBtn")}</button>
        </div>
      </div>
      <div class="modal-section">
        <div style="font-size:0.78rem; color:var(--cyan); font-weight:700;">${tr("testerSectionTools")}</div>
        ${inRun ? `
          <div class="tester-grid">
            <button class="success btn-sm" onclick="window.AOA.testerHealFull()">${tr("testerHealBtn")}</button>
            <button class="gold btn-sm" onclick="window.AOA.testerGiveResources()">${tr("testerGoldBtn")}</button>
            <button class="primary btn-sm" onclick="window.AOA.testerRevealMap()">${tr("testerMapBtn")}</button>
            <button class="purple btn-sm" onclick="window.AOA.testerGiveRelic()">${tr("testerRelicBtn")}</button>
            <button class="teal btn-sm" onclick="window.AOA.testerSpawnAlly()">${tr("testerAllyBtn")}</button>
            <button class="gold btn-sm" onclick="window.AOA.testerSpawnMonument()">${tr("testerSpawnTmBtn")}</button>
          </div>
          <div style="font-size:0.76rem; color:var(--muted); margin-top:0.65rem;">${tr("testerJumpLabel")}</div>
          <div style="display:flex; flex-wrap:wrap; gap:0.35rem; margin-top:0.3rem;">
            ${[1, 4, 6, 8, 10, 12, 13].map(fl => `<button class="btn-sm mono" onclick="window.AOA.testerJumpFloor(${fl})">F${fl}</button>`).join("")}
          </div>
        ` : `<div class="text-muted" style="font-size:0.8rem; margin-top:0.35rem;">${tr("testerNoRun")}</div>`}
      </div>
      <div class="modal-actions">
        <button class="danger" onclick="window.AOA.testerClearLeaderboard()">${tr("testerCleanLb")}</button>
        <button onclick="window.AOA.testerHideChannel()">${tr("testerExitSession")}</button>
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function submitTesterPasscode() {
    const inp = document.getElementById("tester-pass-input");
    const val = (inp ? inp.value : "").trim().toUpperCase();
    if (val === "AURELIA" || val === "DEBUG") {
      testerUnlocked = true;
      testerMode = true;
      sessionStorage.setItem("aoa_tester_unlocked", "1");
      sessionStorage.setItem("aoa_tester_mode", "1");
      if (gameState) gameState.campaign.is_debug = true;
      SFX.levelUp();
      renderAll();
      openTesterModal();
    } else {
      SFX.wall();
      openTesterModal(tr("testerPassWrong"));
    }
  }

  function toggleTesterMode() {
    if (!testerUnlocked) return;
    testerMode = !testerMode;
    sessionStorage.setItem("aoa_tester_mode", testerMode ? "1" : "0");
    if (testerMode && gameState) gameState.campaign.is_debug = true;
    SFX.step();
    renderAll();
    openTesterModal();
  }

  function markDebugRun() {
    testerMode = true;
    sessionStorage.setItem("aoa_tester_mode", "1");
    if (gameState) gameState.campaign.is_debug = true;
  }

  function testerHealFull() {
    if (!testerUnlocked || !gameState) return;
    markDebugRun();
    gameState.player.hp = gameState.player.max_hp;
    gameState.campaign.hunger = gameState.campaign.max_hunger;
    gameState.campaign.stress = 0;
    gameState.campaign.affliction = null;
    SFX.heal();
    renderAll();
    openTesterModal();
  }

  function testerGiveResources() {
    if (!testerUnlocked || !gameState) return;
    markDebugRun();
    gameState.player.gold += 500;
    gameState.campaign.attr_points += 3;
    gameState.campaign.talent_points += 3;
    SFX.chest();
    renderAll();
    openTesterModal();
  }

  function testerRevealMap() {
    if (!testerUnlocked || !gameState) return;
    markDebugRun();
    const { campaign } = gameState;
    const all = [];
    for (let y = 0; y < campaign.mapSize; y++) for (let x = 0; x < campaign.mapSize; x++) all.push(`${x},${y}`);
    campaign.explored = all;
    campaign.traps.forEach(t => { t.revealed = true; });
    SFX.portal();
    renderAll();
    openTesterModal();
  }

  function testerGiveRelic() {
    if (!testerUnlocked || !gameState) return;
    markDebugRun();
    const unowned = Object.keys(DATA.LEGENDARY_GEAR).filter(id => !gameState.player.gear.includes(id));
    if (unowned.length) {
      equipLegendaryGear(unowned[Math.floor(Math.random() * unowned.length)]);
      SFX.levelUp();
    }
    renderAll();
    openTesterModal();
  }

  function testerSpawnAlly() {
    if (!testerUnlocked || !gameState) return;
    markDebugRun();
    const { player, campaign } = gameState;
    const tpl = DATA.COMPANIONS[Math.floor(Math.random() * DATA.COMPANIONS.length)];
    const fl = Math.max(4, campaign.floor);
    const hp = Math.round(tpl.hpBase + fl * tpl.hpScale);
    const atk = Math.round(tpl.atkBase + fl * tpl.atkScale);
    campaign.strays = campaign.strays || [];
    campaign.strays.push({
      uid: `dbg_ally_${Date.now()}`,
      id: tpl.id,
      icon: tpl.icon,
      name: tpl.name,
      role: tpl.role,
      x: player.x,
      y: player.y,
      hp,
      maxHp: hp,
      atk,
      pierce: !!tpl.pierce,
      range: tpl.range || 1,
      upkeepGold: tpl.upkeepGold,
      upkeepHunger: tpl.upkeepHunger
    });
    SFX.chest();
    closeModal();
    openStrayModal(campaign.strays[campaign.strays.length - 1].uid);
    renderAll();
  }

  function testerJumpFloor(targetFloor) {
    if (!testerUnlocked || !gameState) return;
    markDebugRun();
    const { player, campaign } = gameState;
    const diffCfg = getDiffCfg(campaign);
    campaign.floor = targetFloor;
    campaign.boss_defeated = false;
    campaign.uiDevoured = { map: false, hp: false, devouredBy: null };
    campaign.shop_buys_left = getShopQuotaMax(campaign);
    player.x = 1;
    player.y = 1;
    const { size, grid, entities } = generateFloor(targetFloor, diffCfg);
    campaign.mapSize = size;
    campaign.explored = ["1,1"];
    gameState.dungeon = grid;
    Object.assign(campaign, entities);
    updateExplored();
    SFX.portal();
    closeModal();
    renderAll();
  }

  function testerClearLeaderboard() {
    if (!testerUnlocked) return;
    meta.leaderboard = [];
    saveMeta();
    SFX.boom();
    showToast(tr("testerCleanLbDone"), "toast-purple");
    renderAll();
    openTesterModal();
  }

  function saveLatestEpitaph(silent = false) {
    const inp = document.getElementById("input-epitaph");
    if (!inp || !meta.graves || !meta.graves.length) return;
    const txt = inp.value.trim().slice(0, 60);
    meta.graves[0].epitaph = txt;
    saveMeta();
    if (!silent) {
      SFX.chest();
      showToast(tr("epitaphSavedToast"), "toast-lore");
    }
  }

  /* Ultra-Rare Easter Egg: Tester's Monument (Rock-Paper-Scissors) */
  function openMonumentModal(resultMsg = "", finished = false) {
    activeModal = { type: "monument", data: { resultMsg, finished } };
    const m = document.getElementById("modal-content");
    m.className = "modal modal-purple";
    m.innerHTML = `
      <h2 class="text-gold">${tr("tmTitle")}</h2>
      <div class="lore-quote">${tr("tmIntro")}</div>
      ${resultMsg ? `<div class="modal-section" style="font-size:0.86rem; border-color:var(--gold);">${resultMsg}</div>` : ""}
      ${!finished ? `
        <div class="modal-actions-row">
          <button class="primary" onclick="window.AOA.playMonumentRps('rock')">${tr("tmRock")}</button>
          <button class="gold" onclick="window.AOA.playMonumentRps('paper')">${tr("tmPaper")}</button>
          <button class="purple" onclick="window.AOA.playMonumentRps('scissors')">${tr("tmScissors")}</button>
        </div>
      ` : ""}
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function playMonumentRps(choice) {
    const { player, campaign } = gameState;
    const opts = ["rock", "paper", "scissors"];
    const ai = opts[Math.floor(Math.random() * 3)];
    const labelOf = c => c === "rock" ? tr("tmRock") : (c === "paper" ? tr("tmPaper") : tr("tmScissors"));

    if (choice === ai) {
      SFX.step();
      return openMonumentModal(tr("tmTie", { p: labelOf(choice), m: labelOf(ai) }), false);
    }

    const win = (choice === "rock" && ai === "scissors") || (choice === "paper" && ai === "rock") || (choice === "scissors" && ai === "paper");
    if (campaign.monument) campaign.monument.used = true;

    if (win) {
      const giveRelic = !hasGear("rubber_duck") && Math.random() < 0.45;
      if (giveRelic) {
        SFX.levelUp();
        equipLegendaryGear("rubber_duck");
        const msg = tr("tmWinRelic", { p: labelOf(choice), m: labelOf(ai), gear: HELPERS.getItemName("rubber_duck", lang) });
        addLog(msg, "log-yellow");
        renderAll();
        return openMonumentModal(msg, true);
      } else {
        SFX.heal();
        player.hp = Math.min(player.max_hp, player.hp + Math.round(player.max_hp * 0.70));
        campaign.hunger = Math.min(campaign.max_hunger, campaign.hunger + 60);
        addStress(-40);
        const msg = tr("tmWinBless", { p: labelOf(choice), m: labelOf(ai) });
        addLog(msg, "log-green");
        renderAll();
        return openMonumentModal(msg, true);
      }
    } else {
      SFX.sheep();
      if (Math.random() < 0.60) {
        addToBag("Ration");
        const msg = tr("tmLoseRation", { p: labelOf(choice), m: labelOf(ai) });
        addLog(msg, "log-yellow");
        renderAll();
        return openMonumentModal(msg, true);
      } else {
        const msg = tr("tmLoseLaugh", { p: labelOf(choice), m: labelOf(ai) });
        addLog(msg, "log-magenta");
        renderAll();
        return openMonumentModal(msg, true);
      }
    }
  }

  function testerSpawnMonument() {
    if (!testerUnlocked || !gameState) return;
    markDebugRun();
    const { player, campaign } = gameState;
    campaign.monument = { x: player.x, y: player.y, used: false };
    SFX.portal();
    closeModal();
    openMonumentModal();
    renderAll();
  }

  function testerHideChannel() {
    testerUnlocked = false;
    testerMode = false;
    sessionStorage.removeItem("aoa_tester_unlocked");
    sessionStorage.removeItem("aoa_tester_mode");
    closeModal();
    renderAll();
  }

  /* Unified Hub Navigation Bar for Meta Modals */
  function buildHubNavHtml(activeKey) {
    const items = [
      { key: "vault", icon: "🏦", label: `${tr("hubVault")} (${meta.vault.gold}G)`, fn: "window.AOA.openVaultModal()" },
      { key: "archive", icon: "📚", label: `${tr("hubArchive")} (${meta.lore.length}/${DATA.LORE_SHARDS.length})`, fn: "window.AOA.openArchiveModal('empire')" },
      { key: "nemesis", icon: "☠️", label: `${tr("hubNemesis")} (${meta.nemeses.length})`, fn: "window.AOA.openNemesisModal()" },
      { key: "leaderboard", icon: "🏅", label: `${tr("hubRank")} (${meta.leaderboard.length})`, fn: "window.AOA.openLeaderboardModal()" },
      { key: "achievements", icon: "🏆", label: `${tr("hubAch")} (${meta.achievements.length}/${Object.keys(DATA.ACHIEVEMENTS).length})`, fn: "window.AOA.openAchievementsModal()" },
      { key: "codex", icon: "📖", label: tr("hubCodex"), fn: "window.AOA.openCodexModal('all')" }
    ];
    return `<div class="hub-nav">${items.map(it => `<button class="hub-nav-btn ${activeKey === it.key ? "active" : ""}" onclick="${it.fn}">${it.icon} ${it.label}</button>`).join("")}</div>`;
  }

  function openHubModal(tab = "vault") {
    if (tab === "archive") return openArchiveModal("empire");
    if (tab === "nemesis") return openNemesisModal();
    if (tab === "leaderboard") return openLeaderboardModal();
    if (tab === "achievements") return openAchievementsModal();
    if (tab === "codex") return openCodexModal("all");
    return openVaultModal();
  }

  /* Meta Modals: Vault, Archive, Nemesis, Achievements */
  function openVaultModal() {
    activeModal = { type: "vault", data: {} };
    const inRun = !!gameState;
    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";
    const gearHtml = meta.vault.gear.length
      ? meta.vault.gear.map(gId => {
          const g = DATA.LEGENDARY_GEAR[gId];
          if (!g) return "";
          return `
            <div class="modal-section">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong class="text-gold">${g.icon} ${g.name[lang]}</strong>
                ${inRun ? `<button class="gold btn-sm" ${hasGear(gId) ? "disabled" : ""} onclick="window.AOA.withdrawVaultGear('${gId}')">${hasGear(gId) ? tr("alreadyOwned") : tr("vaultWithdrawGear", { gear: g.name[lang] })}</button>` : ""}
              </div>
              <div style="font-size:0.79rem; color:var(--muted); margin-top:0.2rem;">${g.desc[lang]}</div>
            </div>
          `;
        }).join("")
      : `<div class="modal-section text-muted" style="font-size:0.84rem;">${tr("vaultEmptyGear")}</div>`;

    m.innerHTML = `
      ${buildHubNavHtml("vault")}
      <h2 class="text-gold">${tr("vaultTitle")}</h2>
      <p style="font-size:0.83rem; color:var(--muted);">${tr("vaultDesc")}</p>
      <div class="modal-section" style="display:flex; justify-content:space-between; align-items:center;">
        <strong class="text-gold">🪙 ${tr("vaultGold", { gold: meta.vault.gold })}</strong>
        ${inRun ? `<button class="gold btn-sm" ${meta.vault.gold < 50 ? "disabled" : ""} onclick="window.AOA.withdrawVaultGold()">${tr("vaultWithdrawGold")}</button>` : ""}
      </div>
      ${gearHtml}
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function withdrawVaultGold() {
    if (!gameState || meta.vault.gold < 50) return;
    SFX.chest();
    meta.vault.gold -= 50;
    gameState.player.gold += 50;
    saveMeta();
    renderAll();
    openVaultModal();
  }

  function withdrawVaultGear(gearId) {
    if (!gameState || hasGear(gearId)) return;
    SFX.levelUp();
    equipLegendaryGear(gearId);
    meta.vault.gear = meta.vault.gear.filter(g => g !== gearId);
    saveMeta();
    renderAll();
    openVaultModal();
  }

  function openArchiveModal(cat = "empire") {
    activeModal = { type: "archive", data: { cat } };
    const m = document.getElementById("modal-content");
    m.className = "modal";
    const catInfo = DATA.LORE_CATEGORIES[cat];
    const shards = DATA.LORE_SHARDS.filter(s => s.cat === cat);
    const ownedCount = countLoreByCat(cat);

    m.innerHTML = `
      ${buildHubNavHtml("archive")}
      <h2 class="text-cyan">${tr("archiveTitle")}</h2>
      <div style="font-size:0.83rem; color:var(--muted);">${tr("archiveProgress", { n: meta.lore.length, total: DATA.LORE_SHARDS.length })}</div>
      <div class="modal-tabs">
        ${Object.entries(DATA.LORE_CATEGORIES).map(([k, info]) => `
          <button class="modal-tab ${cat === k ? "active" : ""}" onclick="window.AOA.openArchiveModal('${k}')">
            ${info.name[lang]} (${countLoreByCat(k)}/5)
          </button>
        `).join("")}
      </div>
      <div class="modal-section" style="font-size:0.81rem; color:${ownedCount >= 4 ? "var(--green)" : "var(--gold)"};">
        ✨ ${catInfo.bonus[lang]}
      </div>
      ${shards.map(s => {
        const has = meta.lore.includes(s.id);
        return `
          <div class="modal-section" style="opacity:${has ? 1 : 0.48};">
            <div style="font-weight:700; color:${has ? "var(--cyan)" : "var(--muted)"};">${has ? "📜" : "🔒"} ${has ? s.title[lang] : "???"}</div>
            ${has ? `<div class="lore-quote">${s.text[lang]}</div>` : ""}
          </div>
        `;
      }).join("")}
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function openNemesisModal() {
    activeModal = { type: "nemesis", data: {} };
    const m = document.getElementById("modal-content");
    m.className = "modal modal-danger";
    const listHtml = meta.nemeses.length
      ? meta.nemeses.map(n => {
          const trait = DATA.NEMESIS_TRAITS.find(t => t.id === n.traitId);
          return `
            <div class="modal-section" style="border-color:var(--gold);">
              <strong class="text-gold">☠️ ${lang === "ZH" ? n.nameZH : n.nameEN}</strong>
              <div style="font-size:0.8rem; color:var(--muted); margin-top:0.2rem;">
                Floor ${n.floor} • HP ${n.maxHp} • ATK ${n.atk} • ${trait ? trait.name[lang] : ""}
              </div>
              ${n.stolenGear ? `<div style="font-size:0.8rem; color:var(--red); margin-top:0.2rem;">🎁 ${lang === "ZH" ? "掠奪裝備" : "Stolen Relic"}: ${HELPERS.getItemName(n.stolenGear, lang)}</div>` : ""}
            </div>
          `;
        }).join("")
      : `<div class="modal-section text-muted" style="font-size:0.85rem;">${tr("nemesisEmpty")}</div>`;

    m.innerHTML = `
      ${buildHubNavHtml("nemesis")}
      <h2 class="text-red">${tr("nemesisTitle")}</h2>
      ${listHtml}
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function openAchievementsModal() {
    activeModal = { type: "achievements", data: {} };
    const m = document.getElementById("modal-content");
    m.className = "modal modal-gold";
    const listHtml = Object.entries(DATA.ACHIEVEMENTS).map(([id, info]) => {
      const done = meta.achievements.includes(id);
      return `
        <div class="modal-section" style="margin:0.4rem 0; border-color:${done ? "var(--gold)" : "var(--border)"}; opacity:${done ? 1 : 0.55};">
          <div style="font-weight:700; color:${done ? "var(--gold)" : "var(--muted)"};">
            ${done ? "🏆" : (info.easter ? "🥚" : "🔒")} ${info.title[lang]}
          </div>
          <div style="font-size:0.8rem; color:var(--muted);">${done || !info.easter ? info.desc[lang] : (lang === "ZH" ? "隱藏彩蛋成就，待你在地牢中親自發掘……" : "Hidden Easter Egg — discover it in the depths...")}</div>
        </div>
      `;
    }).join("");

    m.innerHTML = `
      ${buildHubNavHtml("achievements")}
      <h2 class="text-gold">${tr("achTitle")} (${meta.achievements.length}/${Object.keys(DATA.ACHIEVEMENTS).length})</h2>
      ${listHtml}
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function openCodexModal(tab = "all") {
    activeModal = { type: "codex", data: { tab } };
    const m = document.getElementById("modal-content");
    m.className = tab === "relics" ? "modal modal-gold" : "modal";

    const allRelics = Object.values(DATA.LEGENDARY_GEAR);
    const discCount = allRelics.filter(g => meta.discoveredGear.includes(g.id)).length;
    const allDiscovered = discCount >= allRelics.length;

    let bodyHtml = "";
    if (tab === "rules") {
      bodyHtml = DATA.GUIDE_CARDS.map(g => `
        <div class="guide-card ${g.cls}" style="margin:0.5rem 0;">
          <h3>${g.title[lang]}</h3>
          <p>${g.body[lang]}</p>
        </div>
      `).join("");
    } else if (tab === "relics") {
      const bannerHtml = `
        <div class="relic-progress-banner">
          <strong class="text-gold">🔱 ${tr("relicCodexProgress", { n: discCount, tot: allRelics.length })}</strong>
          <span class="${allDiscovered ? "text-green" : "text-muted"}" style="font-size:0.78rem;">
            ${allDiscovered ? tr("relicCodexBonusActive") : tr("relicCodexBonus")}
          </span>
        </div>
      `;
      const cardsHtml = allRelics.map(g => {
        const discovered = meta.discoveredGear.includes(g.id);
        const equippedNow = hasGear(g.id);
        const inVault = meta.vault.gear.includes(g.id);
        const typeLabel = g.type === "active" ? tr("relicTypeActive", { cd: g.cd }) : tr("relicTypePassive");
        return `
          <div class="relic-codex-card ${discovered ? "discovered" : ""}">
            <div class="relic-codex-head">
              <span class="relic-codex-title">${g.icon} ${g.name[lang]}</span>
              <span class="relic-tag ${discovered ? "vaulted" : "locked"}">${discovered ? tr("relicDiscovered") : tr("relicUndiscovered")}</span>
            </div>
            <div class="relic-meta-row">
              <span class="relic-tag ${g.type === "active" ? "active" : "passive"}">${typeLabel}</span>
              <span class="relic-tag mono">🪙 ${tr("relicPriceTag", { p: g.price })}</span>
              ${equippedNow ? `<span class="relic-tag owned">⚔️ ${tr("relicEquippedNow")}</span>` : ""}
              ${inVault ? `<span class="relic-tag vaulted">🏦 ${tr("relicInVault")}</span>` : ""}
            </div>
            <div style="font-size:0.83rem; color:var(--text);">${g.desc[lang]}</div>
            <div class="relic-detail-line"><strong class="text-cyan">${tr("relicObtainLabel")}：</strong>${g.obtain[lang]}</div>
            <div class="relic-detail-line"><strong class="text-gold">${tr("relicTipLabel")}：</strong>${g.tip[lang]}</div>
            <div class="lore-quote" style="margin-top:0.45rem; font-size:0.79rem;">${g.lore[lang]}</div>
          </div>
        `;
      }).join("");
      bodyHtml = `${bannerHtml}<div class="relic-codex-list">${cardsHtml}</div>`;
    } else {
      const items = DATA.LEGEND_ITEMS.filter(it => {
        if (tab === "monsters") return it.cat === "monster";
        if (tab === "objects") return it.cat !== "monster";
        return true;
      });
      bodyHtml = `<div class="codex-grid">${items.map(it => `
        <div class="codex-card">
          <div class="codex-head">
            <span class="legend-code" style="background:${it.bg}; color:${it.fg};">${it.code}</span>
            <span>${it.icon} ${it.label[lang]}</span>
          </div>
          <div class="codex-desc">${it.detail ? it.detail[lang] : ""}</div>
        </div>
      `).join("")}</div>`;
    }

    m.innerHTML = `
      ${buildHubNavHtml("codex")}
      <h2 class="${tab === "relics" ? "text-gold" : "text-cyan"}">${tab === "relics" ? "🔱" : "📖"} ${tr("codexTitle")}</h2>
      <div class="modal-tabs">
        <button class="modal-tab ${tab === "relics" ? "active" : ""}" onclick="window.AOA.openCodexModal('relics')">🔱 ${tr("codexTabRelics", { n: discCount, tot: allRelics.length })}</button>
        <button class="modal-tab ${tab === "all" ? "active" : ""}" onclick="window.AOA.openCodexModal('all')">${tr("codexTabAll")}</button>
        <button class="modal-tab ${tab === "monsters" ? "active" : ""}" onclick="window.AOA.openCodexModal('monsters')">${tr("codexTabMonsters")}</button>
        <button class="modal-tab ${tab === "objects" ? "active" : ""}" onclick="window.AOA.openCodexModal('objects')">${tr("codexTabObjects")}</button>
        <button class="modal-tab ${tab === "rules" ? "active" : ""}" onclick="window.AOA.openCodexModal('rules')">${tr("codexTabRules")}</button>
      </div>
      ${bodyHtml}
      <div class="modal-actions">
        <button class="primary" onclick="window.AOA.closeModal()">${tr("closeBtn")}</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function rerenderActiveModal() {
    if (!activeModal) return;
    const { type, data } = activeModal;
    if (type === "combat") renderCombatModal(false);
    else if (type === "market") openMarketModal(data.fromCamp, data.tab, data.note);
    else if (type === "portal") openPortalModal();
    else if (type === "shrine") openShrineModal();
    else if (type === "altar") openAltarModal();
    else if (type === "build") openBuildModal(data.tab, data.returnToCamp);
    else if (type === "camp") openCampModal();
    else if (type === "dilemma") openDilemmaModal(data.dilId);
    else if (type === "endingChoice") openEndingChoiceModal();
    else if (type === "endingView") showEndingScreen(data.endingId, data.allowEndless);
    else if (type === "permadeath") renderPermadeathModal();
    else if (type === "vault") openVaultModal();
    else if (type === "archive") openArchiveModal(data.cat);
    else if (type === "nemesis") openNemesisModal();
    else if (type === "achievements") openAchievementsModal();
    else if (type === "codex") openCodexModal(data.tab);
    else if (type === "battleSummary") openBattleSummaryModal(data);
    else if (type === "vaultCipher") openVaultCipherModal(data);
    else if (type === "stelePuzzle") openStelePuzzleModal(data.note, data.hintIdx);
    else if (type === "stray") openStrayModal(data.uid);
    else if (type === "leaderboard") openLeaderboardModal();
    else if (type === "monument") openMonumentModal(data.resultMsg, data.finished);
    else if (type === "welcome") openWelcomeModal();
    else if (type === "tester" || type === "testerPass") openTesterModal(data.errNote || "");
  }

  function openWelcomeModal() {
    activeModal = { type: "welcome", data: {} };
    const m = document.getElementById("modal-content");
    m.className = "modal";
    m.innerHTML = `
      <h2 class="text-cyan">${tr("welcomeTitle")}</h2>
      <p style="font-size:0.83rem; color:var(--muted);">${tr("welcomeSub")}</p>
      <div class="welcome-steps">
        <div class="welcome-step">
          <div class="welcome-step-title text-cyan">${tr("welcomeStep1Title")}</div>
          <div class="welcome-step-body">${tr("welcomeStep1Body")}</div>
        </div>
        <div class="welcome-step step-2">
          <div class="welcome-step-title text-green">${tr("welcomeStep2Title")}</div>
          <div class="welcome-step-body">${tr("welcomeStep2Body")}</div>
        </div>
        <div class="welcome-step step-3">
          <div class="welcome-step-title text-magenta">${tr("welcomeStep3Title")}</div>
          <div class="welcome-step-body">${tr("welcomeStep3Body")}</div>
        </div>
        <div class="welcome-step step-4">
          <div class="welcome-step-title text-gold">${tr("welcomeStep4Title")}</div>
          <div class="welcome-step-body">${tr("welcomeStep4Body")}</div>
        </div>
      </div>
      <div class="welcome-keys-box mono">
        <div style="font-size:0.72rem; color:var(--muted); margin-bottom:0.2rem;">⌨️ ${tr("welcomeKeysTitle")}</div>
        ${tr("welcomeKeysList")}
      </div>
      <div class="welcome-footer-row">
        <label class="welcome-check-label">
          <input type="checkbox" ${meta.hideWelcome ? "checked" : ""} onchange="window.AOA.setHideWelcome(this.checked)" />
          <span>${tr("welcomeDontShow")}</span>
        </label>
        <button class="success" onclick="window.AOA.closeModal()">${tr("welcomeStartBtn")}</button>
      </div>
      <div style="font-size:0.72rem; color:var(--muted); text-align:center; margin-top:0.55rem;">
        ${tr("welcomeBackdropHint")}
      </div>
    `;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function setHideWelcome(checked) {
    meta.hideWelcome = !!checked;
    saveMeta();
  }

  function handleBackdropClick(e) {
    if (!e || e.target !== e.currentTarget) return;
    if (!activeModal) return closeModal();
    const { type, data } = activeModal;

    if (type === "permadeath") {
      saveLatestEpitaph(true);
      returnToMenu();
      return;
    }
    if (type === "endingView") {
      finishAndReturnTitle();
      return;
    }
    if ((type === "market" || type === "build") && data && (data.fromCamp || data.returnToCamp)) {
      openCampModal();
      return;
    }
    if (type === "combat" && activeCombat) {
      if (activeCombat.ref && typeof activeCombat.enemyHp === "number") {
        activeCombat.ref.hp = Math.max(1, activeCombat.enemyHp);
      }
      if (activeCombat.kind === "stalker" && activeCombat.ref) {
        relocateEntityAway(activeCombat.ref);
      }
      activeCombat = null;
      closeModal();
      renderAll();
      return;
    }
    closeModal();
  }

  function closeModal() {
    clearIncantTimer();
    incantState = null;
    activeModal = null;
    document.getElementById("modal-backdrop").classList.add("hidden");
  }

  /* ==============================
     MAIN RENDER PIPELINE
     ============================== */
  function getFoeArrow(foe) {
    const next = foe.path[(foe.pathIdx + 1) % foe.path.length];
    const dx = next[0] - foe.x, dy = next[1] - foe.y;
    if (dx > 0) return "→";
    if (dx < 0) return "←";
    if (dy > 0) return "↓";
    return "↑";
  }

  function renderAll() {
    const $ = id => document.getElementById(id);

    // Header
    $("ui-title").textContent = tr("title");
    $("ui-subtitle").textContent = tr("subtitle");
    $("btn-sound").textContent = soundEnabled ? tr("sfxOn") : tr("sfxOff");
    if ($("lbl-welcome")) $("lbl-welcome").textContent = tr("welcomeBtn");
    if ($("lbl-hub")) $("lbl-hub").textContent = tr("hubBtn");
    if ($("btn-tester-pill")) {
      $("btn-tester-pill").classList.toggle("hidden", !testerUnlocked);
      $("btn-tester-pill").textContent = testerMode ? "🧪 TESTER: ON" : "🧪 TESTER: OFF";
    }
    $("btn-lang").textContent = tr("langBtn");
    $("lbl-save").textContent = tr("saveBtn");
    $("lbl-menu").textContent = tr("menuBtn");
    $("lbl-resume").textContent = tr("resumeBtn");

    if (!gameState) {
      $("view-menu").classList.remove("hidden");
      $("view-game").classList.add("hidden");
      $("btn-save").classList.add("hidden");
      $("btn-menu").classList.add("hidden");

      $("menu-heading").textContent = tr("menuHeading");
      if ($("lbl-cmd-name")) $("lbl-cmd-name").textContent = tr("cmdNameLabel");
      const cmdInp = $("input-cmd-name");
      if (cmdInp) {
        cmdInp.placeholder = tr("cmdNamePlaceholder");
        if (document.activeElement !== cmdInp) cmdInp.value = meta.lastCommanderName || "";
      }
      $("menu-desc").textContent = tr("menuDesc");
      $("btn-resume").classList.toggle("hidden", !localStorage.getItem(CFG.SAVE_KEY));
      $("btn-guide-toggle").textContent = guideOpen ? tr("guideToggleHide") : tr("guideToggleShow");
      if ($("lbl-btn-monsters")) $("lbl-btn-monsters").textContent = tr("monsterCodexBtn");
      if ($("lbl-btn-objects")) $("lbl-btn-objects").textContent = tr("objectCodexBtn");
      if ($("lbl-btn-relics")) $("lbl-btn-relics").textContent = tr("relicCodexBtn");

      // Meta Progress Strip
      $("meta-strip").innerHTML = `
        <div class="meta-chip" onclick="window.AOA.openVaultModal()"><span class="meta-chip-label">🏦 ${tr("metaVault")}</span><span class="meta-chip-val text-gold">${meta.vault.gold}G • ${meta.vault.gear.length} Relics</span></div>
        <div class="meta-chip" onclick="window.AOA.openArchiveModal('empire')"><span class="meta-chip-label">📚 ${tr("metaLore")}</span><span class="meta-chip-val text-cyan">${meta.lore.length}/${DATA.LORE_SHARDS.length}</span></div>
        <div class="meta-chip" onclick="window.AOA.openNemesisModal()"><span class="meta-chip-label">☠️ ${tr("metaNemesis")}</span><span class="meta-chip-val text-red">${meta.nemeses.length}</span></div>
        <div class="meta-chip" onclick="window.AOA.openAchievementsModal()"><span class="meta-chip-label">✨ ${tr("metaEndings")}</span><span class="meta-chip-val text-magenta">${meta.endings.length}/5</span></div>
        <div class="meta-chip"><span class="meta-chip-label">🕳️ ${tr("metaEndless")}</span><span class="meta-chip-val text-green">Floor ${meta.deepestFloor}</span></div>
      `;

      // Guide Cards
      const guideEl = $("guide-grid");
      guideEl.classList.toggle("hidden", !guideOpen);
      guideEl.innerHTML = DATA.GUIDE_CARDS.map(g => `
        <div class="guide-card ${g.cls}">
          <h3>${g.title[lang]}</h3>
          <p>${g.body[lang]}</p>
        </div>
      `).join("");

      $("lbl-pick-diff").textContent = tr("pickDiff");
      $("lbl-pick-class").textContent = tr("pickClass");

      $("diff-grid").innerHTML = Object.entries(DATA.DIFFICULTIES).map(([k, d]) => {
        const activeCls = selectedDiff === k ? (k === "1" ? "active-hardcore" : "active-nightmare") : "";
        const col = k === "1" ? "var(--gold)" : "var(--red)";
        return `
          <div class="diff-card ${activeCls}" onclick="window.AOA.selectDifficulty('${k}')">
            <div style="font-weight:800; color:${col}; font-size:0.96rem;">${selectedDiff === k ? "● " : "○ "}${d.name[lang]}</div>
            <p style="font-size:0.8rem; color:var(--muted); margin-top:0.3rem;">${d.desc[lang]}</p>
          </div>
        `;
      }).join("");

      $("class-grid").innerHTML = Object.entries(DATA.CLASSES).map(([id, c]) => `
        <div class="class-card">
          <div>
            <h3 class="text-cyan" style="margin-bottom:0.4rem;">${c.name[lang]}</h3>
            <div class="stat-badges mono">
              <span class="badge">${tr("hp")} ${c.hp}</span>
              <span class="badge">${tr("atk")} ${c.atk}</span>
              <span class="badge badge-str">${tr("str")} ${c.str}</span>
              <span class="badge badge-agi">${tr("agi")} ${c.agi}</span>
              <span class="badge badge-int">${tr("int")} ${c.int}</span>
            </div>
            <p style="font-size:0.81rem; color:var(--muted); margin-top:0.55rem;">${c.passive[lang]}</p>
          </div>
          <button class="primary" onclick="window.AOA.startExpedition('${id}')">${tr("deployBtn")}</button>
        </div>
      `).join("");
      return;
    }

    // Active Gameplay View
    $("view-menu").classList.add("hidden");
    $("view-game").classList.remove("hidden");
    $("btn-save").classList.remove("hidden");
    $("btn-menu").classList.remove("hidden");

    const { player, campaign, dungeon, logs } = gameState;
    const size = campaign.mapSize;
    const vis = getEffectiveVision(campaign);
    const diffCfg = getDiffCfg(campaign);
    const region = HELPERS.getRegionForFloor(campaign.floor);

    const uiDev = campaign.uiDevoured || { map: false, hp: false, devouredBy: null };

    // Body Atmospheric Overlays
    document.body.classList.toggle("stress-high", campaign.stress >= 65 && !campaign.affliction);
    document.body.classList.toggle("afflicted", !!campaign.affliction);
    document.body.classList.toggle("stealth-active", campaign.stealthTurns > 0);
    document.body.classList.toggle("hp-blind-critical", !!uiDev.hp && (player.hp / player.max_hp <= 0.35));

    // HUD Box 1: Class, Title, HP
    $("hud-class").textContent = `Lv.${campaign.level} ${getCommanderName(campaign)}`;
    const tObj = DATA.TITLES[meta.equippedTitle] || DATA.TITLES.novice;
    $("hud-title-pill").textContent = `🎖️ ${tObj.name[lang]}`;
    const stEl = $("hud-floor-status");
    stEl.textContent = campaign.boss_defeated ? tr("captured") : tr("contested");
    stEl.style.color = campaign.boss_defeated ? "var(--green)" : "var(--gold)";

    $("lbl-hp").textContent = tr("hp");
    const hpTxtEl = $("hud-hp-txt");
    const barHpEl = $("bar-hp");
    if (uiDev.hp) {
      hpTxtEl.textContent = tr("blindHpText");
      hpTxtEl.classList.add("hp-devoured");
      barHpEl.classList.add("hp-blind-bar");
    } else {
      hpTxtEl.textContent = `${player.hp}/${player.max_hp}`;
      hpTxtEl.classList.remove("hp-devoured");
      barHpEl.classList.remove("hp-blind-bar");
      const hpPct = Math.max(0, Math.min(100, (player.hp / player.max_hp) * 100));
      barHpEl.style.width = `${hpPct}%`;
      barHpEl.style.background = hpPct <= 30 ? "var(--red)" : "var(--green)";
    }

    // HUD Box 2: Hunger & Sanity Stress
    $("lbl-hunger").textContent = tr("hunger");
    $("hud-hg-txt").textContent = `${campaign.hunger}/${campaign.max_hunger}`;
    const hgPct = Math.max(0, Math.min(100, (campaign.hunger / campaign.max_hunger) * 100));
    $("bar-hg").style.width = `${hgPct}%`;
    $("bar-hg").style.background = hgPct <= 20 ? "var(--red)" : "var(--yellow)";

    $("lbl-stress").textContent = tr("stress");
    $("hud-stress-txt").textContent = `${campaign.stress}/100`;
    $("bar-stress").style.width = `${campaign.stress}%`;
    $("bar-stress").style.background = campaign.stress >= 75 ? "var(--magenta)" : (campaign.stress >= 45 ? "var(--amber)" : "var(--cyan)");

    const affEl = $("hud-affliction");
    if (campaign.affliction) {
      affEl.textContent = `🧠 ${DATA.AFFLICTIONS[campaign.affliction].name[lang]}`;
      affEl.classList.remove("hidden");
    } else {
      affEl.classList.add("hidden");
    }

    // HUD Box 3: Combat Stats, EXP, Attributes
    const expMax = getExpToNextLevel(campaign.level);
    $("lbl-exp").textContent = tr("exp");
    $("hud-exp-txt").textContent = `${campaign.exp}/${expMax}`;
    $("bar-exp").style.width = `${Math.min(100, Math.round((campaign.exp / expMax) * 100))}%`;

    const dBadge = $("hud-diff-badge");
    dBadge.textContent = diffCfg.name[lang];
    dBadge.style.color = diffCfg.id === "NIGHTMARE" ? "var(--red)" : "var(--gold)";
    $("hud-turn").textContent = tr("turn", { n: campaign.turns });

    $("hud-atk").textContent = `⚔️ ${getPlayerAtk()}`;
    $("hud-gold").textContent = `🪙 ${player.gold}`;
    $("hud-pts").textContent = `⭐ ${campaign.talent_points}TP/${campaign.attr_points}AP`;
    $("hud-attrs").innerHTML = `
      <span class="text-red">${tr("str")} ${player.str}</span>
      <span class="text-green">${tr("agi")} ${player.agi}</span>
      <span class="text-cyan">${tr("int")} ${player.int}</span>
    `;

    // HUD Box 4: Moral Stances & Pacts
    $("hud-stances").innerHTML = `
      <div class="stance-line"><span class="text-cyan">${tr("order")}</span><div class="stance-mini-track"><div class="bar-fill" style="width:${Math.min(100, campaign.order * 10)}%; background:var(--sky);"></div></div><span class="mono">${campaign.order}</span></div>
      <div class="stance-line"><span style="color:var(--rose);">${tr("compassion")}</span><div class="stance-mini-track"><div class="bar-fill" style="width:${Math.min(100, campaign.compassion * 10)}%; background:var(--rose);"></div></div><span class="mono">${campaign.compassion}</span></div>
      <div class="stance-line"><span class="text-magenta">${tr("abyss")}</span><div class="stance-mini-track"><div class="bar-fill" style="width:${Math.min(100, campaign.abyss * 10)}%; background:var(--magenta);"></div></div><span class="mono">${campaign.abyss}</span></div>
    `;
    $("hud-pacts").innerHTML = campaign.pacts.map(pid => `<span class="pact-badge">${DATA.PACTS[pid].icon} ${DATA.PACTS[pid].name[lang]}</span>`).join("");

    // Map Banner & Hazards
    $("region-chip").textContent = region.name[lang];
    $("floor-title").textContent = tr("floorBanner", { f: campaign.floor, name: HELPERS.getStrongholdName(campaign.floor, lang) });
    $("vision-info").textContent = `${tr("vision", { v: vis })} • ${size}×${size}`;

    const hazards = [];
    if (campaign.floor >= diffCfg.miasma_floor && !hasGear("eternal_torch") && !hasPact("blind_prophet")) {
      hazards.push(`<span class="hazard-tag hazard-miasma">${tr("miasmaTag")}</span>`);
    }
    if (isBloodlust(campaign) && campaign.stalkers.length) {
      hazards.push(`<span class="hazard-tag hazard-bloodlust">${tr("bloodlustTag")}</span>`);
    }
    if (campaign.stealthTurns > 0) {
      hazards.push(`<span class="hazard-tag hazard-stealth">${tr("stealthTag", { t: campaign.stealthTurns })}</span>`);
    }
    if (campaign.foe) {
      hazards.push(`<span class="hazard-tag hazard-foe">${tr("foeTag")}</span>`);
    }
    if (campaign.nemesis) {
      hazards.push(`<span class="hazard-tag hazard-nemesis">${tr("nemesisTag")}</span>`);
    }
    if (uiDev.map) {
      hazards.push(`<span class="hazard-tag hazard-ui-devour">${tr("devourMapTag")}</span>`);
    }
    if (uiDev.hp) {
      hazards.push(`<span class="hazard-tag hazard-ui-devour">${tr("devourHpTag")}</span>`);
    }
    if (campaign.lever) {
      const st = campaign.vaultCipherSolved
        ? (lang === "ZH" ? "密室已破解" : "Vault Cracked")
        : (campaign.lever.pulled ? tr("vaultCipherReadyTag") : (lang === "ZH" ? "外鎖緊閉" : "Outer Locked"));
      hazards.push(`<span class="hazard-tag hazard-lever">${tr("leverVaultTag", { status: st })}</span>`);
    }
    if (campaign.puzzleStele && campaign.puzzleStele.solved) {
      hazards.push(`<span class="hazard-tag hazard-stealth">${tr("puzzleSolvedTag")}</span>`);
    }
    if (campaign.sealLevers && campaign.sealLevers.length) {
      const done = campaign.sealLevers.filter(s => s.pulled).length;
      const tot = campaign.sealLevers.length;
      const st = campaign.wardenWeakened ? (lang === "ZH" ? "已共鳴削弱領主" : "Warden Weakened") : `${done}/${tot}`;
      hazards.push(`<span class="hazard-tag hazard-lever">${tr("leverSealTag", { status: st })}</span>`);
      if (campaign.sealSyncTimer > 0 && !campaign.wardenWeakened) {
        hazards.push(`<span class="hazard-tag hazard-lever-urgent">${tr("leverSyncTag", { turns: campaign.sealSyncTimer })}</span>`);
      }
    }
    $("hazard-row").innerHTML = hazards.join("");
    $("hazard-row").classList.toggle("hidden", !hazards.length);

    // Dynamic Grid Rendering (10x10 / 12x12 / 14x14)
    const gridEl = $("dungeon-grid");
    gridEl.style.setProperty("--grid-size", size);
    gridEl.className = `dungeon-grid mono ${size === 12 ? "size-12" : (size === 14 ? "size-14" : "")} ${uiDev.map ? "ui-devoured-map" : ""}`.trim();

    const exploredSet = new Set(campaign.explored);
    const blindSeer = hasPact("blind_prophet");
    const now = Date.now();
    const glitchGlyphs = ["▓", "░", "?", "×", "▒"];

    let cells = "";
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        // Meta UI Devour: Map turned to static glitch (only player tile faintly flickers)
        if (uiDev.map) {
          if (x === player.x && y === player.y) {
            cells += `<div class="tile tile-player"><span class="tile-icon">🛡️</span><span class="tile-code">P</span></div>`;
          } else {
            const g = glitchGlyphs[(x * 7 + y * 13 + campaign.turns) % glitchGlyphs.length];
            cells += `<div class="tile tile-glitched"><span class="tile-icon">${g}</span><span class="tile-code">ERR</span></div>`;
          }
          continue;
        }
        const dist = Math.abs(x - player.x) + Math.abs(y - player.y);
        const key = `${x},${y}`;
        const inVis = dist <= vis;
        const isMem = exploredSet.has(key);

        let cls = "tile tile-fog", icon = "🌫️", code = "??", extra = "";

        // FOE is ALWAYS visible through Fog with its directional arrow!
        if (campaign.foe && campaign.foe.x === x && campaign.foe.y === y) {
          cls = "tile tile-foe"; icon = "👹"; code = "F";
          extra = `<span class="foe-arrow">${getFoeArrow(campaign.foe)}</span>`;
        } else if (x === player.x && y === player.y) {
          cls = campaign.stealthTurns > 0 ? "tile tile-player-stealth" : "tile tile-player";
          icon = campaign.stealthTurns > 0 ? "🫥" : "🛡️";
          code = "P";
        } else if (inVis) {
          const nem = campaign.nemesis && campaign.nemesis.x === x && campaign.nemesis.y === y ? campaign.nemesis : null;
          const stalker = campaign.stalkers.find(s => s.x === x && s.y === y);
          const roamer = campaign.roamers.find(m => m.x === x && m.y === y);
          const chest = campaign.chests.find(c => c.x === x && c.y === y);
          const barrel = campaign.barrels.find(b => b.x === x && b.y === y);
          const trap = campaign.traps.find(t => t.x === x && t.y === y);

          if (nem) { cls = "tile tile-nemesis"; icon = "☠️"; code = "N"; }
          else if (stalker) { cls = "tile tile-hunter"; icon = "🐺"; code = "H"; }
          else if (roamer) {
            const proto = DATA.MONSTERS[roamer.monsterId];
            cls = `tile ${proto.tileCls}`; icon = proto.icon; code = proto.code;
            extra = `<span class="faction-dot ${DATA.FACTIONS[roamer.faction].color}"></span>`;
          } else if (campaign.decoy && campaign.decoy.x === x && campaign.decoy.y === y) {
            cls = "tile tile-decoy"; icon = "🪨"; code = "!";
          } else if (campaign.portal && campaign.portal[0] === x && campaign.portal[1] === y) {
            cls = "tile tile-portal"; icon = "🌀"; code = "🌀";
          } else if (campaign.merchant && campaign.merchant[0] === x && campaign.merchant[1] === y) {
            cls = "tile tile-market"; icon = "⚖️"; code = "$";
          } else if (campaign.lever && campaign.lever.x === x && campaign.lever.y === y) {
            cls = campaign.lever.pulled ? "tile tile-lever-on" : "tile tile-lever";
            icon = "⚙️"; code = campaign.lever.pulled ? "ON" : "⚙";
          } else if (campaign.sealLevers && campaign.sealLevers.some(sl => sl.x === x && sl.y === y)) {
            const sl = campaign.sealLevers.find(s => s.x === x && s.y === y);
            cls = sl.pulled ? "tile tile-lever-on" : "tile tile-lever-seal";
            icon = "🔮"; code = sl.pulled ? "ON" : `S${sl.id}`;
          } else if (campaign.puzzleStele && !campaign.puzzleStele.solved && campaign.puzzleStele.x === x && campaign.puzzleStele.y === y) {
            cls = "tile tile-puzzle"; icon = "🗿"; code = "Q";
          } else if (campaign.strays && campaign.strays.some(s => s.x === x && s.y === y)) {
            cls = "tile tile-ally"; icon = "🤝"; code = "A";
          } else if (campaign.monument && !campaign.monument.used && campaign.monument.x === x && campaign.monument.y === y) {
            cls = "tile tile-monument"; icon = "🏛️"; code = "TM";
          } else if (campaign.shrine && !campaign.shrine.used && campaign.shrine.x === x && campaign.shrine.y === y) {
            cls = "tile tile-shrine"; icon = "🪦"; code = "🪦";
          } else if (campaign.altar && campaign.altar.x === x && campaign.altar.y === y) {
            cls = "tile tile-altar"; icon = "🩸"; code = "🩸";
          } else if (chest) {
            cls = "tile tile-chest"; icon = "🎁"; code = "C";
          } else if (barrel) {
            cls = "tile tile-barrel"; icon = "🛢️"; code = "🛢";
          } else if (trap && (trap.revealed || blindSeer || trap.flashUntil > now)) {
            cls = (trap.revealed || blindSeer) ? "tile tile-trap-revealed" : "tile tile-trap-flash";
            icon = "⚠️"; code = "^";
          } else {
            const t = dungeon[y][x];
            if (t === "#") { cls = "tile tile-wall"; icon = "🧱"; code = ""; }
            else if (t === "L") { cls = "tile tile-door-locked"; icon = "🔒"; code = "L"; }
            else if (t === "B") { cls = "tile tile-boss"; icon = "👑"; code = "B"; }
            else if (t === "D") { cls = "tile tile-exit"; icon = "🚪"; code = "D"; }
            else { cls = "tile tile-floor"; icon = "·"; code = ""; }
          }
        } else if (blindSeer || isMem) {
          // Blind Seer sees chests/traps/levers/portals even through fog!
          const chest = blindSeer && campaign.chests.find(c => c.x === x && c.y === y);
          const trap = (blindSeer || isMem) && campaign.traps.find(t => t.x === x && t.y === y && (t.revealed || blindSeer));
          const isPortal = (blindSeer || isMem) && campaign.portal && campaign.portal[0] === x && campaign.portal[1] === y;
          const isLever = (blindSeer || isMem) && campaign.lever && campaign.lever.x === x && campaign.lever.y === y;
          const sealTile = (blindSeer || isMem) && campaign.sealLevers && campaign.sealLevers.find(sl => sl.x === x && sl.y === y);

          if (chest) { cls = "tile tile-chest"; icon = "🎁"; code = "C"; }
          else if (trap) { cls = "tile tile-trap-revealed"; icon = "⚠️"; code = "^"; }
          else if (isPortal) { cls = "tile tile-portal"; icon = "🌀"; code = "🌀"; }
          else if (isLever) { cls = campaign.lever.pulled ? "tile tile-lever-on" : "tile tile-lever"; icon = "⚙️"; code = "⚙"; }
          else if (sealTile) { cls = sealTile.pulled ? "tile tile-lever-on" : "tile tile-lever-seal"; icon = "🔮"; code = `S${sealTile.id}`; }
          else if (isMem) {
            const t = dungeon[y][x];
            if (t === "#") { cls = "tile tile-wall"; icon = "🧱"; code = ""; }
            else if (t === "L") { cls = "tile tile-door-locked"; icon = "🔒"; code = "L"; }
            else if (t === "D") { cls = "tile tile-exit"; icon = "🚪"; code = "D"; }
            else if (campaign.merchant && campaign.merchant[0] === x && campaign.merchant[1] === y) { cls = "tile tile-market"; icon = "⚖️"; code = "$"; }
            else { cls = "tile tile-mem"; icon = "·"; code = ""; }
          }
        }

        cells += `<div class="${cls}">${extra}<span class="tile-icon">${icon}</span>${code ? `<span class="tile-code">${code}</span>` : ""}</div>`;
      }
    }
    gridEl.innerHTML = cells;

    // Collapsible Legend
    if ($("btn-legend-toggle")) $("btn-legend-toggle").textContent = legendOpen ? tr("legendToggleHide") : tr("legendToggleShow");
    $("legend-grid").classList.toggle("hidden", !legendOpen);
    $("legend-grid").innerHTML = DATA.LEGEND_ITEMS.map(item => `
      <div class="legend-pill">
        <span class="legend-code" style="background:${item.bg}; color:${item.fg};">${item.code}</span>
        <span>${item.icon} ${item.label[lang]}</span>
      </div>
    `).join("");

    // Controls Labels
    $("ctrl-hint").textContent = tr("ctrlHint");
    $("btn-wait").textContent = tr("waitBtn");
    $("btn-heal").textContent = tr("healBtn");
    $("btn-ration").textContent = tr("rationBtn");
    $("btn-incense").textContent = tr("incenseBtn");
    $("btn-char").textContent = tr("charBtn");

    // Dynamic Explore Class Skill Button
    const skillBtn = $("btn-class-skill");
    if (campaign.class_id === "2") {
      const cd = campaign.cooldowns.r_smoke || 0;
      skillBtn.textContent = `💨 ${DATA.CLASS_SKILLS["2"][0].name[lang]}${cd > 0 ? ` (${cd})` : ""}`;
    } else if (campaign.class_id === "3") {
      const cd = campaign.cooldowns.a_incense || 0;
      skillBtn.textContent = `🕯️ ${DATA.CLASS_SKILLS["3"][1].name[lang]}${cd > 0 ? ` (${cd})` : ""}`;
    } else {
      skillBtn.textContent = tr("skillActiveBtn");
    }

    // Companion Party Panel
    const allies = player.companions || [];
    if ($("lbl-allies")) $("lbl-allies").textContent = tr("allyTitle");
    if ($("ally-count")) $("ally-count").textContent = allies.length;
    if ($("ally-section")) $("ally-section").classList.toggle("hidden", allies.length === 0);
    if ($("ally-bar")) {
      $("ally-bar").innerHTML = allies.map(a => `
        <div class="ally-card">
          <div class="ally-meta">
            <strong class="text-teal">${a.icon} ${a.name[lang]} <span class="mono">(ATK ${a.atk})</span></strong>
            <span class="text-muted" style="font-size:0.7rem;">${tr("allyUpkeepFmt", { g: a.upkeepGold, h: a.upkeepHunger })}</span>
          </div>
          <button class="danger btn-sm" onclick="window.AOA.abandonCompanion('${a.uid}')">${tr("allyAbandonBtn")}</button>
        </div>
      `).join("");
    }

    // Legendary Gear Bar
    $("lbl-gear").textContent = tr("gearTitle");
    $("gear-section").classList.toggle("hidden", player.gear.length === 0);
    $("gear-bar").innerHTML = player.gear.map(gId => {
      const g = DATA.LEGENDARY_GEAR[gId];
      if (!g) return "";
      if (g.type === "active") {
        const cd = campaign.cooldowns[gId] || 0;
        return `<button class="gold btn-sm" ${cd > 0 ? "disabled" : ""} onclick="window.AOA.useLegendaryActive('${gId}')">${g.icon} ${g.name[lang]}${cd > 0 ? ` (CD ${cd})` : ""}</button>`;
      }
      return `<span class="gear-chip">${g.icon} ${g.name[lang]}</span>`;
    }).join("");

    // Clickable Bag Items (with Mystery Vial identification state)
    $("lbl-bag").textContent = tr("bagTitle");
    $("bag-count").textContent = player.inventory.length;
    $("bag-limit").textContent = getBagLimit();
    $("bag-list").innerHTML = player.inventory.length
      ? player.inventory.map((id, idx) => {
          const isVial = DATA.MYSTERY_VIALS.some(v => v.id === id);
          let label = HELPERS.getItemName(id, lang);
          let extraCls = "";
          if (isVial) {
            extraCls = "bag-item-mystery";
            if (campaign.identifiedVials.includes(id)) {
              const eff = DATA.MYSTERY_EFFECTS[campaign.vialMap[id]];
              label = `🧪 ${eff.name[lang]}`;
            } else {
              label = `❓ ${label}`;
            }
          } else if (DATA.ITEMS[id]) {
            label = `${DATA.ITEMS[id].icon} ${label}`;
          }
          return `<span class="bag-item ${extraCls}" onclick="window.AOA.useBagItem(${idx})">${label}</span>`;
        }).join("")
      : `<span class="text-muted" style="font-size:0.8rem;">${tr("bagEmpty")}</span>`;

    // Logs
    $("lbl-log").textContent = tr("logTitle");
    $("log-box").innerHTML = logs.length
      ? logs.map(l => `<div class="log-item ${l.color}">${l.text}</div>`).join("")
      : `<div class="log-item text-muted">${tr("logReady")}</div>`;
  }

  /* ==============================
     KEYBOARD CONTROLS & PUBLIC API
     ============================== */
  window.addEventListener("keydown", e => {
    if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === "D") {
      e.preventDefault();
      openTesterModal();
      return;
    }
    if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
    const k = e.key.toUpperCase();
    if (k === "L") return window.AOA.toggleLang();
    if (!gameState) return;
    if (k === "K" && !activeCombat) {
      if (activeModal && activeModal.type === "build") closeModal();
      else if (!activeModal) openBuildModal("attrs", false);
      return;
    }
    if (activeModal) {
      if (e.key === "Escape" && (!incantState || incantState.mode !== "typing")) {
        e.preventDefault();
        const bd = document.getElementById("modal-backdrop");
        handleBackdropClick({ target: bd, currentTarget: bd });
        return;
      }
      if (activeModal.type === "battleSummary" && (e.key === "Enter" || e.code === "Space")) {
        e.preventDefault();
        closeModal();
      }
      return;
    }
    if (k === "W" || e.key === "ArrowUp") { e.preventDefault(); handleMove(0, -1); }
    else if (k === "S" || e.key === "ArrowDown") { e.preventDefault(); handleMove(0, 1); }
    else if (k === "A" || e.key === "ArrowLeft") { e.preventDefault(); handleMove(-1, 0); }
    else if (k === "D" || e.key === "ArrowRight") { e.preventDefault(); handleMove(1, 0); }
    else if (e.code === "Space") { e.preventDefault(); handleWait(); }
    else if (k === "H") useHealAction();
    else if (k === "R") useRationAction();
    else if (k === "C") useIncenseAction();
  });


  /* ==============================
     CANVA EMBED / AUTO-DEMO SHOWCASE ENGINE (?autodemo=full|ecology|combat|meta|puzzle)
     ============================== */
  function updateAutoDemoBar(stepTag, captionEN, captionZH) {
    const bar = document.getElementById("autodemo-bar");
    if (!bar) return;
    if (!autoDemoActive) {
      bar.classList.add("hidden");
      return;
    }
    const cap = lang === "ZH" ? captionZH : captionEN;
    const stopLbl = lang === "ZH" ? "🖐️ 接管手動操作" : "🖐️ Take Control";
    bar.innerHTML = `
      <span class="autodemo-dot"></span>
      <span class="autodemo-step mono">${stepTag}</span>
      <span class="autodemo-caption">${cap}</span>
      <button class="gold" onclick="window.AOA.stopAutoDemo()">${stopLbl}</button>
    `;
    bar.classList.remove("hidden");
  }

  function autoSleep(ms, runId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!autoDemoActive || runId !== autoDemoRunId) reject(new Error("AUTODEMO_STOP"));
        else resolve();
      }, ms);
    });
  }

  function stopAutoDemo(silent = false) {
    autoDemoActive = false;
    autoDemoRunId += 1;
    const bar = document.getElementById("autodemo-bar");
    if (bar) bar.classList.add("hidden");
    if (!silent) {
      showToast(lang === "ZH" ? "🖐️ 已切換為手動操作模式！" : "🖐️ Switched to Manual Control!", "toast-lore");
    }
  }

  function demoPrepareFloor(targetFloor, revealAll = true) {
    clearIncantTimer();
    incantState = null;
    activeCombat = null;
    closeModal();
    startExpedition("1");
    gameState.campaign.is_debug = true;
    gameState.campaign.commander_name = lang === "ZH" ? "展示指揮官" : "Demo Commander";
    gameState.player.hp = gameState.player.max_hp;
    gameState.player.atk = Math.max(gameState.player.atk, 18 + targetFloor * 2);
    gameState.player.gold = 320;
    if (targetFloor > 1) {
      const diffCfg = getDiffCfg(gameState.campaign);
      gameState.campaign.floor = targetFloor;
      const { size, grid, entities } = generateFloor(targetFloor, diffCfg);
      gameState.campaign.mapSize = size;
      gameState.dungeon = grid;
      Object.assign(gameState.campaign, entities);
      gameState.player.x = 1;
      gameState.player.y = 1;
    }
    if (revealAll) {
      const s = gameState.campaign.mapSize;
      const all = [];
      for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) all.push(`${x},${y}`);
      gameState.campaign.explored = all;
      gameState.campaign.traps.forEach(t => { t.revealed = true; });
    }
    renderAll();
  }

  async function runDemoEcology(runId, tag) {
    updateAutoDemoBar(tag, "Dynamic Dungeon, FOE Patrol & Powder Barrels", "動態迷宮、FOE 紅光巡邏與火藥桶爆破");
    demoPrepareFloor(2, true);
    const { player, campaign, dungeon } = gameState;

    // Position player near center-left open floor & place a barrel + 2 rival roamers nearby
    const px = 2, py = 2;
    dungeon[py][px] = ".";
    dungeon[py][px + 1] = ".";
    dungeon[py][px + 2] = ".";
    dungeon[py + 1][px + 1] = ".";
    player.x = px;
    player.y = py;
    campaign.barrels = [{ x: px + 1, y: py }];
    campaign.roamers.unshift(
      {
        uid: "demo_gob", monsterId: "goblin_raider", faction: "goblin",
        x: px + 2, y: py, hp: 32, maxHp: 32, atk: 8, armor: 0, stressAtk: 2, gold: 15, lastDx: 1, lastDy: 0
      },
      {
        uid: "demo_und", monsterId: "skeleton_knight", faction: "undead",
        x: px + 1, y: py + 1, hp: 36, maxHp: 36, atk: 9, armor: 2, stressAtk: 3, gold: 18, lastDx: 0, lastDy: 1
      }
    );
    renderAll();
    await autoSleep(1300, runId);

    // Step/wait 3 times so audience sees FOE marching with directional arrow + faction clash!
    for (let i = 0; i < 3; i++) {
      if (activeCombat || activeModal) break;
      handleWait();
      await autoSleep(850, runId);
    }

    // Re-anchor barrel next to player & detonate it for dramatic AoE blast
    if (!activeCombat && !activeModal) {
      updateAutoDemoBar(tag, "Detonating Powder Barrel (2-Tile AoE Blast!)", "引爆易燃火藥桶：範圍重創周圍魔物！");
      campaign.barrels = [{ x: player.x + 1, y: player.y }];
      if (campaign.roamers.length) {
        campaign.roamers[0].x = Math.min(campaign.mapSize - 2, player.x + 2);
        campaign.roamers[0].y = player.y;
      }
      renderAll();
      await autoSleep(900, runId);
      handleMove(1, 0);
      await autoSleep(1700, runId);
    }
  }

  async function runDemoCombat(runId, tag) {
    updateAutoDemoBar(tag, "Ambush Crit & Typing Incantation (IGNIS)", "背刺伏擊 ＋ 限時打字詠唱古咒（IGNIS）");
    demoPrepareFloor(2, true);
    const mob1 = {
      uid: "demo_cb_1", monsterId: "goblin_raider", faction: "goblin",
      x: 2, y: 1, hp: 75, maxHp: 75, atk: 7, armor: 2, stressAtk: 2, gold: 20, lastDx: 1, lastDy: 0
    };
    gameState.campaign.roamers.push(mob1);
    startCombat("roamer", mob1, true);
    await autoSleep(1200, runId);

    openIncantPicker();
    await autoSleep(1000, runId);

    beginIncant("tier1", "ignis");
    await autoSleep(500, runId);

    // Type I -> G -> N -> I -> S visibly character by character
    const word = "IGNIS";
    let typed = "";
    for (const ch of word) {
      if (!activeCombat || !incantState || incantState.mode !== "typing") break;
      typed += ch;
      evaluateIncantTyped(typed);
      await autoSleep(260, runId);
    }
    await autoSleep(1600, runId);
    if (activeModal && activeModal.type === "battleSummary") {
      closeModal();
      renderAll();
      await autoSleep(600, runId);
    }

    // Second fight: intentional typo -> Woolly Polymorph (Sheep!)
    updateAutoDemoBar(tag, "Intentional Typo -> Chaotic Sheep Backfire!", "故意打錯字 ➜ 觸發搞笑反噬【咩咩變羊術】！");
    const mob2 = {
      uid: "demo_cb_2", monsterId: "skeleton_knight", faction: "undead",
      x: 2, y: 2, hp: 90, maxHp: 90, atk: 6, armor: 2, stressAtk: 2, gold: 22, lastDx: 1, lastDy: 0
    };
    gameState.campaign.roamers.push(mob2);
    startCombat("roamer", mob2, false);
    await autoSleep(900, runId);

    openIncantPicker();
    await autoSleep(700, runId);
    gameState.campaign.cooldowns.incant_ignis = 0;
    beginIncant("tier1", "ignis");
    await autoSleep(450, runId);

    evaluateIncantTyped("I");
    await autoSleep(280, runId);
    evaluateIncantTyped("IG");
    await autoSleep(320, runId);

    // Trigger deterministic sheep backfire on typo 'X'
    const inp = document.getElementById("incant-input");
    if (inp) { inp.value = "IGX"; inp.classList.add("input-err"); }
    const promptEl = document.getElementById("incant-prompt");
    if (promptEl && incantState && incantState.spell) {
      promptEl.innerHTML = buildIncantPromptHtml(incantState.spell.phrase, "IGX");
    }
    await autoSleep(380, runId);
    triggerIncantBackfire("typo", "sheep");
    await autoSleep(1700, runId);

    if (activeCombat && activeCombat.sheepTurns > 0) {
      combatSheepBaa();
      await autoSleep(1400, runId);
    }
    activeCombat = null;
    closeModal();
    renderAll();
  }

  async function runDemoMeta(runId, tag) {
    updateAutoDemoBar(tag, "Floor 8 Meta Curse: Boss Devours Map & HP UI!", "第 8 層異化詛咒：怪物直接吞噬小地圖與血條！");
    demoPrepareFloor(8, true);
    const { campaign } = gameState;
    const bossRef = { hp: 120, maxHp: 120, atk: 12, armor: 2, floor: 8, uid: "demo_boss_8" };
    startCombat("boss", bossRef, false);
    await autoSleep(950, runId);

    // Trigger Meta UI Devour on both Map & HP Bar
    campaign.uiDevoured = { map: true, hp: true, devouredBy: "demo_boss_8" };
    const eName = getCombatEnemyName(activeCombat);
    const msg1 = tr("devourMapTrigger", { enemy: eName });
    const msg2 = tr("devourHpTrigger", { enemy: eName });
    activeCombat.battleLogs.unshift({ text: msg1, cls: "log-red" });
    activeCombat.battleLogs.unshift({ text: msg2, cls: "log-red" });
    addLog(msg1, "log-red");
    showToast(msg1, "toast-warn");
    renderCombatModal(true);
    renderAll();
    await autoSleep(1900, runId);

    // Briefly close modal so the audience clearly sees the full glitched static minimap & ???/??? HUD!
    const savedCb = activeCombat;
    activeCombat = null;
    closeModal();
    renderAll();
    updateAutoDemoBar(tag, "Glitched Static Map & Blind ???/??? Health!", "小地圖化為亂碼雪花、血條變成 ???/???！");
    await autoSleep(2100, runId);

    // Re-enter combat and slay the boss to reclaim the UI!
    activeCombat = savedCb;
    activeModal = { type: "combat", data: {} };
    activeCombat.enemyHp = 1;
    renderCombatModal(false);
    await autoSleep(700, runId);
    combatAttack();
    updateAutoDemoBar(tag, "Warden Slain -> Stolen UI Restored!", "擊殺強敵 ➜ 被吞噬的遊戲介面完整吐還！");
    await autoSleep(2000, runId);
    closeModal();
    renderAll();
  }

  async function runDemoPuzzle(runId, tag) {
    updateAutoDemoBar(tag, "3×3 Lights-Out Stele Puzzle (Auto-Solving...)", "古代符文石碑：3×3 熄燈矩陣謎題實機推演");
    demoPrepareFloor(3, true);
    const { campaign } = gameState;
    if (!campaign.puzzleStele) {
      const initBoard = generateSolvableLightsBoard(3);
      campaign.puzzleStele = { x: 2, y: 2, solved: false, initialBoard: [...initBoard], board: [...initBoard], moves: 0 };
    }
    openStelePuzzleModal();
    await autoSleep(1000, runId);

    // Solve the Lights-Out puzzle step-by-step using the optimal solver!
    let guard = 0;
    while (campaign.puzzleStele && !campaign.puzzleStele.solved && guard < 12) {
      guard++;
      const nextIdx = solveLightsOutNextMove(campaign.puzzleStele.board);
      openStelePuzzleModal(tr("steleHintMsg", { r: Math.floor(nextIdx / 3) + 1, c: (nextIdx % 3) + 1 }), nextIdx);
      await autoSleep(500, runId);
      toggleSteleCell(nextIdx);
      await autoSleep(550, runId);
    }
    await autoSleep(1300, runId);

    // Easter Egg: Tester's Monument -> Win Debugger's Rubber Duck #404!
    updateAutoDemoBar(tag, "Hidden Easter Egg: Tester's Monument & Rubber Duck #404!", "隱藏彩蛋：測試者紀念碑猜拳 ➜ 除錯黃色小鴨・404號！");
    campaign.monument = { x: gameState.player.x, y: gameState.player.y, used: false };
    openMonumentModal();
    await autoSleep(1400, runId);

    equipLegendaryGear("rubber_duck");
    const winMsg = tr("tmWinRelic", { p: tr("tmRock"), m: tr("tmScissors"), gear: HELPERS.getItemName("rubber_duck", lang) });
    openMonumentModal(winMsg, true);
    renderAll();
    await autoSleep(2100, runId);

    closeModal();
    renderAll();
    await autoSleep(500, runId);
    useLegendaryActive("rubber_duck");
    await autoSleep(1600, runId);
  }

  async function startAutoDemo(mode = "full") {
    const cleanMode = (mode || "full").toLowerCase();
    autoDemoActive = true;
    autoDemoMode = cleanMode;
    autoDemoRunId += 1;
    const myRunId = autoDemoRunId;
    soundEnabled = false; // Keep silent for embedded Canva slides

    try {
      while (autoDemoActive && myRunId === autoDemoRunId) {
        if (cleanMode === "ecology") {
          await runDemoEcology(myRunId, "DEMO • ECOLOGY");
        } else if (cleanMode === "combat") {
          await runDemoCombat(myRunId, "DEMO • COMBAT");
        } else if (cleanMode === "meta") {
          await runDemoMeta(myRunId, "DEMO • META UI");
        } else if (cleanMode === "puzzle") {
          await runDemoPuzzle(myRunId, "DEMO • PUZZLE & EGG");
        } else {
          // Full continuous showcase loop (?autodemo=full or ?autodemo=1)
          await runDemoEcology(myRunId, "AUTO-DEMO [1/4]");
          await runDemoCombat(myRunId, "AUTO-DEMO [2/4]");
          await runDemoMeta(myRunId, "AUTO-DEMO [3/4]");
          await runDemoPuzzle(myRunId, "AUTO-DEMO [4/4]");
        }
        await autoSleep(900, myRunId);
      }
    } catch (err) {
      if (!err || err.message !== "AUTODEMO_STOP") {
        console.warn("Auto-demo paused:", err);
      }
    }
  }

  window.AOA = {
    toggleLang() {
      lang = lang === "EN" ? "ZH" : "EN";
      if (gameState) gameState.campaign.lang = lang;
      saveMeta();
      renderAll();
      rerenderActiveModal();
    },
    toggleSound() {
      soundEnabled = !soundEnabled;
      renderAll();
      if (soundEnabled) SFX.step();
    },
    toggleGuide() {
      guideOpen = !guideOpen;
      SFX.step();
      renderAll();
    },
    toggleLegend() {
      legendOpen = !legendOpen;
      SFX.step();
      renderAll();
    },
    selectDifficulty(k) {
      SFX.step();
      selectedDiff = k;
      renderAll();
    },
    startExpedition,
    saveRun,
    resumeRun,
    returnToMenu,
    handleMove,
    handleWait,
    useHealAction,
    useRationAction,
    useIncenseAction,
    useBagItem,
    useExploreClassSkill,
    useLegendaryActive,
    combatAttack,
    combatHeal,
    combatEscape,
    combatSheepBaa,
    openIncantPicker,
    beginIncant,
    cancelIncant,
    openMarketModal,
    buySupply,
    buyRelic,
    appraiseVials,
    gambleDice,
    confirmExtract,
    resolveShrine,
    signPact,
    openBuildModal,
    allocAttr,
    upgradeSkill,
    equipTitle,
    openCampModal,
    campFireRest,
    advanceNextFloor,
    resolveDilemma,
    showEndingScreen,
    enterEndlessAbyss,
    finishAndReturnTitle,
    openHubModal,
    openVaultModal,
    withdrawVaultGold,
    withdrawVaultGear,
    openArchiveModal,
    openNemesisModal,
    openAchievementsModal,
    openCodexModal,
    pickCipherRune,
    clearCipherGuess,
    submitCipherGuess,
    buyVaultHint,
    buyVaultBackdoor,
    toggleSteleCell,
    resetSteleBoard,
    buySteleHint,
    buySteleBackdoor,
    recruitStray,
    refuseStray,
    abandonCompanion,
    setCommanderNameInput,
    openLeaderboardModal,
    copyLeaderboardEntry,
    deleteLeaderboardEntry,
    handleTitleSecretTap,
    openTesterModal,
    submitTesterPasscode,
    toggleTesterMode,
    testerHealFull,
    testerGiveResources,
    testerRevealMap,
    testerGiveRelic,
    testerSpawnAlly,
    testerJumpFloor,
    testerClearLeaderboard,
    testerSpawnMonument,
    testerHideChannel,
    buyBagExpansion,
    saveLatestEpitaph,
    openMonumentModal,
    playMonumentRps,
    openWelcomeModal,
    setHideWelcome,
    handleBackdropClick,
    startAutoDemo,
    stopAutoDemo,
    closeModal,
    init() {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get("lang") || "").toUpperCase();
      if (qLang === "EN" || qLang === "ZH") {
        lang = qLang;
      }
      const demoParam = params.get("autodemo");
      renderAll();
      if (demoParam) {
        startAutoDemo(demoParam === "1" || demoParam === "true" ? "full" : demoParam);
      } else if (!meta.hideWelcome) {
        openWelcomeModal();
      }
    }
  };

  function bindMobileTouchGrid() {
    const gridEl = document.getElementById("dungeon-grid");
    if (!gridEl || gridEl.dataset.touchBound) return;
    gridEl.dataset.touchBound = "1";

    let touchStartX = 0, touchStartY = 0, touchMoved = false;

    gridEl.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchMoved = false;
    }, { passive: true });

    gridEl.addEventListener("touchmove", e => {
      if (e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      if (Math.abs(dx) > 18 || Math.abs(dy) > 18) touchMoved = true;
    }, { passive: true });

    gridEl.addEventListener("touchend", e => {
      if (!touchMoved || !gameState || activeCombat || activeModal) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 28) return;
      if (Math.abs(dx) > Math.abs(dy)) handleMove(dx > 0 ? 1 : -1, 0);
      else handleMove(0, dy > 0 ? 1 : -1);
    }, { passive: true });

    gridEl.addEventListener("click", e => {
      if (!gameState || activeCombat || activeModal) return;
      const tileEl = e.target.closest(".tile");
      if (!tileEl) return;
      const allTiles = Array.from(gridEl.children);
      const idx = allTiles.indexOf(tileEl);
      if (idx < 0) return;
      const size = gameState.campaign.mapSize;
      const tx = idx % size;
      const ty = Math.floor(idx / size);
      const px = gameState.player.x;
      const py = gameState.player.y;
      if (tx === px && ty === py) {
        handleWait();
        return;
      }
      const dx = tx - px;
      const dy = ty - py;
      if (Math.abs(dx) + Math.abs(dy) === 1) {
        handleMove(dx, dy);
      } else if (Math.abs(dx) > Math.abs(dy)) {
        handleMove(dx > 0 ? 1 : -1, 0);
      } else {
        handleMove(0, dy > 0 ? 1 : -1);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindMobileTouchGrid();
    window.AOA.init();
  });
})();
