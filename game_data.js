/* ==========================================================================
   Ashes of Aurelia — Complete Bilingual Data Layer (game_data.js)
   ========================================================================== */

window.GAME_DATA = {
  "CONFIG": {
    "SAVE_KEY": "ashes_of_aurelia_run_v4",
    "META_KEY": "ashes_of_aurelia_meta_v4",
    "MAIN_FLOORS": 12,
    "BAG_LIMIT": 16,
    "STRESS_MAX": 100
  },
  "DIFFICULTIES": {
    "1": {
      "id": "HARDCORE",
      "name": {
        "EN": "Hardcore",
        "ZH": "困難模式"
      },
      "stat_mult": 1.0,
      "shop_quota": 2,
      "hunter_frenzy_floor": 5,
      "miasma_floor": 6,
      "trap_base": 10,
      "trap_scale": 3,
      "trap_hunger": 10,
      "escape_normal": 0.7,
      "escape_hunter": 0.58,
      "stress_mult": 1.0,
      "desc": {
        "EN": "12-floor campaign + Endless Abyss. Tougher high-floor enemies with armor & combat intents, Rune Cipher vaults, rare Relics, and 1 free Ration per floor.",
        "ZH": "十二層主線與無盡深淵。高層魔物具備厚血護甲與意圖預告、密室設有符文密碼鎖、神裝極為稀有；每進入新層自動配發 1 份乾糧。"
      }
    },
    "2": {
      "id": "NIGHTMARE",
      "name": {
        "EN": "Nightmare",
        "ZH": "惡夢模式"
      },
      "stat_mult": 1.3,
      "shop_quota": 1,
      "hunter_frenzy_floor": 3,
      "miasma_floor": 4,
      "trap_base": 14,
      "trap_scale": 4,
      "trap_hunger": 14,
      "escape_normal": 0.52,
      "escape_hunter": 0.45,
      "stress_mult": 1.3,
      "desc": {
        "EN": "1.30× enemy strength, heavier armor, faster stress buildup, 1 shop buy per floor, Floor 3 Stalker bloodlust & Floor 4 Miasma.",
        "ZH": "敵人血攻 1.30 倍且護甲更厚、理智壓力累積加快、每層限購 1 件補給、第 3 層獵手狂熱、第 4 層深淵瘴氣。"
      }
    }
  },
  "REGIONS": [
    {
      "id": "border",
      "min": 1,
      "max": 3,
      "name": {
        "EN": "Border Garrison",
        "ZH": "邊境戍衛區"
      }
    },
    {
      "id": "foundry",
      "min": 4,
      "max": 6,
      "name": {
        "EN": "Ashen Industrial Belt",
        "ZH": "灰燼工業帶"
      }
    },
    {
      "id": "sanctum",
      "min": 7,
      "max": 9,
      "name": {
        "EN": "Forbidden Sanctum",
        "ZH": "禁忌聖域"
      }
    },
    {
      "id": "throne",
      "min": 10,
      "max": 12,
      "name": {
        "EN": "Throne & Rift Core",
        "ZH": "王座與裂隙核心"
      }
    },
    {
      "id": "endless",
      "min": 13,
      "max": 999,
      "name": {
        "EN": "Endless Abyss",
        "ZH": "無盡深淵"
      }
    }
  ],
  "STRONGHOLDS": {
    "1": {
      "EN": "Outpost Watchtower",
      "ZH": "前哨哨站"
    },
    "2": {
      "EN": "Ironvein Barracks",
      "ZH": "鐵脈兵營"
    },
    "3": {
      "EN": "Sunken Aqueduct",
      "ZH": "沉沒水道"
    },
    "4": {
      "EN": "Ashen Foundry",
      "ZH": "灰燼鑄造廠"
    },
    "5": {
      "EN": "Whispering Crypt",
      "ZH": "低語地穴"
    },
    "6": {
      "EN": "Obsidian Bastion",
      "ZH": "黑曜堡壘"
    },
    "7": {
      "EN": "Crimson Armory",
      "ZH": "猩紅軍械庫"
    },
    "8": {
      "EN": "Blighted Sanctum",
      "ZH": "枯萎聖所"
    },
    "9": {
      "EN": "Abyssal Gatehouse",
      "ZH": "深淵門樓"
    },
    "10": {
      "EN": "Silver Inquisition Hall",
      "ZH": "白銀審判庭"
    },
    "11": {
      "EN": "Praetorian Cloister",
      "ZH": "禁衛迴廊"
    },
    "12": {
      "EN": "Throne of the Rift",
      "ZH": "裂隙王座"
    }
  },
  "BOSS_NAMES": {
    "1": {
      "EN": "Watchtower Captain",
      "ZH": "哨站鐵甲隊長"
    },
    "2": {
      "EN": "Ironvein Forge-Chief",
      "ZH": "鐵脈鍛造長"
    },
    "3": {
      "EN": "Sluicebone Keeper",
      "ZH": "水道骸骨守門人"
    },
    "4": {
      "EN": "Cinder-Kiln Overseer",
      "ZH": "灰爐監工長"
    },
    "5": {
      "EN": "Cantor of Whispers",
      "ZH": "低語詠嘆者"
    },
    "6": {
      "EN": "Obsidian Bulwark",
      "ZH": "黑曜重盾領主"
    },
    "7": {
      "EN": "Crimson Quartermaster",
      "ZH": "猩紅軍械總管"
    },
    "8": {
      "EN": "Blighted Prelate",
      "ZH": "枯萎大祭司"
    },
    "9": {
      "EN": "Gatewarden of Chains",
      "ZH": "鎖鏈門樓守衛"
    },
    "10": {
      "EN": "High Inquisitor Valen",
      "ZH": "白銀大審判官・瓦倫"
    },
    "11": {
      "EN": "First Praetorian Shade",
      "ZH": "初代禁衛殘影"
    },
    "12": {
      "EN": "Sovereign of the Living Seal",
      "ZH": "活體封印之王"
    }
  },
  "CLASSES": {
    "1": {
      "id": "vanguard",
      "name": {
        "EN": "Vanguard",
        "ZH": "鐵衛騎士"
      },
      "hp": 135,
      "atk": 13,
      "str": 8,
      "agi": 4,
      "int": 4,
      "gold": 65,
      "hunger": 105,
      "vision": 2,
      "passive": {
        "EN": "Iron Will: Mend 10 HP after every victorious battle.",
        "ZH": "鋼鐵意志：每場戰鬥勝利後回復 10 點生命。"
      },
      "items": [
        "Health Potion",
        "Health Potion",
        "Ration",
        "Decoy Stone"
      ]
    },
    "2": {
      "id": "ranger",
      "name": {
        "EN": "Shadow Ranger",
        "ZH": "暗影遊俠"
      },
      "hp": 100,
      "atk": 17,
      "str": 5,
      "agi": 9,
      "int": 4,
      "gold": 65,
      "hunger": 120,
      "vision": 3,
      "passive": {
        "EN": "Pathfinder: Half hunger drain per step, +1 Vision, and keen trap sense.",
        "ZH": "荒野求生：每步飽食消耗減半、視野 +1 格，對隱形陷阱有更長警覺。"
      },
      "items": [
        "Health Potion",
        "Ration",
        "Ration",
        "Decoy Stone"
      ]
    },
    "3": {
      "id": "alchemist",
      "name": {
        "EN": "Alchemist",
        "ZH": "煉金學者"
      },
      "hp": 105,
      "atk": 14,
      "str": 4,
      "agi": 5,
      "int": 9,
      "gold": 115,
      "hunger": 100,
      "vision": 2,
      "passive": {
        "EN": "Equivalent Exchange: +40% Potion & Incense potency and 20% off all merchants.",
        "ZH": "等價交換：藥水與安神香效果 +40%，所有商販全面八折。"
      },
      "items": [
        "Greater Potion",
        "Calming Incense",
        "Ration",
        "Flare Scroll"
      ]
    }
  },
  "CLASS_SKILLS": {
    "1": [
      {
        "id": "v_shield",
        "type": "active",
        "maxLv": 4,
        "cd": 3,
        "inCombat": true,
        "name": {
          "EN": "Shield Wall",
          "ZH": "誓約盾牆"
        },
        "desc": {
          "EN": "Active (Combat): Brace 2 turns, cutting damage by 40%/50%/60%/70% & reflecting 20%/30%/40%/50%.",
          "ZH": "主動（戰鬥）：架盾 2 回合，減免 40%/50%/60%/70% 傷害並反彈 20%/30%/40%/50% 傷害。"
        }
      },
      {
        "id": "v_oath",
        "type": "active",
        "maxLv": 4,
        "cd": 2,
        "inCombat": true,
        "name": {
          "EN": "Oathbreaker Cleave",
          "ZH": "破誓重斬"
        },
        "desc": {
          "EN": "Active (Combat): Heavy STR blow (1.25×/1.45×/1.65×/1.85× ATK); +30% extra damage below 50% HP.",
          "ZH": "主動（戰鬥）：力量重擊（1.25/1.45/1.65/1.85 倍傷害），生命低於一半時再增傷 30%。"
        }
      },
      {
        "id": "v_fortitude",
        "type": "passive",
        "maxLv": 4,
        "name": {
          "EN": "Bastion Plate",
          "ZH": "要塞重鎧"
        },
        "desc": {
          "EN": "Passive: +15 Max HP & -10% trap damage per level (up to +60 HP, -40% trap dmg).",
          "ZH": "被動：每級最大生命 +15、陷阱傷害減免 10%（滿級 +60 生命、減免 40% 陷阱傷）。"
        }
      },
      {
        "id": "v_resolve",
        "type": "passive",
        "maxLv": 4,
        "name": {
          "EN": "Unbroken Vow",
          "ZH": "不屈誓言"
        },
        "desc": {
          "EN": "Passive: -3/-5/-7/-10 Stress on kill; Lv3/Lv4 also restore +6/+12 HP on kill.",
          "ZH": "被動：擊殺降壓 3/5/7/10 點；Lv3/Lv4 額外回血 6/12 點。"
        }
      }
    ],
    "2": [
      {
        "id": "r_smoke",
        "type": "active",
        "maxLv": 4,
        "cd": 4,
        "inCombat": false,
        "name": {
          "EN": "Smoke Veil",
          "ZH": "煙霧遁形"
        },
        "desc": {
          "EN": "Active (Explore): Stealth 1/2/2/3 turns (CD 5/4/4/3), breaking pursuit & guaranteeing Ambush.",
          "ZH": "主動（探索）：潛行 1/2/2/3 回合（冷卻 5/4/4/3），甩開追兵並必定觸發背刺伏擊。"
        }
      },
      {
        "id": "r_snipe",
        "type": "active",
        "maxLv": 4,
        "cd": 3,
        "inCombat": true,
        "name": {
          "EN": "Piercing Shot",
          "ZH": "穿甲狙擊"
        },
        "desc": {
          "EN": "Active (Combat): Armor-piercing shot (1.20×/1.35×/1.50×/1.65× ATK, AGI-scaled) with +20% Crit chance.",
          "ZH": "主動（戰鬥）：無視護甲狙擊（1.20/1.35/1.50/1.65 倍傷害，受敏捷加成），暴擊率額外 +20%。"
        }
      },
      {
        "id": "r_keen",
        "type": "passive",
        "maxLv": 4,
        "name": {
          "EN": "Trap Intuition",
          "ZH": "險境直覺"
        },
        "desc": {
          "EN": "Passive: +5%/+10%/+14%/+18% Dodge; Lv2+ longer trap flash; Lv4 +1 Vision.",
          "ZH": "被動：閃避 +5%/10%/14%/18%；Lv2 起延長陷阱閃現；Lv4 視野 +1 格。"
        }
      },
      {
        "id": "r_scav",
        "type": "passive",
        "maxLv": 4,
        "name": {
          "EN": "Shadow Plunder",
          "ZH": "暗影掠奪"
        },
        "desc": {
          "EN": "Passive: +8/+14/+20/+26 Gold/kill & +10%/+20%/+30%/+40% Ambush damage.",
          "ZH": "被動：擊殺 +8/14/20/26 金幣，伏擊傷害額外 +10%/20%/30%/40%。"
        }
      }
    ],
    "3": [
      {
        "id": "a_acid",
        "type": "active",
        "maxLv": 4,
        "cd": 2,
        "inCombat": true,
        "name": {
          "EN": "Corrosive Flask",
          "ZH": "腐蝕酸瓶"
        },
        "desc": {
          "EN": "Active (Combat): Piercing acid (1.15×/1.35×/1.55×/1.75×, INT-scaled) & weakens foe ATK by 15%/22%/29%/35%.",
          "ZH": "主動（戰鬥）：破甲酸液（1.15/1.35/1.55/1.75 倍，受智力加成），並削弱敵人攻擊 15%/22%/29%/35%。"
        }
      },
      {
        "id": "a_incense",
        "type": "active",
        "maxLv": 4,
        "cd": 4,
        "inCombat": false,
        "name": {
          "EN": "Tranquil Censer",
          "ZH": "安神煉香"
        },
        "desc": {
          "EN": "Active (Explore): Soothe 20/30/40/50 Stress (+INT) and clear Affliction below 70 Stress.",
          "ZH": "主動（探索）：降低 20/30/40/50 點壓力（受智力加成），壓力低於 70 即解除崩潰。"
        }
      },
      {
        "id": "a_transmute",
        "type": "passive",
        "maxLv": 4,
        "name": {
          "EN": "Golden Alembic",
          "ZH": "點金蒸餾器"
        },
        "desc": {
          "EN": "Passive: Lv1 Auto-appraise vials | Lv2 +1 Shop Quota | Lv3 +20% Potion heal | Lv4 1.6× Tribute.",
          "ZH": "被動：Lv1 自動鑑定藥瓶｜Lv2 限購 +1｜Lv3 藥水補血 +20%｜Lv4 堡壘稅收 1.6 倍。"
        }
      },
      {
        "id": "a_ward",
        "type": "passive",
        "maxLv": 4,
        "name": {
          "EN": "Hermetic Ward",
          "ZH": "秘術護幕"
        },
        "desc": {
          "EN": "Passive: -12%/-22%/-32%/-40% Stress taken; Lv3/Lv4 also grant +10/+20 Max HP.",
          "ZH": "被動：理智壓力減免 12%/22%/32%/40%；Lv3/Lv4 額外最大生命 +10/+20。"
        }
      }
    ]
  },
  "ITEMS": {
    "Health Potion": {
      "name": {
        "EN": "Health Potion",
        "ZH": "治療藥水"
      },
      "price": 24,
      "icon": "🧪",
      "desc": {
        "EN": "Restores 35 HP (+INT bonus).",
        "ZH": "回復 35 點生命（受智力加成）。"
      }
    },
    "Greater Potion": {
      "name": {
        "EN": "Greater Potion",
        "ZH": "特效藥水"
      },
      "price": 46,
      "icon": "⚗️",
      "desc": {
        "EN": "Restores 70 HP (+INT bonus).",
        "ZH": "回復 70 點生命（受智力加成）。"
      }
    },
    "Ration": {
      "name": {
        "EN": "Travel Ration",
        "ZH": "旅行乾糧"
      },
      "price": 15,
      "icon": "🍖",
      "desc": {
        "EN": "Restores 45 Hunger.",
        "ZH": "回復 45 點飽食度。"
      }
    },
    "Calming Incense": {
      "name": {
        "EN": "Calming Incense",
        "ZH": "安神薰香"
      },
      "price": 28,
      "icon": "🕯️",
      "desc": {
        "EN": "Reduces 32 Stress (+INT) and helps cure Affliction.",
        "ZH": "降低 32 點壓力（受智力加成），可協助解除崩潰。"
      }
    },
    "Power Tonic": {
      "name": {
        "EN": "Power Tonic",
        "ZH": "力量藥劑"
      },
      "price": 48,
      "icon": "⚡",
      "desc": {
        "EN": "Permanently increases ATK by +4.",
        "ZH": "永久提升 4 點基礎攻擊力。"
      }
    },
    "Decoy Stone": {
      "name": {
        "EN": "Noise Decoy Stone",
        "ZH": "噪音誘餌石"
      },
      "price": 22,
      "icon": "🪨",
      "desc": {
        "EN": "Drops a ringing stone at your feet, luring nearby foes together to provoke faction infighting.",
        "ZH": "在腳下放置鳴響誘餌，吸引周圍魔物聚集並引發不同派系互相廝殺。"
      }
    },
    "Flare Scroll": {
      "name": {
        "EN": "Flare Scroll",
        "ZH": "照明捲軸"
      },
      "price": 32,
      "icon": "📜",
      "desc": {
        "EN": "Illuminates the entire floor map and permanently exposes hidden traps.",
        "ZH": "照亮整層地牢格局，並永久揭露本層所有隱形陷阱。"
      }
    },
    "Blink Scroll": {
      "name": {
        "EN": "Blink Scroll",
        "ZH": "折躍捲軸"
      },
      "price": 38,
      "icon": "🌀",
      "desc": {
        "EN": "Instantly blinks you to a distant safe corridor—ideal for escaping an Executioner.",
        "ZH": "瞬間傳送至遠處安全走廊，適合在被處刑者堵死時脫困。"
      }
    }
  },
  "MYSTERY_VIALS": [
    {
      "id": "crimson_vial",
      "name": {
        "EN": "Bubbling Crimson Vial",
        "ZH": "沸騰的緋紅藥瓶"
      }
    },
    {
      "id": "violet_vial",
      "name": {
        "EN": "Murky Violet Vial",
        "ZH": "渾濁的紫光藥瓶"
      }
    },
    {
      "id": "silver_vial",
      "name": {
        "EN": "Frost-Silver Vial",
        "ZH": "寒霜銀輝藥瓶"
      }
    },
    {
      "id": "amber_vial",
      "name": {
        "EN": "Glowing Amber Vial",
        "ZH": "微光琥珀藥瓶"
      }
    }
  ],
  "MYSTERY_EFFECTS": {
    "miracle_heal": {
      "name": {
        "EN": "Elixir of Renewal",
        "ZH": "再生聖露"
      },
      "desc": {
        "EN": "Restores 85% Max HP & +30 Hunger!",
        "ZH": "瞬間回復 85% 生命並補充 30 點飽食！"
      }
    },
    "essence_surge": {
      "name": {
        "EN": "Draught of Titans",
        "ZH": "泰坦精萃"
      },
      "desc": {
        "EN": "Permanently grants +2 STR, +2 AGI, +2 INT!",
        "ZH": "永久提升力量、敏捷、智力各 +2！"
      }
    },
    "tranquil_draught": {
      "name": {
        "EN": "Waters of Lethe",
        "ZH": "忘川寧神水"
      },
      "desc": {
        "EN": "Clears 55 Stress and cures Affliction!",
        "ZH": "清除 55 點理智壓力並立即解除崩潰！"
      }
    },
    "abyssal_bile": {
      "name": {
        "EN": "Abyssal Bile",
        "ZH": "深淵腐液"
      },
      "desc": {
        "EN": "Burns 18 HP and adds +22 Stress—bitter venom!",
        "ZH": "灼傷 18 點生命並增加 22 點壓力——竟是劇毒！"
      }
    }
  },
  "LEGENDARY_GEAR": {
    "ash_cleaver": {
      "id": "ash_cleaver",
      "price": 520,
      "type": "active",
      "cd": 6,
      "icon": "🔱",
      "name": {
        "EN": "Ashen Purger Staff",
        "ZH": "灰燼清道杖"
      },
      "desc": {
        "EN": "Active (CD 6): Incinerates all nearby Goblins & Shadow Stalkers within 2 tiles, and blasts Bosses/FOEs for heavy damage.",
        "ZH": "主動（冷卻 6 回合）：瞬間焚滅周圍 2 格內所有哥布林與暗影獵手，並重創領主與處刑者。"
      },
      "obtain": {
        "EN": "Floor 4+ Merchants (35% stock chance, 1 random relic), Floor 3+ Secret Vault Chests (12–18%), Floor 2+ Mimics (10%), or Abyssal Executioner FOE (25%).",
        "ZH": "第 4 層起黑市／軍需官機率進貨（每層 35% 機率隨機上架 1 件）、第 3 層起密室密碼寶庫（12～18%）、第 2 層起擬態怪（10%）或擊殺處刑者 FOE（25%）。"
      },
      "tip": {
        "EN": "Drop a Noise Decoy Stone to pull multiple foes and Shadow Stalkers within 2 tiles, then sweep them all in one burst.",
        "ZH": "搭配【噪音誘餌石】將周圍魔物與多名暗影獵手聚攏至 2 格內，再開杖一口氣焚滅收割大量經驗與金幣。"
      },
      "lore": {
        "EN": "Forged from a shattered Rift Spire rod; its cinders still remember the first siege of the Border Garrison.",
        "ZH": "以初代裂隙法陣的斷裂導桿重鑄而成，杖端餘燼至今仍迴盪著邊境初戰的烈焰。"
      }
    },
    "void_cloak": {
      "id": "void_cloak",
      "price": 460,
      "type": "active",
      "cd": 8,
      "icon": "🧥",
      "name": {
        "EN": "Voidshroud Cloak",
        "ZH": "虛空隱匿斗篷"
      },
      "desc": {
        "EN": "Active (CD 8): Become unseen for 5 turns. Shadow Stalkers & Executioners lose your scent, and your next strike is an Ambush.",
        "ZH": "主動（冷卻 8 回合）：進入 5 回合潛行狀態，獵手與處刑者徹底失去目標，且下次接敵必觸發背刺伏擊。"
      },
      "obtain": {
        "EN": "Floor 4+ Merchants (35% stock chance, 1 random relic), Floor 3+ Secret Vault Chests (12–18%), Floor 2+ Mimics (10%), or Abyssal Executioner FOE (25%).",
        "ZH": "第 4 層起黑市／軍需官機率進貨（每層 35% 機率隨機上架 1 件）、第 3 層起密室密碼寶庫（12～18%）、第 2 層起擬態怪（10%）或擊殺處刑者 FOE（25%）。"
      },
      "tip": {
        "EN": "Activate to slip past a patrolling Abyssal Executioner (FOE) or guarantee a 1.35× Ambush Strike against Floor Wardens.",
        "ZH": "被巡邏處刑者（FOE）或多名獵手夾擊時啟動即可瞬間脫身，也能用來對守關領主穩定打出先攻伏擊。"
      },
      "lore": {
        "EN": "Woven from the hush between footsteps in the Whispering Crypt—even bloodhounds lose the scent of its wearer.",
        "ZH": "織入低語地穴寂靜陰影的披風；披上它的人連氣味與腳步都會暫時從現實中抹除。"
      }
    },
    "eternal_torch": {
      "id": "eternal_torch",
      "price": 420,
      "type": "passive",
      "icon": "🔥",
      "name": {
        "EN": "Everflame Torch",
        "ZH": "永燃聖火把"
      },
      "desc": {
        "EN": "Passive: Permanently dispels Cursed Miasma, grants +2 Vision radius, and halves darkness stress gain.",
        "ZH": "被動：永久驅散深層詛咒瘴氣、視野半徑額外 +2 格，並使黑暗壓力累積減半。"
      },
      "obtain": {
        "EN": "Floor 4+ Merchants (35% stock chance, 1 random relic), Floor 3+ Secret Vault Chests (12–18%), Floor 2+ Mimics (10%), or Abyssal Executioner FOE (25%).",
        "ZH": "第 4 層起黑市／軍需官機率進貨（每層 35% 機率隨機上架 1 件）、第 3 層起密室密碼寶庫（12～18%）、第 2 層起擬態怪（10%）或擊殺處刑者 FOE（25%）。"
      },
      "tip": {
        "EN": "Essential for Floor 6+ Cursed Miasma—dispels the vision penalty, spots flashing traps earlier, and slows darkness stress.",
        "ZH": "深入第 6 層「深淵瘴氣」後的開荒神物：完全抵銷視野縮減、提早照出閃現陷阱並讓黑暗壓力減半。"
      },
      "lore": {
        "EN": "Lit from the Empress's vigil brazier; its pale flame burns without oil even in the suffocating air of the Twelfth Gate.",
        "ZH": "取自王都守夜火盆的永燃聖火，無需燈油，即使在窒息的第十二重門深處仍能照亮前路。"
      }
    },
    "oath_aegis": {
      "id": "oath_aegis",
      "price": 480,
      "type": "passive",
      "icon": "🛡️",
      "name": {
        "EN": "Aegis of the First Pact",
        "ZH": "初代誓約聖盾"
      },
      "desc": {
        "EN": "Passive: +40 Max HP, -20% incoming combat damage, and immunity to Shadow Stalker backstabs.",
        "ZH": "被動：最大生命 +40、戰鬥受傷減免 20%，並完全免疫暗影獵手的撤退背刺。"
      },
      "obtain": {
        "EN": "Floor 4+ Merchants (35% stock chance, 1 random relic), Floor 3+ Secret Vault Chests (12–18%), Floor 2+ Mimics (10%), or Abyssal Executioner FOE (25%).",
        "ZH": "第 4 層起黑市／軍需官機率進貨（每層 35% 機率隨機上架 1 件）、第 3 層起密室密碼寶庫（12～18%）、第 2 層起擬態怪（10%）或擊殺處刑者 FOE（25%）。"
      },
      "tip": {
        "EN": "Pairs with Vanguard's Shield Wall or Blood Chalice Pact—lets you retreat from Shadow Stalkers with zero backstab damage.",
        "ZH": "與鐵衛盾牆或鮮血聖杯契約相性極佳；面對多隻暗影獵手時可無傷撤退，不再怕 15% 背刺暴斃。"
      },
      "lore": {
        "EN": "Carved with both Imperial script and subterranean clan runes—a relic from the forgotten days when both peoples stood watch together.",
        "ZH": "盾面同時刻著帝國古文與地精氏族符文，見證了兩族曾並肩守夜的遙遠過去。"
      }
    },
    "rubber_duck": {
      "id": "rubber_duck",
      "price": 999,
      "exclusive": true,
      "type": "active",
      "cd": 5,
      "icon": "🦆",
      "name": {
        "EN": "Debugger's Rubber Duck #404",
        "ZH": "除錯黃色小鴨・404號"
      },
      "desc": {
        "EN": "Active (CD 5): Emits an absurdly loud 'QUACK!', confusing foes within 3 tiles (random damage & knockback) and soothing 15 Stress. Passive: Occasional stray Gold found while walking.",
        "ZH": "主動（冷卻 5 回合）：發出震耳欲聾的『呱！』，讓周圍 3 格內魔物陷入哲學困惑（隨機扣血或擊飛）並降壓 15 點。被動：走路偶爾莫名撿到路邊金幣。"
      },
      "obtain": {
        "EN": "Exclusive! Only obtainable by winning Rock-Paper-Scissors at the ultra-rare Tester's Monument.",
        "ZH": "極稀有專屬！僅能透過在極低機率出現的【測試者紀念碑】猜拳獲勝機率取得，別無分號。"
      },
      "tip": {
        "EN": "Use it whenever surrounded or stressed—nobody knows why a yellow plastic duck works in the Abyss, including the developer.",
        "ZH": "被圍毆或壓力過高時就按一下『呱』；連作者也不知道為什麼深淵魔物會怕一隻塑膠鴨，但反正有用。"
      },
      "lore": {
        "EN": "'I explained my bug to this duck for three hours. It didn't answer, yet somehow the dungeon stopped crashing.'",
        "ZH": "「我對著這隻小鴨解釋了三個小時的 Bug。牠一句話都沒回，但地牢莫名其妙就不閃退了。」"
      }
    }
  },
  "PACTS": {
    "blood_chalice": {
      "id": "blood_chalice",
      "icon": "🩸",
      "name": {
        "EN": "Chalice of Crimson",
        "ZH": "鮮血聖杯"
      },
      "boon": {
        "EN": "+65% Attack Damage in combat.",
        "ZH": "所有戰鬥攻擊傷害大幅提升 +65%。"
      },
      "curse": {
        "EN": "All healing potions restore 50% less HP.",
        "ZH": "所有治療藥水的回血效果減半。"
      }
    },
    "blind_prophet": {
      "id": "blind_prophet",
      "icon": "👁️",
      "name": {
        "EN": "Pact of the Blind Seer",
        "ZH": "盲眼先知之契"
      },
      "boon": {
        "EN": "All chests, traps, levers & portals are permanently revealed across every floor.",
        "ZH": "永久看穿整層所有寶箱、陷阱、拉桿與撤離門的位置。"
      },
      "curse": {
        "EN": "Direct torch Vision is locked to 1 tile.",
        "ZH": "你的火把視野半徑永遠鎖定為 1 格。"
      }
    },
    "gilded_burden": {
      "id": "gilded_burden",
      "icon": "👑",
      "name": {
        "EN": "Pact of Avarice",
        "ZH": "黃金重負之契"
      },
      "boon": {
        "EN": "+100% Gold earned from kills, chests & tribute.",
        "ZH": "擊殺、寶箱與堡壘稅收獲得的金幣翻倍（+100%）。"
      },
      "curse": {
        "EN": "Carrying over 150 Gold inflicts +3 Stress every 4 turns.",
        "ZH": "身上攜帶超過 150 金幣時，每 4 回合額外承受 +3 理智壓力。"
      }
    }
  },
  "FACTIONS": {
    "goblin": {
      "name": {
        "EN": "Subterranean Clan",
        "ZH": "地精氏族"
      },
      "color": "faction-goblin"
    },
    "undead": {
      "name": {
        "EN": "Fallen Legion",
        "ZH": "亡靈軍團"
      },
      "color": "faction-undead"
    },
    "beast": {
      "name": {
        "EN": "Rift Beasts",
        "ZH": "深淵魔獸"
      },
      "color": "faction-beast"
    }
  },
  "MONSTERS": {
    "goblin_raider": {
      "id": "goblin_raider",
      "faction": "goblin",
      "icon": "👺",
      "code": "G",
      "tileCls": "tile-goblin",
      "name": {
        "EN": "Goblin Raider",
        "ZH": "哥布林掠奪者"
      },
      "hpBase": 28,
      "hpScale": 7,
      "atkBase": 7,
      "atkScale": 2,
      "stressAtk": 2,
      "gold": 12,
      "minFloor": 1
    },
    "goblin_shaman": {
      "id": "goblin_shaman",
      "faction": "goblin",
      "icon": "🧙",
      "code": "S",
      "tileCls": "tile-goblin",
      "name": {
        "EN": "Goblin Hex-Shaman",
        "ZH": "哥布林咒術薩滿"
      },
      "hpBase": 24,
      "hpScale": 6,
      "atkBase": 6,
      "atkScale": 2,
      "stressAtk": 8,
      "gold": 16,
      "minFloor": 2
    },
    "skeleton_knight": {
      "id": "skeleton_knight",
      "faction": "undead",
      "icon": "💀",
      "code": "K",
      "tileCls": "tile-undead",
      "name": {
        "EN": "Skeleton Garrison",
        "ZH": "骸骨戍衛劍士"
      },
      "hpBase": 36,
      "hpScale": 9,
      "atkBase": 8,
      "atkScale": 2,
      "stressAtk": 3,
      "gold": 15,
      "minFloor": 1,
      "armor": 3
    },
    "soul_wraith": {
      "id": "soul_wraith",
      "faction": "undead",
      "icon": "👻",
      "code": "W",
      "tileCls": "tile-undead",
      "name": {
        "EN": "Mourning Wraith",
        "ZH": "哀嚎噬魂怨靈"
      },
      "hpBase": 26,
      "hpScale": 7,
      "atkBase": 7,
      "atkScale": 2,
      "stressAtk": 11,
      "gold": 18,
      "minFloor": 3
    },
    "blight_hound": {
      "id": "blight_hound",
      "faction": "beast",
      "icon": "🐕",
      "code": "R",
      "tileCls": "tile-beast",
      "name": {
        "EN": "Blight Hound",
        "ZH": "腐化獵犬"
      },
      "hpBase": 30,
      "hpScale": 8,
      "atkBase": 10,
      "atkScale": 2.4,
      "stressAtk": 4,
      "gold": 16,
      "minFloor": 2
    },
    "gargoyle": {
      "id": "gargoyle",
      "faction": "beast",
      "icon": "🦇",
      "code": "V",
      "tileCls": "tile-beast",
      "name": {
        "EN": "Ashen Gargoyle",
        "ZH": "灰燼石像鬼"
      },
      "hpBase": 46,
      "hpScale": 11,
      "atkBase": 9,
      "atkScale": 2.5,
      "stressAtk": 5,
      "gold": 22,
      "minFloor": 4,
      "armor": 5
    }
  },
  "NEMESIS_NAMES": {
    "EN": [
      "Karg",
      "Vexis",
      "Marrow",
      "Skarn",
      "Draven",
      "Griz",
      "Thorn",
      "Vael"
    ],
    "ZH": [
      "喀爾",
      "維克西斯",
      "骨髓",
      "斯卡恩",
      "德雷文",
      "格里茲",
      "棘刺",
      "瓦爾"
    ]
  },
  "NEMESIS_EPITHETS": {
    "EN": [
      "the Commander-Bane",
      "the Oath-Reaper",
      "the Iron-Eater",
      "the Torch-Snuffer",
      "the Blood-Promoted"
    ],
    "ZH": [
      "斬將者",
      "噬誓者",
      "碎甲者",
      "熄燈者",
      "血勳晉升者"
    ]
  },
  "NEMESIS_TRAITS": [
    {
      "id": "vampiric",
      "name": {
        "EN": "Life-Drinker",
        "ZH": "嗜血奪命"
      },
      "desc": {
        "EN": "Heals for 25% of damage dealt.",
        "ZH": "每次攻擊將吸取傷害值 25% 回復自身生命。"
      }
    },
    {
      "id": "dread",
      "name": {
        "EN": "Mind-Breaker",
        "ZH": "破心威壓"
      },
      "desc": {
        "EN": "Attacks inflict +8 extra Stress.",
        "ZH": "每次攻擊額外附加 8 點理智壓力。"
      }
    },
    {
      "id": "plated",
      "name": {
        "EN": "War-Forged Plate",
        "ZH": "戰利重甲"
      },
      "desc": {
        "EN": "Reduces incoming hits by 6 damage.",
        "ZH": "身披戰利甲冑，每次受擊減免 6 點傷害。"
      }
    }
  ],
  "AFFLICTIONS": {
    "paranoid": {
      "id": "paranoid",
      "name": {
        "EN": "Paranoid",
        "ZH": "偏執多疑"
      },
      "desc": {
        "EN": "Suspicious of every bottle—35% chance to refuse potions or rations.",
        "ZH": "懷疑補給已被下毒，使用藥水或乾糧時有 35% 機率拒絕服從指令。"
      }
    },
    "fearful": {
      "id": "fearful",
      "name": {
        "EN": "Fearful",
        "ZH": "驚惶恐懼"
      },
      "desc": {
        "EN": "Hands tremble (-15% ATK) and 22% chance to recoil backward when stepping.",
        "ZH": "雙手顫抖（攻擊 -15%），移動時有 22% 機率因恐懼朝反方向退縮。"
      }
    },
    "frenzied": {
      "id": "frenzied",
      "name": {
        "EN": "Frenzied",
        "ZH": "嗜血狂亂"
      },
      "desc": {
        "EN": "+30% ATK, but refuses to retreat in combat and loses 5% Max HP each attack.",
        "ZH": "攻擊暴增 +30%，但戰鬥中拒絕撤退且每次揮擊反噬自身 5% 最大生命。"
      }
    }
  },
  "LORE_CATEGORIES": {
    "empire": {
      "name": {
        "EN": "Imperial Garrison Ledger",
        "ZH": "帝國戍衛密錄"
      },
      "bonus": {
        "EN": "Complete 5/5: Permanent +15 Max HP & +10% Stronghold Tribute.",
        "ZH": "集齊 5/5：跨局永久最大生命 +15，堡壘稅收 +10%。"
      }
    },
    "underfolk": {
      "name": {
        "EN": "Underfolk Testimonies",
        "ZH": "地下遺民見證"
      },
      "bonus": {
        "EN": "Complete 5/5: Permanent +12% Damage vs Subterranean & Beast foes + Decoy bonus.",
        "ZH": "集齊 5/5：跨局對地精與魔獸傷害 +12%，誘餌範圍更廣。"
      }
    },
    "pact": {
      "name": {
        "EN": "The First Covenant",
        "ZH": "初代活體古約"
      },
      "bonus": {
        "EN": "Collect 4/5+: Unlocks the True Coexistence path at Floor 12 & -15% Stress.",
        "ZH": "集滿 4/5 以上：於第 12 層王座解鎖【破壁同行】真結局選項，且全場壓力 -15%。"
      }
    }
  },
  "LORE_SHARDS": [
    {
      "id": "emp_1",
      "cat": "empire",
      "title": {
        "EN": "Seal-Keeper's Tax Edict",
        "ZH": "結界稅令殘頁"
      },
      "text": {
        "EN": "'The provinces curse our grain levies. Let them curse us while they breathe—if the Rift Spire dims for one night, the ash-wind will reach the capital by dawn.'",
        "ZH": "「各行省都在咒罵皇室的重稅。讓他們咒罵吧，只要他們還能呼吸——若裂隙法陣熄滅哪怕一夜，灰燼風暴在黎明前便會吞沒整座王都。」"
      },
      "minFloor": 1
    },
    {
      "id": "emp_2",
      "cat": "empire",
      "title": {
        "EN": "Order to Seal Sector Four",
        "ZH": "第四礦區封鎖密令"
      },
      "text": {
        "EN": "'My own brother worked the Ironvein shafts. When the blight broke through, I signed the order to flood the sluices anyway. Three thousand lives to save a million—may history never forgive me.'",
        "ZH": "「我親弟弟就在鐵脈礦坑裡。當腐化湧出時，我仍親手簽下引水封閘的命令。犧牲三千人以換取百萬人生存——願後世永遠不要原諒我。」"
      },
      "minFloor": 4
    },
    {
      "id": "emp_3",
      "cat": "empire",
      "title": {
        "EN": "Praetorian Vigil Log",
        "ZH": "禁衛軍守夜日誌"
      },
      "text": {
        "EN": "'Third year underground. Half the garrison no longer remembers the color of wheat fields. Yet nobody deserts; we have seen what waits behind the Gatehouse.'",
        "ZH": "「駐守地底第三年。半數弟兄已記不清麥田的顏色，卻無一人逃兵——因為我們都親眼見過門樓背後蠢動的東西。」"
      },
      "minFloor": 1
    },
    {
      "id": "emp_4",
      "cat": "empire",
      "title": {
        "EN": "High Inquisitor's Confession",
        "ZH": "大審判官的私密懺悔"
      },
      "text": {
        "EN": "'Mercy is a luxury for kingdoms without a wound in the earth. Every ruthless verdict I hand down buys the surface one more harvest.'",
        "ZH": "「仁慈，是沒有大地裂口的國度才配享有的奢侈品。我每簽下一道冷酷判決，都在替地表多買來一季收成。」"
      },
      "minFloor": 7
    },
    {
      "id": "emp_5",
      "cat": "empire",
      "title": {
        "EN": "Empress Aurelia's Last Letter",
        "ZH": "末代女皇的遺書"
      },
      "text": {
        "EN": "'If a commander reaches the Throne without losing their heart, tell them: the Crown never sought dominion over the dark—only a way to survive until someone wiser came along.'",
        "ZH": "「若真有指揮官走到王座前仍未失去本心，請告訴他：王室從未渴望統治黑暗，只是在更智慧的答案出現之前，咬牙撐著不讓世界墜落。」"
      },
      "minFloor": 9
    },
    {
      "id": "und_1",
      "cat": "underfolk",
      "title": {
        "EN": "Goblin Forgemaster's Tally",
        "ZH": "地精鍛造師的刻木帳冊"
      },
      "text": {
        "EN": "'Before the humans built their watchtowers, our clans forged bronze beside the warm vents. We did not invade their vaults—their walls were built across our children's roads.'",
        "ZH": "「在人類築起哨站之前，我們氏族早已沿著地熱裂口鍛造青銅。我們從未入侵王國——是他們的高牆橫斷了我們族人的歸途。」"
      },
      "minFloor": 1
    },
    {
      "id": "und_2",
      "cat": "underfolk",
      "title": {
        "EN": "Sealed Miner's Chalk Message",
        "ZH": "被封鎖礦工的粉筆遺言"
      },
      "text": {
        "EN": "'The iron gate dropped without warning. We hammered for four days until our fists bled. Then the goblins brought us clean water from the lower springs.'",
        "ZH": "「鐵閘毫無預警地落下。我們敲打了整整四天直到雙拳潰爛——最後，竟是地精工匠從下層泉眼送來了乾淨的水。」"
      },
      "minFloor": 4
    },
    {
      "id": "und_3",
      "cat": "underfolk",
      "title": {
        "EN": "Shaman's Prayer of Ash",
        "ZH": "地精薩滿的灰燼禱詞"
      },
      "text": {
        "EN": "'We raid the surface convoys because the blight poisoned our mushroom beds. Call us monsters if it eases your blade; a starving clan has no gentler law.'",
        "ZH": "「我們劫掠地面補給，是因為瘴氣毒毀了所有菌田。若稱呼我們為魔物能讓你們揮劍時好受些，那便如此吧；飢餓的氏族別無選擇。」"
      },
      "minFloor": 4
    },
    {
      "id": "und_4",
      "cat": "underfolk",
      "title": {
        "EN": "Truce Bell Blueprint",
        "ZH": "休戰銅鐘設計圖"
      },
      "text": {
        "EN": "'Half-drawn by an Imperial engineer and a goblin smith. A joint aqueduct could vent the miasma without flooding a single home—rejected by both councils out of fear.'",
        "ZH": "「由帝國工程師與地精鐵匠聯手繪製。這套共同排水系統本可在不淹沒任何家園的前提下排散瘴氣——卻因雙方高層的猜忌而被束之高閣。」"
      },
      "minFloor": 4
    },
    {
      "id": "und_5",
      "cat": "underfolk",
      "title": {
        "EN": "Oath of the Underfolk",
        "ZH": "地下遺民的血誓"
      },
      "text": {
        "EN": "'We do not wish to burn Aurelia. We only ask that our survival stop being treated as acceptable collateral.'",
        "ZH": "「我們無意焚毀奧瑞利亞。我們唯一所求，只是別再把我們的存亡視為理所當然的代價。」"
      },
      "minFloor": 7
    },
    {
      "id": "pct_1",
      "cat": "pact",
      "title": {
        "EN": "Tablet of the First Seal",
        "ZH": "初代封印石板"
      },
      "text": {
        "EN": "'A hundred years ago, the Rift did not open by evil ambition—it was an ancient tectonic scar. Seven guardians stepped into the chasm willingly to hold it shut.'",
        "ZH": "「百年前裂隙撕開並非出於邪惡野心，而是古老地脈的崩裂。七位古靈自願步入深淵，以自身靈魂織成活體封印。」"
      },
      "minFloor": 1
    },
    {
      "id": "pct_2",
      "cat": "pact",
      "title": {
        "EN": "Warden's Fading Memory",
        "ZH": "守望者漸逝的記憶"
      },
      "text": {
        "EN": "'Each decade the void gnaws away another piece of my name. When mortals come swinging steel, part of me begs to be slain—yet if I fall unreplaced, the sky will tear.'",
        "ZH": "「每過十年，虛空便啃噬掉我姓名的一角。當凡人舉劍而來，我內心有一半渴望解脫——但我深知，若無人接替便倒下，蒼穹將會撕裂。」"
      },
      "minFloor": 6
    },
    {
      "id": "pct_3",
      "cat": "pact",
      "title": {
        "EN": "Resonance Tuning Fork",
        "ZH": "共鳴音叉手記"
      },
      "text": {
        "EN": "'The First Seal was never meant to be borne by one soul alone. It was designed as a chorus—surface magic and subterranean stonework sharing the weight.'",
        "ZH": "「初代封印原本就不是設計給單一靈魂獨自承擔的。它是一場和聲——需要地表的秘術與地底的石工共同分擔重量。」"
      },
      "minFloor": 7
    },
    {
      "id": "pct_4",
      "cat": "pact",
      "title": {
        "EN": "Covenant of Shared Burden",
        "ZH": "共擔重負之古約"
      },
      "text": {
        "EN": "'Written in both Royal Script and Clan Runes: When the Seal weakens, open the doors, call the two peoples together, and weave a new anchor in daylight.'",
        "ZH": "「同時以王室古文與氏族符文刻就：當封印將竭之際，應開啟鐵門，召聚地上與地下兩族，在日光之下共織新的錨點。」"
      },
      "minFloor": 9
    },
    {
      "id": "pct_5",
      "cat": "pact",
      "title": {
        "EN": "Whisper from the Throne",
        "ZH": "王座深處的最後低語"
      },
      "text": {
        "EN": "'Bring this proof to the Twelfth Gate, Commander. Show both Crown and Clan that neither had to bleed alone.'",
        "ZH": "「將這份證據帶到第十二重門前吧，指揮官。讓王室與氏族都看清——從來沒有誰註定該獨自流血。」"
      },
      "minFloor": 9
    }
  ],
  "DILEMMAS": [
    {
      "id": "dil_outpost",
      "floorTrigger": 2,
      "title": {
        "EN": "The Fallen Vanguard",
        "ZH": "邊境先鋒的託付"
      },
      "text": {
        "EN": "You find an Imperial recon squad ambushed by goblins. A gravely wounded scout grips a glowing barrier crystal. 'Leave me, Commander,' he gasps with fierce pride. 'Get this crystal back to the surface spire—if the barrier dims, the villages above won't survive the night!'",
        "ZH": "你發現一支遭地精伏擊的帝國偵察小隊。重傷的斥候緊緊抱著發光的結界晶石，眼神堅毅：「別管我了，指揮官……把這塊晶石送回上層法陣！只要結界不滅，地表的村莊就能平安度過今夜！」"
      },
      "choices": [
        {
          "label": {
            "EN": "Honor his duty & secure the barrier crystal (Discipline +2, +30 Gold)",
            "ZH": "敬佩他的覺悟，優先搶運結界晶石（軍紀 +2、獲得 30 金幣）"
          },
          "stance": "order",
          "tagCls": "stance-order",
          "order": 2,
          "compassion": 0,
          "abyss": 0,
          "gold": 30,
          "lore": "emp_1"
        },
        {
          "label": {
            "EN": "Refuse to abandon a comrade & bind his wounds (Mercy +2, -12 HP, +45 EXP)",
            "ZH": "絕不拋棄同袍，冒險替他包紮撤離（仁心 +2、生命 -12、獲得 45 經驗）"
          },
          "stance": "compassion",
          "tagCls": "stance-compassion",
          "order": 0,
          "compassion": 2,
          "abyss": 0,
          "hp": -12,
          "exp": 45,
          "lore": "emp_3"
        }
      ]
    },
    {
      "id": "dil_aqueduct",
      "floorTrigger": 3,
      "title": {
        "EN": "Words in the Dark",
        "ZH": "水道裡的人類語"
      },
      "text": {
        "EN": "In the Sunken Aqueduct, you corner a band of goblin raiders beside a floodgate. Suddenly, their leader drops his rusty blade and shouts in broken Imperial tongue: 'No drop gate! Human miners still alive down there!' Your lieutenant scoffs: 'A filthy monster trick—seal the sluice as ordered!'",
        "ZH": "在沉沒水道，你將一群哥布林掠奪者逼到水閘邊。領頭的哥布林竟突然丟下生鏽短刀，用生澀的帝國語大喊：「別關閘！下面還有你們的人類礦工活著！」隨行副官冷笑：「魔物狡猾的緩兵之計罷了，照軍令封閘！」"
      },
      "choices": [
        {
          "label": {
            "EN": "Dismiss the trick & drop the floodgate by Imperial decree (Discipline +2, Reveal Traps, +25 Gold, +8 Stress)",
            "ZH": "不信魔物謊言，果斷執行帝國封閘軍令（軍紀 +2、揭露陷阱、金幣 +25、壓力 +8）"
          },
          "stance": "order",
          "tagCls": "stance-order",
          "order": 2,
          "compassion": 0,
          "abyss": 0,
          "gold": 25,
          "stress": 8,
          "revealTraps": true,
          "lore": "emp_2"
        },
        {
          "label": {
            "EN": "Hesitate & hold the gate to check the lower tunnel (Mercy +2, -16 HP, +1 Ration)",
            "ZH": "心生遲疑，撐住鐵閘派人查探下方礦道（仁心 +2、生命 -16、獲得 1 份乾糧）"
          },
          "stance": "compassion",
          "tagCls": "stance-compassion",
          "order": 0,
          "compassion": 2,
          "abyss": 0,
          "hp": -16,
          "item": "Ration",
          "lore": "und_2"
        }
      ]
    },
    {
      "id": "dil_foundry",
      "floorTrigger": 4,
      "title": {
        "EN": "Welded From the Outside",
        "ZH": "從外部焊死的避難所"
      },
      "text": {
        "EN": "Deep in the Ashen Foundry, you uncover a miners' shelter welded shut from the OUTSIDE with Imperial iron—its walls covered in desperate human chalk marks, yet beside the vents sit clean water skins woven by goblins. Nearby, a Rift-fed furnace roars to power the surface barrier.",
        "ZH": "深入灰燼鑄造廠，你發現一間從「外側」被帝國鋼條焊死的礦工避難室。牆上刻滿絕望的人類求救字跡，通風口旁卻整齊放著地精氏族送來的乾淨水囊。一旁，以裂隙餘燼驅動的熔爐正轟鳴運轉以維持地表屏障。"
      },
      "choices": [
        {
          "label": {
            "EN": "Keep the furnace roaring—the surface millions depend on it (Discipline +2, +20 Max HP, +8 Stress)",
            "ZH": "咬牙維持熔爐運轉——地表百萬人的性命全繫於此（軍紀 +2、最大生命 +20、壓力 +8）"
          },
          "stance": "order",
          "tagCls": "stance-order",
          "order": 2,
          "compassion": 0,
          "abyss": 0,
          "maxHp": 20,
          "stress": 8,
          "lore": "und_1"
        },
        {
          "label": {
            "EN": "Vent the choking fumes to spare the lower tunnels (Mercy +2, +40 Hunger, -15 Stress)",
            "ZH": "打開排氣閥淨化下方令人窒息的礦道（仁心 +2、飽食 +40、壓力 -15）"
          },
          "stance": "compassion",
          "tagCls": "stance-compassion",
          "order": 0,
          "compassion": 2,
          "abyss": 0,
          "hunger": 40,
          "stress": -15,
          "lore": "und_3"
        },
        {
          "label": {
            "EN": "Temper your steel in the Rift's blue fire (Resonance +3, +4 ATK, -15 HP, +16 Stress)",
            "ZH": "將深淵藍火淬入自身兵刃（共鳴 +3、攻擊 +4、生命 -15、壓力 +16）"
          },
          "stance": "abyss",
          "tagCls": "stance-abyss",
          "order": 0,
          "compassion": 0,
          "abyss": 3,
          "atk": 4,
          "hp": -15,
          "stress": 16,
          "lore": "pct_1"
        }
      ]
    },
    {
      "id": "dil_prisoner",
      "floorTrigger": 6,
      "title": {
        "EN": "The Captive Forgemaster",
        "ZH": "黑曜牢房的老鐵匠"
      },
      "text": {
        "EN": "Inside an Obsidian cell sits an elderly goblin smith. He does not bare fangs; instead, he slides a yellowed blueprint through the bars—co-signed by an Imperial engineer and a goblin chief. A joint aqueduct could have vented the blight without drowning anyone, yet both high councils rejected it out of fear.",
        "ZH": "黑曜牢房內坐著一位年邁的地精鍛造長。他沒有展露敵意，只是從鐵欄遞出一張泛黃圖紙——上頭竟同時簽著帝國工程師與地精長老的名字。這套共同排水系統本可不犧牲任何人，卻因雙方高層的猜忌而被封存。"
      },
      "choices": [
        {
          "label": {
            "EN": "Cannot risk sabotage—keep him detained & take the blueprint (Discipline +2, +45 Gold, +1 TP)",
            "ZH": "戰事當前不能冒險——維持羈押並帶走圖紙（軍紀 +2、金幣 +45、天賦點 +1）"
          },
          "stance": "order",
          "tagCls": "stance-order",
          "order": 2,
          "compassion": 0,
          "abyss": 0,
          "gold": 45,
          "tp": 1,
          "lore": "und_4"
        },
        {
          "label": {
            "EN": "Shatter the lock & escort the elder to safety (Mercy +3, +3 ATK, -12 Stress)",
            "ZH": "砸開牢門，護送這位老鐵匠前往安全通道（仁心 +3、攻擊 +3、壓力 -12）"
          },
          "stance": "compassion",
          "tagCls": "stance-compassion",
          "order": 0,
          "compassion": 3,
          "abyss": 0,
          "atk": 3,
          "stress": -12,
          "lore": "und_5"
        }
      ]
    },
    {
      "id": "dil_warden",
      "floorTrigger": 8,
      "title": {
        "EN": "Chained Ancient Sentinel",
        "ZH": "鎖鏈上的遠古守望者"
      },
      "text": {
        "EN": "Above a chasm hangs a crumbling guardian of the First Covenant, its soul bleeding blue light to hold back the void. At last you see the full truth: the Rift was an ancient cataclysm, not a goblin invasion—nor was the Crown cruel for sport. Every harsh edict bought the surface another season of life.",
        "ZH": "裂谷上方懸吊著初代古約的殘破守望者，靈魂正滲出藍光苦撐封印。直到此刻你才看清全貌：裂隙是百年前的古老天災，並非地精入侵，帝國也非嗜血暴君——每一道冷酷封鎖令，都是為了換取地表百萬人再活過一季。"
      },
      "choices": [
        {
          "label": {
            "EN": "Reinforce its chains—the surface realm must endure (Discipline +3, +40 Gold, +15 Stress)",
            "ZH": "加固符文鎖鏈——無論代價多大，地表王國必須存續（軍紀 +3、金幣 +40、壓力 +15）"
          },
          "stance": "order",
          "tagCls": "stance-order",
          "order": 3,
          "compassion": 0,
          "abyss": 0,
          "gold": 40,
          "stress": 15,
          "lore": "pct_2"
        },
        {
          "label": {
            "EN": "Grant it mercy & inherit the memory of the First Pact (Mercy +2, Resonance +2, +1 TP, +80 EXP)",
            "ZH": "給予安息，承接它關於初代古約的臨終記憶（仁心 +2、共鳴 +2、天賦點 +1、經驗 +80）"
          },
          "stance": "compassion",
          "tagCls": "stance-compassion",
          "order": 0,
          "compassion": 2,
          "abyss": 2,
          "tp": 1,
          "exp": 80,
          "lore": "pct_3"
        },
        {
          "label": {
            "EN": "Step past the sentinel & commune with the Rift itself (Resonance +4, +3 STR/AGI/INT, +24 Stress)",
            "ZH": "越過守望者，直接聆聽裂隙深處的古老共鳴（共鳴 +4、全三維 +3、壓力 +24）"
          },
          "stance": "abyss",
          "tagCls": "stance-abyss",
          "order": 0,
          "compassion": 0,
          "abyss": 4,
          "allAttr": 3,
          "stress": 24,
          "lore": "pct_4"
        }
      ]
    },
    {
      "id": "dil_inquisition",
      "floorTrigger": 10,
      "title": {
        "EN": "The Silver Tribunal's Ledger",
        "ZH": "白銀審判庭的百年血帳"
      },
      "text": {
        "EN": "Before the inner sanctum, High Inquisitor Valen's clerks lay open the Crown's ledger and the Empress's final letter. There were no easy villains here—only impossible arithmetic between the surface and the deep. Quietly, they ask what conviction you will carry to the Twelfth Gate.",
        "ZH": "內殿之前，白銀審判庭的書記官平靜攤開百年血帳與末代女皇的遺書。這裡從沒有輕鬆的正邪之分，只有地表與地底之間無解的生死算術。他們輕聲詢問：走到第十二重門前，你最終選擇站在哪一邊？"
      },
      "choices": [
        {
          "label": {
            "EN": "Accept the Crown's bitter necessity (Discipline +3, +1 Greater Potion, +50 Gold)",
            "ZH": "理解並承擔帝國為存續背負的冷酷鐵腕（軍紀 +3、獲得特效藥水與 50 金幣）"
          },
          "stance": "order",
          "tagCls": "stance-order",
          "order": 3,
          "compassion": 0,
          "abyss": 0,
          "item": "Greater Potion",
          "gold": 50,
          "lore": "emp_4"
        },
        {
          "label": {
            "EN": "Refuse to sacrifice either people—seek a shared covenant (Mercy +3, -25 Stress, +1 TP)",
            "ZH": "拒絕再犧牲任何一方——尋找地上與地下共存的新古約（仁心 +3、壓力 -25、天賦點 +1）"
          },
          "stance": "compassion",
          "tagCls": "stance-compassion",
          "order": 0,
          "compassion": 3,
          "abyss": 0,
          "stress": -25,
          "tp": 1,
          "lore": "pct_5"
        },
        {
          "label": {
            "EN": "Reject both dying orders & remake the realm through the Rift (Resonance +3, +5 ATK, +18 Stress)",
            "ZH": "宣告舊秩序已走到盡頭，以裂隙之力重塑世界（共鳴 +3、攻擊 +5、壓力 +18）"
          },
          "stance": "abyss",
          "tagCls": "stance-abyss",
          "order": 0,
          "compassion": 0,
          "abyss": 3,
          "atk": 5,
          "stress": 18,
          "lore": "emp_5"
        }
      ]
    }
  ],
  "ENDINGS": {
    "order": {
      "id": "order",
      "title": {
        "EN": "Ending I — The Iron Guardian",
        "ZH": "結局 I【鐵血守護者 — 秩序存續線】"
      },
      "subtitle": {
        "EN": "Order preserved, at an unforgiving price.",
        "ZH": "以冰冷秩序換取百年安寧，獨自背負歷史罵名。"
      },
      "body": {
        "EN": "Standing over the quieted Throne, you understand at last why the Crown hardened its heart. You seal the deep gates with fresh runes and restore the border levies. Above ground, harvests return and children grow beneath clear skies; below, the forgotten clans remember your name only as another iron warden.",
        "ZH": "立於沉寂的裂隙王座前，你終於理解歷代王室為何不得不鐵石心腸。你親手刻下新的封印、重啟邊境封鎖。地表重新迎來豐收與晴空，但在無人問津的地底深處，遺民們只會把你的名字記作又一位冷酷的守門人。"
      }
    },
    "coexistence": {
      "id": "coexistence",
      "title": {
        "EN": "Ending II — Architects of the New Dawn (True Ending)",
        "ZH": "結局 II【破壁同行者 — 艱難共存真結局】"
      },
      "subtitle": {
        "EN": "Neither Crown nor Clan must bleed alone.",
        "ZH": "以古約碎片為證，地上與地下第一次並肩迎向黎明。"
      },
      "body": {
        "EN": "Laying the First Covenant shards upon the Throne, you summon both the surviving Praetorians and the Goblin Forgemasters. For the first time in a century, Imperial runes and subterranean stonework weave a shared anchor in daylight. The distrust will take generations to heal—yet no one was locked in the dark to pay for another's dawn.",
        "ZH": "你將拼湊完整的《初代古約》置於王座之上，召來殘存的帝國禁衛與地精鍛造長。百年以來第一次，王室秘術與地下石工在微光中共織出穩固的新封印。兩族的傷痕仍需數代人撫平，但從今往後，再也沒有誰必須被反鎖在黑暗裡替他人承擔代價。"
      }
    },
    "sacrifice": {
      "id": "sacrifice",
      "title": {
        "EN": "Ending III — The Willing Anchor",
        "ZH": "結局 III【自願成縛者 — 孤身代償線】"
      },
      "subtitle": {
        "EN": "You refused to sacrifice anyone else—so you gave yourself.",
        "ZH": "既不願踐踏遺民，也不忍地表崩毀，於是你選擇成為新的封印。"
      },
      "body": {
        "EN": "Unable to condemn the Underfolk yet refusing to let the surface burn, you step onto the Throne in place of the exhausted Sentinel. As silver chains close around your shoulders, the surface skies clear and the lower sluices remain open. You will spend eternity in the quiet dark, holding two worlds apart by sheer will.",
        "ZH": "你既不願犧牲無辜的地下遺民，也不忍讓地表百萬生靈化為灰燼。你走上王座，親手替換了力竭的遠古守望者。當銀白鎖鏈扣上雙肩，地表雲開霧散、下層鐵閘未曾落下——你將以一己之身，在漫長寂靜中永遠撐住兩個世界的重量。"
      }
    },
    "resonance": {
      "id": "resonance",
      "title": {
        "EN": "Ending IV — Sovereign of the Rift",
        "ZH": "結局 IV【裂隙共鳴者 — 異化超越線】"
      },
      "subtitle": {
        "EN": "You shattered the wall between mortal and abyss.",
        "ZH": "打破凡俗與深淵的界線，以全新的法則重塑奧瑞利亞。"
      },
      "body": {
        "EN": "A hundred years of fear achieved nothing but slow decay. Having walked the edge of madness and heard the Rift's ancient song, you unbind the Throne instead of locking it. Blue fire washes across mountain and cavern alike—remaking humans, goblins, and spirits into something strange, terrifying, and free.",
        "ZH": "百年的恐懼與封鎖只換來緩慢腐朽。走過理智崩潰邊緣、聽懂裂隙深處古歌的你，沒有修復鎖鏈，而是徹底釋放了王座核心。幽藍光潮席捲地表與地穴，人類、地精與古靈在重塑的法則中蛻變——陌生、可畏，卻終於擺脫了世代輪迴的枷鎖。"
      }
    },
    "wanderer": {
      "id": "wanderer",
      "title": {
        "EN": "Ending V — The Witness Beyond the Sea",
        "ZH": "結局 V【漂泊見證者 — 撤離遠行線】"
      },
      "subtitle": {
        "EN": "No single mortal should judge the fate of two worlds.",
        "ZH": "帶著滿庫珍寶與真相殘頁遠走海外，將這段血淚史傳唱後世。"
      },
      "body": {
        "EN": "Stepping through the deep Extraction Portal with a fortune in relics and bloodstained pages, you turn your back on both the Crown's edicts and the Throne's chains. Across the eastern sea, you publish the Chronicle of Aurelia—ensuring the world never forgets the painful convictions of those still fighting beneath the ash.",
        "ZH": "你帶著滿載的傳奇遺物與染血殘頁，從深層撤離傳送門重返陽光之下。你拒絕替任何一方裁決生死，選擇揚帆渡海，將《灰燼邊境紀事》刊行於遠方城邦——讓世人永遠記得，在那片焦土之下，每一個立場都曾為了生存流盡熱血。"
      }
    }
  },
  "TITLES": {
    "novice": {
      "id": "novice",
      "name": {
        "EN": "Ashen Recruit",
        "ZH": "灰燼新兵"
      },
      "perk": {
        "EN": "No special bonus.",
        "ZH": "無額外效果。"
      },
      "unlockAch": null
    },
    "slayer": {
      "id": "slayer",
      "name": {
        "EN": "Executioner's Ruin",
        "ZH": "處刑者剋星"
      },
      "perk": {
        "EN": "+15 Max HP & +12% Damage vs Stalkers, Bosses & Nemeses.",
        "ZH": "開局最大生命 +15，且對獵手、領主與宿敵傷害 +12%。"
      },
      "unlockAch": "foe_breaker"
    },
    "extractor": {
      "id": "extractor",
      "name": {
        "EN": "Master Raider",
        "ZH": "深淵大盜"
      },
      "perk": {
        "EN": "Extraction Vault keeps 92% Gold instead of 80%.",
        "ZH": "透過撤離門逃生時可保留 92% 金幣（原為 80%）。"
      },
      "unlockAch": "clean_extract"
    },
    "sage": {
      "id": "sage",
      "name": {
        "EN": "Rune Scholar",
        "ZH": "符文學者"
      },
      "perk": {
        "EN": "+2 INT & +1 extra attempt on Rune Cipher Locks.",
        "ZH": "開局智力 +2，破解密室符文密碼鎖時額外 +1 次機會。"
      },
      "unlockAch": "puzzle_sage"
    },
    "chronicler": {
      "id": "chronicler",
      "name": {
        "EN": "Keeper of Truths",
        "ZH": "全知史官"
      },
      "perk": {
        "EN": "-15% Stress buildup from all sources.",
        "ZH": "全場理智壓力累積減少 15%。"
      },
      "unlockAch": "lore_collector"
    },
    "connoisseur": {
      "id": "connoisseur",
      "name": {
        "EN": "Vault Sovereign",
        "ZH": "秘寶主宰"
      },
      "perk": {
        "EN": "+25 Starting Gold & +5% Relic drop chance from Vaults.",
        "ZH": "開局額外攜帶 25 金幣，且密室寶庫開出神裝機率額外 +5%。"
      },
      "unlockAch": "relic_hoarder"
    }
  },
  "ACHIEVEMENTS": {
    "first_blood": {
      "title": {
        "EN": "Veteran of Fifty",
        "ZH": "百戰老兵"
      },
      "desc": {
        "EN": "Slay 50 creatures across your expeditions.",
        "ZH": "跨局累計擊殺 50 隻地牢魔物。"
      },
      "easter": false
    },
    "mimic_slayer": {
      "title": {
        "EN": "Mimic Hunter",
        "ZH": "擬態獵手"
      },
      "desc": {
        "EN": "Survive and slay 3 Mimics across your expeditions.",
        "ZH": "跨局累計擊殺 3 隻擬態寶箱怪。"
      },
      "easter": false
    },
    "barrel_boom": {
      "title": {
        "EN": "Demolition Expert",
        "ZH": "爆破藝術家"
      },
      "desc": {
        "EN": "Blast 3+ foes with a single Powder Barrel, or detonate 10 barrels total.",
        "ZH": "單顆火藥桶同時炸傷 3 名以上敵人，或累計引爆 10 次火藥桶。"
      },
      "easter": false
    },
    "infight_watch": {
      "title": {
        "EN": "Puppeteer of Chaos",
        "ZH": "坐山觀虎鬥"
      },
      "desc": {
        "EN": "Witness hostile factions kill each other 5 times.",
        "ZH": "累計親眼目睹 5 次不同派系魔物互相擊殺。"
      },
      "easter": true
    },
    "clean_extract": {
      "title": {
        "EN": "Master Raider",
        "ZH": "滿載而歸"
      },
      "desc": {
        "EN": "Extract through a Portal carrying 350+ Gold or 2+ Legendary Relics.",
        "ZH": "攜帶 350 以上金幣或 2 件以上傳奇神裝成功從撤離門逃生。"
      },
      "easter": false
    },
    "blood_debt": {
      "title": {
        "EN": "Blood Debt Paid",
        "ZH": "血債血償"
      },
      "desc": {
        "EN": "Slay a promoted Nemesis and reclaim a stolen Legendary Relic.",
        "ZH": "擊殺前世宿敵，並從牠身上奪回遭掠奪的傳奇神裝。"
      },
      "easter": true
    },
    "foe_breaker": {
      "title": {
        "EN": "Executioner's Ruin",
        "ZH": "弒神之舉"
      },
      "desc": {
        "EN": "Slay a patrolling Abyssal Executioner (FOE) in combat.",
        "ZH": "正面擊倒巡邏強敵「深淵處刑者 (FOE)」。"
      },
      "easter": true
    },
    "mad_king": {
      "title": {
        "EN": "Clarity in Madness",
        "ZH": "瘋王之怒"
      },
      "desc": {
        "EN": "Defeat a Floor Warden while Afflicted at 100 Stress.",
        "ZH": "在理智崩潰（100 壓力）狀態下擊敗守關領主。"
      },
      "easter": true
    },
    "pact_bearer": {
      "title": {
        "EN": "Pact-Bound Sovereign",
        "ZH": "禁忌行者"
      },
      "desc": {
        "EN": "Reach any Floor 12 ending while bound by 2 or more Abyssal Pacts.",
        "ZH": "同時背負 2 項以上深淵契約並攻克第 12 層達成結局。"
      },
      "easter": false
    },
    "lore_collector": {
      "title": {
        "EN": "Complete Chronicle",
        "ZH": "全知史官"
      },
      "desc": {
        "EN": "Collect all 15/15 Lore Shards in the Ashen Archive.",
        "ZH": "在灰燼檔案館集齊全部 15/15 份故事碎片。"
      },
      "easter": false
    },
    "wall_bonk": {
      "title": {
        "EN": "Iron Forehead (Easter Egg)",
        "ZH": "以頭搶地（隱藏彩蛋）"
      },
      "desc": {
        "EN": "Stubbornly walk into fortress walls 25 times in a single run.",
        "ZH": "在單局遠征中執著地撞擊堡壘石牆 25 次。"
      },
      "easter": true
    },
    "aurelia_savior": {
      "title": {
        "EN": "Crown of Ashes",
        "ZH": "灰燼之冠"
      },
      "desc": {
        "EN": "Conquer Floor 12 and reach any ending.",
        "ZH": "攻克第 12 層裂隙王座並達成任一結局。"
      },
      "easter": false
    },
    "spell_master": {
      "title": {
        "EN": "Archmage of the Terminal",
        "ZH": "終端機大魔導"
      },
      "desc": {
        "EN": "Cast the Forbidden Incantation without a typo 3 times.",
        "ZH": "跨局累計零失誤施放 3 次【禁咒・灰燼超新星】。"
      },
      "easter": false
    },
    "baaa_mistake": {
      "title": {
        "EN": "Baaa-d Pronunciation (Easter Egg)",
        "ZH": "咩咩大法師（隱藏彩蛋）"
      },
      "desc": {
        "EN": "Miscast an incantation and turn into a bleating sheep 3 times.",
        "ZH": "累計 3 次施法手抖唸錯古咒把自己變成綿羊。"
      },
      "easter": true
    },
    "vault_cracker": {
      "title": {
        "EN": "Master Safecracker",
        "ZH": "密室解鎖大師"
      },
      "desc": {
        "EN": "Crack 5 Secret Vault Rune Cipher Locks across your expeditions.",
        "ZH": "跨局累計破解 5 座密室符文密碼鎖。"
      },
      "easter": false
    },
    "puzzle_sage": {
      "title": {
        "EN": "Labyrinth Sage",
        "ZH": "迷宮智者"
      },
      "desc": {
        "EN": "Solve 8 Ancient Rune Stele puzzles across your expeditions.",
        "ZH": "跨局累計破解 8 座古代符文石碑謎題。"
      },
      "easter": false
    },
    "relic_hoarder": {
      "title": {
        "EN": "Relic Connoisseur",
        "ZH": "神裝鑑賞家"
      },
      "desc": {
        "EN": "Discover all 4 Legendary Relics in the Relics Codex.",
        "ZH": "在神裝圖鑑中完整收錄全部 4 件傳奇神裝。"
      },
      "easter": false
    },
    "iron_stomach": {
      "title": {
        "EN": "Fighting on Empty",
        "ZH": "飢腸轆轆的勝者"
      },
      "desc": {
        "EN": "Defeat a Floor Warden while at 0 Hunger.",
        "ZH": "在飽食度歸零（0）的飢餓狀態下擊敗守關領主。"
      },
      "easter": true
    },
    "flawless_warden": {
      "title": {
        "EN": "Untouchable Tactician",
        "ZH": "無傷破陣"
      },
      "desc": {
        "EN": "Defeat a Floor 6+ Warden without taking a single point of damage.",
        "ZH": "在第 6 層以上未承受任何傷害擊敗一位守關領主。"
      },
      "easter": false
    },
    "abyss_walker": {
      "title": {
        "EN": "Walker of the Endless",
        "ZH": "無盡深淵行者"
      },
      "desc": {
        "EN": "Reach Floor 16 in the Endless Abyss.",
        "ZH": "深入無盡深淵並抵達第 16 層。"
      },
      "easter": false
    }
  },
  "LEGEND_ITEMS": [
    {
      "code": "P",
      "icon": "🛡️",
      "bg": "rgba(57,197,207,0.22)",
      "fg": "#39c5cf",
      "label": {
        "EN": "Commander",
        "ZH": "指揮官"
      },
      "cat": "entity",
      "detail": {
        "EN": "You, the Expedition Commander. Move with [W/A/S/D] or D-Pad; bump enemies from the side or rear to trigger a 1.35× Ambush Strike.",
        "ZH": "玩家化身，遠征軍指揮官。以 [W/A/S/D] 或方向鍵移動；從側面或背後撞擊魔物可觸發 1.35 倍先攻伏擊。"
      }
    },
    {
      "code": "A",
      "icon": "🤝",
      "bg": "rgba(45,212,191,0.24)",
      "fg": "#99f6e4",
      "label": {
        "EN": "Stranded Ally",
        "ZH": "受困夥伴"
      },
      "cat": "interact",
      "detail": {
        "EN": "Stranded Survivor (Floor 4+, up to 2 companions). Autonomous AI allies help clear roamers and strike elites/bosses, but consume Gold & Hunger every 5 turns. Starving them, abandoning them, or refusing to rescue risks violent betrayal!",
        "ZH": "受困同行者（第 4 層起出現，最多同行 2 名）。無法由玩家操控，會自主清理小怪並在菁英／領主戰中協攻，但每 5 回合消耗金幣與飽食。資源不足、主動放棄或見死不救皆有高機率反目成仇！"
      }
    },
    {
      "code": "F",
      "icon": "👹",
      "bg": "rgba(218,54,51,0.34)",
      "fg": "#ff9490",
      "label": {
        "EN": "FOE Patrol",
        "ZH": "巡邏處刑者"
      },
      "cat": "monster",
      "detail": {
        "EN": "Abyssal Executioner (FOE, Floor 2+). Always visible through fog with a yellow arrow showing its next patrol step. Overwhelmingly strong—observe its loop and avoid it!",
        "ZH": "深淵處刑者（第 2 層起巡邏強敵）。即使隔著迷霧也能看見紅光與下一步箭頭。數值極高、難以正面力敵，請觀察巡邏路線繞開或誘導。"
      }
    },
    {
      "code": "H",
      "icon": "🐺",
      "bg": "rgba(248,81,73,0.24)",
      "fg": "#f85149",
      "label": {
        "EN": "Stalker",
        "ZH": "暗影獵手"
      },
      "cat": "monster",
      "detail": {
        "EN": "Shadow Stalker. Actively tracks your shortest path through walls. Multiplies to 2–3 stalkers in deeper floors and moves every turn once Bloodlust triggers.",
        "ZH": "暗影獵手。會沿最短路徑繞過牆壁持續追蹤你；第 4 層起同時出現 2～3 隻合圍，深層進入狂熱後每回合都會逼近。"
      }
    },
    {
      "code": "N",
      "icon": "☠️",
      "bg": "rgba(242,204,96,0.24)",
      "fg": "#f2cc60",
      "label": {
        "EN": "Nemesis",
        "ZH": "前世宿敵"
      },
      "cat": "monster",
      "detail": {
        "EN": "Bloodline Nemesis. Any creature that kills a previous commander ascends here with a title, new trait, and your stolen Legendary Relic. Slay it to reclaim your gear!",
        "ZH": "前世宿敵。過去曾擊殺你前任指揮官的魔物會晉升為具名領主並穿走你最貴的神裝，在原層數等候你前來血債血償。"
      }
    },
    {
      "code": "G",
      "icon": "👺",
      "bg": "rgba(227,130,54,0.22)",
      "fg": "#f5b378",
      "label": {
        "EN": "Clan Foe",
        "ZH": "地精派系"
      },
      "cat": "monster",
      "detail": {
        "EN": "Subterranean Clan (Goblin Raiders & Hex-Shamans). Roams autonomously and is hostile toward the Undead Legion—lure them together with Noise Decoy Stones to spark infighting!",
        "ZH": "地精氏族（掠奪者與咒術薩滿）。會在迷宮自主巡遊，與亡靈軍團處於敵對派系——可用噪音誘餌石引怪聚攏引發內鬥。"
      }
    },
    {
      "code": "K",
      "icon": "💀",
      "bg": "rgba(45,212,191,0.2)",
      "fg": "#99f6e4",
      "label": {
        "EN": "Undead Foe",
        "ZH": "亡靈派系"
      },
      "cat": "monster",
      "detail": {
        "EN": "Fallen Legion & Rift Beasts (Skeletons, Mourning Wraiths, Blight Hounds, Gargoyles). Wraiths inflict heavy Stress; armored foes take reduced physical hits unless pierced.",
        "ZH": "亡靈軍團與深淵魔獸（骸骨劍士、噬魂怨靈、腐化獵犬、石像鬼）。怨靈會造成高額理智壓力；重甲單位需用破甲技能或詠唱古咒貫穿。"
      }
    },
    {
      "code": "B",
      "icon": "👑",
      "bg": "rgba(188,140,255,0.24)",
      "fg": "#bc8cff",
      "label": {
        "EN": "Warden",
        "ZH": "守關領主"
      },
      "cat": "monster",
      "detail": {
        "EN": "Floor Warden (Boss). Guards the bastion seal. From Floor 4+, gains a 30% Frenzy Strike (1.5× DMG); Floor 8+ elites can devour your Map or HP UI until defeated.",
        "ZH": "守關領主（每層頭目）。第 4 層起具備 30% 狂暴重擊（1.5 倍傷）；第 8 層起更可能吞噬你的小地圖或血條介面，擊殺後方可還原。"
      }
    },
    {
      "code": "C",
      "icon": "🎁",
      "bg": "rgba(210,153,34,0.24)",
      "fg": "#f2cc60",
      "label": {
        "EN": "Chest/Mimic",
        "ZH": "寶箱／擬態"
      },
      "cat": "interact",
      "detail": {
        "EN": "Ancient Chest (or Mimic!). Yields Gold, supplies, Mystery Vials, Lore Shards, or Tomes—but ~18% of normal chests are razor-fanged Mimics that ambush you.",
        "ZH": "古代寶箱（或擬態怪）。可開出金幣、補給、未知藥瓶、故事碎片或秘典；但一般寶箱有約 18% 機率是偽裝的擬態寶箱怪。"
      }
    },
    {
      "code": "⚙",
      "icon": "⚙️",
      "bg": "rgba(96,165,250,0.22)",
      "fg": "#93c5fd",
      "label": {
        "EN": "Lever/Gate",
        "ZH": "解謎拉桿"
      },
      "cat": "interact",
      "detail": {
        "EN": "Rune Lever & Cipher Vault Door (L). Pull the blue lever to unseal the outer lock, then crack the Mastermind Rune Cipher on the stone door (L) to raid the secret vault! Gold Seal Levers (Floor 3+) weaken the Warden.",
        "ZH": "符文拉桿與密碼密室門（L）。先扳下藍色拉桿解除外鎖，再前往石門（L）破解「符文邏輯密碼鎖」方可進入密室！第 3 層起另有金色封印拉桿可削弱領主。"
      }
    },
    {
      "code": "Q",
      "icon": "🗿",
      "bg": "rgba(188,140,255,0.24)",
      "fg": "#e9d5ff",
      "label": {
        "EN": "Rune Stele",
        "ZH": "謎題石碑"
      },
      "cat": "interact",
      "detail": {
        "EN": "Ancient Rune Stele (Floor 2+). Solve its Lights-Out Matrix or Rune Logic puzzle to gain tactical rewards—like revealing the entire floor, shattering the Warden's armor, or soothing Stress—without spending a single HP!",
        "ZH": "古代謎題石碑（第 2 層起）。解開「3×3 熄燈矩陣」或「符文邏輯推演」即可免戰鬥獲得強力戰術回報：全圖透視、削弱領主護甲、大幅降壓回血或額外屬性點！"
      }
    },
    {
      "code": "🛢",
      "icon": "🛢️",
      "bg": "rgba(227,130,54,0.26)",
      "fg": "#ffbe85",
      "label": {
        "EN": "Barrel",
        "ZH": "易燃火藥桶"
      },
      "cat": "interact",
      "detail": {
        "EN": "Volatile Powder Barrel. Step into it to detonate a 2-tile blast that scorches nearby monsters, Shadow Stalkers, and elites.",
        "ZH": "易燃火藥桶。撞擊引爆後會對周圍 2 格內所有魔物、獵手與菁英造成高額範圍爆破傷害。"
      }
    },
    {
      "code": "🌀",
      "icon": "🌀",
      "bg": "rgba(57,197,207,0.26)",
      "fg": "#a5f3fc",
      "label": {
        "EN": "Extract",
        "ZH": "撤離傳送門"
      },
      "cat": "interact",
      "detail": {
        "EN": "Extraction Portal. Evacuate mid-run to safely bank 80% of your Gold and ALL Legendary Relics into your permanent Vault for future commanders.",
        "ZH": "撤離傳送門。危急或滿載時可放棄繼續攻層、安全撤回地表，將 80% 金幣與所有傳奇神裝永久存入跨局撤離金庫。"
      }
    },
    {
      "code": "$",
      "icon": "⚖️",
      "bg": "rgba(63,185,80,0.22)",
      "fg": "#3fb950",
      "label": {
        "EN": "Smuggler",
        "ZH": "黑市商販"
      },
      "cat": "interact",
      "detail": {
        "EN": "Abyssal Smuggler / Quartermaster. Sells rationed supplies (prices inflate +20% every 8 turns), Legendary Relics, Mystery Vial appraisal, and Abyssal Dice.",
        "ZH": "黑市商販／軍需官。販售限量常規補給（每 8 回合物價上漲 20%）、高價傳奇神裝，並提供未知藥瓶鑑定與深淵骰子賭局。"
      }
    },
    {
      "code": "🪦",
      "icon": "🪦",
      "bg": "rgba(139,148,158,0.22)",
      "fg": "#d0d7de",
      "label": {
        "EN": "Grave",
        "ZH": "前任墓碑"
      },
      "cat": "interact",
      "detail": {
        "EN": "Ancestral Gravestone. Marks where a previous commander fell. Pay respects to soothe 30 Stress & heal 15 HP, or excavate relics at the risk of Stress and Wraiths.",
        "ZH": "前任遠征軍墓碑。刻有上一位陣亡指揮官的死因紀錄。可選擇默哀祭拜降壓回血，或冒著壓力暴增與驚動怨靈的風險挖掘遺物。"
      }
    },
    {
      "code": "🩸",
      "icon": "🩸",
      "bg": "rgba(218,54,51,0.22)",
      "fg": "#ff9490",
      "label": {
        "EN": "Blood Altar",
        "ZH": "深淵祭壇"
      },
      "cat": "interact",
      "detail": {
        "EN": "Altar of Abyssal Pacts. Swear high-risk, high-reward dark pacts that grant run-long power paired with a permanent curse.",
        "ZH": "深淵契約血祭壇。可締結影響整場遠征的黑暗契約，獲得極強增益的同時背負對應詛咒。"
      }
    },
    {
      "code": "D",
      "icon": "🚪",
      "bg": "rgba(63,185,80,0.28)",
      "fg": "#7ee787",
      "label": {
        "EN": "Exit Gate",
        "ZH": "下層大門"
      },
      "cat": "interact",
      "detail": {
        "EN": "Stronghold Exit Gate. Unlocks once the Floor Warden (B) is defeated, leading to the Bastion Camp and the next depth.",
        "ZH": "下層堡壘大門。擊敗本層守關領主（B）後解除封印，踏入即可進入光復整備營地並進軍下一層。"
      }
    },
    {
      "code": "??",
      "icon": "🌫️",
      "bg": "#0d1118",
      "fg": "#6e7681",
      "label": {
        "EN": "Fog",
        "ZH": "未知迷霧"
      },
      "cat": "interact",
      "detail": {
        "EN": "Unexplored Fog & Flashing Traps (^). Hidden traps flash twice when entering your sight and vanish—memorize their tiles before stepping!",
        "ZH": "未知迷霧與閃現陷阱（^）。毒箭陷阱進入視野時只會閃爍兩下便隱沒回地板，務必記住位置避開！"
      }
    },
    {
      "code": "TM",
      "icon": "🏛️",
      "bg": "rgba(188,140,255,0.28)",
      "fg": "#e9d5ff",
      "label": {
        "EN": "Tester Monument",
        "ZH": "測試者紀念碑"
      },
      "cat": "interact",
      "detail": {
        "EN": "Ultra-rare Easter Egg! Marks where the developer died while debugging. Win Rock-Paper-Scissors for a full blessing or an exclusive weird Relic!",
        "ZH": "極低機率隱藏彩蛋！紀念作者當年為了 Debug 陣亡無數次的現場。猜拳獲勝有機會滿血回飽食降壓，或獲得獨一無二的莫名神裝！"
      }
    }
  ],
  "GUIDE_CARDS": [
    {
      "cls": "",
      "title": {
        "EN": "I. The Imperial Crusade",
        "ZH": "一、女皇的收復遠征"
      },
      "body": {
        "EN": "A century ago, monsters surged from the Rift beneath Aurelia. Generations of Imperial garrisons bled in the dark to shield the surface realm. Lead your vanguard across twelve fallen bastions, defeat the Wardens sealing each gate, and recover lost field logs from the depths.",
        "ZH": "百年前裂隙湧出無數魔物，帝國歷代戍衛軍浴血死守才保住地表和平。你將率軍深入十二座淪陷要塞、討伐盤踞各層的守關領主，並沿途回收失落軍團遺留的戰地殘頁，為王國重燃榮光。"
      }
    },
    {
      "cls": "warn",
      "title": {
        "EN": "II. Living Dungeon & Deadly Predators",
        "ZH": "二、動態生態、巡邏強敵與理智"
      },
      "body": {
        "EN": "Traps flash briefly when spotted and vanish—remember their tiles! Monsters roam and rival factions (Goblins vs Undead) kill each other—drop Noise Decoy Stones or detonate Powder Barrels. Watch the glowing red Executioner (FOE) arrow through the fog and NEVER fight it head-on early. Manage Stress or suffer Afflictions! In combat, try Typing Incantations (⌨️) for armor-piercing spells—just don't mistype! Beware Floor 8+ elites that can literally devour your Map or HP UI.",
        "ZH": "毒箭陷阱被看見時僅閃爍兩下便隱沒！魔物會自主漫遊，地精與亡靈相遇會爆發內鬥（可丟誘餌石坐收漁利、或炸火藥桶）。迷霧中紅光附帶箭頭的「巡邏處刑者」極度致命，請繞道避戰。黑暗與劇痛會累積理智壓力，滿百即陷入性格崩潰！ 戰鬥中可使用「⌨️ 詠唱古咒」限時打字施放破甲魔法——但手抖打錯會引發搞笑反噬！深入第 8 層後更要提防會直接「吞噬你血條或小地圖」的異化強敵。"
      }
    },
    {
      "cls": "gold",
      "title": {
        "EN": "III. Extraction Vault & Blood Nemesis",
        "ZH": "三、搜刮撤離金庫與宿敵復仇"
      },
      "body": {
        "EN": "Every floor hides a blue Extraction Portal—if you are battered yet rich, evacuate to bank 80% of your Gold and all Legendary Gear permanently in your Vault for future commanders! If a monster slays you, it gets promoted into a named Nemesis, steals your best gear, and waits for your next commander to seek vengeance.",
        "ZH": "每層皆藏有藍色「撤離傳送門」，危急時可帶走 80% 金幣與所有傳奇神裝存入跨局永久金庫！若不幸戰死，殺死你的魔物將晉升為具名「宿敵」並奪走你的神裝，靜候你派下一任指揮官前來血債血償。"
      }
    }
  ],
  "I18N": {
    "EN": {
      "title": "ASHES OF AURELIA: TWELVE BASTIONS",
      "subtitle": "A century ago, the Abyssal Rift tore open beneath Aurelia and drowned twelve ancestral bastions. Conquer all 12 strongholds—or descend into the Endless Abyss (Floor 13+).",
      "sfxOn": "🔊 Sound: ON",
      "sfxOff": "🔇 Sound: OFF",
      "archiveBtn": "Archive",
      "vaultBtn": "Vault",
      "nemesisBtn": "Nemeses",
      "achBtn": "Chronicle",
      "saveBtn": "Save",
      "menuBtn": "Title",
      "resumeBtn": "Resume Expedition",
      "langBtn": "🌐 繁體中文",
      "menuHeading": "Command the Expedition",
      "menuDesc": "Reclaim all twelve fallen bastions for the Empire, or evacuate with relics to arm the next vanguard. Glory to Aurelia.",
      "guideToggleShow": "📖 Read World Lore & Tactical Field Manual",
      "guideToggleHide": "📖 Hide Field Manual",
      "pickDiff": "Step 1 — Select Expedition Difficulty",
      "pickClass": "Step 2 — Appoint Commander & Deploy",
      "deployBtn": "Descend Into the Ash",
      "metaVault": "Extraction Vault",
      "metaLore": "Lore Shards",
      "metaNemesis": "Active Nemeses",
      "metaEndings": "Endings Reached",
      "metaEndless": "Deepest Floor",
      "captured": "RECLAIMED",
      "contested": "CONTESTED",
      "hp": "HP",
      "hunger": "Hunger",
      "stress": "Stress",
      "exp": "EXP",
      "atk": "ATK",
      "gold": "Gold",
      "tp": "TP",
      "ap": "AP",
      "str": "STR",
      "agi": "AGI",
      "int": "INT",
      "order": "Discipline",
      "compassion": "Mercy",
      "abyss": "Resonance",
      "turn": "Turn {n}",
      "vision": "Vision {v}",
      "floorBanner": "FLOOR {f} — {name}",
      "endlessFloor": "Abyssal Depth {f}",
      "miasmaTag": "☠️ Cursed Miasma (-1 Vision)",
      "bloodlustTag": "🩸 Stalkers in Bloodlust",
      "stealthTag": "🫥 Stealthed ({t} turns)",
      "nemesisTag": "☠️ Nemesis Hunts This Floor!",
      "foeTag": "👹 Executioner Patrolling",
      "ctrlHint": "Move [W/A/S/D] • Wait [Space] • Click Bag Items to Use",
      "waitBtn": "⏳ Wait",
      "healBtn": "Potion [H]",
      "rationBtn": "Ration [R]",
      "incenseBtn": "Incense [C]",
      "charBtn": "Build / Skills [K]",
      "skillActiveBtn": "⚡ Class Skill",
      "bagTitle": "Satchel (Click item to use)",
      "bagEmpty": "Empty",
      "gearTitle": "Legendary Relics",
      "logTitle": "Expedition Chronicle",
      "logReady": "Your torch catches fire. The cold stone hums beneath your boots...",
      "blocked": "Thick fortress masonry blocks your path.",
      "wallBonkHint": "Your forehead throbs against the stone... ({n}/10)",
      "starveWarn": "Your stomach knots—eat a Ration [R] before starvation drains your life!",
      "starveDmg": "Starvation gnaws away {dmg} HP!",
      "trapFlash": "Movement in the dark! Hidden traps briefly glinted nearby—memorize their tiles!",
      "trapHit": "SNAP! A concealed poison dart strikes for {dmg} HP, spills supplies (-{hLoss} Hunger), and adds +{st} Stress!",
      "leverPull": "You heave the Rune Lever! Distant stone grinds open—the sealed vault door is unlocked!",
      "doorLocked": "A rune-sealed stone door bars this chamber. Find the Rune Lever (⚙) on this floor!",
      "barrelBoom": "BOOM! The Powder Barrel erupts, blasting {count} nearby foe(s) for {dmg} damage!",
      "barrelEmpty": "You smash the Powder Barrel—fire scorches empty stone.",
      "decoyDrop": "You toss a ringing Noise Decoy Stone! Nearby monsters turn toward the clamor!",
      "flareUse": "Blinding flare light maps the entire floor and permanently exposes every trap!",
      "blinkUse": "Space folds around you—you blink to a distant corridor!",
      "hunterNear": "Rapid footsteps close in behind the torchlight—a Shadow Stalker has your scent!",
      "stalkerCount": "{n} Shadow Stalkers prowl this floor.",
      "infightHit": "Faction Clash! {a} strikes {b} for {dmg} damage!",
      "infightKill": "Faction Carnage! {a} slew {b} in the dark!",
      "foeCrush": "The Abyssal Executioner trampled {name} along its patrol route!",
      "bossWin": "{boss} has fallen! Reach the Exit Gate (D) to claim this bastion!",
      "exitLocked": "The bastion exit (D) is sealed! Defeat the Floor Warden (B) first.",
      "miasmaEnter": "Cursed Miasma rises from the chasm—torch Vision shrinks by 1!",
      "descended": "You descend into Floor {f}: {name} ({size}×{size}).",
      "savedMsg": "Expedition progress saved.",
      "healedMsg": "Drank {item}. HP restored to {hp}/{maxHp}.",
      "noHeal": "No potion available, or HP is already full.",
      "ateMsg": "Ate Travel Ration. Hunger: {hg}/{maxHg}.",
      "noRation": "No Ration left, or Hunger is already full.",
      "incenseMsg": "Burned Calming Incense. Stress fell to {st}/100.",
      "noIncense": "No Calming Incense, or your mind is already calm.",
      "tonicMsg": "Drank Power Tonic! Permanently gained +4 ATK.",
      "mysteryDrink": "You uncork the {vial}... It is [{eff}]! {desc}",
      "lvlUp": "RANK UP! Reached Lv.{lv} (+8 Max HP, +1 AP{tpBonus})!",
      "afflictTrigger": "MIND SHATTERED! At 100 Stress, you fall into [{aff}]!",
      "afflictCure": "Your breathing steadies—[{aff}] has subsided.",
      "paranoidRefuse": "PARANOID! You slap the bottle away, convinced it is poisoned!",
      "fearfulFlee": "FEARFUL! Panic seizes your legs—you recoil backward!",
      "frenziedRefuseRun": "FRENZIED! Bloodlust blinds you—you refuse to retreat!",
      "ambushNotice": "🗡️ AMBUSH STRIKE! Catching the foe unaware grants a free critical opening blow!",
      "mimicAmbush": "TREACHERY! The chest snaps open with razor fangs—it's a Mimic! (+18 Stress)",
      "chestGold": "Ancient coffer yielded {gold} Gold!",
      "chestItem": "Found [{item}] inside the chest!",
      "chestVial": "Found an unidentified [{vial}] inside the chest!",
      "chestRelic": "JACKPOT! Discovered Legendary Relic [{gear}] inside the chest!",
      "chestTome": "Uncovered a Tome of War! (+1 Talent Point & +1 Attribute Point)",
      "chestLore": "Recovered Lore Shard: [{title}]!",
      "chestFull": "Satchel full—salvaged the find for 25 Gold.",
      "ashCleaverUse": "🔱 Ashen Purger erupts! Incinerated {killed} foe(s) and scorched elites nearby!",
      "voidCloakUse": "🧥 Voidshroud Cloak wraps you in shadow—Stealthed for 5 turns!",
      "smokeVeilUse": "💨 Smoke Veil! You vanish into the mist for {t} turns!",
      "censerUse": "🕯️ Tranquil Censer calms your nerves (-{amt} Stress)!",
      "skillNotUnlocked": "Unlock this class skill in Build / Skills [K] first.",
      "skillOnCd": "Skill is recharging ({cd} turns left).",
      "combatTitle": "COMBAT — {enemy}",
      "heroStat": "Commander",
      "enemyStat": "Opponent",
      "attackBtn": "⚔️ Strike",
      "combatHealBtn": "🧪 Potion",
      "runBtn": "🏃 Retreat ({rate}%)",
      "hitMsg": "You strike {enemy} for {dmg} damage.",
      "critMsg": "CRITICAL! You cleave {enemy} for {dmg} damage!",
      "dodgeMsg": "AGILE DODGE! You sidestep {enemy}'s attack!",
      "shieldReflectMsg": "Shield Wall cuts the blow to {dmg} and reflects {ref} damage!",
      "enemyHitMsg": "{enemy} hits you for {dmg} damage!",
      "enemyStressMsg": "{enemy}'s dread aura adds +{st} Stress!",
      "frenzyHitMsg": "BRUTAL BLOW! {enemy} slams you for {dmg} damage!",
      "nemesisStealMsg": "VENDETTA! {name} rose from your fallen bloodline and claimed [{gear}]!",
      "nemesisReclaimMsg": "VENGEANCE FULFILLED! Slaying {name} reclaimed [{gear}] and +{gold} Gold!",
      "escapeFailMsg": "Retreat blocked! {enemy} strikes as you turn!",
      "escapeHunterMsg": "Escaped the Shadow Stalker, taking {dmg} backstab damage!",
      "escapeAegisMsg": "Aegis of the First Pact deflected the Stalker's backstab!",
      "escapeNormalMsg": "Slipped away from {enemy}.",
      "defeatEnemyMsg": "Vanquished {enemy} (+{gold} Gold).",
      "marketTitle": "{loc} (Inflation {inf}×)",
      "marketLocFloor": "Abyssal Smuggler",
      "marketLocCamp": "Garrison Quartermaster",
      "marketQuota": "Floor Supply Quota: {left}/{max} standard buys remaining",
      "quotaExhausted": "Standard supply quota exhausted for this floor. Relics, Appraisal & Dice remain open.",
      "tabSupplies": "Supplies",
      "tabRelics": "Legendary Relics",
      "tabServices": "Appraise & Dice",
      "appraiseBtn": "🔍 Appraise All Mystery Vials (20 Gold)",
      "appraiseDone": "All mystery vials in your satchel have been identified!",
      "appraiseNone": "No unidentified vials in your satchel.",
      "gambleBtn": "🎲 Abyssal Dice (Wager 25 Gold: 50% win 55 Gold)",
      "boughtMsg": "Purchased [{item}].",
      "alreadyOwned": "Already equipped or owned.",
      "noGoldBag": "Not enough Gold, or satchel is full.",
      "need25g": "Need at least 25 Gold.",
      "gambleWin": "Lucky roll! Won 55 Gold (+30 net profit)!",
      "gambleLose": "The dice turn cold—lost 25 Gold.",
      "closeBtn": "Close",
      "portalTitle": "🌀 EXTRACTION PORTAL",
      "portalDesc": "A shimmering rift leads straight back to the surface camp. Evacuating ends this expedition safely—banking {pct}% of your Gold ({bankGold} Gold) and ALL Legendary Relics permanently into your Extraction Vault for future commanders.",
      "portalEndNote": "You have reached Floor 10+! Extracting now will also unlock Ending V: The Witness Beyond the Sea.",
      "portalConfirm": "🌀 Extract Now & Bank Loot",
      "portalStay": "Stay and Press Deeper",
      "shrineTitle": "🪦 ANCESTRAL GRAVESTONE",
      "shrineDesc": "Here lies {name}, felled on Floor {floor} ({cause}). A weathered crest rests beside their bones.",
      "shrinePray": "🙏 Pay Respects (-30 Stress & +15 HP Blessing)",
      "shrineLoot": "⛏️ Excavate Relics (+40 Gold & 1 Item, +24 Stress, risk waking Wraith)",
      "altarTitle": "🩸 ALTAR OF ABYSSAL PACTS",
      "altarDesc": "Carved in obsidian, the altar offers immense power bound to an eternal curse. Pacts last for the entire run.",
      "pactSign": "Sign Pact",
      "pactSigned": "Bound",
      "campTitle": "BASTION RECLAIMED — {name}",
      "campTax": "Garrison Tribute: +{gold} Gold",
      "campHeal": "🔥 Campfire Rest (+25% HP, -20 Stress, once per bastion)",
      "campMarket": "🏪 Garrison Quartermaster",
      "campBuild": "🌳 Attributes, Skills & Titles",
      "marchBtn": "March to Floor {next} →",
      "buildTitle": "COMMANDER DEVELOPMENT",
      "tabAttrs": "Attributes ({ap})",
      "tabSkills": "Class Skills ({tp})",
      "tabTitles": "Titles",
      "strDesc": "+2 ATK & +4% Crit Damage per point.",
      "agiDesc": "+2% Dodge, +2% Crit Chance & +2% Escape per point.",
      "intDesc": "+3 Potion/Incense heal, +8% Skill DMG & Stress resistance per point.",
      "upgradeBtn": "+1 Upgrade",
      "maxBtn": "MAX",
      "equipBtn": "Equip",
      "equippedBtn": "Equipped",
      "lockedBtn": "Locked",
      "vaultTitle": "🏦 PERMANENT EXTRACTION VAULT",
      "vaultDesc": "Gold and Legendary Relics safely extracted from previous expeditions. Withdraw gear before or during any run!",
      "vaultGold": "Banked Gold: {gold}",
      "vaultWithdrawGold": "Withdraw 50 Gold into Run",
      "vaultWithdrawGear": "Equip [{gear}]",
      "vaultEmptyGear": "No Legendary Relics stored yet. Extract through a Portal (🌀) with relics to bank them!",
      "archiveTitle": "📚 ASHEN ARCHIVE — LORE SHARDS",
      "archiveProgress": "Collected {n}/{total} Shards",
      "nemesisTitle": "☠️ BLOODLINE NEMESIS ROSTER",
      "nemesisEmpty": "No active Nemeses. Any creature that slays a commander will ascend here with stolen gear.",
      "achTitle": "🏆 EXPEDITION CHRONICLE",
      "endingChoiceTitle": "THE TWELFTH GATE — FINAL VERDICT",
      "endingChoiceDesc": "The Sovereign of the Living Seal kneels in silence before you. The Rift hums behind the broken throne. Guided by your convictions across twelve bastions, choose the fate of Aurelia:",
      "enterEndlessBtn": "🕳️ Descend Into Endless Abyss (Floor 13+)",
      "returnTitleBtn": "Return to Title",
      "permadeath": "EXPEDITION FALLEN",
      "pdLine": "{name} fell on Floor {floor}: {cause}",
      "pdStats": "Mode: {diff} • Floor: {floor} • Slain: {kills} • Crits: {crits} • Turns: {turns}",
      "pdPurge": "This commander's tale ends here—yet your Vault, Lore Archive, and Nemesis bloodline endure.",
      "causeStarve": "Succumbed to starvation in the dark.",
      "causeTrap": "Felled by a poisoned dart trap.",
      "causeEnemy": "Slain by {enemy}.",
      "causeBackstab": "Bled out from a Shadow Stalker's backstab.",
      "causeFrenzy": "Consumed by self-inflicted frenzy.",
      "causeVial": "Poisoned by Abyssal Bile.",
      "incantBtn": "⌨️ Chant Spell",
      "incantPickTitle": "SELECT ANCIENT INCANTATION",
      "incantPickHint": "Longer chants unleash stronger armor-piercing magic—mistyping or timing out triggers chaotic backfire!",
      "incantTier1": "Tier I • Short",
      "incantTier2": "Tier II • Medium",
      "incantTier3": "Tier III • Forbidden",
      "incantTypeHint": "Case-insensitive! On desktop, pressing English keys works directly even in Chinese IME mode!",
      "incantInputPlaceholder": "TYPE CHANT HERE...",
      "incantTimeLeft": "Time: {sec}s",
      "incantCancel": "Cancel Chant",
      "incantSuccess": "✨ INCANTATION COMPLETE! [{spell}] blasts {enemy} for {dmg} piercing damage!",
      "incantSuccessHeal": "✨ [{spell}] also soothes {st} Stress!",
      "incantSuccessWard": "✨ [{spell}] surrounds you with an Iron Ward for 1 turn!",
      "incantFailTypo": "💥 TONGUE-TIED! Typo shattered the spell — [{backfire}]!",
      "incantFailTimeout": "⌛ TIME'S UP! The chant collapsed — [{backfire}]!",
      "sheepBanner": "🐑 POLYMORPHED INTO A SHEEP! You can only bleat this turn!",
      "sheepBaaBtn": "🐑 Baa...! (Skip Turn)",
      "sheepBaaLog": "🐑 You let out a heroic 'BAAA!' while the enemy stares in disbelief.",
      "slimeBanner": "✨ GOLDEN SLIME! Defeat this transmuted treasure blob for massive Gold!",
      "slimeName": "Giant Golden Slime",
      "devourMapTag": "👾 MAP DEVOURED (Slay Foe to Restore)",
      "devourHpTag": "👾 HP BAR DEVOURED (Blind Health)",
      "devourMapTrigger": "👾 META CURSE! {enemy} bit off your MINIMAP UI—the dungeon turns to static until it dies!",
      "devourHpTrigger": "👾 META CURSE! {enemy} swallowed your HP BAR—your health is now hidden (???/???)!",
      "devourRestored": "✨ INTERFACE RECLAIMED! Slaying {enemy} restored your stolen UI!",
      "blindHpText": "??? / ???",
      "blindHpHeartHint": "💓 Your vision pulses crimson—you are critically wounded!",
      "codexBtn": "Monsters & Rules",
      "codexTitle": "FIELD CODEX — MONSTERS, SYMBOLS & RULES",
      "codexTabAll": "All Symbols (17)",
      "codexTabMonsters": "Foes & Factions (6)",
      "codexTabObjects": "Puzzles, Traps & Objects (11)",
      "codexTabRules": "Core Mechanics",
      "leverVaultTag": "⚙️ Vault Lever: {status}",
      "leverSealTag": "🔮 Seal Lever: {status}",
      "leverSyncTag": "⏳ Seal Sync Timer: {turns} turns left!",
      "leverVaultPull": "You pull the Vault Lever! The secret stone door (L) slides open!",
      "leverSealPullSingle": "🔮 You activate the Seal Lever! Ancient wards drain 25% of the Floor Warden's HP & ATK and disarm half the traps!",
      "leverSealFirst": "🔮 First Seal Lever ignited! Synchronize the second Seal Lever within {turns} turns before the rune cools!",
      "leverSealSyncDone": "🔮 RESONANCE COMPLETE! Both Seal Levers synchronized—the Floor Warden is weakened by 30% and traps shatter!",
      "leverSealReset": "💨 The first Seal Lever cooled down before synchronization—both Seal Levers have reset!",
      "victoryTitle": "VICTORY — {enemy}",
      "victoryRounds": "Rounds",
      "victoryDmgDealt": "Damage Dealt",
      "victoryDmgTaken": "Damage Taken",
      "victoryCrits": "Critical Hits",
      "victoryRewardsHeader": "Spoils & Battle Summary",
      "victoryGold": "🪙 Gold Earned: +{gold}",
      "victoryExp": "✨ Experience: +{exp} EXP ({cur}/{max})",
      "victoryLevelUp": "⭐ RANK PROMOTED! Reached Lv.{lv} (+8 Max HP, +1 AP{tpBonus})",
      "victoryLootRelic": "🔱 Legendary Relic Acquired: [{gear}]",
      "victoryLootReclaim": "☠️ Vengeance Reclaimed: [{gear}]",
      "victoryLootItem": "🎒 Supply Dropped: [{item}]",
      "victoryLootLore": "📜 Lore Shard Recovered: [{title}]",
      "victoryPassiveHeal": "💚 Post-Battle Recovery: +{hp} HP",
      "victoryPassiveStress": "🕯️ Mind Steadies: -{st} Stress",
      "victoryBossGate": "🚪 Floor Warden vanquished! The Exit Gate (D) is now unsealed!",
      "victoryContinueBtn": "Continue Exploring [Enter]",
      "victoryBuildBtn": "🌳 Spend Points ({ap} AP / {tp} TP)",
      "victoryTagAmbush": "🗡️ Ambush Strike",
      "victoryTagSlime": "✨ Golden Slime Bonus",
      "victoryTagBoss": "👑 Floor Warden",
      "victoryTagFoe": "👹 Executioner Slain",
      "victoryTagNemesis": "☠️ Nemesis Avenged",
      "victoryTitleAmbushKill": "AMBUSH ASSASSINATION — {enemy}",
      "victoryTagAmbushKill": "🗡️ Instant Ambush Kill",
      "codexTabRelics": "Legendary Relics ({n}/{tot})",
      "relicCodexBtn": "Relics Codex",
      "monsterCodexBtn": "Monsters & Foes",
      "objectCodexBtn": "Traps, Levers & Icons",
      "relicCodexProgress": "Discovered {n}/{tot} Legendary Relics",
      "relicCodexBonus": "Complete 4/4: Permanent -10% Relic price at all merchants!",
      "relicCodexBonusActive": "✨ Collection Complete! Permanent -10% Relic price active!",
      "relicDiscovered": "✨ Discovered",
      "relicUndiscovered": "🔒 Not Yet Obtained",
      "relicTypeActive": "Active (CD {cd})",
      "relicTypePassive": "Passive",
      "relicPriceTag": "Base Price: {p} Gold",
      "relicObtainLabel": "How to Obtain",
      "relicTipLabel": "Tactical Tip",
      "relicEquippedNow": "Equipped in Run",
      "relicInVault": "Stored in Vault",
      "relicDiscoveredToast": "🔱 Relics Codex Updated: [{gear}]!",
      "floorRationAuto": "🍖 Quartermaster Supply: Received +1 Travel Ration upon descending to Floor {f}!",
      "floorRationEatAuto": "🍖 Satchel full—you immediately ate your Floor {f} issue Ration (+45 Hunger)!",
      "relicNoStockEarly": "🔒 Abyssal Relic caravans only reach Floor 4 and deeper.",
      "relicNoStockToday": "📦 No Legendary Relics arrived in this floor's smuggler shipment (35% chance per floor from F4+).",
      "relicStockBanner": "✨ Rare Arrival! Only 1 Legendary Relic is in stock on this floor:",
      "intentLabel": "Next Enemy Intent",
      "intentStrike": "⚔️ Preparing a standard strike (~{dmg} DMG)",
      "intentHeavy": "🔥 CHARGING HEAVY BLOW (~{dmg} DMG)! Brace, Ward, or Retreat!",
      "intentGuard": "🛡️ RAISING IRON GUARD (-60% normal attack DMG — use Armor-Piercing Skills or Chant!)",
      "intentStress": "🧠 GATHERING DREAD AURA (+{st} Stress & strike)",
      "guardReducedMsg": "🛡️ {enemy}'s Iron Guard deflected 60% of your normal blow!",
      "vaultOuterUnlocked": "⚙️ Outer seal disengaged! Now approach the Vault Door (L) to crack its Rune Cipher Lock!",
      "vaultCipherTitle": "🔐 SECRET VAULT — RUNE CIPHER LOCK",
      "vaultCipherDesc": "Deduce the hidden {len}-rune sequence! After each guess: Green [A] = right rune in right slot; Gold [B] = right rune in wrong slot. ({left} tries left)",
      "vaultCipherSubmit": "🔓 Test Sequence",
      "vaultCipherClear": "Clear",
      "vaultCipherSuccess": "🔓 CIPHER CRACKED! The Vault stone door grinds open — claim the secret chamber!",
      "vaultCipherFail": "⚡ WRONG SEQUENCE! Arcane backlash zaps you (+8 Stress, -6 HP) and scrambles the lock!",
      "steleTitle": "🗿 ANCIENT RUNE STELE",
      "steleLightsDesc": "Tap any rune tile to flip itself and its 4 orthogonal neighbors. Illuminate ALL 9 tiles to awaken the stele's blessing! (Moves: {moves})",
      "steleResetBtn": "↺ Reset Board",
      "steleSolvedLog": "🗿 RUNE STELE SOLVED! {reward}",
      "steleRewardMap": "Full floor map & all hidden traps permanently revealed (+45 EXP)!",
      "steleRewardWarden": "Floor Warden's armor shattered & ATK weakened by 15% (+1 AP)!",
      "steleRewardHeal": "Soothing light restores +30 HP & clears 28 Stress (+50 EXP)!",
      "steleRewardGold": "Hidden cache opens: +65 Gold & +1 Noise Decoy Stone (+45 EXP)!",
      "vaultHintDoorLocked": "The Vault Door (L) has an outer mechanical lock! Pull the blue Rune Lever (⚙) first.",
      "puzzleSolvedTag": "🗿 Stele Solved",
      "vaultCipherReadyTag": "🔐 Vault Cipher Ready (Go to L)",
      "marketBagHeader": "Your Satchel ({cur}/{max})",
      "marketGearHeader": "Equipped Relics",
      "marketOwnedQty": "Owned: {n}",
      "incantTierChaos": "Chaos • Random",
      "incantCdReady": "CD {cd}",
      "incantCdWait": "CD {cd} left",
      "incantRandomPreview": "8 RANDOM LETTERS",
      "incantSuccessHp": "✨ [{spell}] restores +{hp} HP!",
      "incantSuccessWeaken": "✨ [{spell}] chills {enemy}, cutting its ATK!",
      "incantSuccessShatter": "✨ [{spell}] shattered all of {enemy}'s Armor!",
      "puzzleHintBtn": "💡 Buy Hint ({cost}G)",
      "puzzleSkipBtn": "🚪 Backdoor Bypass ({cost}G)",
      "puzzleNoGold": "Not enough Gold ({cost}G needed)!",
      "vaultHintMsg": "💡 Arcane Hint: Slot #{slot} is {rune}!",
      "vaultHintAllRevealed": "All rune slots have already been revealed!",
      "vaultBackdoorLog": "🚪 Paid {cost}G to bribe the lock spirits — Vault Door (L) bypassed!",
      "steleHintMsg": "💡 Optimal Hint: Tap the glowing gold tile (Row {r}, Col {c})!",
      "steleBackdoorLog": "🚪 Paid {cost}G to force-activate the Ancient Stele! {reward}",
      "allyTitle": "Companions",
      "allyUpkeepFmt": "Upkeep: {g}G & {h} Hunger / 5t",
      "allyAbandonBtn": "Abandon",
      "strayModalTitle": "🤝 STRANDED SURVIVOR — {name}",
      "strayModalDesc": "A battered expedition survivor huddles in the dark. You cannot control them directly—they act autonomously to clear mobs and assist against elites/bosses, consuming {g} Gold & {h} Hunger every 5 turns.",
      "strayRecruitBtn": "🤝 Rescue & Recruit ({cur}/2)",
      "strayFullBtn": "Party Full (2/2) — Cannot Recruit",
      "strayRefuseBtn": "🚪 Leave Them Behind (70% Betrayal Risk!)",
      "strayJoinedLog": "🤝 {name} joined your expedition! (Upkeep: {g}G & {h} Hunger / 5 turns)",
      "strayRefuseCalm": "😞 {name} curses your cold heart (+10 Stress) and vanishes into the dark.",
      "strayRefuseBetray": "💢 BETRAYAL! {name} snaps at your refusal and attacks you in fury!",
      "allyUpkeepPaid": "🍖 Paid companion upkeep (-{g}G, -{h} Hunger).",
      "allyStarveLeave": "💔 Out of resources! {name} abandoned your party!",
      "allyStarveBetray": "💢 RESOURCE MUTINY! Unable to pay upkeep, {name} turns hostile and attacks you!",
      "allyAbandonCalm": "💔 You dismissed {name}. They depart bitterly (+8 Stress).",
      "allyAbandonBetray": "💢 BETRAYAL! {name} refuses to be cast aside and lunges at you!",
      "allyFieldHit": "🤝 {ally} intercepted {enemy} for {dmg} damage!",
      "allyFieldKill": "🤝 {ally} autonomously slew {enemy} (+{gold}G)!",
      "allyCombatHit": "🤝 {ally} assists with a follow-up strike on {enemy} for {dmg} damage!",
      "betrayedAllyPrefix": "Betrayed {name}",
      "rankBtn": "Hall of Fame",
      "cmdNameLabel": "🪪 Commander Name",
      "cmdNamePlaceholder": "Enter commander name (default: Nameless)",
      "defaultCmdName": "Nameless",
      "lbTitle": "🏅 LOCAL HALL OF FAME (TOP 15)",
      "lbSub": "Ranked by Score = (Floor×150 + Kills×12 + Crits×5 + Gold + Relics×120 + Outcome Bonus) × Difficulty × Speed Efficiency (fewer turns = higher multiplier!).",
      "lbEmpty": "No completed expeditions recorded yet. Finish, extract, or fall in a normal run to claim your rank!",
      "lbOutcomeEnding": "✨ Cleared",
      "lbOutcomeExtract": "🌀 Extracted",
      "lbOutcomeFallen": "💀 Fallen",
      "lbCopyBtn": "📋 Copy",
      "lbCopiedToast": "📋 Run summary copied to clipboard!",
      "lbRecordedToast": "🏅 Recorded in Hall of Fame! Score: {score}",
      "lbSkippedTester": "🧪 Tester Mode active — run excluded from Hall of Fame.",
      "testerPassTitle": "🔐 SECRET TESTER CHANNEL",
      "testerPassDesc": "Developer-only debug channel. Enter the secret passcode to unlock sandbox tools & disable leaderboard recording.",
      "testerPassPlaceholder": "Enter passcode...",
      "testerPassUnlock": "Unlock Channel",
      "testerPassWrong": "Incorrect passcode.",
      "testerTitle": "🧪 TESTER / DEBUG CHANNEL (PRIVATE)",
      "testerModeOn": "🟢 Tester Mode: ON (Runs will NOT be recorded to Hall of Fame)",
      "testerModeOff": "⚪ Tester Mode: OFF (Normal runs WILL be recorded to Hall of Fame)",
      "testerToggleBtn": "Toggle Tester Mode (No Leaderboard)",
      "testerSectionTools": "In-Run Debug Tools (Using any tool marks current run as Tester)",
      "testerNoRun": "Start an expedition first to use in-run debug tools.",
      "testerHealBtn": "💊 Full HP/Hunger/0 Stress",
      "testerGoldBtn": "🪙 +500 Gold & +3 AP/TP",
      "testerMapBtn": "🗺️ Reveal Map & Traps",
      "testerRelicBtn": "🔱 Grant Random Relic",
      "testerAllyBtn": "🤝 Spawn Ally Nearby",
      "testerJumpLabel": "Jump Directly to Floor:",
      "testerCleanLb": "🗑️ Clear Entire Hall of Fame",
      "testerCleanLbDone": "🧹 Hall of Fame cleared!",
      "testerDeleteRow": "Delete",
      "testerExitSession": "🔒 Hide Tester Channel",
      "legendToggleShow": "🗺️ Show Map Symbol Legend",
      "legendToggleHide": "🗺️ Hide Map Symbol Legend",
      "bagExpandBtn": "🎒 Expand Satchel (+4 Slots) — {cost}G",
      "bagExpandMax": "🎒 Satchel Maxed ({max} Slots)",
      "bagExpandDone": "🎒 Satchel expanded! Capacity is now {max} slots.",
      "epitaphLabel": "🪦 Leave an Epitaph (shown on your gravestone in future runs):",
      "epitaphPlaceholder": "Write your final words...",
      "epitaphDefault": "They died before they could utter a final word.",
      "epitaphSaveBtn": "💾 Save Epitaph",
      "epitaphSavedToast": "🪦 Epitaph carved into stone!",
      "shrineEpitaphTitle": "Carved Epitaph:",
      "shrineStrangerTag": "Wanderer's Grave",
      "shrineOwnTag": "Your Former Commander",
      "tmTitle": "🏛️ TESTER'S MONUMENT (ULTRA-RARE)",
      "tmIntro": "'Here lies the Developer—slain 47 times while testing traps, Mimics, and typo backfires. You're lucky to stumble upon this monument! Beat me in Rock-Paper-Scissors and I might bless you... or hand over a weird artifact I forgot to delete.'",
      "tmRock": "✊ Rock",
      "tmPaper": "🖐️ Paper",
      "tmScissors": "✌️ Scissors",
      "tmTie": "🤝 Draw! ({p} vs {m}) — 'Heh, reading my mind? Go again!'",
      "tmWinBless": "🎉 YOU WIN! ({p} beats {m}) — 'Fine, take this debug blessing!' (+70% HP, +60 Hunger, -40 Stress!)",
      "tmWinRelic": "🎉 YOU WIN! ({p} beats {m}) — 'Whoa, nice read! Take this bizarre thing I left in the code:' [{gear}]!",
      "tmLoseLaugh": "😂 YOU LOSE! ({p} loses to {m}) — 'Hahaha! Can't even beat a dead tester's tombstone? Good luck surviving Floor 12!'",
      "tmLoseRation": "😂 YOU LOSE! ({p} loses to {m}) — 'Oof, tragic. Here, take a pity Travel Ration so you don't starve on me.'",
      "duckUseLog": "🦆 QUACK!! The Rubber Duck #404 confuses {count} nearby foe(s) and soothes 15 Stress!",
      "duckGoldLog": "🦆 Rubber Duck #404 squeaks—you somehow found +{gold} stray Gold on the floor!",
      "testerSpawnTmBtn": "🏛️ Spawn Tester Monument",
      "hubBtn": "Archive & Codex",
      "hubVault": "Vault",
      "hubArchive": "Archive",
      "hubNemesis": "Nemeses",
      "hubRank": "Hall of Fame",
      "hubAch": "Chronicle",
      "hubCodex": "Codex",
      "welcomeBtn": "How to Play",
      "welcomeTitle": "⚔️ FIRST-TIME PLAYER GUIDE — QUICK START",
      "welcomeSub": "New to Ashes of Aurelia? Follow these 4 simple steps to start your expedition right away:",
      "welcomeStep1Title": "1. Appoint Your Commander",
      "welcomeStep1Body": "Enter a commander name, pick a difficulty (Hardcore is recommended for first runs), and choose a class: Vanguard (tanky), Shadow Ranger (half hunger drain & wider vision), or Alchemist (20% shop discount & stronger potions).",
      "welcomeStep2Title": "2. Explore & Conquer Each Floor",
      "welcomeStep2Body": "Move with [W/A/S/D] or the on-screen D-Pad to clear fog. Your core goal on every floor: defeat the Floor Warden (👑 B), then step into the Exit Gate (🚪 D) to advance through all 12 bastions!",
      "welcomeStep3Title": "3. Combat & Typing Incantations",
      "welcomeStep3Body": "Bump into monsters to fight (flanking from behind/side triggers a 1.35× Ambush Crit!). In battle, try [⌨️ Chant Spell] to type ancient words for armor-piercing magic—watch out, a typo triggers chaotic backfires like turning into a sheep!",
      "welcomeStep4Title": "4. Survive, Solve & Extract",
      "welcomeStep4Body": "Watch 3 vital bars: HP [H], Hunger [R], and Stress [C]. Pull Rune Levers (⚙) & solve Stele Puzzles (🗿) for rewards. Low on HP but rich in loot? Step into a blue Extraction Portal (🌀) to bank Gold & Relics permanently!",
      "welcomeKeysTitle": "Quick Controls",
      "welcomeKeysList": "[W/A/S/D] Move  •  [Space] Wait  •  [H] Potion  •  [R] Ration  •  [C] Incense  •  [K] Skills  •  [L] Language",
      "welcomeDontShow": "Don't show this guide automatically on startup",
      "welcomeStartBtn": "🚀 Got It — Let's Play!",
      "welcomeBackdropHint": "Tip: You can click any blank area outside a popup window to close it."
    },
    "ZH": {
      "title": "灰燼邊境：十二重堡壘",
      "subtitle": "百年前深淵裂隙撕開大地，魔物吞沒了十二座先祖要塞。率軍收復全部 12 座要塞、封印裂隙王座，或繼續踏入無盡深淵（第 13 層起）。",
      "sfxOn": "🔊 音效：開",
      "sfxOff": "🔇 音效：關",
      "archiveBtn": "檔案館",
      "vaultBtn": "撤離金庫",
      "nemesisBtn": "宿敵名冊",
      "achBtn": "戰績圖鑑",
      "saveBtn": "存檔",
      "menuBtn": "返回標題",
      "resumeBtn": "繼續上次遠征",
      "langBtn": "🌐 English",
      "menuHeading": "展開遠征",
      "menuDesc": "為帝國奪回十二座淪陷的地下要塞，或透過撤離傳送門帶回神裝武裝後繼者。榮光歸於奧瑞利亞。",
      "guideToggleShow": "📖 展開世界觀序幕與戰術指南",
      "guideToggleHide": "📖 收合戰術指南",
      "pickDiff": "第一步 — 選擇遠征難度",
      "pickClass": "第二步 — 任命指揮官並出征",
      "deployBtn": "踏入灰燼要塞",
      "metaVault": "撤離金庫",
      "metaLore": "故事碎片",
      "metaNemesis": "現役宿敵",
      "metaEndings": "已達成結局",
      "metaEndless": "最深抵達層數",
      "captured": "已光復",
      "contested": "交戰中",
      "hp": "生命",
      "hunger": "飽食",
      "stress": "壓力",
      "exp": "經驗",
      "atk": "攻擊",
      "gold": "金幣",
      "tp": "天賦點",
      "ap": "屬性點",
      "str": "力量",
      "agi": "敏捷",
      "int": "智力",
      "order": "軍紀",
      "compassion": "仁心",
      "abyss": "共鳴",
      "turn": "第 {n} 回合",
      "vision": "視野 {v} 格",
      "floorBanner": "第 {f} 層 — {name}",
      "endlessFloor": "無盡深淵 第 {f} 層",
      "miasmaTag": "☠️ 深淵瘴氣（視野 -1）",
      "bloodlustTag": "🩸 獵手狂熱（每步緊逼）",
      "stealthTag": "🫥 潛行隱匿（剩餘 {t} 回合）",
      "nemesisTag": "☠️ 前世宿敵正於本層徘徊！",
      "foeTag": "👹 深淵處刑者巡邏中",
      "ctrlHint": "移動 [W/A/S/D] • 待命 [空白鍵] • 點擊行囊物品即可使用",
      "waitBtn": "⏳ 待命",
      "healBtn": "喝藥水 [H]",
      "rationBtn": "吃乾糧 [R]",
      "incenseBtn": "點安神香 [C]",
      "charBtn": "養成與技能 [K]",
      "skillActiveBtn": "⚡ 職業主動技",
      "bagTitle": "行囊補給（點擊直接使用）",
      "bagEmpty": "空空如也",
      "gearTitle": "已裝備傳奇神裝",
      "logTitle": "遠征紀事",
      "logReady": "火把燃起微光，腳下冰冷的石磚傳來深淵低鳴……",
      "blocked": "厚重的堡壘石牆擋住了去路。",
      "wallBonkHint": "你的額頭重重撞在石牆上……（{n}/10）",
      "starveWarn": "腹中空鳴！請盡快吃下乾糧 [R]，否則將開始消耗生命！",
      "starveDmg": "飢餓折磨著身體，損失 {dmg} 點生命！",
      "trapFlash": "暗處一閃！腳下附近有隱形陷阱短暫現形——請牢記位置！",
      "trapHit": "暗箭發動！踩中隱藏毒箭損失 {dmg} 生命、震落乾糧（飽食 -{hLoss}），壓力 +{st}！",
      "leverPull": "你奮力扳下符文拉桿！遠方石門轟然開啟，密室通道已解鎖！",
      "doorLocked": "符文石門緊閉，必須先找出本層的符文拉桿（⚙）才能開啟！",
      "barrelBoom": "轟然巨響！易燃火藥桶炸裂，重創周圍 {count} 名敵人（造成 {dmg} 點傷害）！",
      "barrelEmpty": "你敲爆了火藥桶，烈焰灼燒著空無一人的走廊。",
      "decoyDrop": "你擲出鳴響誘餌石！周圍魔物被巨響吸引，紛紛朝此處聚攏！",
      "flareUse": "照明捲軸綻放白光，照亮整層迷宮並永久揭露所有毒箭陷阱！",
      "blinkUse": "空間折疊——你瞬間傳送至遠處的安全走廊！",
      "hunterNear": "火光邊緣傳來急促腳步聲……暗影獵手已鎖定你的行蹤！",
      "stalkerCount": "本層有 {n} 隻暗影獵手正在合圍。",
      "infightHit": "派系火拚！{a} 猛攻 {b}，造成 {dmg} 點傷害！",
      "infightKill": "坐收漁利！{a} 在黑暗中親手擊殺了 {b}！",
      "foeCrush": "深淵處刑者在巡邏途中順手碾碎了 {name}！",
      "bossWin": "已擊倒 {boss}！前往出口大門 (D) 即可光復本層要塞！",
      "exitLocked": "下層大門 (D) 仍被封印！必須先擊敗本層守關領主 (B)。",
      "miasmaEnter": "深淵瘴氣自裂谷湧出——火把視野縮減 1 格！",
      "descended": "遠征軍踏入第 {f} 層：{name}（{size}×{size} 迷宮）。",
      "savedMsg": "遠征進度已妥善保存。",
      "healedMsg": "飲用【{item}】，生命回復至 {hp}/{maxHp}。",
      "noHeal": "沒有可用的治療藥水，或生命已滿。",
      "ateMsg": "吃下旅行乾糧，飽食回復至 {hg}/{maxHg}。",
      "noRation": "行囊沒有乾糧，或目前並不飢餓。",
      "incenseMsg": "點燃安神薰香，理智壓力降至 {st}/100。",
      "noIncense": "沒有安神薰香，或你目前神智清醒。",
      "tonicMsg": "飲用力量藥劑！基礎攻擊永久 +4。",
      "mysteryDrink": "你拔開【{vial}】飲下……竟是【{eff}】！{desc}",
      "lvlUp": "戰功晉升！達到 Lv.{lv}（最大生命 +8、屬性點 +1{tpBonus}）！",
      "afflictTrigger": "理智崩潰！壓力爆表，指揮官陷入【{aff}】狀態！",
      "afflictCure": "呼吸漸趨平穩——【{aff}】狀態已解除。",
      "paranoidRefuse": "偏執發作！你一把拍開藥瓶，深信裡面被人下了毒！",
      "fearfulFlee": "恐懼發作！雙腿不受控制，你朝反方向退縮了一步！",
      "frenziedRefuseRun": "狂亂發作！嗜血衝動蒙蔽理智，你拒絕撤退！",
      "ambushNotice": "🗡️ 盲區背刺伏擊！出其不意的先攻必定暴擊且敵人無法反擊！",
      "mimicAmbush": "陷阱寶箱！鐵箱猛然張開獠牙——竟是擬態寶箱怪！（壓力 +18）",
      "chestGold": "撬開古老寶箱，獲得 {gold} 枚金幣！",
      "chestItem": "從寶箱取得補給【{item}】！",
      "chestVial": "在寶箱角落發現一瓶未知的【{vial}】！",
      "chestRelic": "天賜神兵！從密藏寶箱中獲得傳奇神裝【{gear}】！",
      "chestTome": "翻出《戰爭秘典》！（天賦點 +1、屬性點 +1）",
      "chestLore": "尋獲故事碎片：【{title}】！",
      "chestFull": "行囊已滿，將戰利品折換為 25 枚金幣。",
      "ashCleaverUse": "🔱 灰燼清道杖爆發烈焰！瞬間焚滅 {killed} 名敵人並重創周圍強敵！",
      "voidCloakUse": "🧥 虛空隱匿斗篷化作暗影——進入潛行 5 回合！",
      "smokeVeilUse": "💨 煙霧遁形發動！你隱入濃霧 {t} 回合！",
      "censerUse": "🕯️ 安神煉香嫋嫋升起，撫平了 {amt} 點壓力！",
      "skillNotUnlocked": "請先在「養成與技能 [K]」解鎖此職業主動技。",
      "skillOnCd": "技能冷卻中（尚需 {cd} 回合）。",
      "combatTitle": "狹路相逢 — {enemy}",
      "heroStat": "指揮官",
      "enemyStat": "敵手",
      "attackBtn": "⚔️ 揮刃攻擊",
      "combatHealBtn": "🧪 喝藥水",
      "runBtn": "🏃 嘗試撤退（{rate}%）",
      "hitMsg": "你擊中 {enemy}，造成 {dmg} 點傷害。",
      "critMsg": "致命暴擊！你重創 {enemy}，造成 {dmg} 點傷害！",
      "dodgeMsg": "靈巧閃避！你側身躲開了 {enemy} 的攻擊！",
      "shieldReflectMsg": "誓約盾牆將傷害削至 {dmg}，並反彈 {ref} 點傷害！",
      "enemyHitMsg": "{enemy} 猛烈反擊，造成 {dmg} 點傷害！",
      "enemyStressMsg": "{enemy} 散發的詭譎威壓使你壓力 +{st}！",
      "frenzyHitMsg": "狂暴重擊！{enemy} 轟出毀滅一擊，造成 {dmg} 點傷害！",
      "nemesisStealMsg": "血海深仇！{name} 踩著前任指揮官的鮮血晉升，並奪走了【{gear}】！",
      "nemesisReclaimMsg": "大仇得報！斬殺 {name} 奪回【{gear}】，並收穫 {gold} 金幣！",
      "escapeFailMsg": "退路遭封！{enemy} 趁你轉身時猛力追擊！",
      "escapeHunterMsg": "勉強掙脫暗影獵手，背部挨了一記背刺（損失 {dmg} 生命）！",
      "escapeAegisMsg": "初代誓約聖盾替你完美擋下了獵手的背刺！",
      "escapeNormalMsg": "你趁隙脫離與 {enemy} 的交戰。",
      "defeatEnemyMsg": "擊敗了 {enemy}（獲得 {gold} 金幣）。",
      "marketTitle": "{loc}（物價倍率 {inf}×）",
      "marketLocFloor": "深淵黑市商販",
      "marketLocCamp": "駐軍軍需官",
      "marketQuota": "本層常規補給配給：剩餘可購 {left}/{max} 件",
      "quotaExhausted": "本層常規配額已用盡。高價神裝、鑑定與骰子賭局仍開放。",
      "tabSupplies": "常規補給",
      "tabRelics": "高價神裝",
      "tabServices": "鑑定與賭局",
      "appraiseBtn": "🔍 鑑定行囊內所有未知藥瓶（20 金幣）",
      "appraiseDone": "行囊內所有未知藥瓶的真實成分已全部查明！",
      "appraiseNone": "行囊內目前沒有未鑑定的藥瓶。",
      "gambleBtn": "🎲 深淵骰子賭局（押 25 金幣：50% 贏得 55 金幣）",
      "boughtMsg": "已購入【{item}】。",
      "alreadyOwned": "你已持有此神裝。",
      "noGoldBag": "金幣不足，或行囊已達上限。",
      "need25g": "至少需要 25 枚金幣。",
      "gambleWin": "骰運降臨！贏得 55 金幣（淨賺 30 金幣）！",
      "gambleLose": "點數背叛了你……損失 25 枚金幣。",
      "closeBtn": "關閉",
      "portalTitle": "🌀 撤離傳送門",
      "portalDesc": "藍色傳送裂隙直通地表營地。選擇撤離將安全結束本輪遠征——把身上 {pct}% 金幣（{bankGold} 金幣）與「所有傳奇神裝」永久存入撤離金庫，供下一任指揮官提領！",
      "portalEndNote": "你已深入第 10 層以上！此刻滿載撤離也將解鎖【結局 V：漂泊見證者】。",
      "portalConfirm": "🌀 立刻撤離並存入金庫",
      "portalStay": "留下繼續深入",
      "shrineTitle": "🪦 前任遠征軍墓碑",
      "shrineDesc": "此處長眠著【{name}】，於第 {floor} 層陣亡（{cause}）。石碑旁靜置著斑駁的徽記。",
      "shrinePray": "🙏 默哀祭拜（大幅降低 30 壓力並回復 15 生命）",
      "shrineLoot": "⛏️ 挖掘遺物（獲得 40 金幣與 1 件補給，壓力 +24，可能驚動怨靈）",
      "altarTitle": "🩸 深淵契約血祭壇",
      "altarDesc": "黑曜石祭壇提供足以逆轉戰局的禁忌力量，代價是整場遠征無法解除的詛咒。",
      "pactSign": "簽訂契約",
      "pactSigned": "已締結",
      "campTitle": "要塞光復 — {name}",
      "campTax": "徵收駐軍稅收：+{gold} 金幣",
      "campHeal": "🔥 營火休整（回復 25% 生命、降低 20 壓力，每層限一次）",
      "campMarket": "🏪 造訪駐軍軍需官",
      "campBuild": "🌳 屬性配點、職業技能與稱號",
      "marchBtn": "進軍第 {next} 層 →",
      "buildTitle": "指揮官養成與流派構築",
      "tabAttrs": "三維屬性 ({ap})",
      "tabSkills": "職業技能樹 ({tp})",
      "tabTitles": "稱號配戴",
      "strDesc": "每點提升 +2 基礎攻擊與 +4% 暴擊傷害。",
      "agiDesc": "每點提升 +2% 閃避率、+2% 暴擊率與 +2% 撤退成功率。",
      "intDesc": "每點提升 +3 藥水／安神香效果、+8% 技能傷害與理智抗性。",
      "upgradeBtn": "+1 強化",
      "maxBtn": "已滿級",
      "equipBtn": "配戴",
      "equippedBtn": "配戴中",
      "lockedBtn": "未解鎖",
      "vaultTitle": "🏦 跨局永久撤離金庫",
      "vaultDesc": "存放歷代遠征軍透過撤離傳送門帶回的金幣與傳奇神裝，可隨時提領至當前遠征！",
      "vaultGold": "金庫存款：{gold} 金幣",
      "vaultWithdrawGold": "提領 50 金幣至當前遠征",
      "vaultWithdrawGear": "提領裝備【{gear}】",
      "vaultEmptyGear": "金庫尚未收藏傳奇神裝。攜帶神裝踏入撤離傳送門（🌀）即可永久入庫！",
      "archiveTitle": "📚 灰燼檔案館 — 故事碎片",
      "archiveProgress": "已拼湊 {n}/{total} 份真相殘頁",
      "nemesisTitle": "☠️ 血仇宿敵名冊",
      "nemesisEmpty": "目前尚無現役宿敵。未來若有魔物擊殺你的指揮官，牠將晉升並奪走裝備留名於此。",
      "achTitle": "🏆 遠征戰績與彩蛋圖鑑",
      "endingChoiceTitle": "第十二重門 — 終局裁決",
      "endingChoiceDesc": "活體封印之王在你面前緩緩單膝跪下，破碎王座背後傳來裂隙的深沉共鳴。歷經十二層的見證與掙扎，請為奧瑞利亞做出最後抉擇：",
      "enterEndlessBtn": "🕳️ 踏入無盡深淵（第 13 層起）",
      "returnTitleBtn": "返回標題畫面",
      "permadeath": "遠征覆滅",
      "pdLine": "{name} 殞落於第 {floor} 層：{cause}",
      "pdStats": "難度：{diff} • 層數：第 {floor} 層 • 擊殺：{kills} • 暴擊：{crits} • 回合：{turns}",
      "pdPurge": "這名指揮官的旅途劃下句點——但你的撤離金庫、故事碎片與宿敵血仇仍會延續。",
      "causeStarve": "在黑暗走廊中耗盡體力餓死。",
      "causeTrap": "誤觸隱藏毒箭機關身亡。",
      "causeEnemy": "力竭倒在 {enemy} 的攻擊之下。",
      "causeBackstab": "撤退時遭暗影獵手背刺失血過多而亡。",
      "causeFrenzy": "在狂亂狀態下耗盡自身生命。",
      "causeVial": "誤飲深淵腐液毒發身亡。",
      "incantBtn": "⌨️ 詠唱古咒",
      "incantPickTitle": "選擇要詠唱的古代咒文",
      "incantPickHint": "咒語越長、威力越強且無視護甲；但限時內打錯字或超時將觸發失控反噬！",
      "incantTier1": "一階・短咒",
      "incantTier2": "二階・中咒",
      "incantTier3": "三階・禁咒",
      "incantTypeHint": "不分大小寫！電腦版已支援實體鍵位直讀，即使沒切換英文輸入法也能直接按英文鍵施法！",
      "incantInputPlaceholder": "在此輸入咒語……",
      "incantTimeLeft": "剩餘：{sec} 秒",
      "incantCancel": "放棄詠唱",
      "incantSuccess": "✨ 詠唱成功！【{spell}】轟擊 {enemy}，造成 {dmg} 點破甲傷害！",
      "incantSuccessHeal": "✨ 【{spell}】同時淨化了 {st} 點理智壓力！",
      "incantSuccessWard": "✨ 【{spell}】替你展開了 1 回合鐵幕護盾！",
      "incantFailTypo": "💥 咬到舌頭！打錯字導致咒語失控——觸發【{backfire}】！",
      "incantFailTimeout": "⌛ 詠唱超時！魔力失衡崩解——觸發【{backfire}】！",
      "sheepBanner": "🐑 你被變成了綿羊！本回合只能無助地咩咩叫！",
      "sheepBaaBtn": "🐑 咩咩叫……（跳過本回合）",
      "sheepBaaLog": "🐑 你對著敵人發出威風凜凜的一聲「咩——！」，場面一度十分尷尬。",
      "slimeBanner": "✨ 巨大黃金史萊姆！這隻被誤詠變身的財寶軟泥攻擊極弱，擊殺必爆高額金幣！",
      "slimeName": "巨大黃金史萊姆",
      "devourMapTag": "👾 小地圖遭吞噬（擊敗怪物還原）",
      "devourHpTag": "👾 血條遭吞噬（盲測血量）",
      "devourMapTrigger": "👾 介面吞噬！{enemy} 一口咬碎了你的【小地圖】——擊敗牠之前地圖將化為亂碼！",
      "devourHpTrigger": "👾 介面吞噬！{enemy} 吞掉了你的【血條顯示】——生命數值已變為 ???/???！",
      "devourRestored": "✨ 介面奪回！擊殺 {enemy} 後，被吞噬的遊戲介面已完整吐還！",
      "blindHpText": "??? / ???",
      "blindHpHeartHint": "💓 螢幕邊緣泛起劇烈紅光與心跳聲——你的傷勢已岌岌可危！",
      "codexBtn": "怪物與圖鑑說明",
      "codexTitle": "遠征軍戰術圖鑑 — 怪物生態與地圖符號說明",
      "codexTabAll": "全部符號總覽 (17)",
      "codexTabMonsters": "怪物與強敵圖鑑 (6)",
      "codexTabObjects": "解謎、陷阱與設施 (11)",
      "codexTabRules": "核心生存法則",
      "leverVaultTag": "⚙️ 密室拉桿：{status}",
      "leverSealTag": "🔮 封印拉桿：{status}",
      "leverSyncTag": "⏳ 雙拉桿同步倒數：剩餘 {turns} 回合！",
      "leverVaultPull": "你扳下密室拉桿！右上角的封印石門（L）轟然開啟！",
      "leverSealPullSingle": "🔮 你啟動了封印拉桿！古代結界削弱了本層領主 25% 生命與攻擊，並拆除了半數陷阱！",
      "leverSealFirst": "🔮 第一根封印拉桿已點亮！請在 {turns} 回合內趕往第二根封印拉桿完成同步，否則符文將冷卻歸位！",
      "leverSealSyncDone": "🔮 雙符文共鳴成功！本層守關領主生命與攻擊大幅削弱 30%，全場過半陷阱已崩解！",
      "leverSealReset": "💨 超過同步時限！第一根封印拉桿的符文已冷卻熄滅，必須重新啟動！",
      "victoryTitle": "戰鬥勝利 — {enemy}",
      "victoryRounds": "交戰回合",
      "victoryDmgDealt": "造成傷害",
      "victoryDmgTaken": "承受傷害",
      "victoryCrits": "暴擊次數",
      "victoryRewardsHeader": "戰利品與戰後結算",
      "victoryGold": "🪙 獲得金幣：+{gold}",
      "victoryExp": "✨ 獲得經驗：+{exp} EXP（目前 {cur}/{max}）",
      "victoryLevelUp": "⭐ 戰功晉升！達到 Lv.{lv}（最大生命 +8、屬性點 +1{tpBonus}）",
      "victoryLootRelic": "🔱 獲得傳奇神裝：【{gear}】",
      "victoryLootReclaim": "☠️ 血仇奪回神裝：【{gear}】",
      "victoryLootItem": "🎒 戰場掉落補給：【{item}】",
      "victoryLootLore": "📜 尋獲故事碎片：【{title}】",
      "victoryPassiveHeal": "💚 戰後體力回復：+{hp} 生命",
      "victoryPassiveStress": "🕯️ 戰後心神平復：-{st} 壓力",
      "victoryBossGate": "🚪 守關領主已倒下！本層出口大門（D）封印已解除！",
      "victoryContinueBtn": "繼續探索 [Enter]",
      "victoryBuildBtn": "🌳 立即分配屬性／技能（{ap} 屬性 / {tp} 天賦）",
      "victoryTagAmbush": "🗡️ 伏擊先攻",
      "victoryTagSlime": "✨ 黃金史萊姆額外賞金",
      "victoryTagBoss": "👑 守關領主",
      "victoryTagFoe": "👹 處刑者擊破",
      "victoryTagNemesis": "☠️ 宿敵大仇得報",
      "victoryTitleAmbushKill": "偷襲一擊秒殺 — {enemy}",
      "victoryTagAmbushKill": "🗡️ 偷襲一擊必殺",
      "codexTabRelics": "神裝圖鑑 ({n}/{tot})",
      "relicCodexBtn": "神裝圖鑑",
      "monsterCodexBtn": "怪物與強敵圖鑑",
      "objectCodexBtn": "機關、陷阱與圖示說明",
      "relicCodexProgress": "已收錄 {n}/{tot} 件傳奇神裝",
      "relicCodexBonus": "集齊 4/4：跨局永久解鎖黑市／軍需官神裝九折優惠！",
      "relicCodexBonusActive": "✨ 神裝圖鑑已集齊！全場商販神裝永久九折生效中！",
      "relicDiscovered": "✨ 已收錄",
      "relicUndiscovered": "🔒 尚未獲得",
      "relicTypeActive": "主動技（冷卻 {cd} 回合）",
      "relicTypePassive": "永久被動",
      "relicPriceTag": "定價：{p} 金幣",
      "relicObtainLabel": "取得途徑",
      "relicTipLabel": "戰術建議",
      "relicEquippedNow": "本局裝備中",
      "relicInVault": "已存入撤離金庫",
      "relicDiscoveredToast": "🔱 神裝圖鑑已收錄：【{gear}】！",
      "floorRationAuto": "🍖 遠征軍需配給：抵達第 {f} 層，自動獲得 1 份【旅行乾糧】！",
      "floorRationEatAuto": "🍖 行囊已滿，現場吃下第 {f} 層配給乾糧（飽食度 +45）！",
      "relicNoStockEarly": "🔒 深淵高階商隊僅在第 4 層以後出沒，前 3 層無法購入傳奇神裝。",
      "relicNoStockToday": "📦 本層商販今日並未進貨傳奇神裝（第 4 層起每層 35% 機率隨機進貨 1 件）。",
      "relicStockBanner": "✨ 稀有進貨！本層商販限量上架 1 件傳奇神裝：",
      "intentLabel": "敵人下回合意圖",
      "intentStrike": "⚔️ 準備發動常規攻擊（預估 ~{dmg} 傷）",
      "intentHeavy": "🔥 蓄力毀滅重擊（預估 ~{dmg} 傷）！建議架盾、詠唱鐵幕護咒或撤退！",
      "intentGuard": "🛡️ 舉盾防禦架勢（普攻減傷 60% —— 建議改用破甲技能或詠唱古咒貫穿！）",
      "intentStress": "🧠 凝聚深淵威壓（附加 +{st} 理智壓力並攻擊）",
      "guardReducedMsg": "🛡️ {enemy} 的鐵壁架勢格擋了 60% 普攻傷害！",
      "vaultOuterUnlocked": "⚙️ 外層機械鎖已解除！請前往右上角密室石門（L）破解「符文密碼鎖」即可入內！",
      "vaultCipherTitle": "🔐 密室寶庫 — 符文邏輯密碼鎖",
      "vaultCipherDesc": "推敲出隱藏的 {len} 位符文順序！每次驗證提示：綠標 [A]＝符文與位置全對；金標 [B]＝符文正確但位置不對。（剩餘 {left} 次機會）",
      "vaultCipherSubmit": "🔓 驗證符文順序",
      "vaultCipherClear": "清除重選",
      "vaultCipherSuccess": "🔓 密碼破解成功！密室石門轟然開啟，快進去搜刮秘藏吧！",
      "vaultCipherFail": "⚡ 符文排斥反噬！石門放電造成 -6 生命、+8 壓力，密碼已重新洗牌（可再次挑戰）。",
      "steleTitle": "🗿 古代符文謎題石碑",
      "steleLightsDesc": "點擊任一符文格，會同時翻轉「自己與上下左右」相鄰格的明暗。將全部 9 格點亮即可解開封印！（已走步數：{moves}）",
      "steleResetBtn": "↺ 重置盤面",
      "steleSolvedLog": "🗿 破解古代石碑謎題！{reward}",
      "steleRewardMap": "獲得全圖透視與永久陷阱揭露（+45 經驗）！",
      "steleRewardWarden": "震碎本層領主護甲並削弱其 15% 攻擊（+1 屬性點）！",
      "steleRewardHeal": "聖光湧現：回復 +30 生命、清除 28 點壓力（+50 經驗）！",
      "steleRewardGold": "石碑暗格彈開：獲得 65 金幣與 1 顆噪音誘餌石（+45 經驗）！",
      "vaultHintDoorLocked": "密室石門（L）的外層鐵栓仍緊鎖！請先尋找並扳下本層的藍色符文拉桿（⚙）。",
      "puzzleSolvedTag": "🗿 石碑謎題已破解",
      "vaultCipherReadyTag": "🔐 密室外鎖已開（前往 L 解密）",
      "marketBagHeader": "目前背包內容物（{cur}/{max}）",
      "marketGearHeader": "已裝備神裝",
      "marketOwnedQty": "持有 {n}",
      "incantTierChaos": "混沌・隨機字母",
      "incantCdReady": "冷卻 {cd}",
      "incantCdWait": "冷卻中 ({cd})",
      "incantRandomPreview": "隨機 8 個英文字母",
      "incantSuccessHp": "✨ 【{spell}】同時回復了 +{hp} 點生命！",
      "incantSuccessWeaken": "✨ 【{spell}】寒氣侵襲，大幅削弱了 {enemy} 的攻擊力！",
      "incantSuccessShatter": "✨ 【{spell}】轟碎了 {enemy} 的全部護甲！",
      "puzzleHintBtn": "💡 高價買提示（{cost} 金幣）",
      "puzzleSkipBtn": "🚪 超高價走後門直接過（{cost} 金幣）",
      "puzzleNoGold": "金幣不足（需要 {cost} 金幣）！",
      "vaultHintMsg": "💡 秘術提示：第 {slot} 格的符文確定是 {rune}！",
      "vaultHintAllRevealed": "所有位置的符文都已經提示完畢！",
      "vaultBackdoorLog": "🚪 砸下 {cost} 金幣啟動後門秘鑰——密室石門（L）直接解鎖！",
      "steleHintMsg": "💡 最佳解提示：請點擊閃爍金光的第 {r} 列、第 {c} 行符文格！",
      "steleBackdoorLog": "🚪 砸下 {cost} 金幣強行啟動古代石碑後門！{reward}",
      "allyTitle": "同行夥伴",
      "allyUpkeepFmt": "每 5 回合消耗 {g} 金幣、{h} 飽食",
      "allyAbandonBtn": "放棄",
      "strayModalTitle": "🤝 遇見受困同行者 — {name}",
      "strayModalDesc": "一名傷痕累累的遠征倖存者躲在暗處。玩家無法直接操控夥伴，他們會自主清理鄰近小怪並在菁英／領主戰中協攻，但每 5 回合會消耗 {g} 金幣與 {h} 飽食度。",
      "strayRecruitBtn": "🤝 伸手相救並同行（目前 {cur}/2）",
      "strayFullBtn": "夥伴已滿（2/2）無法再收編",
      "strayRefuseBtn": "🚪 見死不救直接離開（70% 機率反目成仇！）",
      "strayJoinedLog": "🤝 【{name}】加入了你的隊伍！（每 5 回合消耗 {g} 金幣、{h} 飽食）",
      "strayRefuseCalm": "😞 【{name}】咒罵著你的冷血（壓力 +10），獨自消失在黑暗中。",
      "strayRefuseBetray": "💢 反目成仇！【{name}】因你見死不救而徹底發狂，拔刃向你襲來！",
      "allyUpkeepPaid": "🍖 支付夥伴補給維持費（-{g} 金幣、-{h} 飽食）。",
      "allyStarveLeave": "💔 資源見底無法供養！【{name}】選擇離開隊伍！",
      "allyStarveBetray": "💢 斷糧兵變！因無力支付資源，【{name}】當場反目成仇向你開戰！",
      "allyAbandonCalm": "💔 你主動放棄了【{name}】，對方黯然離去（壓力 +8）。",
      "allyAbandonBetray": "💢 反目成仇！【{name}】不甘遭你遺棄，憤怒地對你發動襲擊！",
      "allyFieldHit": "🤝 【{ally}】自主出擊，重創 {enemy}（{dmg} 傷）！",
      "allyFieldKill": "🤝 【{ally}】在迷宮中自主解決了 {enemy}（獲得 {gold} 金幣）！",
      "allyCombatHit": "🤝 【{ally}】從旁協攻 {enemy}，追加 {dmg} 點傷害！",
      "betrayedAllyPrefix": "反目・{name}",
      "rankBtn": "英雄榜",
      "cmdNameLabel": "🪪 指揮官姓名／代號",
      "cmdNamePlaceholder": "輸入你的指揮官名字（預設：無名指揮官）",
      "defaultCmdName": "無名指揮官",
      "lbTitle": "🏅 本機遠征英雄榜（Top 15）",
      "lbSub": "總分公式＝（層數×150＋擊殺×12＋暴擊×5＋金幣＋神裝×120＋結局／撤離加分）× 難度倍率 × 速度效率（回合數越少，倍率越高！）。測試局不計入。",
      "lbEmpty": "目前尚無遠征紀錄。在一般模式下通關、撤離或陣亡後，將自動登錄英雄榜！",
      "lbOutcomeEnding": "✨ 通關結局",
      "lbOutcomeExtract": "🌀 安全撤離",
      "lbOutcomeFallen": "💀 壯烈陣亡",
      "lbCopyBtn": "📋 複製",
      "lbCopiedToast": "📋 已複製戰績分享文字到剪貼簿！",
      "lbRecordedToast": "🏅 已登錄本機英雄榜！總分：{score}",
      "lbSkippedTester": "🧪 測試者模式生效中——本局已略過英雄榜紀錄。",
      "testerPassTitle": "🔐 秘密測試者通道",
      "testerPassDesc": "僅供開發者使用的除錯通道。輸入通關密語即可開啟測試模式（不寫入英雄榜）與除錯工具箱。",
      "testerPassPlaceholder": "輸入密語……",
      "testerPassUnlock": "解鎖測試通道",
      "testerPassWrong": "密語錯誤。",
      "testerTitle": "🧪 測試者除錯通道（僅作者可見）",
      "testerModeOn": "🟢 測試者模式：開啟中（所有遊玩與除錯紀錄【不會】計入英雄榜）",
      "testerModeOff": "⚪ 測試者模式：關閉中（目前為正常遊玩模式，結束將計入英雄榜）",
      "testerToggleBtn": "切換測試者模式（排除排行榜）",
      "testerSectionTools": "局內除錯工具（點擊任一工具皆會自動標記本局為測試局）",
      "testerNoRun": "請先開始一局遠征，即可使用局內跳層與補資源工具。",
      "testerHealBtn": "💊 滿血／滿飽食／零壓力",
      "testerGoldBtn": "🪙 +500 金幣 & +3 屬性／天賦點",
      "testerMapBtn": "🗺️ 全圖透視 & 揭露陷阱",
      "testerRelicBtn": "🔱 隨機發放 1 件傳奇神裝",
      "testerAllyBtn": "🤝 腳邊生成 1 名受困夥伴",
      "testerJumpLabel": "一鍵跳層測試：",
      "testerCleanLb": "🗑️ 清空整份本機英雄榜",
      "testerCleanLbDone": "🧹 已清空本機英雄榜！",
      "testerDeleteRow": "刪除",
      "testerExitSession": "🔒 隱藏並退出測試通道",
      "legendToggleShow": "🗺️ 展開地圖符號速查",
      "legendToggleHide": "🗺️ 收合地圖符號速查",
      "bagExpandBtn": "🎒 擴充行囊容量（+4 格）— {cost} 金幣",
      "bagExpandMax": "🎒 行囊容量已達上限（{max} 格）",
      "bagExpandDone": "🎒 行囊已擴充！目前最大容量提升至 {max} 格。",
      "epitaphLabel": "🪦 留下你的墓誌銘（未來地牢刷到這座墓碑時會顯示）：",
      "epitaphPlaceholder": "寫下臨終遺言或給下一任指揮官的忠告……",
      "epitaphDefault": "這人臨死之前沒說上話。",
      "epitaphSaveBtn": "💾 刻下墓誌銘",
      "epitaphSavedToast": "🪦 墓誌銘已刻上石碑！",
      "shrineEpitaphTitle": "碑上刻字：",
      "shrineStrangerTag": "無名遠征者之墓",
      "shrineOwnTag": "你的前任指揮官",
      "tmTitle": "🏛️ 測試者紀念碑（極低機率隱藏彩蛋）",
      "tmIntro": "「此處紀念某位為了 Debug 陷阱、擬態怪與打字反噬而在地牢裡反覆暴斃的測試者。能刷到這塊碑算你運氣好！來猜一把拳吧——贏了我心情好就幫你補血降壓，或是塞給你一件我忘記刪掉的莫名神器；輸了？那就等著被我笑吧！」",
      "tmRock": "✊ 石頭",
      "tmPaper": "🖐️ 布",
      "tmScissors": "✌️ 剪刀",
      "tmTie": "🤝 平手！（你出 {p} vs 紀念碑出 {m}）——「喔？有點默契嘛，再來一把！」",
      "tmWinBless": "🎉 你贏了！（{p} 贏過 {m}）——「算你厲害，拿去吧，測試者特權補給！」（回復 70% 生命、+60 飽食、壓力 -40！）",
      "tmWinRelic": "🎉 你贏了！（{p} 贏過 {m}）——「行吧，這把我自己都不知道為什麼寫進去的怪東西就送你了！」獲得專屬神器【{gear}】！",
      "tmLoseLaugh": "😂 你輸了！（{p} 輸給 {m}）——「哈哈哈哈！連一塊死掉的測試碑都猜不贏，你這局我看懸囉～祝你好運！」",
      "tmLoseRation": "😂 你輸了！（{p} 輸給 {m}）——「噗，猜拳都能輸……看你這麼可憐，賞你一塊旅行乾糧別餓死在路上啦！」",
      "duckUseLog": "🦆 呱！！除錯黃色小鴨發出魔性叫聲，震懾了周圍 {count} 名敵人並撫平 15 點壓力！",
      "duckGoldLog": "🦆 黃色小鴨突然叫了一聲——你在磚縫裡莫名撿到 +{gold} 枚金幣！",
      "testerSpawnTmBtn": "🏛️ 腳邊生出測試者紀念碑",
      "hubBtn": "檔案與圖鑑",
      "hubVault": "撤離金庫",
      "hubArchive": "檔案館",
      "hubNemesis": "宿敵",
      "hubRank": "英雄榜",
      "hubAch": "戰績",
      "hubCodex": "怪物與神裝圖鑑",
      "welcomeBtn": "新手教學",
      "welcomeTitle": "⚔️ 新手遠征指南 — 30 秒快速上手",
      "welcomeSub": "第一次玩《灰燼邊境：十二重堡壘》嗎？照著以下 4 個步驟就能立刻開始體驗：",
      "welcomeStep1Title": "步驟一：任命指揮官開局",
      "welcomeStep1Body": "在主畫面輸入代號、選擇難度（第一次建議選「困難模式」），再挑選職業出征：鐵衛騎士（高血耐打）、暗影遊俠（省乾糧、視野廣）、煉金學者（商店八折、藥水更補）。",
      "welcomeStep2Title": "步驟二：探索迷宮與過關目標",
      "welcomeStep2Body": "使用鍵盤 [W/A/S/D] 或右側方向鍵移動以驅散迷霧。每層的核心目標很單純：擊敗守關領主（👑 B）→ 走進解鎖的出口大門（🚪 D）前往下一層，一路收復全部 12 座要塞！",
      "welcomeStep3Title": "步驟三：戰鬥與「打字詠唱古咒」",
      "welcomeStep3Body": "撞上怪物即可開戰（從側面或背後撞擊會觸發 1.35 倍先攻伏擊！）。戰鬥中點擊「⌨️ 詠唱古咒」限時輸入英文咒文可施放破甲魔法——但小心，打錯字會觸發變綿羊或黃金史萊姆等搞笑反噬！",
      "welcomeStep4Title": "步驟四：生存補給、解謎與撤離",
      "welcomeStep4Body": "隨時留意三條數值：生命 [H 喝水]、飽食 [R 吃乾糧]、理智壓力 [C 點安神香]。扳動拉桿（⚙）或破解謎題石碑（🗿）可拿豐厚獎勵；若快撐不住但身上帶著神裝，踩進藍色撤離門（🌀）就能把裝備永久存進金庫！",
      "welcomeKeysTitle": "常用快捷鍵一覽",
      "welcomeKeysList": "[W/A/S/D] 移動  •  [空白鍵] 待命  •  [H] 喝藥水  •  [R] 吃乾糧  •  [C] 安神香  •  [K] 技能配點  •  [L] 切換中英",
      "welcomeDontShow": "下次載入遊戲時不再自動彈出此說明",
      "welcomeStartBtn": "🚀 我懂了，開始遠征！",
      "welcomeBackdropHint": "小提示：所有彈跳視窗皆可點擊視窗外的空白處直接關閉。"
    }
  },
  "INCANTATIONS": {
    "tier1": [
      {
        "id": "ignis",
        "tier": 1,
        "phrase": "IGNIS",
        "timeSec": 6.5,
        "cd": 1,
        "dmgMult": 1.45,
        "ignoreArmor": true,
        "stressHeal": 0,
        "shieldTurns": 0,
        "name": {
          "EN": "Ashen Spark",
          "ZH": "灰燼火花"
        },
        "desc": {
          "EN": "Short • 1.45× armor-piercing fire damage (CD 1).",
          "ZH": "短咒 • 1.45 倍無視護甲烈焰傷害（冷卻 1）。"
        }
      },
      {
        "id": "ferrum",
        "tier": 1,
        "phrase": "FERRUM",
        "timeSec": 6.5,
        "cd": 2,
        "dmgMult": 1.15,
        "ignoreArmor": false,
        "stressHeal": 0,
        "shieldTurns": 1,
        "name": {
          "EN": "Iron Ward",
          "ZH": "鐵幕護咒"
        },
        "desc": {
          "EN": "Short • 1.15× damage + 1 turn protective ward (CD 2).",
          "ZH": "短咒 • 1.15 倍傷害並展開 1 回合護盾減傷（冷卻 2）。"
        }
      },
      {
        "id": "vita",
        "tier": 1,
        "phrase": "VITA",
        "timeSec": 6.0,
        "cd": 2,
        "dmgMult": 1.05,
        "ignoreArmor": true,
        "stressHeal": 0,
        "shieldTurns": 0,
        "hpHealPct": 0.16,
        "name": {
          "EN": "Vital Gleam",
          "ZH": "生命微光"
        },
        "desc": {
          "EN": "Short • 1.05× piercing damage & restores 16% Max HP (CD 2).",
          "ZH": "短咒 • 1.05 倍破甲傷害並回復 16% 最大生命（冷卻 2）。"
        }
      },
      {
        "id": "gelu",
        "tier": 1,
        "phrase": "GELU",
        "timeSec": 6.0,
        "cd": 2,
        "dmgMult": 1.25,
        "ignoreArmor": true,
        "stressHeal": 0,
        "shieldTurns": 0,
        "weaken": 0.2,
        "name": {
          "EN": "Frost Bind",
          "ZH": "冰霜遲滯"
        },
        "desc": {
          "EN": "Short • 1.25× piercing damage & weakens foe ATK by 20% (CD 2).",
          "ZH": "短咒 • 1.25 倍破甲傷害並削弱敵人 20% 攻擊（冷卻 2）。"
        }
      }
    ],
    "tier2": [
      {
        "id": "lux_aurelia",
        "tier": 2,
        "phrase": "LUX AURELIA",
        "timeSec": 8.0,
        "cd": 3,
        "dmgMult": 1.85,
        "ignoreArmor": true,
        "stressHeal": 22,
        "shieldTurns": 0,
        "name": {
          "EN": "Sanctuary Ray",
          "ZH": "奧瑞利亞聖光"
        },
        "desc": {
          "EN": "Medium • 1.85× piercing damage & clears 22 Stress (CD 3).",
          "ZH": "中咒 • 1.85 倍破甲傷害，同時淨化 22 點理智壓力（冷卻 3）。"
        }
      },
      {
        "id": "umbra_scinde",
        "tier": 2,
        "phrase": "UMBRA SCINDE",
        "timeSec": 8.0,
        "cd": 3,
        "dmgMult": 2.15,
        "ignoreArmor": true,
        "stressHeal": 0,
        "shieldTurns": 0,
        "name": {
          "EN": "Shadow Rend",
          "ZH": "裂影斬咒"
        },
        "desc": {
          "EN": "Medium • 2.15× high-burst piercing slash (CD 3).",
          "ZH": "中咒 • 2.15 倍高爆發破甲斬擊（冷卻 3）。"
        }
      },
      {
        "id": "sanguis_vita",
        "tier": 2,
        "phrase": "SANGUIS VITA",
        "timeSec": 8.2,
        "cd": 4,
        "dmgMult": 1.65,
        "ignoreArmor": true,
        "stressHeal": 0,
        "shieldTurns": 0,
        "lifesteal": 0.35,
        "name": {
          "EN": "Crimson Siphon",
          "ZH": "嗜血汲魂"
        },
        "desc": {
          "EN": "Medium • 1.65× piercing damage & drains 35% of dmg as HP (CD 4).",
          "ZH": "中咒 • 1.65 倍破甲傷害，並將 35% 傷害轉化為自身生命（冷卻 4）。"
        }
      },
      {
        "id": "fulgur_fracta",
        "tier": 2,
        "phrase": "FULGUR FRACTA",
        "timeSec": 8.5,
        "cd": 4,
        "dmgMult": 1.75,
        "ignoreArmor": true,
        "stressHeal": 0,
        "shieldTurns": 0,
        "shatterArmor": true,
        "name": {
          "EN": "Shatterbolt",
          "ZH": "裂甲雷霆"
        },
        "desc": {
          "EN": "Medium • 1.75× piercing damage & permanently shatters enemy Armor (CD 4).",
          "ZH": "中咒 • 1.75 倍破甲雷擊，並永久擊碎敵人全部護甲（冷卻 4）。"
        }
      }
    ],
    "chaos": [
      {
        "id": "chaos_glyph",
        "tier": 2,
        "phrase": "RANDOM",
        "randomLen": 8,
        "timeSec": 8.5,
        "cd": 3,
        "dmgMult": 2.45,
        "ignoreArmor": true,
        "stressHeal": 0,
        "shieldTurns": 0,
        "randomBonus": true,
        "name": {
          "EN": "Chaos Glyph (Random Letters)",
          "ZH": "混沌亂碼咒（隨機字母）"
        },
        "desc": {
          "EN": "Random 8 A–Z letters each cast! 2.45× piercing DMG + random blessing (Heal / Calm / Ward) (CD 3).",
          "ZH": "每次施放隨機生成 8 個英文字母！2.45 倍破甲爆發＋隨機附贈回血／降壓／護盾（冷卻 3）。"
        }
      }
    ],
    "tier3": [
      {
        "id": "supernova",
        "tier": 3,
        "phrase": "EX CINERE SURGO AURELIA",
        "timeSec": 10.5,
        "cd": 6,
        "dmgMult": 3.1,
        "ignoreArmor": true,
        "stressHeal": 18,
        "shieldTurns": 0,
        "name": {
          "EN": "Ashen Supernova",
          "ZH": "灰燼超新星"
        },
        "desc": {
          "EN": "Forbidden • Cataclysmic 3.1× piercing burst & -18 Stress (CD 6).",
          "ZH": "禁咒 • 毀滅級 3.1 倍無視護甲爆發並清除 18 點壓力（冷卻 6）。"
        }
      },
      {
        "id": "sol_invictus",
        "tier": 3,
        "phrase": "SOL INVICTUS CUSTODI ME",
        "timeSec": 10.5,
        "cd": 5,
        "dmgMult": 2.25,
        "ignoreArmor": true,
        "stressHeal": 0,
        "shieldTurns": 2,
        "hpHealPct": 0.25,
        "name": {
          "EN": "Solar Bastion",
          "ZH": "永日聖盾"
        },
        "desc": {
          "EN": "Forbidden • 2.25× piercing burst, 2-turn Iron Ward & +25% Max HP heal (CD 5).",
          "ZH": "禁咒 • 2.25 倍破甲爆發＋2 回合護盾＋回復 25% 最大生命（冷卻 5）。"
        }
      }
    ]
  },
  "INCANT_BACKFIRES": {
    "sheep": {
      "id": "sheep",
      "name": {
        "EN": "Woolly Polymorph",
        "ZH": "咩咩變羊術"
      },
      "desc": {
        "EN": "A botched syllable turns YOU into a fluffy sheep for 1 turn! All you can do is 'Baa!'",
        "ZH": "唸錯音節把自己變成了毛茸茸的綿羊 1 回合！你只能無助地『咩咩叫』！"
      }
    },
    "golden_slime": {
      "id": "golden_slime",
      "name": {
        "EN": "Accidental Alchemy",
        "ZH": "誤詠煉金變身"
      },
      "desc": {
        "EN": "Wild magic transmutes your foe into a full-HP Golden Slime! Weak hits, but loaded with bonus Gold!",
        "ZH": "魔力失控把眼前的怪物變成了滿血『巨大黃金史萊姆』！攻擊變弱但打死爆出大量金幣！"
      }
    },
    "self_scorch": {
      "id": "self_scorch",
      "name": {
        "EN": "Arcane Backlash",
        "ZH": "魔力反噬炸膛"
      },
      "desc": {
        "EN": "The incantation implodes in your palms—dealing 15% Max HP damage to yourself and +12 Stress!",
        "ZH": "咒文在掌心轟然炸膛——炸掉自身 15% 最大生命並承受 +12 點理智壓力！"
      }
    },
    "confetti_heal": {
      "id": "confetti_heal",
      "name": {
        "EN": "Soothing Slip-Up",
        "ZH": "反效果治癒花雨"
      },
      "desc": {
        "EN": "You accidentally chanted a lullaby—healing the enemy for 18% of its Max HP!",
        "ZH": "手抖唸成安撫咒——天空降下治癒花雨，替敵人回復了 18% 最大生命！"
      }
    }
  },
  "UI_DEVOUR_CURSES": {
    "map": {
      "id": "map",
      "name": {
        "EN": "Map Devoured",
        "ZH": "小地圖遭吞噬"
      },
      "desc": {
        "EN": "The dungeon grid has been consumed into static! Slay the devourer to reclaim your map.",
        "ZH": "你的地牢小地圖已被怪物吞噬成亂碼雪花！擊敗牠才能把介面搶回來。"
      }
    },
    "hp": {
      "id": "hp",
      "name": {
        "EN": "HP Bar Devoured",
        "ZH": "血條顯示遭吞噬"
      },
      "desc": {
        "EN": "Your HP readout is hidden (???/???)! Judge your wounds by the red heartbeat glow until the foe falls.",
        "ZH": "生命數值已被抹除為 ???/???！在擊倒怪物前，只能憑螢幕紅光與心跳聲盲測血量。"
      }
    }
  },
  "COMPANIONS": [
    {
      "id": "iron_sellsword",
      "icon": "🗡️",
      "name": {
        "EN": "Ashen Sellsword",
        "ZH": "灰燼傭兵劍士"
      },
      "role": {
        "EN": "Auto-slays nearby mobs & strikes elites/bosses",
        "ZH": "自動斬殺鄰近小怪，並於菁英／領主戰中補刀"
      },
      "atkBase": 11,
      "atkScale": 2.4,
      "hpBase": 72,
      "hpScale": 15,
      "upkeepGold": 14,
      "upkeepHunger": 6
    },
    {
      "id": "ember_arcanist",
      "icon": "🔮",
      "name": {
        "EN": "Stranded Arcanist",
        "ZH": "迷途秘術師"
      },
      "role": {
        "EN": "Armor-piercing bolts in battle & blasts nearby foes",
        "ZH": "自動以破甲法彈支援戰鬥並轟擊周圍魔物"
      },
      "atkBase": 13,
      "atkScale": 2.8,
      "hpBase": 58,
      "hpScale": 12,
      "pierce": true,
      "upkeepGold": 18,
      "upkeepHunger": 5
    },
    {
      "id": "renegade_ranger",
      "icon": "🏹",
      "name": {
        "EN": "Garrison Marksman",
        "ZH": "失散戍衛弓手"
      },
      "role": {
        "EN": "Snipes roamers from 2 tiles away & assists in combat",
        "ZH": "2 格內自動狙殺遊蕩小怪，戰鬥中穩定連射"
      },
      "atkBase": 10,
      "atkScale": 2.3,
      "hpBase": 64,
      "hpScale": 13,
      "range": 2,
      "upkeepGold": 12,
      "upkeepHunger": 8
    }
  ],
  "STRANGER_GRAVES": [
    {
      "nameEN": "Sir Barnaby (Vanguard)",
      "nameZH": "巴納比爵士（鐵衛騎士）",
      "floor": 3,
      "causeKey": "causeTrap",
      "epitaphEN": "I swore I memorized where that dart trap flashed...",
      "epitaphZH": "我發誓我明明記住那個毒箭陷阱閃在哪一格了……"
    },
    {
      "nameEN": "Lyra of the Mist (Shadow Ranger)",
      "nameZH": "迷霧萊拉（暗影遊俠）",
      "floor": 5,
      "causeKey": "causeStarve",
      "epitaphEN": "Saved 400 Gold, forgot to buy a single Ration. Classic.",
      "epitaphZH": "身上存了四百金幣，結果忘了買乾糧。我真是個天才。"
    },
    {
      "nameEN": "Magister Kael (Alchemist)",
      "nameZH": "凱爾大師（煉金學者）",
      "floor": 7,
      "causeKey": "causeEnemy",
      "causeEnemy": "Abyssal Mimic",
      "epitaphEN": "I mistyped the Forbidden Chant and turned into a sheep. Tell no one.",
      "epitaphZH": "禁咒打錯一個字母把自己變成綿羊……拜託別幫我立碑。"
    },
    {
      "nameEN": "Vanguard Recruit #88",
      "nameZH": "遠征軍新兵 88 號",
      "floor": 2,
      "causeKey": "causeEnemy",
      "causeEnemy": "Abyssal Executioner (FOE)",
      "epitaphEN": "Thought I could tank the red glowing guy. I could not.",
      "epitaphZH": "我以為我扛得住那個發紅光的巡邏大塊頭。事實證明我不能。"
    },
    {
      "nameEN": "Old Merchant Goro",
      "nameZH": "老商販戈羅",
      "floor": 6,
      "causeKey": "causeVial",
      "epitaphEN": "Never drink bubbling crimson vials without appraising them first!",
      "epitaphZH": "千萬別在沒鑑定前就亂喝沸騰的緋紅藥瓶，真的超苦！"
    }
  ]
};
// ==============================
// DATA HELPER FUNCTIONS
// ==============================
window.GAME_HELPERS = {
  getMapSizeForFloor(floor) {
    if (floor <= 3) return 10;
    if (floor <= 6) return 12;
    return 14;
  },

  getRegionForFloor(floor) {
    const regions = window.GAME_DATA.REGIONS;
    return regions.find(r => floor >= r.min && floor <= r.max) || regions[regions.length - 1];
  },

  getStrongholdName(floor, lang) {
    const sh = window.GAME_DATA.STRONGHOLDS[String(floor)];
    if (sh) return sh[lang] || sh.EN;
    const tpl = window.GAME_DATA.I18N[lang].endlessFloor || "Abyssal Depth {f}";
    return tpl.replace("{f}", floor);
  },

  getBossName(floor, lang) {
    const bn = window.GAME_DATA.BOSS_NAMES[String(floor)];
    if (bn) return bn[lang] || bn.EN;
    return lang === "ZH" ? `深淵第 ${floor} 層霸主` : `Abyssal Overlord (Depth ${floor})`;
  },

  getItemName(itemId, lang) {
    const item = window.GAME_DATA.ITEMS[itemId];
    if (item) return item.name[lang] || item.name.EN;
    const gear = window.GAME_DATA.LEGENDARY_GEAR[itemId];
    if (gear) return gear.name[lang] || gear.name.EN;
    const vial = window.GAME_DATA.MYSTERY_VIALS.find(v => v.id === itemId);
    if (vial) return vial.name[lang] || vial.name.EN;
    return itemId;
  },

  areFactionsHostile(fA, fB) {
    if (!fA || !fB || fA === fB) return false;
    if (fA === "beast" || fB === "beast") return true;
    return (fA === "goblin" && fB === "undead") || (fA === "undead" && fB === "goblin");
  }
};
