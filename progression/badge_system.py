from progression.models import Badge

BADGE_DEFINITIONS = {
    "7_days_streak": Badge(
        id="7_days_streak",
        name="Constância Inicial",
        description="Estudou 7 dias seguidos"
    ),
    "100_words": Badge(
        id="100_words",
        name="Vocabulário em Expansão",
        description="Aprendeu 100 palavras"
    )
}

def award_badge(user, badge_id):
    badge = BADGE_DEFINITIONS.get(badge_id)
    if badge and badge not in user.badges:
        user.badges.append(badge)
        return badge
    return None
