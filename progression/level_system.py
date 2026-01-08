def xp_for_next_level(level: int) -> int:
    base_xp = 100
    growth_factor = 1.5
    return int(base_xp * (growth_factor ** (level - 1)))

def check_level_up(user):
    leveled_up = False
    while user.xp >= xp_for_next_level(user.level):
        user.level += 1
        leveled_up = True
    return leveled_up
