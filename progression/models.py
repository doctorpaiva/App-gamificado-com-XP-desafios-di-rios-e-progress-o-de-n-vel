from dataclasses import dataclass, field
from typing import List

@dataclass
class Badge:
    id: str
    name: str
    description: str

@dataclass
class UserProgress:
    user_id: str
    xp: int = 0
    level: int = 1
    badges: List[Badge] = field(default_factory=list)
