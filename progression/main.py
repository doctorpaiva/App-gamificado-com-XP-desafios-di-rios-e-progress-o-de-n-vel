from progression.database import create_tables
from progression.repository import load_user, save_user
from progression.xp_system import gain_xp
from progression.level_system import check_level_up
from progression.avatar import avatar_stage

create_tables()

user = load_user("jackson")

gain_xp(user, "lesson_completed")
check_level_up(user)

save_user(user)

print("Nível:", user.level)
print("XP:", user.xp)
print("Avatar:", avatar_stage(user.level))
