# goodvibesonly

A simple Python module to spread positivity and good vibes! ✨

## Features

- **Positive Messages**: Generate personalized positive messages
- **Vibe Score Calculator**: Calculate vibe scores based on mood
- **Good Vibe Checker**: Determine if a vibe score represents good vibes

## Project Structure

```
goodvibesonly/
├── src/
│   ├── __init__.py
│   └── goodvibes.py       # Main feature module
├── tests/
│   ├── __init__.py
│   └── test_goodvibes.py  # Comprehensive test suite
├── requirements.txt        # Testing dependencies
└── README.md
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Usage

```python
from src.goodvibes import get_positive_message, calculate_vibe_score, is_good_vibe

# Get a positive message
message = get_positive_message("Alice")
print(message)  # "Hello Alice! Wishing you all the good vibes today! ✨"

# Calculate vibe score
score = calculate_vibe_score("happy")
print(score)  # 80

# Check if it's a good vibe
is_good = is_good_vibe(score)
print(is_good)  # True
```

## Running Tests

Run the test suite with pytest:

```bash
pytest tests/
```

Run tests with coverage:

```bash
pytest tests/ --cov=src --cov-report=html
```

## Test Coverage

The test suite includes:
- Unit tests for all core functions
- Boundary condition testing
- Case sensitivity testing
- Type validation tests

Good vibes only! 🌟