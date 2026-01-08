def avatar_stage(level: int):
    if level < 5:
        return "peixe"
    elif level < 10:
        return "anfíbio"
    elif level < 20:
        return "mamífero"
    return "humano"
