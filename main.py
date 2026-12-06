"""
Master Controller & Roguelike Campaign Engine (main.py)
Project: Ashes of Aurelia - 10-Stronghold Terminal Dungeon RPG

Integrates:
- map_engine.py (Wadhwa Kashish): grid movement & tile clearing
- combat.py (Faiyaz Fariha): turn-based battle engine
- storage.py (Kai-Hsiang Yang / Integrator): inventory & JSON persistence
"""

from collections import deque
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
    1: "Outpost Watchtower",
    2: "Ironvein Barracks",
    3: "Sunken Aqueduct",
    4: "Ashen Foundry",
    5: "Whispering Crypt",
    6: "Obsidian Bastion",
    7: "Crimson Armory",
    8: "Blighted Sanctum",
    9: "Abyssal Gatehouse",
    10: "Throne of the Rift",
}

CLASSES = {
    "1": {
        "name": "Vanguard",
        "hp": 130,
        "atk": 14,
        "gold": 60,
        "hunger": 100,
        "vision": 2,
        "passive": "Iron Will (+10 HP after every battle win)",
        "items": ["Health Potion", "Health Potion", "Ration"],
    },
    "2": {
        "name": "Ranger",
        "hp": 95,
        "atk": 20,
        "gold": 60,
        "hunger": 120,
        "vision": 3,
        "passive": "Pathfinder (Half hunger drain & +1 Vision radius)",
        "items": ["Health Potion", "Ration", "Ration"],
    },
    "3": {
        "name": "Alchemist",
        "hp": 100,
        "atk": 15,
        "gold": 110,
        "hunger": 100,
        "vision": 2,
        "passive": "Equivalent Exchange (+50% Potion heal & 20% Shop discount)",
        "items": ["Greater Potion", "Power Tonic", "Ration"],
    },
}

TALENT_TREE = {
    "1": {
        "branch": "Brutality",
        "lv1_name": "Heavy Strike (+4 Base ATK)",
        "lv2_name": "Bloodthirst (+15 HP on monster kill)",
    },
    "2": {
        "branch": "Survival",
        "lv1_name": "Iron Constitution (+25 Max HP)",
        "lv2_name": "Asceticism (Starvation damage halved)",
    },
    "3": {
        "branch": "Greed",
        "lv1_name": "Scavenger (+12 bonus Gold per kill)",
        "lv2_name": "Tax Collector (Double Stronghold tribute)",
    },
}


# ==============================
# INITIALIZATION
# ==============================

def create_character(class_choice: str) -> tuple[dict, dict]:
    cfg = CLASSES[class_choice]
    player = {
        "name": f"Commander ({cfg['name']})",
        "hp": cfg["hp"],
        "max_hp": cfg["hp"],
        "atk": cfg["atk"],
        "gold": cfg["gold"],
        "x": 1,
        "y": 1,
        "inventory": list(cfg["items"]),
    }
    campaign = {
        "class_name": cfg["name"],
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
    """
    Generate a 10x10 dungeon grid containing only map_engine-native symbols (# . E B D).
    Procedural overlay entities (chests, traps, merchant, BFS hunter) are returned separately
    so map_engine.py remains 100% unmodified and compatible.
    """
    grid = [[WALL for _ in range(MAP_SIZE)] for _ in range(MAP_SIZE)]

    # Carve guaranteed path from (1, 1) to (8, 8)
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

    # Carve extra exploration corridors & rooms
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

    # Place Exit (D) & Boss (B) far from spawn
    far_tiles = sorted(open_tiles, key=lambda p: p[0] + p[1], reverse=True)
    exit_pos = far_tiles[0]
    boss_pos = far_tiles[1]
    grid[exit_pos[1]][exit_pos[0]] = EXIT
    grid[boss_pos[1]][boss_pos[0]] = BOSS

    remaining = [p for p in open_tiles if p not in {exit_pos, boss_pos}]

    # Place native Monsters (E) on grid
    num_monsters = min(len(remaining), 2 + floor // 2)
    for _ in range(num_monsters):
        ex, ey = remaining.pop()
        grid[ey][ex] = MONSTER

    # Place overlay entities (stored in campaign state)
    merchant = list(remaining.pop()) if remaining else None

    chests = []
    for _ in range(min(len(remaining), 2)):
        chests.append(list(remaining.pop()))

    traps = []
    for _ in range(min(len(remaining), 1 + floor // 3)):
        traps.append(list(remaining.pop()))

    hunter = None
    if remaining:
        # Spawn hunter on a tile reasonably far from (1, 1)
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
    """Compute shortest-path next step from start to goal around walls using BFS."""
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


def find_safe_floor_tile(
    game_map: list[list[str]],
    avoid_pos: tuple[int, int],
) -> tuple[int, int]:
    """Find a walkable floor tile far from avoid_pos (used when escaping the Hunter)."""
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
# FOG OF WAR & HUD RENDERING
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


def render_fog_dungeon(game_map: list[list[str]], player: dict, campaign: dict) -> None:
    """Render 10x10 dungeon with Fog of War visibility and overlay entities."""
    update_explored(player, campaign)
    px, py = player["x"], player["y"]
    radius = campaign["vision"]
    explored_set = {tuple(coord) for coord in campaign["explored"]}

    hunter = campaign.get("hunter")
    merchant = tuple(campaign["merchant"]) if campaign.get("merchant") else None
    chest_set = {tuple(c) for c in campaign.get("chests", [])}
    trap_set = {tuple(t) for t in campaign.get("traps", [])}

    floor_num = campaign["floor"]
    stronghold = STRONGHOLD_NAMES.get(floor_num, f"Stronghold {floor_num}")
    print(f"\n=== FLOOR {floor_num}/{TOTAL_FLOORS}: {stronghold.upper()} ===")
    print("   " + " ".join(f"{x:02d}" for x in range(MAP_SIZE)))

    for y in range(MAP_SIZE):
        row_cells = []
        for x in range(MAP_SIZE):
            dist = abs(x - px) + abs(y - py)
            if x == px and y == py:
                cell = " P"
            elif dist <= radius:
                if hunter and x == hunter["x"] and y == hunter["y"]:
                    cell = " H"
                elif merchant == (x, y):
                    cell = " $"
                elif (x, y) in chest_set:
                    cell = " C"
                elif (x, y) in trap_set:
                    cell = " ^"
                else:
                    tile = game_map[y][x]
                    cell = "##" if tile == WALL else f" {tile}"
            elif (x, y) in explored_set:
                tile = game_map[y][x]
                if tile == WALL:
                    cell = "##"
                elif tile == EXIT:
                    cell = " D"
                elif merchant == (x, y):
                    cell = " $"
                else:
                    cell = " ."
            else:
                cell = "??"
            row_cells.append(cell)
        print(f"{y:02d} {' '.join(row_cells)}")

    print("Legend: [P]You [H]Hunter [E]Goblin [B]Boss [C]Chest [^]Trap [$]Market [D]Exit [??]Fog")


def print_hud(player: dict, campaign: dict) -> None:
    potions = sum(1 for item in player["inventory"] if "Potion" in item)
    rations = player["inventory"].count("Ration")
    status = "CAPTURED" if campaign["boss_defeated"] else "CONTESTED"
    print("=========================================================================")
    print(
        f" Lv.{campaign['level']} {campaign['class_name']} | HP: {player['hp']}/{player['max_hp']} "
        f"| ATK: {player['atk']} | GOLD: {player['gold']} | Hunger: {campaign['hunger']}/{campaign['max_hunger']}"
    )
    print(
        f" Floor: {campaign['floor']}/10 ({status}) | EXP: {campaign['exp']}/100 "
        f"| Potions: {potions} | Rations: {rations} | Turn: {campaign['turns']}"
    )
    print("=========================================================================")


# ==============================
# PROGRESSION, HUNGER & ECONOMY
# ==============================

def gain_exp(player: dict, campaign: dict, amount: int) -> None:
    campaign["exp"] += amount
    while campaign["exp"] >= 100:
        campaign["exp"] -= 100
        campaign["level"] += 1
        campaign["talent_points"] += 1
        player["max_hp"] += 10
        player["hp"] = min(player["max_hp"], player["hp"] + 20)
        player["atk"] += 2
        print(
            f"[*** LEVEL UP! ***] Reached Lv.{campaign['level']}! "
            f"(+10 Max HP, +2 ATK, +1 Talent Point)"
        )


def apply_post_battle_bonuses(player: dict, campaign: dict, is_boss: bool = False) -> None:
    campaign["kills"] += 1
    gain_exp(player, campaign, 100 if is_boss else 45)

    if campaign["class_name"] == "Vanguard":
        player["hp"] = min(player["max_hp"], player["hp"] + 10)
        print("[Passive: Iron Will] Recovered 10 HP!")

    if campaign["talents"]["1"] >= 2:
        player["hp"] = min(player["max_hp"], player["hp"] + 15)
        print("[Talent: Bloodthirst] Absorbed 15 HP!")

    if campaign["talents"]["3"] >= 1:
        player["gold"] += 12
        print("[Talent: Scavenger] Looted +12 extra Gold!")


def consume_hunger_step(player: dict, campaign: dict) -> bool:
    """Drain hunger on movement. Returns False if player starves to death."""
    campaign["turns"] += 1
    drain = 1 if campaign["class_name"] == "Ranger" else 2

    if campaign["hunger"] > 0:
        campaign["hunger"] = max(0, campaign["hunger"] - drain)
        if campaign["hunger"] == 0:
            print("[!] WARNING: You are starving! Eat a Ration [R] before HP drains!")
    else:
        starve_dmg = 2 if campaign["talents"]["2"] >= 2 else 4
        player["hp"] -= starve_dmg
        print(f"[!] STARVATION: Lost {starve_dmg} HP from hunger!")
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


def open_black_market(player: dict, campaign: dict, location_name: str = "Dungeon Black Market") -> None:
    """Dynamic inflation shop + 50/50 gold gamble."""
    inflation = 1.0 + (campaign["turns"] // 12) * 0.15
    discount = 0.80 if campaign["class_name"] == "Alchemist" else 1.0

    def price(base: int) -> int:
        return max(5, int(round(base * inflation * discount)))

    while True:
        p_ration = price(15)
        p_potion = price(25)
        p_tonic = price(45)
        print(f"\n--- {location_name.upper()} (Inflation: {inflation:.2f}x | Gold: {player['gold']}) ---")
        print(f" [1] Travel Ration (+45 Hunger)     - {p_ration} Gold")
        print(f" [2] Health Potion (+30 HP)         - {p_potion} Gold")
        print(f" [3] Power Tonic (+5 Permanent ATK) - {p_tonic} Gold")
        print(" [4] Abyssal Dice Gamble (Bet 25 Gold: 50% win 55 Gold, 50% lose)")
        print(" [0] Leave Market")
        choice = input("Market choice: ").strip()

        if choice == "1":
            if player["gold"] >= p_ration and add_item(player, "Ration"):
                player["gold"] -= p_ration
                print("[+] Purchased Travel Ration!")
            else:
                print("[!] Not enough Gold or Inventory full.")
        elif choice == "2":
            if player["gold"] >= p_potion and add_item(player, "Health Potion"):
                player["gold"] -= p_potion
                print("[+] Purchased Health Potion!")
            else:
                print("[!] Not enough Gold or Inventory full.")
        elif choice == "3":
            if player["gold"] >= p_tonic and add_item(player, "Power Tonic"):
                player["gold"] -= p_tonic
                print("[+] Purchased Power Tonic!")
            else:
                print("[!] Not enough Gold or Inventory full.")
        elif choice == "4":
            if player["gold"] < 25:
                print("[!] Need at least 25 Gold to gamble.")
            else:
                player["gold"] -= 25
                if random.random() < 0.50:
                    player["gold"] += 55
                    print("[WIN!] Lucky roll! Won 55 Gold (+30 Net Profit)!")
                else:
                    print("[LOSE] The abyss swallows your 25 Gold...")
        elif choice == "0":
            break
        else:
            print("[!] Invalid option.")


def stronghold_preparation_camp(player: dict, campaign: dict) -> None:
    """Between-floor Stronghold Garrison: collect tribute, spend talent points, buy supplies."""
    captured_floor = campaign["floor"]
    campaign["captured_floors"].append(captured_floor)

    base_tribute = 35 + captured_floor * 10
    if campaign["talents"]["3"] >= 2:
        base_tribute *= 2
    player["gold"] += base_tribute

    print("\n=================================================================")
    print(f" STRONGHOLD CAPTURED: {STRONGHOLD_NAMES[captured_floor]} (Floor {captured_floor})")
    print(f" Garrison Tax Collected: +{base_tribute} Gold (Total: {player['gold']} Gold)")
    print("=================================================================")

    while True:
        print(
            f"\n[Pre-Battle Camp] HP: {player['hp']}/{player['max_hp']} | ATK: {player['atk']} "
            f"| Hunger: {campaign['hunger']}/{campaign['max_hunger']} | Gold: {player['gold']} "
            f"| Talent Pts: {campaign['talent_points']}"
        )
        print(" [1] Upgrade Skill Tree / Talents")
        print(" [2] Visit Garrison Quartermaster (Black Market)")
        print(" [3] Rest & Consume Ration / Potion / Tonic")
        print(" [4] March to Next Stronghold ->")
        cmd = input("Camp action: ").strip()

        if cmd == "1":
            print("\n--- SKILL TREE ---")
            for key, info in TALENT_TREE.items():
                lvl = campaign["talents"][key]
                print(f" [{key}] {info['branch']} (Current Lv.{lvl}/2)")
                print(f"     Lv1: {info['lv1_name']} | Lv2: {info['lv2_name']}")
            if campaign["talent_points"] <= 0:
                print("[!] No unspent Talent Points available.")
                continue
            pick = input("Select branch to upgrade (1/2/3 or 0 to cancel): ").strip()
            if pick in TALENT_TREE:
                cur_lvl = campaign["talents"][pick]
                if cur_lvl >= 2:
                    print("[!] Branch already maxed out!")
                else:
                    campaign["talents"][pick] += 1
                    campaign["talent_points"] -= 1
                    new_lvl = campaign["talents"][pick]
                    if pick == "1" and new_lvl == 1:
                        player["atk"] += 4
                    elif pick == "2" and new_lvl == 1:
                        player["max_hp"] += 25
                        player["hp"] += 25
                    print(f"[+] Upgraded {TALENT_TREE[pick]['branch']} to Lv.{new_lvl}!")
        elif cmd == "2":
            open_black_market(player, campaign, location_name="Stronghold Quartermaster")
        elif cmd == "3":
            sub = input("Use [H] Health Potion, [T] Power Tonic, or [R] Ration? ").strip().upper()
            if sub == "H":
                if heal_with_class_bonus(player, campaign):
                    print(f"[+] Healed! HP: {player['hp']}/{player['max_hp']}")
                else:
                    print("[!] Cannot heal right now.")
            elif sub == "T":
                ok, msg = use_item(player, "Power Tonic")
                print(f"[{'+' if ok else '!'}] {msg}")
            elif sub == "R":
                if eat_ration(player, campaign):
                    print(f"[+] Ate Ration! Hunger: {campaign['hunger']}/{campaign['max_hunger']}")
                else:
                    print("[!] Cannot eat Ration.")
        elif cmd == "4":
            break
        else:
            print("[!] Invalid choice.")


# ==============================
# OVERLAY EVENTS & BFS HUNTER
# ==============================

def handle_overlay_events(player: dict, campaign: dict) -> str:
    """Trigger Chest, Trap, or Black Market if player steps on their coordinates."""
    pos = [player["x"], player["y"]]

    if pos in campaign["chests"]:
        campaign["chests"].remove(pos)
        roll = random.random()
        if roll < 0.40:
            loot_gold = 25 + campaign["floor"] * 5
            player["gold"] += loot_gold
            print(f"[CHEST] Found an ancient coffer with {loot_gold} Gold!")
        elif roll < 0.75:
            item = random.choice(["Health Potion", "Ration", "Power Tonic"])
            if add_item(player, item):
                print(f"[CHEST] Obtained [{item}]!")
            else:
                player["gold"] += 20
                print("[CHEST] Bag full! Converted item into 20 Gold.")
        else:
            campaign["talent_points"] += 1
            print("[CHEST] Discovered a Tome of War! (+1 Talent Point)")
        return "CONTINUE"

    if pos in campaign["traps"]:
        campaign["traps"].remove(pos)
        dmg = 8 + campaign["floor"] * 2
        player["hp"] -= dmg
        print(f"[TRAP!] Triggered a concealed dart trap! Took {dmg} damage!")
        if player["hp"] <= 0:
            player["hp"] = 0
            return "PERMADEATH"
        return "CONTINUE"

    if campaign["merchant"] == pos:
        print("[MARKET] You encountered a wandering Abyssal Smuggler!")
        open_black_market(player, campaign)
        return "CONTINUE"

    return "CONTINUE"


def update_bfs_hunter(game_map: list[list[str]], player: dict, campaign: dict) -> str:
    """Advance BFS Elite Hunter every 2 turns and trigger ambush on contact."""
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
            print("[!] Footsteps echo nearby... The Elite Hunter is tracking you!")

    if (hunter["x"], hunter["y"]) == (player["x"], player["y"]):
        print("\n[AMBUSH!] The BFS Elite Hunter cornered you in the dark!")
        outcome = start_battle(player, "Elite Hunter")
        if outcome == "WIN":
            campaign["hunter"] = None
            player["gold"] += 35
            apply_post_battle_bonuses(player, campaign, is_boss=False)
            print("[+] Vanquished the Elite Hunter! (+35 Bonus Gold)")
            return "CONTINUE"
        if outcome == "LOSE":
            return "PERMADEATH"

        safe_x, safe_y = find_safe_floor_tile(game_map, (player["x"], player["y"]))
        hunter["x"], hunter["y"] = safe_x, safe_y
        print("[!] You slipped away into the shadows!")

    return "CONTINUE"


def trigger_permadeath(player: dict, campaign: dict, cause: str) -> None:
    delete_save()
    print("\n=================================================================")
    print("                    *** PERMADEATH ***")
    print(f" {player['name']} fell on Floor {campaign['floor']}: {cause}")
    print(f" Strongholds Captured: {len(campaign['captured_floors'])}/10 | Kills: {campaign['kills']}")
    print(" Save file purged. The expedition must begin anew.")
    print("=================================================================")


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
    player = None
    campaign = None
    dungeon = None

    while state != "EXIT":
        if state == "MENU":
            print("\n=================================================")
            print("   ASHES OF AURELIA: 10-STRONGHOLD DUNGEON RPG")
            print("=================================================")
            print(" [1] New Expedition (Permadeath Campaign)")
            print(" [2] Resume Saved Expedition")
            print(" [3] Quit")
            cmd = input("Select option (1/2/3): ").strip()

            if cmd == "1":
                print("\nChoose Your Commander Class:")
                for k, v in CLASSES.items():
                    print(
                        f" [{k}] {v['name']} - HP:{v['hp']} ATK:{v['atk']} Gold:{v['gold']} "
                        f"| {v['passive']}"
                    )
                c_pick = input("Select class (1/2/3): ").strip()
                if c_pick not in CLASSES:
                    print("[!] Invalid class selection.")
                    continue
                player, campaign = create_character(c_pick)
                dungeon, entities = generate_procedural_map(campaign["floor"])
                load_floor_entities(campaign, entities)
                state = "EXPLORING"

            elif cmd == "2":
                loaded_p, loaded_m, loaded_extra = load_game(include_extra=True)
                if loaded_p and loaded_m and loaded_extra:
                    player = loaded_p
                    dungeon = loaded_m
                    campaign = loaded_extra
                    print("[+] Campaign resumed from save.json!")
                    state = "EXPLORING"
                else:
                    print("[!] No active save file found.")

            elif cmd == "3":
                state = "EXIT"
            else:
                print("[!] Invalid choice. Enter 1, 2, or 3.")

        elif state == "EXPLORING":
            print_hud(player, campaign)
            render_fog_dungeon(dungeon, player, campaign)
            print(
                "Controls: [W/A/S/D] Move | [H] Heal | [R] Eat Ration | [T] Power Tonic "
                "| [I] Bag | [V] Save | [Q] Menu"
            )
            cmd = input("Command: ").strip().upper()

            if cmd in {"W", "A", "S", "D"}:
                event = move_player_state(dungeon, player, cmd)

                if event == EVENT_BLOCKED:
                    print("[!] Blocked by a fortress wall!")
                    continue
                if event == EVENT_INVALID:
                    print("[!] Invalid direction.")
                    continue

                if not consume_hunger_step(player, campaign):
                    trigger_permadeath(player, campaign, "Starved to death in the dark.")
                    state = "MENU"
                    continue

                if handle_overlay_events(player, campaign) == "PERMADEATH":
                    trigger_permadeath(player, campaign, "Killed by a dungeon trap.")
                    state = "MENU"
                    continue

                if event == EVENT_MONSTER:
                    outcome = start_battle(player, "Goblin")
                    if outcome == "WIN":
                        clear_current_tile(dungeon, player)
                        apply_post_battle_bonuses(player, campaign, is_boss=False)
                    elif outcome == "LOSE":
                        trigger_permadeath(player, campaign, "Slain by a Dungeon Goblin.")
                        state = "MENU"
                        continue

                elif event == EVENT_BOSS:
                    boss_title = f"Floor {campaign['floor']} Warden"
                    outcome = start_battle(player, boss_title)
                    if outcome == "WIN":
                        clear_current_tile(dungeon, player)
                        campaign["boss_defeated"] = True
                        apply_post_battle_bonuses(player, campaign, is_boss=True)
                        print(f"[+] {boss_title} defeated! Reach the Exit (D) to capture the Stronghold!")
                    elif outcome == "LOSE":
                        trigger_permadeath(player, campaign, f"Executed by {boss_title}.")
                        state = "MENU"
                        continue

                elif event == EVENT_EXIT:
                    if not campaign["boss_defeated"]:
                        print("[!] The Stronghold Gate (D) is sealed! Defeat the Floor Boss (B) first!")
                    elif campaign["floor"] >= TOTAL_FLOORS:
                        campaign["captured_floors"].append(TOTAL_FLOORS)
                        state = "VICTORY"
                        continue
                    else:
                        stronghold_preparation_camp(player, campaign)
                        campaign["floor"] += 1
                        campaign["boss_defeated"] = False
                        player["x"], player["y"] = 1, 1
                        campaign["explored"] = [[1, 1]]
                        dungeon, entities = generate_procedural_map(campaign["floor"])
                        load_floor_entities(campaign, entities)
                        print(f"\n[>>>] Descending into Floor {campaign['floor']}: {STRONGHOLD_NAMES[campaign['floor']]}!")
                        continue

                if update_bfs_hunter(dungeon, player, campaign) == "PERMADEATH":
                    trigger_permadeath(player, campaign, "Hunted down by the Elite Stalker.")
                    state = "MENU"
                    continue

            elif cmd == "H":
                if heal_with_class_bonus(player, campaign):
                    print(f"[+] Used Potion! HP: {player['hp']}/{player['max_hp']}")
                else:
                    print("[!] No Potion available or HP already full.")

            elif cmd == "R":
                if eat_ration(player, campaign):
                    print(f"[+] Ate Ration! Hunger: {campaign['hunger']}/{campaign['max_hunger']}")
                else:
                    print("[!] No Ration available or Hunger already full.")

            elif cmd == "T":
                ok, msg = use_item(player, "Power Tonic")
                print(f"[{'+' if ok else '!'}] {msg}")

            elif cmd == "I":
                display_inventory(player)

            elif cmd == "V":
                if save_game(player, dungeon, extra_state=campaign):
                    print("[+] Expedition saved to save.json!")
                else:
                    print("[!] Failed to save game.")

            elif cmd == "Q":
                state = "MENU"
            else:
                print("[!] Unknown command.")

        elif state == "VICTORY":
            delete_save()
            print("\n=================================================================")
            print("        *** GRAND VICTORY: AURELIA LIBERATED! ***")
            print(f" {player['name']} conquered all 10 Strongholds in {campaign['turns']} turns!")
            print(f" Final Level: Lv.{campaign['level']} | Gold Remaining: {player['gold']}")
            print("=================================================================")
            state = "MENU"


if __name__ == "__main__":
    main()
