# ClearView - Assistive Voice Recognition System

A complete assistive voice recognition project with emergency detection, designed for accessibility and safety.

## Features

✅ **Real-time Speech Recognition** - Powered by OpenAI Whisper
✅ **Emergency Detection** - Customizable emergency word detection
✅ **Hardware Control** - Arduino integration with LED and buzzer feedback
✅ **Continuous Listening Mode** - Start/stop background recording
✅ **Settings Dashboard** - Configure emergency words, hardware ports, and models
✅ **Transcription History** - View last 10 recordings with timestamps
✅ **Professional UI** - React + Vite + Tailwind CSS
✅ **Cross-platform** - Works on Windows, Linux, and macOS

## Stack

- **Frontend:** React 18 + Vite + Tailwind CSS + shadcn/ui
- **Backend:** Flask + Whisper (Speech-to-Text) + PySerial
- **Hardware:** Arduino UNO (LED + Piezo Buzzer)
- **Databases:** In-memory history (configurable)

## Folder Structure

```
ClearView/
├── backend/                          # Flask API & Speech Processing
│   ├── app.py                        # Main Flask application
│   ├── requirements.txt              # Python dependencies
│   ├── src/
│   │   ├── whisper_service.py       # Speech-to-text engine
│   │   ├── emergency.py             # Emergency word detection
│   │   └── serial_control.py        # Arduino communication
│   ├── services/
│   │   └── personal_model_service.py # Custom model placeholder
│   ├── utils/
│   │   ├── config.py                # Configuration settings
│   │   └── logger.py                # Logging utility
│   └── models/personal_model/        # Custom model storage
├── frontend/                         # React Web UI
│   └── clear-view-interface-main/
│       ├── src/
│       │   ├── pages/
│       │   │   ├── Dashboard.tsx    # Main recording interface
│       │   │   └── Settings.tsx     # Configuration page
│       │   ├── components/
│       │   │   ├── NavBar.tsx       # Navigation bar
│       │   │   ├── StatusCard.tsx   # Hardware status display
│       │   │   ├── HistoryPanel.tsx # Recording history
│       │   │   └── EmergencyWordsEditor.tsx # Word management
│       │   ├── lib/api.ts           # API client
│       │   └── ...
│       └── package.json
├── arduino/
│   └── clear_view_arduino/
│       └── clear_view_arduino.ino   # Arduino firmware
├── setup_windows.bat                 # Windows setup script
├── run_all.bat                      # Windows run script
└── README.md
```

## Hardware Requirements

| Component | Details |
|-----------|---------|
| **Microphone** | System audio input (Windows, Linux, macOS) |
| **Arduino UNO** | Microcontroller for hardware control |
| **LED** | Pin 13 (with 220Ω resistor to GND) |
| **Piezo Buzzer** | Pin 8 (positive to pin, negative to GND) |
| **USB Cable** | Arduino connection to computer |
| **COM Port** | COM9 (configurable in Settings) |

## Quick Start (Windows)

### Option 1: Automated Setup (Recommended)

```bash
# Run setup script
setup_windows.bat

# Run both services
run_all.bat
```

### Option 2: Manual Setup

#### 1. Arduino Upload

1. Open Arduino IDE
2. Load `arduino/clear_view_arduino/clear_view_arduino.ino`
3. Select **Board:** Arduino UNO
4. Select **Port:** COM9 (or your port)
5. Click **Upload**

#### 2. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend: **http://127.0.0.1:5000**

#### 3. Frontend Setup (New Terminal)

```bash
cd frontend\clear-view-interface-main
npm install
npm run dev
```

Frontend: **http://localhost:5173**

## Configuration

### Emergency Words (Settings Page)

1. Click **Settings** in the navbar
2. Scroll to **Emergency Words** section
3. Add/remove words as needed
4. Click **Save Emergency Words**

**Default words:** help, police, fire, danger, save me, emergency, attack, thief

### Hardware Settings (Settings Page)

- **COM Port:** Change Arduino serial port (requires backend restart)
- **Whisper Model:** Select speech-to-text model quality (requires backend restart)
  - `tiny` - Fastest, ~140MB
  - `base` - Default, ~140MB
  - `small` - Better quality, ~774MB
  - `medium` - High quality, ~1.5GB
  - `large` - Highest quality, ~2.9GB

### Backend Configuration

Edit `backend/utils/config.py`:

```python
ARDUINO_PORT = "COM9"           # Arduino serial port
WHISPER_MODEL = "base"          # Speech-to-text model
FLASK_HOST = "127.0.0.1"       # Backend host
FLASK_PORT = 5000              # Backend port
RECORDING_DURATION = 4         # Seconds per recording
SAMPLE_RATE = 16000            # Audio sample rate (Hz)
MAX_HISTORY_ITEMS = 10         # History entries to keep
```

## Dashboard Features

### Main Recording Interface

- **Microphone Button:** Click to record a 4-second audio sample
- **Transcription Display:** Shows recognized text and emergency status
- **Listening Status:** Current transcription or error message
- **Hardware Test Buttons:** LED ON/OFF, Buzzer ON/OFF for testing

### Continuous Listening Mode

- **Start Listening:** Automatically records and transcribes continuously in background
- **Stop Listening:** Stops continuous recording
- **Real-time History:** Updates as recordings are made

### Status Cards

Shows:
- Arduino connection status
- Listening mode status
- System overall health

### Transcription History

- Displays last 10 recordings
- Shows timestamp for each recording
- Highlights emergency detections
- Auto-refreshes every 3 seconds

## API Endpoints (Reference)

### 1) Arduino Setup

1. Open Arduino IDE
2. Open `arduino/clear_view_arduino/clear_view_arduino.ino`
3. Select **Board:** Arduino UNO
4. Select **Port:** COM9
5. Upload

### 2) Backend Setup

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs at: **http://127.0.0.1:5000**

### 3) Frontend Setup

Open a **new terminal**:

```powershell
cd frontend\clear-view-interface-main
npm install
npm run dev
```

Frontend runs at: **http://localhost:8080** (or the port shown by Vite)

### 4) Environment

Create `frontend/clear-view-interface-main/.env` (or copy `.env.example`):

```
VITE_BACKEND_URL=http://127.0.0.1:5000
```

### Core Endpoints

| Method | Endpoint | Description | Response |
|--------|----------|-------------|----------|
| **GET** | `/api/health` | System health check | `{ "status": "ok", "arduino": bool, "listening": bool, "port": 5000, "whisper_model": "base" }` |
| **POST** | `/api/speech` | Record and transcribe (4 seconds) | `{ "text": "...", "emergency": bool }` |
| **POST** | `/api/trigger` | Control hardware | `{ "ok": true, "command": "..." }` |

**Trigger Commands:** `LED_ON`, `LED_OFF`, `BUZZER_ON`, `BUZZER_OFF`

### Continuous Listening

| Method | Endpoint | Description | Response |
|--------|----------|-------------|----------|
| **POST** | `/api/start_listening` | Start continuous background recording | `{ "ok": true, "message": "..." }` |
| **POST** | `/api/stop_listening` | Stop continuous recording | `{ "ok": true, "message": "..." }` |

### History & Data

| Method | Endpoint | Description | Response |
|--------|----------|-------------|----------|
| **GET** | `/api/history` | Get last 10 transcriptions | `{ "history": [{ "text": "...", "emergency": bool, "timestamp": "..." }] }` |
| **GET** | `/api/latest_text` | Get most recent transcription | `{ "text": "...", "emergency": bool, "timestamp": "..." }` |

### Emergency Words Management

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|---------------|
| **GET** | `/api/emergency_words` | Get current emergency words | - |
| **POST** | `/api/emergency_words` | Update emergency words | `{ "words": ["help", "police", ...] }` |

**Response:** `{ "words": [...] }`

## Emergency Detection Behavior

When an emergency word is detected:
1. ✅ Transcription is marked with `"emergency": true`
2. 🔔 Arduino buzzer activates for 5 seconds
3. 📝 Recording is added to history
4. ⚠️ Dashboard displays emergency indicator

## Troubleshooting

### Arduino Not Connected

1. Check USB cable connection
2. Verify COM port in Device Manager (Windows)
3. Update COM port in Settings page (requires backend restart)
4. Reload frontend (Ctrl+F5 or Cmd+Shift+R)

### Microphone Not Working

1. Check system audio input settings
2. Grant browser microphone permission
3. Test browser microphone at https://webrtc.org/samples/audio/

### Whisper Not Recognizing Speech

1. Ensure clean, clear pronunciation
2. Try with reduced background noise
3. Switch to larger model in Settings (base → small/medium)
4. Increase `RECORDING_DURATION` in `backend/utils/config.py`

### Backend Won't Start

```bash
# Check Python version (requires 3.9+)
python --version

# Reinstall dependencies
cd backend
pip install -r requirements.txt --upgrade
python app.py
```

## Integration Guide: Custom ML Models

To integrate your own emergency detection model:

1. **Prepare Model:** Train or obtain a .pkl file
2. **Place File:** Save to `backend/models/personal_model/model.pkl`
3. **Update Code:** Edit `backend/services/personal_model_service.py`
4. **Enable Model:** Set `PERSONAL_MODEL_ENABLED = True` in `backend/utils/config.py`
5. **Restart Backend:** Changes require server restart

See [personal_model_service.py](backend/services/personal_model_service.py) for implementation details.

## Performance Notes

- **First Run:** Whisper model (~140MB) downloads automatically
- **Recording:** Each 4-second recording takes ~2-5 seconds to process (depends on model)
- **History:** Keeps last 10 items in memory (no database)
- **Listening:** Background recording uses system audio continuously

## Environment Variables

Create `.env` in `frontend/clear-view-interface-main/`:

```env
VITE_BACKEND_URL=http://127.0.0.1:5000
```

## Deployment Notes

- **Localhost Only:** COM ports and microphone access require local execution
- **No Cloud API Calls:** All processing happens locally (privacy-first)
- **Requires Audio Hardware:** Microphone input is essential
- **Arduino Required:** Hardware features need Arduino UNO connection

## Support & Issues

- **GitHub Issues:** For bug reports and feature requests
- **Documentation:** See README.md and inline code comments
- **Arduino Forum:** For hardware-related questions
- **Whisper Docs:** https://github.com/openai/whisper
