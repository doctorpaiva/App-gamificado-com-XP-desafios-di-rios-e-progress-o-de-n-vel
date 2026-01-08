import sqlite3

DB_NAME = "progress.db"

def get_connection():
    return sqlite3.connect(DB_NAME)

def create_tables():
    conn = get_connection()
    c = conn.cursor()

    c.execute("""
    CREATE TABLE IF NOT EXISTS users (
        user_id TEXT PRIMARY KEY,
        xp INTEGER,
        level INTEGER
    )
    """)

    conn.commit()
    conn.close()
