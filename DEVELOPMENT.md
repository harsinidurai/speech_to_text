# ClearView Development Guide

This guide explains how to extend and develop ClearView features.

## Project Structure Overview

```
backend/
├── app.py                    # Flask app, routes, continuous listening logic
├── requirements.txt          # Python dependencies
├── src/
│   ├── whisper_service.py   # Audio recording and transcription
│   ├── emergency.py         # Emergency word detection logic
│   └── serial_control.py    # Arduino serial communication
├── services/
│   └── personal_model_service.py  # Custom ML model placeholder
├── utils/
│   ├── config.py            # Configuration (ports, models, etc.)
│   └── logger.py            # Logging setup
└── models/personal_model/    # Directory for custom model files

frontend/clear-view-interface-main/
├── src/
│   ├── pages/
│   │   ├── Dashboard.tsx    # Main dashboard interface
│   │   ├── Settings.tsx     # Settings/configuration page
│   │   ├── Index.tsx        # Original index (kept for reference)
│   │   └── NotFound.tsx     # 404 page
│   ├── components/
│   │   ├── NavBar.tsx           # Navigation bar
│   │   ├── StatusCard.tsx       # Hardware status card
│   │   ├── HistoryPanel.tsx     # History display
│   │   ├── EmergencyWordsEditor.tsx  # Word management
│   │   ├── MicrophoneButton.tsx # Recording button
│   │   ├── OutputDisplay.tsx    # Transcription display
│   │   └── ui/              # shadcn/ui components
│   ├── lib/
│   │   ├── api.ts          # Backend API client
│   │   └── utils.ts        # Utility functions
│   ├── App.tsx             # Root component with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── package.json            # NPM dependencies
├── tailwind.config.ts      # Tailwind configuration
└── vite.config.ts          # Vite configuration
```

## Backend Development

### Adding a New API Endpoint

1. **Edit `backend/app.py`:**

```python
@app.route("/api/my_endpoint", methods=["GET", "POST"])
def my_endpoint():
    """Description of what this endpoint does."""
    try:
        # Your logic here
        result = do_something()
        return jsonify({"ok": True, "data": result}), 200
    except Exception as e:
        logger.error(f"Error in my_endpoint: {str(e)}")
        return jsonify({"error": str(e)}), 500
```

2. **Update frontend API client** (`frontend/clear-view-interface-main/src/lib/api.ts`):

```typescript
export async function myEndpoint(): Promise<any> {
  const res = await fetch(`${BACKEND_URL}/api/my_endpoint`);
  if (!res.ok) throw new Error("Failed to call endpoint");
  return res.json();
}
```

3. **Use in frontend component:**

```typescript
import { myEndpoint } from "@/lib/api";

const result = await myEndpoint();
```

### Modifying Emergency Detection

Edit `backend/src/emergency.py`:

```python
def check_emergency(text: str) -> bool:
    """Your custom logic here."""
    t = text.lower()
    
    # Custom detection beyond just word matching
    if "critical" in t and ("alarm" in t or "urgent" in t):
        return True
    
    return any(word in t for word in EMERGENCY_WORDS)
```

### Integrating a Custom ML Model

1. **Prepare your model:**
   - Train and save as `.pkl` file (if using pickle)
   - Or adapt code for your framework

2. **Place model file:**
   ```bash
   backend/models/personal_model/model.pkl
   ```

3. **Update `backend/services/personal_model_service.py`:**

```python
def predict_personal_model(audio_path: str) -> str:
    """Your model integration here."""
    
    if not os.path.exists(audio_path):
        logger.error(f"Audio file not found: {audio_path}")
        return "normal"
    
    try:
        import pickle
        
        # Load your model
        with open(PERSONAL_MODEL_PATH, 'rb') as f:
            model = pickle.load(f)
        
        # Extract features from audio
        # Example: MFCC features, spectrograms, etc.
        features = extract_features(audio_path)
        
        # Get prediction
        prediction = model.predict([features])
        label = prediction[0]
        
        logger.info(f"Model prediction: {label}")
        return label
        
    except Exception as e:
        logger.error(f"Error in personal model prediction: {str(e)}")
        return "normal"
```

4. **Enable in `backend/utils/config.py`:**

```python
PERSONAL_MODEL_ENABLED = True
PERSONAL_MODEL_PATH = "models/personal_model/model.pkl"
```

5. **Integrate with emergency detection:**

```python
# In backend/src/emergency.py or app.py
from services.personal_model_service import predict_personal_model

model_result = predict_personal_model(audio_path)
if model_result == "distress" or model_result == "emergency":
    trigger_emergency_response()
```

## Frontend Development

### Creating a New Page

1. **Create page component** (`frontend/clear-view-interface-main/src/pages/MyPage.tsx`):

```typescript
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MyPage = () => {
  return (
    <div className="pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">My Page</h1>
        {/* Your content here */}
      </div>
    </div>
  );
};

export default MyPage;
```

2. **Add route in `frontend/clear-view-interface-main/src/App.tsx`:**

```typescript
import MyPage from "./pages/MyPage";

// In Routes:
<Route path="/mypage" element={<MyPage />} />
```

3. **Add navigation link in `frontend/clear-view-interface-main/src/components/NavBar.tsx`:**

```typescript
<Link to="/mypage">
  <Button variant={isActive("/mypage") ? "default" : "ghost"} size="sm">
    <Icon className="w-4 h-4" />
    <span>My Page</span>
  </Button>
</Link>
```

### Creating a New Component

```typescript
// components/MyComponent.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface MyComponentProps {
  title: string;
  onAction: () => void;
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Button onClick={onAction}>Do Something</Button>
      </CardContent>
    </Card>
  );
}
```

### Working with Forms

Use shadcn/ui form components:

```typescript
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function MyForm() {
  const form = useForm({
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: any) {
    console.log(values);
    // Call API
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="user@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}
```

### Using Toast Notifications

```typescript
import { useToast } from "@/hooks/use-toast";

export function MyComponent() {
  const { toast } = useToast();

  const handleAction = async () => {
    try {
      const result = await someAction();
      toast({
        title: "Success",
        description: "Action completed successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive",
      });
    }
  };

  return <Button onClick={handleAction}>Try Action</Button>;
}
```

### Real-time Data Updates

Use polling (as in Dashboard):

```typescript
useEffect(() => {
  const loadData = async () => {
    const data = await fetchData();
    setData(data);
  };

  loadData();

  // Poll every 3 seconds
  const interval = setInterval(loadData, 3000);
  return () => clearInterval(interval);
}, []);
```

## Configuration Management

### Backend Configuration

Edit `backend/utils/config.py` to control:

```python
ARDUINO_PORT = "COM9"           # Change Arduino port
WHISPER_MODEL = "base"          # Change Whisper size
FLASK_HOST = "127.0.0.1"       # API host
FLASK_PORT = 5000              # API port
RECORDING_DURATION = 4         # Seconds per recording
MAX_HISTORY_ITEMS = 10         # History limit
```

### Frontend Environment Variables

Create `.env` in `frontend/clear-view-interface-main/`:

```env
VITE_BACKEND_URL=http://127.0.0.1:5000
```

Access in code:

```typescript
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:5000";
```

## Testing

### Backend Testing

```bash
cd backend
python -m pytest tests/
```

### Frontend Testing

```bash
cd frontend/clear-view-interface-main
npm run test
npm run test:watch  # Watch mode
```

## Debugging

### Backend

Add logging to `backend/app.py`:

```python
logger.info(f"[DEBUG] Variable value: {my_var}")
logger.error(f"[DEBUG] Error details: {str(e)}")
```

Run with debug output:

```bash
cd backend
python app.py  # Logging enabled by default
```

### Frontend

Use browser DevTools (F12):

```typescript
console.log("[DEBUG] State value:", myState);
```

Or use React DevTools browser extension.

## Performance Optimization

### Backend

1. **Cache Whisper model:** Already done (loads once at startup)
2. **Reduce recording duration:** Lower `RECORDING_DURATION` if acceptable
3. **Use smaller model:** Switch to "tiny" or "base"

### Frontend

1. **Code splitting:** Routes automatically split with React Router
2. **Lazy loading:** `React.lazy()` for heavy components
3. **Memoization:** `React.memo()` for expensive renders

## Common Issues & Solutions

### Port Already in Use

```bash
# Find process using port
netstat -ano | findstr :5000  # Windows

# Kill process
taskkill /PID <PID> /F  # Windows
```

### Module Not Found

```bash
# Backend
cd backend
pip install -r requirements.txt --upgrade

# Frontend
cd frontend/clear-view-interface-main
npm install
```

### Arduino Not Responding

```python
# Check connection in backend/app.py
arduino = ArduinoController(port="COM9", baudrate=9600)
if arduino.is_connected():
    print("Arduino connected!")
else:
    print("Check COM port and Arduino sketch")
```

## Best Practices

### Code Style

- Use TypeScript (frontend)
- Type all function parameters
- Use meaningful variable names
- Document complex logic

### Git Workflow

```bash
git checkout -b feature/my-feature
# Make changes
git add .
git commit -m "Add my feature"
git push origin feature/my-feature
# Create pull request
```

### Documentation

- Document new endpoints in README.md
- Add inline code comments for complex logic
- Update FEATURES.md for user-facing changes
- Keep code readable over clever

## Resources

- **Flask Docs:** https://flask.palletsprojects.com/
- **React Docs:** https://react.dev/
- **Whisper GitHub:** https://github.com/openai/whisper
- **shadcn/ui:** https://ui.shadcn.com/
- **Tailwind CSS:** https://tailwindcss.com/

