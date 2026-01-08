from progression.database import get_connection
from progression.models import UserProgress, Badge

def save_user(user: UserProgress):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
    INSERT OR REPLACE INTO users (user_id, xp, level)
    VALUES (?, ?, ?)
    """, (user.user_id, user.xp, user.level))

    cursor.execute("DELETE FROM user_badges WHERE user_id = ?", (user.user_id,))
    for badge in user.badges:
        cursor.execute("""
        INSERT OR IGNORE INTO badges (id, name, description)
        VALUES (?, ?, ?)
        """, (badge.id, badge.name, badge.description))

        cursor.execute("""
        INSERT INTO user_badges (user_id, badge_id)
        VALUES (?, ?)
        """, (user.user_id, badge.id))

    conn.commit()
    conn.close()

def load_user(user_id: str) -> UserProgress:
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT xp, level FROM users WHERE user_id = ?", (user_id,))
    row = cursor.fetchone()

    if not row:
        return UserProgress(user_id=user_id)

    xp, level = row
    user = UserProgress(user_id=user_id, xp=xp, level=level)

    cursor.execute("""
    SELECT b.id, b.name, b.description
    FROM badges b
    JOIN user_badges ub ON b.id = ub.badge_id
    WHERE ub.user_id = ?
    """, (user_id,))

    for badge_id, name, desc in cursor.fetchall():
        user.badges.append(Badge(badge_id, name, desc))

    conn.close()
    return user
