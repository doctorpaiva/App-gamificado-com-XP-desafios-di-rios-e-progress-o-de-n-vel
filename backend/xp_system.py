XP_RULES = {
    "lesson_completed": 50,
    "case_completed": 100,
}

def gain_xp(user, action: str):
    user.xp += XP_RULES.get(action, 0)
