from database import get_connection
from models import UserProgress

def load_user(user_id: str):
    conn = get_connection()
    c = conn.cursor()

    c.execute("SELECT xp, level FROM users WHERE user_id = ?", (user_id,))
    row = c.fetchone()

    if not row:
        return UserProgress(user_id=user_id)

    xp, level = row
    return UserProgress(user_id=user_id, xp=xp, level=level)

def save_user(user: UserProgress):
    conn = get_connection()
    c = conn.cursor()

    c.execute("""
    INSERT OR REPLACE INTO users (user_id, xp, level)
    VALUES (?, ?, ?)
    """, (user.user_id, user.xp, user.level))

    conn.commit()
    conn.close()
