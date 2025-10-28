"""
GoodVibesOnly - A simple module to spread positivity!
"""


def get_positive_message(name: str = "Friend") -> str:
    """
    Returns a positive message for the given name.
    
    Args:
        name: The name to include in the message (default: "Friend")
        
    Returns:
        A positive message string
    """
    return f"Hello {name}! Wishing you all the good vibes today! ✨"


def calculate_vibe_score(mood: str) -> int:
    """
    Calculates a vibe score based on the mood.
    
    Args:
        mood: The current mood (happy, excited, calm, neutral, sad)
        
    Returns:
        A vibe score from 0-100
    """
    mood_scores = {
        "happy": 80,
        "excited": 100,
        "calm": 70,
        "neutral": 50,
        "sad": 30,
    }
    return mood_scores.get(mood.lower(), 50)


def is_good_vibe(vibe_score: int) -> bool:
    """
    Determines if a vibe score represents good vibes.
    
    Args:
        vibe_score: A numeric vibe score
        
    Returns:
        True if the score is >= 60, False otherwise
    """
    return vibe_score >= 60
