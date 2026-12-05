# combat.py - Member B: Combat & Stats Engine
import random


def start_battle(player, monster_type):
    """
    Run a turn-based battle.

    Expected player dictionary keys: hp, max_hp, atk, gold
    Returns: "WIN", "LOSE", or "ESCAPE"
    """
    monster_hp = 30 if monster_type == "Goblin" else 100
    monster_atk = 8 if monster_type == "Goblin" else 20

    critical_chance = 0.20  # 20% chance
    critical_multiplier = 2

    print(f"\n[Battle Start] A wild {monster_type} appears!")

    while monster_hp > 0 and player["hp"] > 0:
        print(
            f"\nHero HP: {player['hp']}/{player['max_hp']} "
            f"| Enemy HP: {monster_hp}"
        )
        action = input("Action: (1) Attack (2) Run: ").strip()

        if action == "1":
            damage = max(1, player["atk"] + random.randint(-2, 3))

            if random.random() < critical_chance:
                damage *= critical_multiplier
                print("CRITICAL HIT! Your attack deals double damage!")

            monster_hp -= damage
            print(f"You hit {monster_type} for {damage} damage!")

            if monster_hp <= 0:
                print(f"You defeated the {monster_type}!")
                player["gold"] = player.get("gold", 0) + 10
                print("You earned 10 gold!")
                return "WIN"

            enemy_damage = max(1, monster_atk + random.randint(-1, 2))
            player["hp"] -= enemy_damage
            print(f"{monster_type} dealt {enemy_damage} damage to you!")

            if player["hp"] <= 0:
                player["hp"] = 0
                print("You have been defeated.")
                return "LOSE"

        elif action == "2":
            print("You escaped successfully!")
            return "ESCAPE"

        else:
            print("Invalid choice. Please enter 1 to Attack or 2 to Run.")

    return "LOSE" if player["hp"] <= 0 else "WIN"
