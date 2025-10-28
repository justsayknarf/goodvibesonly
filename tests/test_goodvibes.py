"""
Tests for the goodvibes module.
"""
import pytest
import sys
from pathlib import Path

# Add src to path for imports
sys.path.insert(0, str(Path(__file__).parent.parent / "src"))

from goodvibes import get_positive_message, calculate_vibe_score, is_good_vibe


class TestGetPositiveMessage:
    """Tests for get_positive_message function."""
    
    def test_default_name(self):
        """Test with default name parameter."""
        message = get_positive_message()
        assert "Friend" in message
        assert "good vibes" in message
    
    def test_custom_name(self):
        """Test with custom name."""
        message = get_positive_message("Alice")
        assert "Alice" in message
        assert "good vibes" in message
    
    def test_message_is_string(self):
        """Test that return type is string."""
        message = get_positive_message("Bob")
        assert isinstance(message, str)


class TestCalculateVibeScore:
    """Tests for calculate_vibe_score function."""
    
    def test_happy_mood(self):
        """Test happy mood returns correct score."""
        assert calculate_vibe_score("happy") == 80
    
    def test_excited_mood(self):
        """Test excited mood returns highest score."""
        assert calculate_vibe_score("excited") == 100
    
    def test_calm_mood(self):
        """Test calm mood returns correct score."""
        assert calculate_vibe_score("calm") == 70
    
    def test_neutral_mood(self):
        """Test neutral mood returns correct score."""
        assert calculate_vibe_score("neutral") == 50
    
    def test_sad_mood(self):
        """Test sad mood returns correct score."""
        assert calculate_vibe_score("sad") == 30
    
    def test_case_insensitive(self):
        """Test that mood matching is case insensitive."""
        assert calculate_vibe_score("HAPPY") == 80
        assert calculate_vibe_score("Happy") == 80
    
    def test_unknown_mood(self):
        """Test unknown mood returns default score."""
        assert calculate_vibe_score("confused") == 50


class TestIsGoodVibe:
    """Tests for is_good_vibe function."""
    
    def test_good_vibe_threshold(self):
        """Test that score of 60 is considered good."""
        assert is_good_vibe(60) is True
    
    def test_high_score(self):
        """Test that high scores are good vibes."""
        assert is_good_vibe(100) is True
        assert is_good_vibe(85) is True
    
    def test_low_score(self):
        """Test that low scores are not good vibes."""
        assert is_good_vibe(59) is False
        assert is_good_vibe(30) is False
        assert is_good_vibe(0) is False
    
    def test_boundary_values(self):
        """Test boundary conditions."""
        assert is_good_vibe(59) is False
        assert is_good_vibe(60) is True
