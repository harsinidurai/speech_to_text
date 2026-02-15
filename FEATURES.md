# ClearView Features Documentation

## Dashboard

The main interface for voice recognition and emergency detection.

### Recording Interface
- **One-tap recording:** Click the microphone button to record a 4-second audio sample
- **Real-time transcription:** Whisper processes and displays recognized text
- **Emergency detection:** Automatic highlighting if emergency words are detected
- **Visual feedback:** Color-coded output (green for normal, red for emergency)

### Hardware Status Cards
Three cards display the system status:

1. **Arduino Card**
   - Shows COM port and baud rate
   - Green (connected) or Red (disconnected)
   - Updates in real-time

2. **Listening Card**
   - Indicates if continuous listening is active
   - Shows listening mode status
   - Updates every 3 seconds

3. **System Card**
   - Overall health status
   - Reflects Arduino connection state
   - Used for quick system diagnostics

### Continuous Listening Mode
- **Start Button:** Begin continuous background recording
- **Auto-Detection:** Automatically records and transcribes in 4-second intervals
- **Background Processing:** Doesn't block UI interactions
- **Stop Button:** Immediately halt continuous recording
- **Real-time Updates:** History panel updates as recordings complete

### Hardware Testing
Quick buttons to test Arduino hardware:
- **LED ON/OFF:** Verify LED communication
- **Buzzer ON/OFF:** Test buzzer functionality
- **Useful for:** Debugging hardware issues before emergency use

### Transcription History Panel
- **Last 10 Recordings:** Shows most recent transcriptions
- **Timestamps:** Exact time of each recording
- **Emergency Badges:** Red "Emergency" label for detected alerts
- **Auto-Scroll:** Panel scrolls to show latest entries
- **Real-time Updates:** Refreshes every 3 seconds during active use

---

## Settings Page

Comprehensive configuration interface for customizing ClearView behavior.

### Emergency Words Editor

**View & Edit:**
- See all currently active emergency words as badges
- Click the X on any word to remove it
- Add new words using the input field

**Add New Words:**
1. Type the word in the text field
2. Press Enter or click the Add button
3. Word converts to lowercase automatically
4. Duplicates are prevented

**Save Configuration:**
- Click "Save Emergency Words"
- Updates are sent to the backend immediately
- Changes take effect for subsequent recordings
- No backend restart required

**Default Emergency Words:**
- help
- police
- fire
- danger
- save me
- emergency
- attack
- thief

### Hardware Configuration

**COM Port Setting:**
- Enter the serial port where Arduino is connected
- Windows: COM1-COM10 (usually COM9)
- Linux: /dev/ttyUSB0 or /dev/ttyACM0
- macOS: /dev/tty.usbserial-XXXXXX
- **Requires:** Backend restart to apply changes

**Hardware Test:**
- One-click buzzer test (2-second activation)
- Useful for verifying Arduino connection
- Tests buzzer without full emergency workflow

### Speech Recognition Configuration

**Whisper Model Selection:**
Select the speech-to-text model based on your needs:

| Model | Speed | Quality | Size | GPU VRAM |
|-------|-------|---------|------|----------|
| **Tiny** | ⚡ Fastest | ⭐ Basic | ~140MB | <1GB |
| **Base** | ⚡ Fast | ⭐⭐ Good | ~140MB | 1GB |
| **Small** | 🔄 Medium | ⭐⭐⭐ Better | ~774MB | 2GB |
| **Medium** | 🐢 Slow | ⭐⭐⭐⭐ Excellent | ~1.5GB | 5GB |
| **Large** | 🐢 Slowest | ⭐⭐⭐⭐⭐ Best | ~2.9GB | 10GB |

- First download may take several minutes
- Larger models provide better accuracy
- Requires backend restart to apply changes
- Recommendation: Start with "base" or "small"

### System Information

**Display Details:**
- ClearView version number
- Backend URL for debugging
- Quick reference for troubleshooting

---

## Navigation Bar

Present on all pages, provides quick navigation:

- **Home Icon/Logo:** Click to return to dashboard
- **Settings Icon:** Click to access settings page
- **Responsive Design:** Collapses to icons on small screens
- **Active Indicator:** Shows which page you're currently viewing

---

## Component Architecture

### StatusCard
Displays system status with icon, color coding, and details.

**Props:**
- `title`: Card heading
- `status`: "connected" | "disconnected" | "listening" | "idle"
- `description`: Optional subtitle
- `details`: Key-value pairs of status details

**Features:**
- Auto-colored based on status
- Icon matching status state
- Responsive layout

### HistoryPanel
Shows transcription history with search and filtering.

**Features:**
- Scrollable list of last 10 items
- Timestamp for each entry
- Emergency badge highlighting
- Loading state
- Empty state message

### EmergencyWordsEditor
Complete editor for emergency word list management.

**Features:**
- Add/remove words
- Prevent duplicates
- Case-insensitive storage
- Save to backend
- Loading states
- Error handling

### NavBar
Navigation component with routing and branding.

**Features:**
- Logo and branding
- Route indicators
- Responsive design
- Clean, minimal aesthetic

---

## API Integration

### Real-time Updates

**History Refresh:**
- Polls `/api/history` every 3 seconds
- Updates display with new transcriptions
- Shows up to 10 most recent items

**Listening Status:**
- Polls `/api/health` every 3 seconds
- Reflects continuous listening mode state
- Updates status cards

**Error Handling:**
- Silent failures (no error toast) for background polling
- User-facing errors show toast notifications
- Network errors gracefully degrade functionality

### Emergency Word Management

**Save Flow:**
1. User edits words in Settings
2. Click "Save Emergency Words"
3. POST request sent to `/api/emergency_words`
4. Backend updates in-memory list
5. Toast confirmation shown
6. Changes immediate on next recording

---

## Accessibility Features

- ✅ Semantic HTML structure
- ✅ ARIA labels on buttons
- ✅ Keyboard navigation support
- ✅ High contrast colors
- ✅ Clear visual feedback
- ✅ Large touch targets for accessibility devices

---

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Requirements:**
- Microphone permission
- Modern JavaScript support
- WebSocket support (for real-time updates if added)

---

## Keyboard Shortcuts

- **Home Page:** (default focus)
- **Settings Page:** Tab navigation between fields
- **Add Emergency Word:** Press Enter in text field

---

## Data Privacy

- ✅ All processing is local (no cloud calls)
- ✅ Microphone data never leaves your computer
- ✅ Arduino communication is local serial port
- ✅ No external API calls except to your own backend
- ✅ History stored in memory (clears on restart)

