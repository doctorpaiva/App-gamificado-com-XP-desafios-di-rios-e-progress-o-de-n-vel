def xp_needed(level: int):
    return 100 + (level * 50)

def check_level_up(user):
    while user.xp >= xp_needed(user.level):
        user.xp -= xp_needed(user.level)
        user.level += 1
