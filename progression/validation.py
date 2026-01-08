def valid_xp_action(action: str, repeated: bool):
    if repeated and action == "correct_answer":
        return False
    return True
