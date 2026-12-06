from map_engine import (
    init_map,
    render_map,
    move_player_state,
    clear_current_tile,
    EVENT_BLOCKED,
    EVENT_INVALID,
    EVENT_MONSTER,
    EVENT_BOSS,
    EVENT_EXIT,
)
from combat import start_battle
from storage import use_potion, display_inventory, save_game, load_game


def create_new_player() -> dict:
    return {
        "name": "Hero",
        "hp": 100,
        "max_hp": 100,
        "atk": 15,
        "gold": 50,
        "x": 1,
        "y": 1,
        "inventory": ["Health Potion", "Health Potion", "Dungeon Key"],
    }


def print_hud(player: dict) -> None:
    potions = player["inventory"].count("Health Potion")
    has_key = "Yes" if "Dungeon Key" in player["inventory"] else "No"
    print("==========================================================")
    print(
        f" HP: {player['hp']}/{player['max_hp']} | ATK: {player['atk']} "
        f"| GOLD: {player['gold']} | Potions: {potions} | Key: {has_key}"
    )
    print("==========================================================")


def main() -> None:
    state = "MENU"
    player = None
    dungeon = None
    boss_defeated = False

    while state != "EXIT":
        if state == "MENU":
            print("\n=== TERMINAL DUNGEON RPG ===")
            print("[1] New Game")
            print("[2] Load Game")
            print("[3] Quit")
            cmd = input("Select option (1/2/3): ").strip()

            if cmd == "1":
                player = create_new_player()
                dungeon = init_map()
                boss_defeated = False
                state = "EXPLORING"
            elif cmd == "2":
                loaded_p, loaded_m, extra = load_game(include_extra=True)
                if loaded_p and loaded_m:
                    player, dungeon = loaded_p, loaded_m
                    boss_defeated = extra.get("boss_defeated", False)
                    print("[+] Save file loaded successfully!")
                    state = "EXPLORING"
                else:
                    print("[!] No valid save file found.")
            elif cmd == "3":
                state = "EXIT"
            else:
                print("[!] Invalid choice. Please enter 1, 2, or 3.")

        elif state == "EXPLORING":
            print_hud(player)
            render_map(dungeon, player)
            print("Controls: [W/A/S/D] Move | [H] Heal | [I] Inventory | [V] Save | [Q] Menu")
            cmd = input("Command: ").strip().upper()

            if cmd in {"W", "A", "S", "D"}:
                event = move_player_state(dungeon, player, cmd)

                if event == EVENT_BLOCKED:
                    print("[!] Blocked by a wall!")
                elif event == EVENT_INVALID:
                    print("[!] Invalid direction.")
                elif event == EVENT_MONSTER:
                    outcome = start_battle(player, "Goblin")
                    if outcome == "WIN":
                        clear_current_tile(dungeon, player)
                    elif outcome == "LOSE":
                        state = "GAME_OVER"
                elif event == EVENT_BOSS:
                    outcome = start_battle(player, "Dungeon Boss")
                    if outcome == "WIN":
                        clear_current_tile(dungeon, player)
                        boss_defeated = True
                        player["gold"] += 90  # Bonus gold on top of combat.py's +10
                        print("[+] Dungeon Boss defeated! (+90 Bonus Gold) Head to the Exit (D)!")
                    elif outcome == "LOSE":
                        state = "GAME_OVER"
                elif event == EVENT_EXIT:
                    if boss_defeated or "Dungeon Key" in player["inventory"]:
                        state = "VICTORY"
                    else:
                        print("[!] The Exit is locked! Defeat the Boss or find the Dungeon Key.")

            elif cmd == "H":
                if use_potion(player):
                    print(f"[+] Used Health Potion! HP is now {player['hp']}/{player['max_hp']}.")
                else:
                    print("[!] Cannot heal (no potions left or HP is already full).")
            elif cmd == "I":
                display_inventory(player)
            elif cmd == "V":
                if save_game(player, dungeon, extra_state={"boss_defeated": boss_defeated}):
                    print("[+] Game saved to save.json!")
                else:
                    print("[!] Failed to save game.")
            elif cmd == "Q":
                state = "MENU"
            else:
                print("[!] Unknown command.")

        elif state == "VICTORY":
            print(f"\n*** VICTORY! You escaped the dungeon with {player['gold']} Gold! ***")
            state = "MENU"

        elif state == "GAME_OVER":
            print("\n*** GAME OVER! You fell in the dungeon... ***")
            state = "MENU"


if __name__ == "__main__":
    main()
