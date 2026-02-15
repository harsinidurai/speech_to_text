# ClearView Quick Start Guide

Get ClearView up and running in 5 minutes.

## Prerequisites

- Windows 10/11, Linux, or macOS
- Python 3.9 or higher
- Node.js 18 or higher
- Arduino UNO connected via USB
- Microphone for input

## Option 1: Windows Automated Setup (Recommended)

```bash
# 1. Double-click setup_windows.bat
setup_windows.bat

# 2. When complete, double-click run_all.bat
run_all.bat

# 3. Open http://localhost:5173 in your browser
```

✅ Backend and frontend start automatically
✅ Virtual environment created
✅ All dependencies installed

## Option 2: Manual Setup (5 minutes)

### Step 1: Upload Arduino Code (2 minutes)

1. Open Arduino IDE
2. File → Open → `arduino/clear_view_arduino/clear_view_arduino.ino`
3. Select Board: **Arduino UNO**
4. Select Port: **COM9** (or your port)
5. Click **Upload** button
6. Wait for "Done uploading" message

### Step 2: Start Backend (1 minute)

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
source venv/bin/activate       # Linux/Mac
pip install -r requirements.txt
python app.py
```

**Look for:** "Running on http://127.0.0.1:5000"

**Keep this terminal open** → Backend stays running

### Step 3: Start Frontend (New Terminal - 1 minute)

```bash
cd frontend/clear-view-interface-main
npm install
npm run dev
```

**Look for:** "Local: http://localhost:5173"

### Step 4: Open in Browser (1 minute)

1. Go to http://localhost:5173
2. Click the microphone button
3. Speak clearly for 4 seconds
4. See your transcription appear!

## First Steps

### 1. Test Hardware

1. Click **Settings** in the navbar
2. Scroll to "Hardware Test"
3. Click **Test Buzzer (2 sec)**
4. You should hear a short beep

**If buzzer doesn't work:**
- Check Arduino USB cable
- Verify COM port in Settings
- Look for errors in backend terminal

### 2. Record Your First Audio

1. Go to **Dashboard** (click home)
2. Click the big **microphone button**
3. Speak clearly: "Hello world"
4. See transcription appear below button

**Tips:**
- Speak close to microphone
- Reduce background noise
- Speak at normal volume

### 3. Customize Emergency Words

1. Click **Settings** in navbar
2. Find "Emergency Words" section
3. Type "custom alert" and click Add
4. Click **Save Emergency Words**
5. Say "custom alert" to trigger emergency

### 4. Start Continuous Listening

1. On Dashboard, click **Start Continuous Listening**
2. System records and transcribes automatically
3. Watch **Transcription History** on the right
4. Click **Stop Continuous Listening** to pause

## Common First-Time Questions

### Q: "No microphone input"
**A:** 
- Check browser microphone permission (click 🔒 in address bar)
- Test at https://webrtc.org/samples/audio/
- Ensure Windows audio input is enabled

### Q: "Arduino not connected"
**A:**
- Verify Arduino appears in Device Manager
- Try different USB cable
- Update COM port in Settings
- Restart backend (Ctrl+C then `python app.py`)

### Q: "Whisper is slow"
**A:**
- Switch to smaller model: Settings → Speech Recognition → Tiny
- First run downloads model (~140MB), be patient
- Close other applications to free up CPU

### Q: "Frontend shows 'Connection refused'"
**A:**
- Ensure backend is running (http://127.0.0.1:5000)
- Check both terminals are running
- Verify VITE_BACKEND_URL in .env if needed

### Q: "Text not accurate"
**A:**
- Use larger Whisper model: Settings → Small or Medium
- Speak more clearly
- Reduce background noise
- Ensure microphone is working (test in Settings)

## What's Working Now

✅ Voice recording and transcription
✅ Emergency word detection
✅ Arduino LED and buzzer control
✅ Customizable emergency words
✅ Continuous listening mode
✅ Transcription history
✅ Hardware status monitoring
✅ Multi-model Whisper support

## Next Steps

### Learn More
- Read [FEATURES.md](FEATURES.md) for detailed feature guide
- Check [README.md](README.md) for full documentation
- See [DEVELOPMENT.md](DEVELOPMENT.md) for extending ClearView

### Customize
- **Add emergency words** in Settings
- **Change Arduino port** in Settings (requires restart)
- **Select Whisper model** in Settings (requires restart)
- **Edit config** in `backend/utils/config.py`

### Extend
- Integrate custom ML models
- Add new API endpoints
- Create additional pages
- Connect to databases

## Troubleshooting Checklist

| Issue | Solution |
|-------|----------|
| Backend won't start | Check Python 3.9+: `python --version` |
| Arduino not responding | Verify COM port, check USB cable |
| Frontend won't load | Ensure backend running, check .env file |
| Microphone not working | Grant browser permission, test system audio |
| Slow transcription | Use smaller model, close other apps |
| History not updating | Refresh page, check backend logs |

## Performance Tips

- **First run:** Whisper downloads ~140MB model (5-30 min depending on internet)
- **Recording:** 4 seconds takes ~2-5 seconds to transcribe (varies by model)
- **History:** Stores last 10 items in memory (clears on restart)
- **CPU:** Base model uses ~50% on modern CPU, larger models more

## Getting Help

1. **Check logs:**
   - Frontend: Browser console (F12)
   - Backend: Terminal output (will show errors)

2. **Common issues:** See "Common First-Time Questions" above

3. **Hardware issues:**
   - Test Arduino separately in Arduino IDE
   - Verify wiring (LED on pin 13, Buzzer on pin 8)

4. **Audio issues:**
   - Test microphone: https://webrtc.org/samples/audio/
   - Check Windows audio input settings
   - Try different microphone if available

## File Structure Reference

```
ClearView/
├── README.md              ← Full documentation
├── FEATURES.md            ← Feature descriptions
├── DEVELOPMENT.md         ← Developer guide
├── CHANGELOG.md           ← Version history
├── setup_windows.bat      ← Auto setup
├── run_all.bat           ← Auto run
├── backend/              ← Flask API
├── frontend/             ← React UI
└── arduino/              ← Arduino code
```

---

**You're ready to go!** 🎉

Open http://localhost:5173 and start using ClearView.

For more info, see README.md or click Settings → System Information.
