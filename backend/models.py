from pydantic import BaseModel
from typing import List

class Badge(BaseModel):
    id: str
    name: str
    description: str

class UserProgress(BaseModel):
    user_id: str
    xp: int = 0
    level: int = 1
    badges: List[Badge] = []
