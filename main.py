"""
Master Controller, Bilingual UI/UX & Roguelike Campaign Engine (main.py)
Project: Ashes of Aurelia - 10-Stronghold Terminal Dungeon RPG

Integrates:
- map_engine.py (Wadhwa Kashish): grid movement & tile clearing
- combat.py (Faiyaz Fariha): turn-based battle engine
- storage.py (Kai-Hsiang Yang / Integrator): inventory & JSON persistence
"""

from collections import deque
import os
import random

from map_engine import (
    move_player_state,
    clear_current_tile,
    EVENT_BLOCKED,
    EVENT_INVALID,
    EVENT_MONSTER,
    EVENT_BOSS,
    EVENT_EXIT,
)
from combat import start_battle
from storage import (
    use_potion,
    use_item,
    add_item,
    display_inventory,
    save_game,
    load_game,
    delete_save,
)

# ==============================
# ANSI COLOR PALETTE & UI HELPERS
# ==============================

RESET = "\033[0m"
BOLD = "\033[1m"
DIM = "\033[2m"

RED = "\033[91m"
GREEN = "\033[92m"
YELLOW = "\033[93m"
BLUE = "\033[94m"
MAGENTA = "\033[95m"
CYAN = "\033[96m"
WHITE = "\033[97m"
GRAY = "\033[90m"


def c(text: str, color: str) -> str:
    return f"{color}{text}{RESET}"


def clear_screen() -> None:
    os.system("cls" if os.name == "nt" else "clear")


def make_bar(current: int, maximum: int, width: int = 10, fill_color: str = GREEN) -> str:
    maximum = max(1, maximum)
    ratio = max(0.0, min(1.0, current / maximum))
    filled = int(round(ratio * width))
    bar = "█" * filled + "░" * (width - filled)
    return f"[{fill_color}{bar}{RESET}]"


# ==============================
# BILINGUAL DICTIONARY (EN / ZH)
# ==============================

TEXT = {
    "EN": {
        "title": "ASHES OF AURELIA: 10-STRONGHOLD DUNGEON RPG",
        "subtitle": "Modular Tactical Roguelike  |  Language: ENGLISH",
        "menu_1": "[1] New Expedition (Permadeath Campaign)",
        "menu_2": "[2] Resume Saved Expedition",
        "menu_l": "[L] Switch Language (EN / 繁體中文)",
        "menu_3": "[3] Quit",
        "prompt_menu": "Select option (1/2/3/L): ",
        "choose_class": "Choose Your Commander Class:",
        "prompt_class": "Select class (1/2/3 or L to switch language): ",
        "invalid_choice": "Invalid choice. Please try again.",
        "resumed": "Campaign resumed from save.json!",
        "no_save": "No active save file found.",
        "captured": "CAPTURED",
        "contested": "CONTESTED",
        "legend": (
            f"{c('P', CYAN+BOLD)} You  {c('H', RED+BOLD)} Hunter  {c('E', YELLOW)} Goblin  "
            f"{c('B', MAGENTA+BOLD)} Boss  {c('C', YELLOW+BOLD)} Chest  {c('^', RED)} Trap  "
            f"{c('$', GREEN+BOLD)} Market  {c('D', GREEN)} Exit  {c('??', GRAY)} Fog"
        ),
        "controls": (
            "[W/A/S/D] Move | [H] Heal | [R] Ration | [T] Tonic | "
            "[I] Bag | [V] Save | [L] 中文/EN | [Q] Menu"
        ),
        "prompt_cmd": "Command: ",
        "blocked": "Blocked by a fortress wall!",
        "invalid_dir": "Invalid direction.",
        "starve_warn": "WARNING: Starving! Eat a Ration [R] before HP drains!",
        "starve_dmg": "STARVATION: Lost {dmg} HP from hunger!",
        "chest_gold": "CHEST: Found an ancient coffer with {gold} Gold!",
        "chest_item": "CHEST: Obtained [{item}]!",
        "chest_full": "CHEST: Bag full! Converted item into 20 Gold.",
        "chest_tome": "CHEST: Discovered a Tome of War! (+1 Talent Point)",
        "trap_hit": "TRAP: Triggered a concealed dart trap! Took {dmg} damage!",
        "market_meet": "MARKET: Encountered a wandering Abyssal Smuggler!",
        "hunter_near": "ALERT: Footsteps echo nearby... The Elite Hunter is tracking you!",
        "hunter_ambush": "AMBUSH! The BFS Elite Hunter cornered you in the dark!",
        "hunter_win": "Vanquished the Elite Hunter! (+35 Bonus Gold)",
        "hunter_esc": "You slipped away into the shadows!",
        "boss_win": "{boss} defeated! Reach the Exit (D) to capture the Stronghold!",
        "exit_locked": "The Stronghold Gate (D) is sealed! Defeat the Floor Boss (B) first!",
        "descending": "Descending into Floor {floor}: {name}!",
        "healed": "Used Potion! HP: {hp}/{max_hp}",
        "no_heal": "No Potion available or HP already full.",
        "ate_ration": "Ate Ration! Hunger: {hunger}/{max_hunger}",
        "no_ration": "No Ration available or Hunger already full.",
        "saved": "Expedition saved to save.json!",
        "save_fail": "Failed to save game.",
        "level_up": "LEVEL UP! Reached Lv.{lv}! (+10 Max HP, +2 ATK, +1 Talent Point)",
        "passive_vanguard": "Passive [Iron Will]: Recovered 10 HP!",
        "talent_blood": "Talent [Bloodthirst]: Absorbed 15 HP!",
        "talent_scav": "Talent [Scavenger]: Looted +12 extra Gold!",
        "market_title": "{loc}  |  Inflation: {inf:.2f}x  |  Gold: {gold}",
        "mkt_1": "[1] Travel Ration (+45 Hunger)     - {p} Gold",
        "mkt_2": "[2] Health Potion (+30 HP)         - {p} Gold",
        "mkt_3": "[3] Power Tonic (+5 Permanent ATK) - {p} Gold",
        "mkt_4": "[4] Abyssal Dice Gamble (Bet 25 Gold: 50% win 55 Gold)",
        "mkt_l": "[L] Switch Language (EN / 繁體中文)",
        "mkt_0": "[0] Leave Market",
        "mkt_prompt": "Market choice: ",
        "bought": "Purchased {item}!",
        "no_gold_bag": "Not enough Gold or Inventory full.",
        "need_25g": "Need at least 25 Gold to gamble.",
        "gamble_win": "WIN! Lucky roll! Won 55 Gold (+30 Net Profit)!",
        "gamble_lose": "LOSE! The abyss swallows your 25 Gold...",
        "camp_captured": "STRONGHOLD CAPTURED: {name} (Floor {floor})",
        "camp_tax": "Garrison Tax Collected: +{gold} Gold (Total: {total} Gold)",
        "camp_1": "[1] Upgrade Skill Tree / Talents",
        "camp_2": "[2] Visit Garrison Quartermaster (Black Market)",
        "camp_3": "[3] Rest & Use Supplies (Potion / Tonic / Ration)",
        "camp_4": "[4] March to Next Stronghold ->",
        "camp_l": "[L] Switch Language (EN / 繁體中文)",
        "camp_prompt": "Camp action: ",
        "skill_title": "COMMANDER SKILL TREE",
        "no_tp": "No unspent Talent Points available.",
        "skill_pick": "Select branch (1/2/3, L to switch language, 0 to cancel): ",
        "skill_max": "Branch already maxed out!",
        "skill_up": "Upgraded {branch} to Lv.{lv}!",
        "rest_prompt": "Use [H] Potion, [T] Power Tonic, or [R] Ration? ",
        "permadeath": "PERMADEATH — EXPEDITION WIPED",
        "pd_cause": "{name} fell on Floor {floor}: {cause}",
        "pd_stats": "Strongholds Captured: {cap}/10  |  Monsters Slain: {kills}",
        "pd_purge": "Save file purged. The expedition must begin anew.",
        "victory": "GRAND VICTORY: AURELIA LIBERATED!",
        "vic_stats": "{name} conquered all 10 Strongholds in {turns} turns!",
        "vic_end": "Final Level: Lv.{lv}  |  Gold Remaining: {gold}",
        "press_enter": "Press Enter to continue...",
        "cause_starve": "Starved to death in the dark.",
        "cause_trap": "Killed by a concealed dungeon trap.",
        "cause_goblin": "Slain by a Dungeon Goblin.",
        "cause_boss": "Executed by {boss}.",
        "cause_hunter": "Hunted down by the BFS Elite Stalker.",
    },
    "ZH": {
        "title": "灰燼邊境：十重堡壘奪還戰 (TERMINAL RPG)",
        "subtitle": "模組化戰術 Roguelike  |  目前語系：繁體中文",
        "menu_1": "[1] 開啟新遠征（永久死亡硬核模式）",
        "menu_2": "[2] 讀取遠征存檔 (save.json)",
        "menu_l": "[L] 切換語言 (繁體中文 / English)",
        "menu_3": "[3] 離開遊戲",
        "prompt_menu": "請選擇項目 (1/2/3/L): ",
        "choose_class": "請選擇你的指揮官職業：",
        "prompt_class": "選擇職業 (1/2/3 或按 L 切換語言): ",
        "invalid_choice": "無效的選項，請重新輸入。",
        "resumed": "已成功從 save.json 恢復遠征進度！",
        "no_save": "找不到可用的存檔紀錄。",
        "captured": "已光復",
        "contested": "交戰中",
        "legend": (
            f"{c('P', CYAN+BOLD)} 玩家  {c('H', RED+BOLD)} 追擊獵手  {c('E', YELLOW)} 哥布林  "
            f"{c('B', MAGENTA+BOLD)} 守關魔王  {c('C', YELLOW+BOLD)} 寶箱  {c('^', RED)} 陷阱  "
            f"{c('$', GREEN+BOLD)} 黑市  {c('D', GREEN)} 出口  {c('??', GRAY)} 迷霧"
        ),
        "controls": (
            "[W/A/S/D] 移動 | [H] 喝藥水 | [R] 吃乾糧 | [T] 力量藥劑 | "
            "[I] 背包 | [V] 存檔 | [L] 切換中英 | [Q] 主選單"
        ),
        "prompt_cmd": "請輸入指令: ",
        "blocked": "前方是堅固的堡壘牆壁，無法通行！",
        "invalid_dir": "無效的移動方向。",
        "starve_warn": "警告：飽食度已歸零！請立即按 [R] 食用乾糧，否則將開始扣血！",
        "starve_dmg": "飢餓折磨：因缺乏糧食損失了 {dmg} 點生命值！",
        "chest_gold": "發現寶箱：開啟古老鐵箱，獲得 {gold} 枚金幣！",
        "chest_item": "發現寶箱：獲得補給品 [{item}]！",
        "chest_full": "發現寶箱：背包已滿，戰利品自動折現為 20 金幣！",
        "chest_tome": "發現寶箱：研讀《戰爭秘典》，獲得 +1 天賦點！",
        "trap_hit": "觸發陷阱：踩中暗箭機關，受到 {dmg} 點傷害！",
        "market_meet": "黑市奇遇：在地牢深處遇見了深淵走私商！",
        "hunter_near": "危險逼近：黑暗中傳來急促腳步聲……BFS 菁英獵殺者正在鎖定你！",
        "hunter_ambush": "遭到伏擊！BFS 菁英獵殺者繞過迷宮追上了你！",
        "hunter_win": "成功擊殺菁英獵殺者！（額外獲得 35 金幣賞金）",
        "hunter_esc": "你趁著迷霧掩護成功甩開了追擊！",
        "boss_win": "已擊敗 {boss}！前往出口 (D) 即可正式光復本座堡壘！",
        "exit_locked": "堡壘大門 (D) 仍被深淵封印！必須先擊敗本層守關魔王 (B)！",
        "descending": "遠征軍深入第 {floor} 層：{name}！",
        "healed": "飲用治療藥水！目前生命值：{hp}/{max_hp}",
        "no_heal": "沒有可用的治療藥水，或生命值已滿。",
        "ate_ration": "食用旅行乾糧！目前飽食度：{hunger}/{max_hunger}",
        "no_ration": "沒有旅行乾糧，或飽食度已滿。",
        "saved": "遠征進度已成功寫入 save.json！",
        "save_fail": "存檔失敗，請檢查檔案權限。",
        "level_up": "等級提升！晉升至 Lv.{lv}！（最大生命 +10、攻擊 +2、天賦點 +1）",
        "passive_vanguard": "職業被動 [鋼鐵意志]：戰勝回復 10 點生命值！",
        "talent_blood": "天賦效果 [嗜血斬]：汲取 15 點生命值！",
        "talent_scav": "天賦效果 [戰利品搜刮]：額外搜刮 +12 金幣！",
        "market_title": "{loc}  |  目前通膨倍率：{inf:.2f}x  |  持有金幣：{gold}",
        "mkt_1": "[1] 旅行乾糧（+45 飽食度）        - {p} 金幣",
        "mkt_2": "[2] 治療藥水（+30 生命值）        - {p} 金幣",
        "mkt_3": "[3] 力量藥劑（永久 +5 基礎攻擊）  - {p} 金幣",
        "mkt_4": "[4] 深淵骰子博弈（押注 25 金幣：50% 贏得 55 金幣）",
        "mkt_l": "[L] 切換語言 (繁體中文 / English)",
        "mkt_0": "[0] 離開黑市商城",
        "mkt_prompt": "請選擇交易項目: ",
        "bought": "已購買 {item}！",
        "no_gold_bag": "金幣不足，或背包已達 10 格上限。",
        "need_25g": "至少需要 25 枚金幣才能參與深淵博弈。",
        "gamble_win": "博弈大勝！骰出幸運點數，贏得 55 金幣（淨賺 30 金幣）！",
        "gamble_lose": "博弈落敗！深淵吞噬了你的 25 枚金幣……",
        "camp_captured": "堡壘光復成功：{name}（第 {floor} 層）",
        "camp_tax": "徵收堡壘駐軍稅收：+{gold} 金幣（目前總計：{total} 金幣）",
        "camp_1": "[1] 升級指揮官技能樹與天賦",
        "camp_2": "[2] 造訪駐軍軍需官（動態通膨商城）",
        "camp_3": "[3] 營地休整（使用藥水 / 力量藥劑 / 乾糧）",
        "camp_4": "[4] 進軍下一座淪陷堡壘 ->",
        "camp_l": "[L] 切換語言 (繁體中文 / English)",
        "camp_prompt": "請選擇整備行動: ",
        "skill_title": "指揮官三系技能樹",
        "no_tp": "目前沒有可分配的天賦點數。",
        "skill_pick": "選擇要強化的分支 (1/2/3，按 L 切換語言，0 取消): ",
        "skill_max": "此天賦分支已達最高等級！",
        "skill_up": "已將 [{branch}] 強化至 Lv.{lv}！",
        "rest_prompt": "使用 [H] 治療藥水、[T] 力量藥劑，或 [R] 旅行乾糧？ ",
        "permadeath": "永久死亡 — 遠征軍全軍覆沒",
        "pd_cause": "{name} 陣亡於第 {floor} 層：{cause}",
        "pd_stats": "累計光復堡壘：{cap}/10 座  |  擊殺魔物數：{kills}",
        "pd_purge": "本地存檔已自動銷毀，必須從第 1 層重新展開遠征。",
        "victory": "史詩勝利：奧瑞利亞王國全境光復！",
        "vic_stats": "{name} 歷經 {turns} 回合，成功奪回全部 10 座堡壘！",
        "vic_end": "最終等級：Lv.{lv}  |  剩餘金幣：{gold}",
        "press_enter": "按 Enter 鍵繼續...",
        "cause_starve": "在黑暗地牢中耗盡糧食餓死。",
        "cause_trap": "誤觸地牢暗箭機關身亡。",
        "cause_goblin": "戰死於地牢哥布林刀下。",
        "cause_boss": "遭 {boss} 斬殺。",
        "cause_hunter": "遭 BFS 菁英獵殺者追殺身亡。",
    },
}


def t(lang: str, key: str, **kwargs) -> str:
    template = TEXT.get(lang, TEXT["EN"]).get(key, key)
    return template.format(**kwargs) if kwargs else template


# ==============================
# CONSTANTS & CAMPAIGN DATA
# ==============================

MAP_SIZE = 10
TOTAL_FLOORS = 10

WALL = "#"
FLOOR = "."
MONSTER = "E"
BOSS = "B"
EXIT = "D"

STRONGHOLD_NAMES = {
    1: {"EN": "Outpost Watchtower", "ZH": "前哨哨站"},
    2: {"EN": "Ironvein Barracks", "ZH": "鐵脈兵營"},
    3: {"EN": "Sunken Aqueduct", "ZH": "沉沒水道"},
    4: {"EN": "Ashen Foundry", "ZH": "灰燼鑄造廠"},
    5: {"EN": "Whispering Crypt", "ZH": "低語地穴"},
    6: {"EN": "Obsidian Bastion", "ZH": "黑曜堡壘"},
    7: {"EN": "Crimson Armory", "ZH": "猩紅軍械庫"},
    8: {"EN": "Blighted Sanctum", "ZH": "枯萎聖所"},
    9: {"EN": "Abyssal Gatehouse", "ZH": "深淵門樓"},
    10: {"EN": "Throne of the Rift", "ZH": "裂隙王座"},
}

CLASSES = {
    "1": {
        "name": {"EN": "Vanguard", "ZH": "鐵衛騎士"},
        "hp": 130,
        "atk": 14,
        "gold": 60,
        "hunger": 100,
        "vision": 2,
        "passive": {
            "EN": "Iron Will (+10 HP after every battle win)",
            "ZH": "鋼鐵意志（每場戰鬥獲勝後回復 10 HP）",
        },
        "items": ["Health Potion", "Health Potion", "Ration"],
    },
    "2": {
        "name": {"EN": "Ranger", "ZH": "暗影遊俠"},
        "hp": 95,
        "atk": 20,
        "gold": 60,
        "hunger": 120,
        "vision": 3,
        "passive": {
            "EN": "Pathfinder (Half hunger drain & +1 Vision radius)",
            "ZH": "荒野求生（每步飢餓消耗減半，視野半徑 +1 格）",
        },
        "items": ["Health Potion", "Ration", "Ration"],
    },
    "3": {
        "name": {"EN": "Alchemist", "ZH": "煉金學者"},
        "hp": 100,
        "atk": 15,
        "gold": 110,
        "hunger": 100,
        "vision": 2,
        "passive": {
            "EN": "Equivalent Exchange (+50% Potion heal & 20% Shop discount)",
            "ZH": "等價交換（藥水回復量 +50%，黑市與軍需商店全面 8 折）",
        },
        "items": ["Greater Potion", "Power Tonic", "Ration"],
    },
}

TALENT_TREE = {
    "1": {
        "branch": {"EN": "Brutality", "ZH": "狂戰系"},
        "lv1": {"EN": "Heavy Strike (+4 Base ATK)", "ZH": "重擊訓練（基礎攻擊力 +4）"},
        "lv2": {"EN": "Bloodthirst (+15 HP on kill)", "ZH": "嗜血斬（擊殺魔物額外回血 +15）"},
    },
    "2": {
        "branch": {"EN": "Survival", "ZH": "生存系"},
        "lv1": {"EN": "Iron Constitution (+25 Max HP)", "ZH": "強健體魄（最大生命值 +25）"},
        "lv2": {"EN": "Asceticism (Starvation dmg halved)", "ZH": "苦行者（飢餓扣血傷害減半）"},
    },
    "3": {
        "branch": {"EN": "Greed", "ZH": "財富系"},
        "lv1": {"EN": "Scavenger (+12 bonus Gold/kill)", "ZH": "戰利品搜刮（擊殺魔物額外 +12 金幣）"},
        "lv2": {"EN": "Tax Collector (2x Stronghold tax)", "ZH": "堡壘稅務官（光復堡壘稅收翻倍）"},
    },
}


# ==============================
# INITIALIZATION
# ==============================

def create_character(class_choice: str, lang: str) -> tuple[dict, dict]:
    cfg = CLASSES[class_choice]
    player = {
        "name": f"Commander ({cfg['name']['EN']})",
        "hp": cfg["hp"],
        "max_hp": cfg["hp"],
        "atk": cfg["atk"],
        "gold": cfg["gold"],
        "x": 1,
        "y": 1,
        "inventory": list(cfg["items"]),
    }
    campaign = {
        "lang": lang,
        "class_id": class_choice,
        "class_name": cfg["name"]["EN"],
        "floor": 1,
        "turns": 0,
        "hunger": cfg["hunger"],
        "max_hunger": cfg["hunger"],
        "vision": cfg["vision"],
        "exp": 0,
        "level": 1,
        "talent_points": 0,
        "talents": {"1": 0, "2": 0, "3": 0},
        "boss_defeated": False,
        "captured_floors": [],
        "kills": 0,
        "hunter": None,
        "chests": [],
        "traps": [],
        "merchant": None,
        "explored": [[1, 1]],
    }
    return player, campaign


# ==============================
# PROCEDURAL MAP & BFS AI
# ==============================

def generate_procedural_map(floor: int) -> tuple[list[list[str]], dict]:
    """Generate a 10x10 dungeon with a guaranteed walkable path and overlay entities."""
    grid = [[WALL for _ in range(MAP_SIZE)] for _ in range(MAP_SIZE)]

    cx, cy = 1, 1
    grid[cy][cx] = FLOOR

    while (cx, cy) != (8, 8):
        moves = []
        if cx < 8:
            moves.append((1, 0))
        if cy < 8:
            moves.append((0, 1))
        if cx > 1 and random.random() < 0.25:
            moves.append((-1, 0))
        if cy > 1 and random.random() < 0.25:
            moves.append((0, -1))
        dx, dy = random.choice(moves)
        cx = max(1, min(8, cx + dx))
        cy = max(1, min(8, cy + dy))
        grid[cy][cx] = FLOOR

    for _ in range(28):
        rx = random.randint(1, 8)
        ry = random.randint(1, 8)
        grid[ry][rx] = FLOOR
        for ddx, ddy in random.sample([(1, 0), (-1, 0), (0, 1), (0, -1)], 2):
            nx, ny = rx + ddx, ry + ddy
            if 1 <= nx <= 8 and 1 <= ny <= 8:
                grid[ny][nx] = FLOOR

    open_tiles = [
        (x, y)
        for y in range(1, 9)
        for x in range(1, 9)
        if grid[y][x] == FLOOR and (x, y) != (1, 1)
    ]
    random.shuffle(open_tiles)

    far_tiles = sorted(open_tiles, key=lambda p: p[0] + p[1], reverse=True)
    exit_pos = far_tiles[0]
    boss_pos = far_tiles[1]
    grid[exit_pos[1]][exit_pos[0]] = EXIT
    grid[boss_pos[1]][boss_pos[0]] = BOSS

    remaining = [p for p in open_tiles if p not in {exit_pos, boss_pos}]

    num_monsters = min(len(remaining), 2 + floor // 2)
    for _ in range(num_monsters):
        ex, ey = remaining.pop()
        grid[ey][ex] = MONSTER

    merchant = list(remaining.pop()) if remaining else None

    chests = [list(remaining.pop()) for _ in range(min(len(remaining), 2))]
    traps = [list(remaining.pop()) for _ in range(min(len(remaining), 1 + floor // 3))]

    hunter = None
    if remaining:
        remaining.sort(key=lambda p: p[0] + p[1])
        hx, hy = remaining.pop()
        hunter = {"x": hx, "y": hy, "hp": 45 + floor * 8}

    entities = {
        "merchant": merchant,
        "chests": chests,
        "traps": traps,
        "hunter": hunter,
    }
    return grid, entities


def bfs_next_step(
    game_map: list[list[str]],
    start: tuple[int, int],
    goal: tuple[int, int],
) -> tuple[int, int]:
    """Compute shortest-path next step around walls using Breadth-First Search."""
    if start == goal:
        return start

    queue = deque([(start, [])])
    visited = {start}

    while queue:
        (cx, cy), path = queue.popleft()
        for dx, dy in [(0, -1), (0, 1), (-1, 0), (1, 0)]:
            nx, ny = cx + dx, cy + dy
            if (nx, ny) == goal:
                return path[0] if path else goal
            if (
                0 <= ny < len(game_map)
                and 0 <= nx < len(game_map[0])
                and (nx, ny) not in visited
                and game_map[ny][nx] != WALL
            ):
                visited.add((nx, ny))
                queue.append(((nx, ny), path + [(nx, ny)]))

    return start


def find_safe_floor_tile(game_map: list[list[str]], avoid_pos: tuple[int, int]) -> tuple[int, int]:
    candidates = [
        (x, y)
        for y in range(1, MAP_SIZE - 1)
        for x in range(1, MAP_SIZE - 1)
        if game_map[y][x] == FLOOR and (x, y) != avoid_pos
    ]
    if not candidates:
        return avoid_pos
    candidates.sort(
        key=lambda p: abs(p[0] - avoid_pos[0]) + abs(p[1] - avoid_pos[1]),
        reverse=True,
    )
    return candidates[0]


# ==============================
# COLORED FOG OF WAR & HUD UI
# ==============================

def update_explored(player: dict, campaign: dict) -> None:
    px, py = player["x"], player["y"]
    radius = campaign["vision"]
    explored_set = {tuple(coord) for coord in campaign["explored"]}

    for y in range(MAP_SIZE):
        for x in range(MAP_SIZE):
            if abs(x - px) + abs(y - py) <= radius:
                explored_set.add((x, y))

    campaign["explored"] = [list(coord) for coord in explored_set]


def format_visible_tile(tile: str) -> str:
    if tile == WALL:
        return c("##", GRAY)
    if tile == MONSTER:
        return c(" E", YELLOW + BOLD)
    if tile == BOSS:
        return c(" B", MAGENTA + BOLD)
    if tile == EXIT:
        return c(" D", GREEN + BOLD)
    return c(" .", DIM)


def render_fog_dungeon(game_map: list[list[str]], player: dict, campaign: dict) -> None:
    update_explored(player, campaign)
    lang = campaign["lang"]
    px, py = player["x"], player["y"]
    radius = campaign["vision"]
    explored_set = {tuple(coord) for coord in campaign["explored"]}

    hunter = campaign.get("hunter")
    merchant = tuple(campaign["merchant"]) if campaign.get("merchant") else None
    chest_set = {tuple(pos) for pos in campaign.get("chests", [])}
    trap_set = {tuple(pos) for pos in campaign.get("traps", [])}

    floor_num = campaign["floor"]
    stronghold = STRONGHOLD_NAMES[floor_num][lang]
    header_title = (
        f"FLOOR {floor_num}/{TOTAL_FLOORS}: {stronghold.upper()}"
        if lang == "EN"
        else f"第 {floor_num}/{TOTAL_FLOORS} 層：{stronghold}"
    )

    print(f"\n  {c('╔' + '═' * 38 + '╗', CYAN)}")
    print(f"  {c('║', CYAN)} {BOLD}{header_title}{RESET}")
    print(f"  {c('╚' + '═' * 38 + '╝', CYAN)}")
    print("     " + " ".join(c(f"{x:02d}", GRAY) for x in range(MAP_SIZE)))

    for y in range(MAP_SIZE):
        row_cells = []
        for x in range(MAP_SIZE):
            dist = abs(x - px) + abs(y - py)
            if x == px and y == py:
                cell = c(" P", CYAN + BOLD)
            elif dist <= radius:
                if hunter and x == hunter["x"] and y == hunter["y"]:
                    cell = c(" H", RED + BOLD)
                elif merchant == (x, y):
                    cell = c(" $", GREEN + BOLD)
                elif (x, y) in chest_set:
                    cell = c(" C", YELLOW + BOLD)
                elif (x, y) in trap_set:
                    cell = c(" ^", RED)
                else:
                    cell = format_visible_tile(game_map[y][x])
            elif (x, y) in explored_set:
                tile = game_map[y][x]
                if tile == WALL:
                    cell = c("##", GRAY)
                elif tile == EXIT:
                    cell = c(" D", GREEN)
                elif merchant == (x, y):
                    cell = c(" $", GREEN)
                else:
                    cell = c(" .", GRAY + DIM)
            else:
                cell = c("??", GRAY + DIM)
            row_cells.append(cell)
        print(f"  {c(f'{y:02d}', GRAY)} {' '.join(row_cells)}")

    print(f"\n  {t(lang, 'legend')}")


def print_hud(player: dict, campaign: dict) -> None:
    lang = campaign["lang"]
    class_id = campaign.get("class_id", "1")
    class_label = CLASSES[class_id]["name"][lang]

    hp_color = RED if player["hp"] <= player["max_hp"] * 0.3 else GREEN
    hunger_color = RED if campaign["hunger"] <= 20 else YELLOW

    hp_bar = make_bar(player["hp"], player["max_hp"], 10, hp_color)
    hg_bar = make_bar(campaign["hunger"], campaign["max_hunger"], 10, hunger_color)
    exp_bar = make_bar(campaign["exp"], 100, 8, CYAN)

    potions = sum(1 for item in player["inventory"] if "Potion" in item)
    rations = player["inventory"].count("Ration")
    status_txt = (
        c(t(lang, "captured"), GREEN + BOLD)
        if campaign["boss_defeated"]
        else c(t(lang, "contested"), YELLOW)
    )

    print(c("╔" + "═" * 74 + "╗", BLUE))
    print(
        f"{c('║', BLUE)} {BOLD}Lv.{campaign['level']} {class_label}{RESET}  "
        f"HP {hp_bar} {player['hp']}/{player['max_hp']}  "
        f"ATK: {c(str(player['atk']), YELLOW+BOLD)}  "
        f"GOLD: {c(str(player['gold']), YELLOW+BOLD)}"
    )
    print(
        f"{c('║', BLUE)} Hunger {hg_bar} {campaign['hunger']}/{campaign['max_hunger']}  "
        f"EXP {exp_bar}  "
        f"Bag: {potions}P/{rations}R  "
        f"Turn: {campaign['turns']} [{status_txt}]"
    )
    print(c("╚" + "═" * 74 + "╝", BLUE))


# ==============================
# PROGRESSION, HUNGER & ECONOMY
# ==============================

def gain_exp(player: dict, campaign: dict, amount: int, logs: list[str]) -> None:
    lang = campaign["lang"]
    campaign["exp"] += amount
    while campaign["exp"] >= 100:
        campaign["exp"] -= 100
        campaign["level"] += 1
        campaign["talent_points"] += 1
        player["max_hp"] += 10
        player["hp"] = min(player["max_hp"], player["hp"] + 20)
        player["atk"] += 2
        logs.append(c(t(lang, "level_up", lv=campaign["level"]), CYAN + BOLD))


def apply_post_battle_bonuses(
    player: dict,
    campaign: dict,
    logs: list[str],
    is_boss: bool = False,
) -> None:
    lang = campaign["lang"]
    campaign["kills"] += 1
    gain_exp(player, campaign, 100 if is_boss else 45, logs)

    if campaign["class_name"] == "Vanguard":
        player["hp"] = min(player["max_hp"], player["hp"] + 10)
        logs.append(c(t(lang, "passive_vanguard"), GREEN))

    if campaign["talents"]["1"] >= 2:
        player["hp"] = min(player["max_hp"], player["hp"] + 15)
        logs.append(c(t(lang, "talent_blood"), GREEN))

    if campaign["talents"]["3"] >= 1:
        player["gold"] += 12
        logs.append(c(t(lang, "talent_scav"), YELLOW))


def consume_hunger_step(player: dict, campaign: dict, logs: list[str]) -> bool:
    lang = campaign["lang"]
    campaign["turns"] += 1
    drain = 1 if campaign["class_name"] == "Ranger" else 2

    if campaign["hunger"] > 0:
        campaign["hunger"] = max(0, campaign["hunger"] - drain)
        if campaign["hunger"] == 0:
            logs.append(c(t(lang, "starve_warn"), RED + BOLD))
    else:
        starve_dmg = 2 if campaign["talents"]["2"] >= 2 else 4
        player["hp"] -= starve_dmg
        logs.append(c(t(lang, "starve_dmg", dmg=starve_dmg), RED + BOLD))
        if player["hp"] <= 0:
            player["hp"] = 0
            return False
    return True


def eat_ration(player: dict, campaign: dict) -> bool:
    if "Ration" not in player["inventory"] or campaign["hunger"] >= campaign["max_hunger"]:
        return False
    player["inventory"].remove("Ration")
    campaign["hunger"] = min(campaign["max_hunger"], campaign["hunger"] + 45)
    return True


def heal_with_class_bonus(player: dict, campaign: dict) -> bool:
    before = player["hp"]
    if not use_potion(player):
        return False
    if campaign["class_name"] == "Alchemist":
        healed = player["hp"] - before
        player["hp"] = min(player["max_hp"], player["hp"] + healed // 2)
    return True


def open_black_market(player: dict, campaign: dict, is_quartermaster: bool = False) -> None:
    inflation = 1.0 + (campaign["turns"] // 12) * 0.15
    discount = 0.80 if campaign["class_name"] == "Alchemist" else 1.0
    feedback = ""

    def price(base: int) -> int:
        return max(5, int(round(base * inflation * discount)))

    while True:
        lang = campaign["lang"]
        loc = (
            ("Stronghold Quartermaster" if lang == "EN" else "堡壘駐軍軍需官")
            if is_quartermaster
            else ("Abyssal Black Market" if lang == "EN" else "深淵黑市走私商")
        )
        p_ration = price(15)
        p_potion = price(25)
        p_tonic = price(45)

        clear_screen()
        print(c("╔" + "═" * 64 + "╗", GREEN))
        print(f"{c('║', GREEN)} {BOLD}{t(lang, 'market_title', loc=loc, inf=inflation, gold=player['gold'])}{RESET}")
        print(c("╚" + "═" * 64 + "╝", GREEN))
        if feedback:
            print(f"  > {feedback}\n")

        print(f"  {t(lang, 'mkt_1', p=p_ration)}")
        print(f"  {t(lang, 'mkt_2', p=p_potion)}")
        print(f"  {t(lang, 'mkt_3', p=p_tonic)}")
        print(f"  {t(lang, 'mkt_4')}")
        print(f"  {c(t(lang, 'mkt_l'), CYAN)}")
        print(f"  {t(lang, 'mkt_0')}")
        choice = input(f"\n{t(lang, 'mkt_prompt')}").strip().upper()

        if choice == "L":
            campaign["lang"] = "ZH" if lang == "EN" else "EN"
            feedback = ""
        elif choice == "1":
            if player["gold"] >= p_ration and add_item(player, "Ration"):
                player["gold"] -= p_ration
                feedback = c(t(lang, "bought", item="Ration"), GREEN)
            else:
                feedback = c(t(lang, "no_gold_bag"), RED)
        elif choice == "2":
            if player["gold"] >= p_potion and add_item(player, "Health Potion"):
                player["gold"] -= p_potion
                feedback = c(t(lang, "bought", item="Health Potion"), GREEN)
            else:
                feedback = c(t(lang, "no_gold_bag"), RED)
        elif choice == "3":
            if player["gold"] >= p_tonic and add_item(player, "Power Tonic"):
                player["gold"] -= p_tonic
                feedback = c(t(lang, "bought", item="Power Tonic"), GREEN)
            else:
                feedback = c(t(lang, "no_gold_bag"), RED)
        elif choice == "4":
            if player["gold"] < 25:
                feedback = c(t(lang, "need_25g"), RED)
            else:
                player["gold"] -= 25
                if random.random() < 0.50:
                    player["gold"] += 55
                    feedback = c(t(lang, "gamble_win"), YELLOW + BOLD)
                else:
                    feedback = c(t(lang, "gamble_lose"), RED)
        elif choice == "0":
            break
        else:
            feedback = c(t(lang, "invalid_choice"), RED)


def stronghold_preparation_camp(player: dict, campaign: dict) -> None:
    captured_floor = campaign["floor"]
    campaign["captured_floors"].append(captured_floor)

    base_tribute = 35 + captured_floor * 10
    if campaign["talents"]["3"] >= 2:
        base_tribute *= 2
    player["gold"] += base_tribute
    feedback = ""

    while True:
        lang = campaign["lang"]
        clear_screen()
        s_name = STRONGHOLD_NAMES[captured_floor][lang]
        print(c("╔" + "═" * 66 + "╗", YELLOW))
        print(f"{c('║', YELLOW)} {BOLD}{t(lang, 'camp_captured', name=s_name, floor=captured_floor)}{RESET}")
        print(f"{c('║', YELLOW)} {c(t(lang, 'camp_tax', gold=base_tribute, total=player['gold']), GREEN)}")
        print(c("╚" + "═" * 66 + "╝", YELLOW))
        print_hud(player, campaign)
        if feedback:
            print(f"  > {feedback}\n")

        print(f"  {t(lang, 'camp_1')}  (TP: {c(str(campaign['talent_points']), CYAN+BOLD)})")
        print(f"  {t(lang, 'camp_2')}")
        print(f"  {t(lang, 'camp_3')}")
        print(f"  {c(t(lang, 'camp_l'), CYAN)}")
        print(f"  {c(t(lang, 'camp_4'), GREEN+BOLD)}")
        cmd = input(f"\n{t(lang, 'camp_prompt')}").strip().upper()

        if cmd == "L":
            campaign["lang"] = "ZH" if lang == "EN" else "EN"
            feedback = ""
        elif cmd == "1":
            while True:
                lang = campaign["lang"]
                clear_screen()
                print(c(f"=== {t(lang, 'skill_title')} (TP: {campaign['talent_points']}) ===", CYAN + BOLD))
                for key, info in TALENT_TREE.items():
                    lvl = campaign["talents"][key]
                    print(f"\n  [{key}] {BOLD}{info['branch'][lang]}{RESET} (Lv.{lvl}/2)")
                    print(f"      Lv1: {info['lv1'][lang]}")
                    print(f"      Lv2: {info['lv2'][lang]}")
                if campaign["talent_points"] <= 0:
                    input(f"\n  {c(t(lang, 'no_tp'), YELLOW)} {t(lang, 'press_enter')}")
                    break
                pick = input(f"\n{t(lang, 'skill_pick')}").strip().upper()
                if pick == "L":
                    campaign["lang"] = "ZH" if lang == "EN" else "EN"
                elif pick == "0":
                    break
                elif pick in TALENT_TREE:
                    cur_lvl = campaign["talents"][pick]
                    if cur_lvl >= 2:
                        feedback = c(t(lang, "skill_max"), YELLOW)
                        break
                    campaign["talents"][pick] += 1
                    campaign["talent_points"] -= 1
                    new_lvl = campaign["talents"][pick]
                    if pick == "1" and new_lvl == 1:
                        player["atk"] += 4
                    elif pick == "2" and new_lvl == 1:
                        player["max_hp"] += 25
                        player["hp"] += 25
                    feedback = c(t(lang, "skill_up", branch=TALENT_TREE[pick]["branch"][lang], lv=new_lvl), GREEN)
                    break
        elif cmd == "2":
            open_black_market(player, campaign, is_quartermaster=True)
            feedback = ""
        elif cmd == "3":
            sub = input(f"  {t(lang, 'rest_prompt')}").strip().upper()
            if sub == "H":
                if heal_with_class_bonus(player, campaign):
                    feedback = c(t(lang, "healed", hp=player["hp"], max_hp=player["max_hp"]), GREEN)
                else:
                    feedback = c(t(lang, "no_heal"), RED)
            elif sub == "T":
                ok, msg = use_item(player, "Power Tonic")
                feedback = c(msg, GREEN if ok else RED)
            elif sub == "R":
                if eat_ration(player, campaign):
                    feedback = c(t(lang, "ate_ration", hunger=campaign["hunger"], max_hunger=campaign["max_hunger"]), GREEN)
                else:
                    feedback = c(t(lang, "no_ration"), RED)
        elif cmd == "4":
            break
        else:
            feedback = c(t(lang, "invalid_choice"), RED)


# ==============================
# OVERLAY EVENTS & BFS HUNTER
# ==============================

def handle_overlay_events(player: dict, campaign: dict, logs: list[str]) -> str:
    lang = campaign["lang"]
    pos = [player["x"], player["y"]]

    if pos in campaign["chests"]:
        campaign["chests"].remove(pos)
        roll = random.random()
        if roll < 0.40:
            loot_gold = 25 + campaign["floor"] * 5
            player["gold"] += loot_gold
            logs.append(c(t(lang, "chest_gold", gold=loot_gold), YELLOW + BOLD))
        elif roll < 0.75:
            item = random.choice(["Health Potion", "Ration", "Power Tonic"])
            if add_item(player, item):
                logs.append(c(t(lang, "chest_item", item=item), YELLOW))
            else:
                player["gold"] += 20
                logs.append(c(t(lang, "chest_full"), YELLOW))
        else:
            campaign["talent_points"] += 1
            logs.append(c(t(lang, "chest_tome"), CYAN + BOLD))
        return "CONTINUE"

    if pos in campaign["traps"]:
        campaign["traps"].remove(pos)
        dmg = 8 + campaign["floor"] * 2
        player["hp"] -= dmg
        logs.append(c(t(lang, "trap_hit", dmg=dmg), RED + BOLD))
        if player["hp"] <= 0:
            player["hp"] = 0
            return "PERMADEATH"
        return "CONTINUE"

    if campaign["merchant"] == pos:
        logs.append(c(t(lang, "market_meet"), GREEN))
        open_black_market(player, campaign, is_quartermaster=False)
        return "CONTINUE"

    return "CONTINUE"


def update_bfs_hunter(game_map: list[list[str]], player: dict, campaign: dict, logs: list[str]) -> str:
    lang = campaign["lang"]
    hunter = campaign.get("hunter")
    if not hunter:
        return "CONTINUE"

    if (hunter["x"], hunter["y"]) != (player["x"], player["y"]) and campaign["turns"] % 2 == 0:
        nx, ny = bfs_next_step(
            game_map,
            (hunter["x"], hunter["y"]),
            (player["x"], player["y"]),
        )
        hunter["x"], hunter["y"] = nx, ny
        if abs(nx - player["x"]) + abs(ny - player["y"]) <= campaign["vision"] + 1:
            logs.append(c(t(lang, "hunter_near"), RED))

    if (hunter["x"], hunter["y"]) == (player["x"], player["y"]):
        print(f"\n{c(t(lang, 'hunter_ambush'), RED + BOLD)}")
        outcome = start_battle(player, "Elite Hunter")
        if outcome == "WIN":
            campaign["hunter"] = None
            player["gold"] += 35
            logs.append(c(t(lang, "hunter_win"), YELLOW + BOLD))
            apply_post_battle_bonuses(player, campaign, logs, is_boss=False)
            input(f"\n  {t(lang, 'press_enter')}")
            return "CONTINUE"
        if outcome == "LOSE":
            return "PERMADEATH"

        safe_x, safe_y = find_safe_floor_tile(game_map, (player["x"], player["y"]))
        hunter["x"], hunter["y"] = safe_x, safe_y
        logs.append(c(t(lang, "hunter_esc"), CYAN))
        input(f"\n  {t(lang, 'press_enter')}")

    return "CONTINUE"


def trigger_permadeath(player: dict, campaign: dict, cause_key: str, **kwargs) -> None:
    lang = campaign["lang"]
    delete_save()
    clear_screen()
    cause_txt = t(lang, cause_key, **kwargs)
    print(c("╔" + "═" * 68 + "╗", RED))
    print(f"{c('║', RED)} {RED}{BOLD}{t(lang, 'permadeath')}{RESET}")
    print(f"{c('║', RED)} {t(lang, 'pd_cause', name=player['name'], floor=campaign['floor'], cause=cause_txt)}")
    print(f"{c('║', RED)} {t(lang, 'pd_stats', cap=len(campaign['captured_floors']), kills=campaign['kills'])}")
    print(f"{c('║', RED)} {DIM}{t(lang, 'pd_purge')}{RESET}")
    print(c("╚" + "═" * 68 + "╝", RED))
    input(f"\n{t(lang, 'press_enter')}")


def load_floor_entities(campaign: dict, entities: dict) -> None:
    campaign["merchant"] = entities["merchant"]
    campaign["chests"] = entities["chests"]
    campaign["traps"] = entities["traps"]
    campaign["hunter"] = entities["hunter"]


# ==============================
# MAIN FINITE STATE MACHINE LOOP
# ==============================

def main() -> None:
    state = "MENU"
    lang = "EN"
    player = None
    campaign = None
    dungeon = None
    logs: list[str] = []

    while state != "EXIT":
        if state == "MENU":
            clear_screen()
            print(c("╔" + "═" * 62 + "╗", CYAN))
            print(f"{c('║', CYAN)}   {BOLD}{t(lang, 'title')}{RESET}")
            print(f"{c('║', CYAN)}   {DIM}{t(lang, 'subtitle')}{RESET}")
            print(c("╚" + "═" * 62 + "╝", CYAN))
            if logs:
                for msg in logs:
                    print(f"  > {msg}")
                logs.clear()
                print()

            print(f"  {t(lang, 'menu_1')}")
            print(f"  {t(lang, 'menu_2')}")
            print(f"  {c(t(lang, 'menu_l'), CYAN)}")
            print(f"  {t(lang, 'menu_3')}")
            cmd = input(f"\n{t(lang, 'prompt_menu')}").strip().upper()

            if cmd == "L":
                lang = "ZH" if lang == "EN" else "EN"
            elif cmd == "1":
                while True:
                    clear_screen()
                    print(c(f"=== {t(lang, 'choose_class')} ===", CYAN + BOLD))
                    for k, v in CLASSES.items():
                        print(
                            f"\n  [{k}] {BOLD}{v['name'][lang]}{RESET} "
                            f"(HP:{v['hp']} | ATK:{v['atk']} | Gold:{v['gold']})"
                        )
                        print(f"      {DIM}{v['passive'][lang]}{RESET}")
                    c_pick = input(f"\n{t(lang, 'prompt_class')}").strip().upper()
                    if c_pick == "L":
                        lang = "ZH" if lang == "EN" else "EN"
                        continue
                    if c_pick in CLASSES:
                        player, campaign = create_character(c_pick, lang)
                        dungeon, entities = generate_procedural_map(campaign["floor"])
                        load_floor_entities(campaign, entities)
                        logs.clear()
                        state = "EXPLORING"
                        break
            elif cmd == "2":
                loaded_p, loaded_m, loaded_extra = load_game(include_extra=True)
                if loaded_p and loaded_m and loaded_extra:
                    player = loaded_p
                    dungeon = loaded_m
                    campaign = loaded_extra
                    campaign.setdefault("lang", lang)
                    lang = campaign["lang"]
                    logs = [c(t(lang, "resumed"), GREEN)]
                    state = "EXPLORING"
                else:
                    logs = [c(t(lang, "no_save"), RED)]
            elif cmd == "3":
                state = "EXIT"
            else:
                logs = [c(t(lang, "invalid_choice"), RED)]

        elif state == "EXPLORING":
            lang = campaign["lang"]
            clear_screen()
            print_hud(player, campaign)
            render_fog_dungeon(dungeon, player, campaign)

            print(c("─" * 76, GRAY))
            if logs:
                for msg in logs[-3:]:
                    print(f"  > {msg}")
                logs.clear()
            else:
                print(f"  {DIM}...{RESET}")
            print(c("─" * 76, GRAY))
            print(f"  {t(lang, 'controls')}")
            cmd = input(f"\n{t(lang, 'prompt_cmd')}").strip().upper()

            if cmd == "L":
                campaign["lang"] = "ZH" if lang == "EN" else "EN"
                continue

            if cmd in {"W", "A", "S", "D"}:
                event = move_player_state(dungeon, player, cmd)

                if event == EVENT_BLOCKED:
                    logs.append(c(t(lang, "blocked"), YELLOW))
                    continue
                if event == EVENT_INVALID:
                    logs.append(c(t(lang, "invalid_dir"), RED))
                    continue

                if not consume_hunger_step(player, campaign, logs):
                    trigger_permadeath(player, campaign, "cause_starve")
                    state = "MENU"
                    continue

                if handle_overlay_events(player, campaign, logs) == "PERMADEATH":
                    trigger_permadeath(player, campaign, "cause_trap")
                    state = "MENU"
                    continue

                if event == EVENT_MONSTER:
                    outcome = start_battle(player, "Goblin")
                    if outcome == "WIN":
                        clear_current_tile(dungeon, player)
                        apply_post_battle_bonuses(player, campaign, logs, is_boss=False)
                        input(f"\n  {t(lang, 'press_enter')}")
                    elif outcome == "LOSE":
                        trigger_permadeath(player, campaign, "cause_goblin")
                        state = "MENU"
                        continue
                    else:
                        input(f"\n  {t(lang, 'press_enter')}")

                elif event == EVENT_BOSS:
                    boss_title = f"Floor {campaign['floor']} Warden"
                    outcome = start_battle(player, boss_title)
                    if outcome == "WIN":
                        clear_current_tile(dungeon, player)
                        campaign["boss_defeated"] = True
                        apply_post_battle_bonuses(player, campaign, logs, is_boss=True)
                        logs.append(c(t(lang, "boss_win", boss=boss_title), GREEN + BOLD))
                        input(f"\n  {t(lang, 'press_enter')}")
                    elif outcome == "LOSE":
                        trigger_permadeath(player, campaign, "cause_boss", boss=boss_title)
                        state = "MENU"
                        continue
                    else:
                        input(f"\n  {t(lang, 'press_enter')}")

                elif event == EVENT_EXIT:
                    if not campaign["boss_defeated"]:
                        logs.append(c(t(lang, "exit_locked"), YELLOW + BOLD))
                    elif campaign["floor"] >= TOTAL_FLOORS:
                        campaign["captured_floors"].append(TOTAL_FLOORS)
                        state = "VICTORY"
                        continue
                    else:
                        stronghold_preparation_camp(player, campaign)
                        lang = campaign["lang"]
                        campaign["floor"] += 1
                        campaign["boss_defeated"] = False
                        player["x"], player["y"] = 1, 1
                        campaign["explored"] = [[1, 1]]
                        dungeon, entities = generate_procedural_map(campaign["floor"])
                        load_floor_entities(campaign, entities)
                        s_name = STRONGHOLD_NAMES[campaign["floor"]][lang]
                        logs.append(c(t(lang, "descending", floor=campaign["floor"], name=s_name), CYAN + BOLD))
                        continue

                if update_bfs_hunter(dungeon, player, campaign, logs) == "PERMADEATH":
                    trigger_permadeath(player, campaign, "cause_hunter")
                    state = "MENU"
                    continue

            elif cmd == "H":
                if heal_with_class_bonus(player, campaign):
                    logs.append(c(t(lang, "healed", hp=player["hp"], max_hp=player["max_hp"]), GREEN))
                else:
                    logs.append(c(t(lang, "no_heal"), YELLOW))

            elif cmd == "R":
                if eat_ration(player, campaign):
                    logs.append(c(t(lang, "ate_ration", hunger=campaign["hunger"], max_hunger=campaign["max_hunger"]), GREEN))
                else:
                    logs.append(c(t(lang, "no_ration"), YELLOW))

            elif cmd == "T":
                ok, msg = use_item(player, "Power Tonic")
                logs.append(c(msg, GREEN if ok else YELLOW))

            elif cmd == "I":
                clear_screen()
                display_inventory(player)
                input(f"  {t(lang, 'press_enter')}")

            elif cmd == "V":
                if save_game(player, dungeon, extra_state=campaign):
                    logs.append(c(t(lang, "saved"), GREEN))
                else:
                    logs.append(c(t(lang, "save_fail"), RED))

            elif cmd == "Q":
                state = "MENU"
            else:
                logs.append(c(t(lang, "invalid_choice"), RED))

        elif state == "VICTORY":
            delete_save()
            clear_screen()
            print(c("╔" + "═" * 68 + "╗", YELLOW))
            print(f"{c('║', YELLOW)} {YELLOW}{BOLD}{t(lang, 'victory')}{RESET}")
            print(f"{c('║', YELLOW)} {t(lang, 'vic_stats', name=player['name'], turns=campaign['turns'])}")
            print(f"{c('║', YELLOW)} {t(lang, 'vic_end', lv=campaign['level'], gold=player['gold'])}")
            print(c("╚" + "═" * 68 + "╝", YELLOW))
            input(f"\n{t(lang, 'press_enter')}")
            state = "MENU"


if __name__ == "__main__":
    main()
