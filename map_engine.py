
"""
Map & Navigation Engine
CLI Dungeon Crawler RPG

Responsibilities:
- 2D dungeon map generation
- WASD player movement
- Wall and boundary collision
- Monster, Boss and Exit event detection
- Unified player dictionary support
"""

# ==============================
# MAP TILE CONSTANTS
# ==============================

WALL = "#"
FLOOR = "."
MONSTER = "E"
BOSS = "B"
EXIT = "D"

# ==============================
# EVENT CONSTANTS
# ==============================

EVENT_EMPTY = "EMPTY"
EVENT_MONSTER = "MONSTER"
EVENT_BOSS = "BOSS"
EVENT_EXIT = "EXIT"
EVENT_BLOCKED = "BLOCKED"
EVENT_INVALID = "INVALID"


# ==============================
# DEFAULT DUNGEON MAP
# ==============================

DEFAULT_MAP = [
    ["#", "#", "#", "#", "#", "#", "#", "#", "#", "#"],
    ["#", ".", ".", ".", "#", ".", ".", "E", ".", "#"],
    ["#", ".", "#", ".", "#", ".", "#", "#", ".", "#"],
    ["#", ".", "#", ".", ".", ".", ".", "#", ".", "#"],
    ["#", ".", "#", "#", "#", "#", ".", "#", ".", "#"],
    ["#", ".", ".", ".", ".", "#", ".", ".", ".", "#"],
    ["#", "#", "#", "#", ".", "#", "#", "#", ".", "#"],
    ["#", "D", ".", "E", ".", ".", ".", ".", ".", "#"],
    ["#", ".", "#", "#", "#", "#", "#", "#", "B", "#"],
    ["#", "#", "#", "#", "#", "#", "#", "#", "#", "#"],
]


# ==============================
# MAP INITIALIZATION
# ==============================

def init_map():
    """Create and return a fresh dungeon map."""

    return [row[:] for row in DEFAULT_MAP]


# ==============================
# MAP VALIDATION
# ==============================

def validate_map(grid):
    """Validate dungeon dimensions and structure."""

    if not isinstance(grid, list) or not grid:
        raise ValueError("Dungeon map cannot be empty.")

    if not all(isinstance(row, list) and row for row in grid):
        raise ValueError("Invalid dungeon row.")

    width = len(grid[0])

    if any(len(row) != width for row in grid):
        raise ValueError("Dungeon map must be rectangular.")

    return width, len(grid)


# ==============================
# PLAYER POSITION
# ==============================

def get_position(player_pos):
    """
    Accept either:
    1. Player dictionary containing x and y
    2. Tuple containing (x, y)
    """

    if isinstance(player_pos, dict):

        if "x" not in player_pos or "y" not in player_pos:
            raise ValueError("Player must contain x and y coordinates.")

        x = player_pos["x"]
        y = player_pos["y"]

    else:

        try:
            x, y = player_pos
        except (TypeError, ValueError):
            raise ValueError("Position must be a player dictionary or (x, y) tuple.")

    if type(x) is not int or type(y) is not int:
        raise ValueError("Coordinates must be integers.")

    return x, y


# ==============================
# MAP RENDERING
# ==============================

def render_map(grid, player_pos):
    """Display dungeon map and current player position."""

    width, height = validate_map(grid)

    px, py = get_position(player_pos)

    if not (0 <= px < width and 0 <= py < height):
        raise ValueError("Player is outside the map.")

    if grid[py][px] == WALL:
        raise ValueError("Player cannot stand inside a wall.")

    print("\n========== DUNGEON ==========")

    print("   " + " ".join(f"{x:02d}" for x in range(width)))

    symbols = {
        WALL: "##",
        FLOOR: " .",
        MONSTER: " E",
        BOSS: " B",
        EXIT: " D"
    }

    for y, row in enumerate(grid):

        output = []

        for x, tile in enumerate(row):

            if (x, y) == (px, py):
                output.append(" P")
            else:
                output.append(symbols.get(tile, " ?"))

        print(f"{y:02d} " + " ".join(output))

    print("=============================\n")


# ==============================
# PLAYER MOVEMENT ENGINE
# ==============================

def move_player(grid, player_pos, direction):
    """
    Move player using W/A/S/D.

    Supports:
    - Player dictionary
    - (x, y) tuple

    Returns:
        (new_position, event)

    Event types:
        EMPTY
        MONSTER
        BOSS
        EXIT
        BLOCKED
        INVALID
    """

    width, height = validate_map(grid)

    px, py = get_position(player_pos)

    if not (0 <= px < width and 0 <= py < height):
        raise ValueError("Player position outside map.")

    if grid[py][px] == WALL:
        raise ValueError("Player cannot start inside a wall.")

    if not isinstance(direction, str):
        return (px, py), EVENT_INVALID

    direction = direction.strip().upper()

    movements = {
        "W": (0, -1),
        "A": (-1, 0),
        "S": (0, 1),
        "D": (1, 0)
    }

    # Invalid input
    if direction not in movements:
        return (px, py), EVENT_INVALID

    dx, dy = movements[direction]

    new_x = px + dx
    new_y = py + dy

    # Boundary collision
    if not (0 <= new_x < width and 0 <= new_y < height):
        return (px, py), EVENT_BLOCKED

    target = grid[new_y][new_x]

    # Wall collision
    if target == WALL:
        return (px, py), EVENT_BLOCKED

    new_position = (new_x, new_y)

    # Update player dictionary directly
    if isinstance(player_pos, dict):
        player_pos["x"] = new_x
        player_pos["y"] = new_y

    # Event detection
    # Do not remove monster or boss here.
    # Combat/main module handles defeated enemies.

    if target == MONSTER:
        return new_position, EVENT_MONSTER

    elif target == BOSS:
        return new_position, EVENT_BOSS

    elif target == EXIT:
        return new_position, EVENT_EXIT

    return new_position, EVENT_EMPTY


# ==============================
# DICTIONARY-BASED MOVEMENT
# ==============================

def move_player_state(grid, player, direction):
    """
    Move player using the unified player dictionary.

    Updates:
        player["x"]
        player["y"]

    Returns:
        Event status string.
    """

    if not isinstance(player, dict):
        raise TypeError("Player must be a dictionary.")

    _, event = move_player(grid, player, direction)

    return event


# ==============================
# REMOVE DEFEATED ENEMY
# ==============================

def clear_current_tile(grid, player):
    """
    Clear the current tile after an enemy is defeated.

    Call this from main.py only after successful combat.
    """

    width, height = validate_map(grid)

    x, y = get_position(player)

    if not (0 <= x < width and 0 <= y < height):
        raise ValueError("Player position outside map.")

    if grid[y][x] in (MONSTER, BOSS):
        grid[y][x] = FLOOR
        return True

    return False


# ==============================
# STANDALONE DEMO
# ==============================

def run_demo():
    """Run the map engine independently for testing."""

    dungeon = init_map()

    player = {
        "name": "Hero",
        "hp": 100,
        "max_hp": 100,
        "atk": 15,
        "gold": 50,
        "x": 1,
        "y": 1,
        "inventory": [
            "Health Potion",
            "Dungeon Key"
        ]
    }

    print("===== DUNGEON CRAWLER RPG =====")
    print("W = Up | A = Left | S = Down | D = Right")
    print("Q = Quit")

    while True:

        render_map(dungeon, player)

        command = input("Enter movement: ").strip().upper()

        if command == "Q":
            print("Game ended.")
            break

        event = move_player_state(dungeon, player, command)

        if event == EVENT_BLOCKED:

            print("You cannot move there!")

        elif event == EVENT_INVALID:

            print("Invalid command. Use W/A/S/D.")

        elif event == EVENT_MONSTER:

            print("\nA MONSTER appeared!")
            print("Combat module will handle the battle.")

            # Demo only: no combat system is connected.
            # Monster remains on the map until combat victory.

        elif event == EVENT_BOSS:

            print("\nFINAL BOSS encountered!")
            print("Combat module will handle the boss battle.")

        elif event == EVENT_EXIT:

            print("\nCongratulations! You reached the exit!")
            break

        else:

            print("You moved successfully.")


# ==============================
# MAIN ENTRY POINT
# ==============================

if __name__ == "__main__":
    run_demo()
