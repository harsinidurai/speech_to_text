from flask import Flask, request, jsonify
from flask_cors import CORS
import threading
import time
from collections import deque
from datetime import datetime

from src.whisper_service import transcribe_from_mic
from src.emergency import check_emergency, get_emergency_words, set_emergency_words, reset_emergency_words
from src.serial_control import ArduinoController
from utils.config import ARDUINO_PORT, ARDUINO_BAUDRATE, FLASK_HOST, FLASK_PORT, FLASK_DEBUG, MAX_HISTORY_ITEMS
from utils.logger import get_logger
from services.personal_model_service import predict_personal_model, get_model_info

app = Flask(__name__)
CORS(app)
logger = get_logger(__name__)

# Arduino on COM9 - change if needed
arduino = ArduinoController(port=ARDUINO_PORT, baudrate=ARDUINO_BAUDRATE)

# History tracking (last 10 items)
history = deque(maxlen=MAX_HISTORY_ITEMS)

# Continuous listening state
listening = False
listening_thread = None


@app.route("/api/health", methods=["GET"])
def health():
    """Health check - returns status, Arduino connection state, and system info."""
    return jsonify({
        "status": "ok",
        "arduino": arduino.is_connected(),
        "port": FLASK_PORT,
        "whisper_model": "base",
        "listening": listening,
        "personal_model": get_model_info()
    }), 200


@app.route("/api/speech", methods=["POST"])
def speech():
    """
    Records audio from mic, transcribes using Whisper,
    checks emergency words, triggers buzzer if needed.
    Returns: { "text": "...", "emergency": true/false }
    """
    try:
        # Signal Arduino: blink LED when recording starts
        arduino.send("LED_BLINK")

        # Record and transcribe
        text = transcribe_from_mic(duration=4)
        emergency = check_emergency(text)

        # If emergency detected: buzzer ON for 5 seconds
        if emergency:
            arduino.send("BUZZER_ON")
            # Run buzzer off after 5 seconds in background
            def turn_off_buzzer():
                time.sleep(5)
                arduino.send("BUZZER_OFF")
            threading.Thread(target=turn_off_buzzer, daemon=True).start()

        return jsonify({
            "text": text,
            "emergency": emergency
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/trigger", methods=["POST"])
def trigger():
    """
    Accepts JSON: { "command": "LED_ON" | "LED_OFF" | "BUZZER_ON" | "BUZZER_OFF" }
    Sends serial command to Arduino via COM9.
    """
    valid_commands = ["LED_ON", "LED_OFF", "BUZZER_ON", "BUZZER_OFF"]
    data = request.get_json() or {}
    command = data.get("command", "").strip().upper()

    if command not in valid_commands:
        return jsonify({"error": f"Invalid command. Use one of: {valid_commands}"}), 400

    try:
        arduino.send(command)
        return jsonify({"ok": True, "command": command}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/history", methods=["GET"])
def get_history():
    """Get transcription history (last 10 items)."""
    return jsonify({
        "history": list(history)
    }), 200


@app.route("/api/latest_text", methods=["GET"])
def get_latest_text():
    """Get latest transcription and emergency status."""
    if not history:
        return jsonify({
            "text": None,
            "emergency": False,
            "timestamp": None
        }), 200
    
    latest = history[-1]
    return jsonify({
        "text": latest.get("text"),
        "emergency": latest.get("emergency"),
        "timestamp": latest.get("timestamp")
    }), 200


@app.route("/api/emergency_words", methods=["GET"])
def get_emergency_words_endpoint():
    """Get current emergency words."""
    return jsonify({
        "words": get_emergency_words()
    }), 200


@app.route("/api/emergency_words", methods=["POST"])
def set_emergency_words_endpoint():
    """Update emergency words."""
    try:
        data = request.get_json() or {}
        words = data.get("words", [])
        
        if not isinstance(words, list):
            return jsonify({"error": "words must be a list"}), 400
        
        set_emergency_words(words)
        logger.info(f"Emergency words updated: {words}")
        
        return jsonify({
            "ok": True,
            "words": get_emergency_words()
        }), 200
    except Exception as e:
        logger.error(f"Error updating emergency words: {str(e)}")
        return jsonify({"error": str(e)}), 500


def continuous_listening_worker():
    """Background thread worker for continuous listening."""
    global listening
    logger.info("Continuous listening started")
    
    while listening:
        try:
            # Record and transcribe
            text = transcribe_from_mic(duration=4)
            emergency = check_emergency(text)
            
            # Add to history
            history_item = {
                "text": text,
                "emergency": emergency,
                "timestamp": datetime.now().isoformat()
            }
            history.append(history_item)
            logger.info(f"Recorded: {text} | Emergency: {emergency}")
            
            # If emergency detected: buzzer ON for 5 seconds
            if emergency:
                arduino.send("BUZZER_ON")
                def turn_off_buzzer():
                    time.sleep(5)
                    arduino.send("BUZZER_OFF")
                threading.Thread(target=turn_off_buzzer, daemon=True).start()
            
            # Blink LED when recording
            arduino.send("LED_BLINK")
            
        except Exception as e:
            logger.error(f"Error in continuous listening: {str(e)}")
            time.sleep(1)  # Avoid rapid errors


@app.route("/api/start_listening", methods=["POST"])
def start_listening():
    """Start continuous listening in background thread."""
    global listening, listening_thread
    
    if listening:
        return jsonify({"ok": True, "message": "Already listening"}), 200
    
    try:
        listening = True
        listening_thread = threading.Thread(target=continuous_listening_worker, daemon=True)
        listening_thread.start()
        logger.info("Listening started")
        
        return jsonify({
            "ok": True,
            "message": "Continuous listening started"
        }), 200
    except Exception as e:
        listening = False
        logger.error(f"Error starting listening: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route("/api/stop_listening", methods=["POST"])
def stop_listening():
    """Stop continuous listening."""
    global listening
    
    if not listening:
        return jsonify({"ok": True, "message": "Not listening"}), 200
    
    listening = False
    logger.info("Listening stopped")
    
    return jsonify({
        "ok": True,
        "message": "Continuous listening stopped"
    }), 200


@app.route("/")
def home():
    return "ClearView Emergency Detection Backend is running."


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False, use_reloader=False)

