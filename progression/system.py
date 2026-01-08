XP_ACTIONS = {
    "lesson_completed": 10,
    "correct_answer": 2,
    "review_content": 5,
    "weekly_challenge": 50
}

def gain_xp(user, action):
    xp_gained = XP_ACTIONS.get(action, 0)
    user.xp += xp_gained
    return xp_gained
