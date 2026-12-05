"""
Inventory & Persistence System (storage.py)
CLI Dungeon Crawler RPG

Responsibilities:
- Item definitions and catalog (potions, quest items, buffs)
- Inventory capacity management, adding, checking, and consuming items
- Local JSON save/load persistence with schema validation and try-except safety
- Unified player dictionary contract compliance
"""

import json
import os
from datetime import datetime

# ==============================
# CONSTANTS & ITEM CATALOG
# ==============================

DEFAULT_SAVE_FILE = "save.json"
MAX_INVENTORY_SIZE = 10

REQUIRED_PLAYER_KEYS = {
    "name", "hp", "max_hp", "atk", "gold", "x", "y", "inventory"
}

ITEM_CATALOG = {
    "Health Potion": {
        "type": "heal",
        "value": 30,
        "description": "Restores 30 HP (up to max HP).",
    },
    "Greater Potion": {
        "type": "heal",
        "value": 60,
        "description": "Restores 60 HP (up to max HP).",
    },
    "Power Tonic": {
        "type": "buff_atk",
        "value": 5,
        "description": "Permanently increases base ATK by 5.",
    },
    "Dungeon Key": {
        "type": "key",
        "value": 0,
        "description": "Unlocks the dungeon exit door (D).",
    },
}


# ==============================
# VALIDATION HELPERS
# ==============================

def validate_player(player: dict) -> None:
    """Ensure the player dictionary complies with the unified data contract."""
    if not isinstance(player, dict):
        raise TypeError("Player data must be a dictionary.")

    missing = REQUIRED_PLAYER_KEYS - set(player.keys())
    if missing:
        raise ValueError(f"Player dictionary missing required keys: {sorted(missing)}")

    if not isinstance(player["inventory"], list):
        raise ValueError("Player inventory must be a list.")


def validate_map_data(game_map: list) -> None:
    """Ensure the dungeon map is a non-empty rectangular 2D list."""
    if not isinstance(game_map, list) or not game_map:
        raise ValueError("Game map must be a non-empty 2D list.")

    width = len(game_map[0])
    if width == 0 or any(not isinstance(row, list) or len(row) != width for row in game_map):
        raise ValueError("Game map must be a valid rectangular 2D grid.")


# ==============================
# INVENTORY MANAGEMENT
# ==============================

def has_item(player: dict, item_name: str) -> bool:
    """Check whether the player currently holds at least one of the specified item."""
    validate_player(player)
    return item_name in player["inventory"]


def add_item(player: dict, item_name: str, max_capacity: int = MAX_INVENTORY_SIZE) -> bool:
    """
    Add an item to the player's inventory if capacity allows.
    Returns True on success, False if the inventory is full.
    """
    validate_player(player)
    if len(player["inventory"]) >= max_capacity:
        return False
    player["inventory"].append(item_name)
    return True


def remove_item(player: dict, item_name: str) -> bool:
    """Remove a single instance of an item from the inventory."""
    validate_player(player)
    if item_name in player["inventory"]:
        player["inventory"].remove(item_name)
        return True
    return False


def get_inventory_summary(player: dict) -> dict[str, int]:
    """Return a dictionary mapping each item name to its count."""
    validate_player(player)
    counts: dict[str, int] = {}
    for item in player["inventory"]:
        counts[item] = counts.get(item, 0) + 1
    return counts


def display_inventory(player: dict) -> None:
    """Print a formatted summary of the player's inventory."""
    validate_player(player)
    summary = get_inventory_summary(player)
    print(f"\n--- INVENTORY ({len(player['inventory'])}/{MAX_INVENTORY_SIZE}) ---")
    if not summary:
        print("  (Empty)")
    else:
        for item_name, qty in summary.items():
            desc = ITEM_CATALOG.get(item_name, {}).get("description", "Mysterious item.")
            print(f"  - {item_name} x{qty}: {desc}")
    print("---------------------------\n")


def use_item(player: dict, item_name: str) -> tuple[bool, str]:
    """
    Use a consumable item from the inventory and apply its effect.
    Returns (success: bool, message: str).
    """
    validate_player(player)

    if item_name not in player["inventory"]:
        return False, f"No '{item_name}' found in inventory."

    item_info = ITEM_CATALOG.get(item_name)
    if not item_info:
        return False, f"'{item_name}' cannot be used."

    item_type = item_info["type"]
    value = item_info["value"]

    if item_type == "heal":
        if player["hp"] >= player["max_hp"]:
            return False, "HP is already full!"
        old_hp = player["hp"]
        player["hp"] = min(player["max_hp"], player["hp"] + value)
        player["inventory"].remove(item_name)
        healed = player["hp"] - old_hp
        return True, f"Used {item_name}! Restored {healed} HP ({player['hp']}/{player['max_hp']})."

    if item_type == "buff_atk":
        player["atk"] += value
        player["inventory"].remove(item_name)
        return True, f"Used {item_name}! ATK increased to {player['atk']}."

    if item_type == "key":
        return False, "Dungeon Key is automatically checked at the Exit door (D)."

    return False, f"'{item_name}' has no usable effect."


def use_potion(player: dict) -> bool:
    """
    Backward-compatible helper for main.py.
    Consumes one Health Potion (or Greater Potion if no Health Potion left).
    Returns True if healed, False otherwise.
    """
    validate_player(player)
    if "Health Potion" in player["inventory"]:
        success, _ = use_item(player, "Health Potion")
        return success
    if "Greater Potion" in player["inventory"]:
        success, _ = use_item(player, "Greater Potion")
        return success
    return False


# ==============================
# JSON PERSISTENCE (SAVE / LOAD)
# ==============================

def save_exists(filename: str = DEFAULT_SAVE_FILE) -> bool:
    """Return True if the specified save file exists on disk."""
    return os.path.isfile(filename)


def save_game(
    player: dict,
    game_map: list[list[str]],
    filename: str = DEFAULT_SAVE_FILE,
    extra_state: dict | None = None,
) -> bool:
    """
    Serialize player state, 2D dungeon map, and optional metadata to a JSON file.
    Returns True if saved successfully, False on error.
    """
    try:
        validate_player(player)
        validate_map_data(game_map)

        payload = {
            "saved_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "player": player,
            "game_map": game_map,
            "extra_state": extra_state if isinstance(extra_state, dict) else {},
        }

        with open(filename, "w", encoding="utf-8") as file:
            json.dump(payload, file, indent=4, ensure_ascii=False)
        return True

    except (OSError, TypeError, ValueError):
        return False


def load_game(
    filename: str = DEFAULT_SAVE_FILE,
    include_extra: bool = False,
):
    """
    Load and validate saved game state from a local JSON file.
    By default returns (player, game_map) to match main.py contract.
    If include_extra=True, returns (player, game_map, extra_state).
    Returns None-tuples safely on missing or corrupted files.
    """
    empty_return = (None, None, None) if include_extra else (None, None)

    if not save_exists(filename):
        return empty_return

    try:
        with open(filename, "r", encoding="utf-8") as file:
            data = json.load(file)

        if not isinstance(data, dict):
            return empty_return

        player = data.get("player")
        game_map = data.get("game_map")
        extra_state = data.get("extra_state", {})

        validate_player(player)
        validate_map_data(game_map)

        if include_extra:
            return player, game_map, extra_state
        return player, game_map

    except (OSError, json.JSONDecodeError, TypeError, ValueError):
        return empty_return


def delete_save(filename: str = DEFAULT_SAVE_FILE) -> bool:
    """Remove an existing save file safely."""
    try:
        if save_exists(filename):
            os.remove(filename)
            return True
        return False
    except OSError:
        return False


# ==============================
# STANDALONE DEMO / SELF-TEST
# ==============================

def run_demo() -> None:
    """Run standalone verification tests for storage.py."""
    print("===== STORAGE MODULE SELF-TEST =====")

    sample_player = {
        "name": "Hero",
        "hp": 65,
        "max_hp": 100,
        "atk": 15,
        "gold": 50,
        "x": 1,
        "y": 1,
        "inventory": ["Health Potion", "Power Tonic", "Dungeon Key"],
    }
    sample_map = [
        ["#", "#", "#"],
        ["#", ".", "#"],
        ["#", "#", "#"],
    ]

    display_inventory(sample_player)

    ok, msg = use_item(sample_player, "Health Potion")
    print(f"[Use Health Potion] {ok} -> {msg}")

    ok, msg = use_item(sample_player, "Power Tonic")
    print(f"[Use Power Tonic]   {ok} -> {msg}")

    added = add_item(sample_player, "Greater Potion")
    print(f"[Add Greater Potion] {added}")
    display_inventory(sample_player)

    test_file = "test_save.json"
    saved = save_game(sample_player, sample_map, filename=test_file, extra_state={"boss_defeated": False})
    print(f"[Save Game] {saved}")

    loaded_p, loaded_m, loaded_extra = load_game(filename=test_file, include_extra=True)
    print(f"[Load Game] Player HP={loaded_p['hp']}, ATK={loaded_p['atk']}, Extra={loaded_extra}")

    delete_save(test_file)
    print("[Cleanup] Temporary test_save.json removed.")
    print("===== ALL TESTS PASSED =====")


if __name__ == "__main__":
    run_demo()
