def progress_bar(current, total, length=20):
    filled = int(length * current / total)
    return f"[{'█' * filled}{'-' * (length - filled)}]"

def user_feedback(user):
    next_xp = user.xp / (user.xp + 1)
    return {
        "level": user.level,
        "xp": user.xp,
        "progress_bar": progress_bar(user.xp, user.xp + 100)
    }
