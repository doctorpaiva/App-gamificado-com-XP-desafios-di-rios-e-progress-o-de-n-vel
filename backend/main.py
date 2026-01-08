from fastapi import FastAPI
from database import create_tables
from repository import load_user, save_user
from xp_system import gain_xp
from level_system import check_level_up
from avatar import avatar_stage

app = FastAPI(title="Meduca Progress API")

create_tables()

@app.get("/user/{user_id}")
def get_user(user_id: str):
    user = load_user(user_id)
    return {
        "user_id": user.user_id,
        "xp": user.xp,
        "level": user.level,
        "avatar": avatar_stage(user.level),
    }

@app.post("/user/{user_id}/xp/{action}")
def add_xp(user_id: str, action: str):
    user = load_user(user_id)

    gain_xp(user, action)
    check_level_up(user)
    save_user(user)

    return {
        "message": "XP atualizado",
        "xp": user.xp,
        "level": user.level,
        "avatar": avatar_stage(user.level),
    }
