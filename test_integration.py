"""
Full Integration Test (map_engine.py + combat.py + storage.py)
"""

import os
from itertools import repeat
from unittest.mock import patch

from map_engine import (
    init_map,
    move_player_state,
    clear_current_tile,
    FLOOR,
    EVENT_EMPTY,
    EVENT_BLOCKED,
    EVENT_INVALID,
    EVENT_MONSTER,
    EVENT_BOSS,
    EVENT_EXIT,
)
from combat import start_battle
from storage import use_potion, save_game, load_game

TEST_SAVE_FILE = "test_integration_save.json"


def run_full_tests() -> None:
    print("===== STARTING FULL INTEGRATION TESTS =====")

    dungeon = init_map()
    player = {
        "name": "TestHero",
        "hp": 100,
        "max_hp": 100,
        "atk": 15,
        "gold": 50,
        "x": 1,
        "y": 1,
        "inventory": ["Health Potion", "Dungeon Key"],
    }

    # 1. 牆壁碰撞與無效輸入防呆
    assert move_player_state(dungeon, player, "W") == EVENT_BLOCKED
    assert move_player_state(dungeon, player, "XYZ") == EVENT_INVALID
    print("[PASS] 1. Wall collision & invalid input.")

    # 2. 走到怪物 E (3, 7) 並用 Fariha 的 start_battle() 實戰測試
    for step in ["S", "S", "S", "S", "D", "D", "D", "S", "S"]:
        assert move_player_state(dungeon, player, step) == EVENT_EMPTY
    assert move_player_state(dungeon, player, "A") == EVENT_MONSTER

    with patch("builtins.input", side_effect=repeat("1")):
        result = start_battle(player, "Goblin")
    assert result == "WIN"
    assert player["gold"] == 60  # 原本 50 + combat.py 給的 10
    assert clear_current_tile(dungeon, player) is True
    assert dungeon[7][3] == FLOOR
    print("[PASS] 2. Goblin battle (combat.py) & tile clearing.")

    # 3. 補血與 JSON 存讀檔
    player["hp"] = 70
    assert use_potion(player) is True
    assert player["hp"] == 100
    assert save_game(player, dungeon, filename=TEST_SAVE_FILE) is True

    loaded_p, loaded_m = load_game(filename=TEST_SAVE_FILE)
    assert loaded_p == player and loaded_m == dungeon
    print("[PASS] 3. Potion healing & JSON save/load (storage.py).")

    # 4. 測試出口 D (1, 7) 與 Boss B (8, 8) 逃跑判定
    assert move_player_state(loaded_m, loaded_p, "A") == EVENT_EMPTY
    assert move_player_state(loaded_m, loaded_p, "A") == EVENT_EXIT

    for _ in range(7):
        assert move_player_state(loaded_m, loaded_p, "D") == EVENT_EMPTY
    assert move_player_state(loaded_m, loaded_p, "S") == EVENT_BOSS

    with patch("builtins.input", side_effect=["2"]):
        boss_result = start_battle(loaded_p, "Dungeon Boss")
    assert boss_result == "ESCAPE"
    print("[PASS] 4. Exit detection & Boss battle escape.")

    if os.path.exists(TEST_SAVE_FILE):
        os.remove(TEST_SAVE_FILE)

    print("===== ALL 4 FULL INTEGRATION TESTS PASSED! =====")


if __name__ == "__main__":
    run_full_tests()
