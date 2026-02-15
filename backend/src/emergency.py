# Default emergency words
DEFAULT_EMERGENCY_WORDS = [
    "help",
    "police",
    "fire",
    "danger",
    "save me",
    "emergency",
    "attack",
    "thief"
]

# This will be updated dynamically via API
EMERGENCY_WORDS = DEFAULT_EMERGENCY_WORDS.copy()


def check_emergency(text: str) -> bool:
    """Check if emergency words are detected in text."""
    t = text.lower()
    return any(word in t for word in EMERGENCY_WORDS)


def set_emergency_words(words: list) -> None:
    """Update the emergency words list."""
    global EMERGENCY_WORDS
    EMERGENCY_WORDS = [w.lower().strip() for w in words if w.strip()]


def get_emergency_words() -> list:
    """Get current emergency words."""
    return EMERGENCY_WORDS.copy()


def reset_emergency_words() -> None:
    """Reset to default emergency words."""
    global EMERGENCY_WORDS
    EMERGENCY_WORDS = DEFAULT_EMERGENCY_WORDS.copy()
