def avatar_stage(level):
    if level <= 3:
        return "Peixe 🐟"
    elif level <= 6:
        return "Anfíbio 🐸"
    elif level <= 9:
        return "Réptil 🦎"
    elif level <= 15:
        return "Mamífero 🐒"
    else:
        return "Humano 🧠"
