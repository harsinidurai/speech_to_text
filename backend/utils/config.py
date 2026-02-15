"""
Centralized configuration for ClearView backend.
"""

# Arduino Configuration
ARDUINO_PORT = "COM9"
ARDUINO_BAUDRATE = 9600

# Whisper Configuration
WHISPER_MODEL = "base"  # Options: tiny, base, small, medium, large

# Flask Configuration
FLASK_HOST = "127.0.0.1"
FLASK_PORT = 5000
FLASK_DEBUG = True

# Audio Recording Configuration
RECORDING_DURATION = 4  # seconds
SAMPLE_RATE = 16000  # Hz

# History Configuration
MAX_HISTORY_ITEMS = 10

# Personal Model Configuration
PERSONAL_MODEL_ENABLED = False
PERSONAL_MODEL_PATH = "models/personal_model/model.pkl"
