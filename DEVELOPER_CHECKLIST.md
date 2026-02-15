# ClearView Developer Checklist

Use this checklist when developing or extending ClearView.

## Before You Start

### Environment Setup
- [ ] Python 3.9+ installed (`python --version`)
- [ ] Node.js 18+ installed (`node --version`)
- [ ] Arduino IDE installed (if working with hardware)
- [ ] Git configured with SSH keys
- [ ] VSCode or preferred editor with extensions

### Project Setup
- [ ] Repository cloned locally
- [ ] `setup_windows.bat` run successfully (or manual setup done)
- [ ] Backend runs: `python backend/app.py`
- [ ] Frontend runs: `npm run dev` in frontend folder
- [ ] http://localhost:5173 opens in browser
- [ ] Microphone permission granted in browser

### Hardware Verification
- [ ] Arduino UNO connected via USB
- [ ] COM port appears in Device Manager
- [ ] Arduino sketch uploaded successfully
- [ ] Test button works (LED blinks or buzzer beeps)

---

## Backend Development

### Adding an API Endpoint

- [ ] Read existing endpoints in `app.py`
- [ ] Create endpoint function with try/except
- [ ] Return JSON with status code
- [ ] Add logging with `logger.info()` or `logger.error()`
- [ ] Update `frontend/clear-view-interface-main/src/lib/api.ts` with new function
- [ ] Test with curl or Postman
- [ ] Test from frontend component
- [ ] Document in README.md

**Example Pattern:**
```python
@app.route("/api/my_endpoint", methods=["POST"])
def my_endpoint():
    try:
        data = request.get_json() or {}
        result = process_data(data)
        return jsonify({"ok": True, "data": result}), 200
    except Exception as e:
        logger.error(f"Error: {str(e)}")
        return jsonify({"error": str(e)}), 500
```

### Modifying Emergency Detection

- [ ] Edit `backend/src/emergency.py`
- [ ] Test detection logic with sample phrases
- [ ] Update emergency words through API
- [ ] Verify buzzer triggers appropriately
- [ ] Test with continuous listening mode

### Integrating Custom Model

- [ ] Read DEVELOPMENT.md "Integrating a Custom ML Model"
- [ ] Prepare model file (.pkl or compatible format)
- [ ] Place in `backend/models/personal_model/`
- [ ] Update `personal_model_service.py`
- [ ] Set `PERSONAL_MODEL_ENABLED = True` in `config.py`
- [ ] Test model predictions
- [ ] Restart backend
- [ ] Verify emergency detection uses model

### Configuration Changes

- [ ] Edit `backend/utils/config.py`
- [ ] Update port, model, or timing values
- [ ] Document changes in code comments
- [ ] Restart backend for changes to take effect
- [ ] Test affected features

---

## Frontend Development

### Creating a New Page

- [ ] Create page component in `src/pages/`
- [ ] Use existing page as template
- [ ] Add padding for navbar: `className="pt-20 pb-12"`
- [ ] Import necessary UI components
- [ ] Add route to `App.tsx`
- [ ] Add navigation link to `NavBar.tsx`
- [ ] Test routing to new page
- [ ] Test responsive design on mobile

### Creating a New Component

- [ ] Create component in `src/components/`
- [ ] Define TypeScript interface for props
- [ ] Use shadcn/ui components for consistency
- [ ] Add Tailwind classes for styling
- [ ] Export component for reuse
- [ ] Use in at least one page
- [ ] Test with different prop values
- [ ] Add JSDoc comments for complex logic

**Example Pattern:**
```typescript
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
        <Button onClick={onAction}>Action</Button>
      </CardContent>
    </Card>
  );
}
```

### Adding API Integration

- [ ] Add API function to `lib/api.ts`
- [ ] Define request/response types
- [ ] Include error handling
- [ ] Test API function directly
- [ ] Use in component with proper error handling
- [ ] Add loading state if needed
- [ ] Use toast for user feedback

### Styling with Tailwind

- [ ] Use existing components (Button, Card, Input, etc.)
- [ ] Follow spacing scale (p-4, gap-4, etc.)
- [ ] Use design tokens: bg-background, text-foreground, etc.
- [ ] Test on mobile with responsive classes
- [ ] Check dark mode compatibility
- [ ] Verify accessibility (contrast ratios)

---

## Testing

### Backend Testing

- [ ] Run API endpoint manually with curl
  ```bash
  curl -X POST http://127.0.0.1:5000/api/speech
  ```
- [ ] Check backend logs for errors
- [ ] Test with malformed data
- [ ] Verify error responses
- [ ] Test Arduino integration
- [ ] Test emergency detection

### Frontend Testing

- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Test on mobile (use DevTools device emulation)
- [ ] Check console for JavaScript errors
- [ ] Test all user interactions
- [ ] Verify API calls in Network tab
- [ ] Test form validation
- [ ] Test error states

### Integration Testing

- [ ] Backend and frontend running together
- [ ] Record audio and see transcription
- [ ] Trigger emergency detection
- [ ] Change settings and verify applied
- [ ] Test continuous listening mode
- [ ] Verify hardware commands work

---

## Debugging

### Backend Debugging

- [ ] Add print statements or logger calls
- [ ] Check terminal output for errors
- [ ] Verify configuration values
- [ ] Test API directly with Postman
- [ ] Check network tab in browser DevTools
- [ ] Verify Arduino connection

### Frontend Debugging

- [ ] Open browser DevTools (F12)
- [ ] Check Console for errors
- [ ] Check Network tab for API calls
- [ ] Use React DevTools extension
- [ ] Check Application tab for localStorage
- [ ] Use debugger statements in code

### Common Issues

| Issue | Check | Solution |
|-------|-------|----------|
| Port already in use | `netstat -ano \| findstr :5000` | Kill process or change port |
| Module not found | `pip list` | Run `pip install -r requirements.txt` |
| No microphone | Browser settings | Grant permission or test system audio |
| Arduino not responding | Device Manager | Check COM port, verify sketch uploaded |
| API 404 error | Route spelling | Check endpoint name in app.py and api.ts |

---

## Code Quality

### Before Committing

- [ ] Code compiles/runs without errors
- [ ] No console warnings or errors
- [ ] Code follows project style
- [ ] Comments added for complex logic
- [ ] TypeScript strict mode passes
- [ ] No hardcoded values (use config)
- [ ] Error handling is comprehensive
- [ ] Logging added for debugging

### Commit Message Format

```
[type] Short description

Longer description of changes if needed.
- Bullet point for details
- Another detail

Closes #123
```

Types: feature, fix, refactor, docs, test, chore

### Documentation Updates

- [ ] README.md updated if feature is user-facing
- [ ] FEATURES.md updated for new features
- [ ] DEVELOPMENT.md updated for developer features
- [ ] CHANGELOG.md updated with changes
- [ ] Inline code comments added
- [ ] API endpoints documented

---

## Performance Checklist

### Backend Performance

- [ ] API response time < 500ms
- [ ] No blocking I/O in main thread
- [ ] Whisper model loads once on startup
- [ ] History limited to 10 items
- [ ] Logging doesn't impact performance
- [ ] Error handling doesn't leak resources

### Frontend Performance

- [ ] Page loads in < 3 seconds
- [ ] Interactions respond immediately
- [ ] No memory leaks (check DevTools)
- [ ] CSS is optimized with Tailwind
- [ ] Images are optimized
- [ ] Polling intervals are reasonable (3 seconds)

### Monitoring

- [ ] Check browser DevTools Performance tab
- [ ] Monitor CPU usage during recording
- [ ] Monitor memory during extended use
- [ ] Check for console warnings
- [ ] Verify no unhandled errors

---

## Security Checklist

- [ ] No sensitive data in console logs
- [ ] No passwords in config files
- [ ] CORS properly configured
- [ ] Input validated on backend
- [ ] SQL injection not possible (using Flask)
- [ ] XSS prevention (React sanitizes by default)
- [ ] No eval() or dangerous functions
- [ ] Error messages don't leak system info

---

## Deployment Checklist

### Before Deploying

- [ ] All features tested locally
- [ ] Documentation complete and accurate
- [ ] No console errors in production build
- [ ] Configuration matches deployment environment
- [ ] Backup of current version created
- [ ] Rollback plan documented

### Deployment Steps

- [ ] Build frontend: `npm run build`
- [ ] Verify build size reasonable
- [ ] Test built version locally
- [ ] Deploy frontend assets
- [ ] Restart backend service
- [ ] Verify all features work in production
- [ ] Monitor logs for errors
- [ ] Notify users of updates

---

## Feature Completion Template

Use this template when adding a new feature:

### Feature: [Name]

**Description:** What does this feature do?

**Backend Changes:**
- [ ] API endpoint created/modified
- [ ] Database migration (if needed)
- [ ] Configuration updated
- [ ] Error handling added
- [ ] Logging added

**Frontend Changes:**
- [ ] Component(s) created
- [ ] Page updated
- [ ] API integration added
- [ ] Error handling added
- [ ] User feedback (toast) added

**Testing:**
- [ ] Backend API tested
- [ ] Frontend component tested
- [ ] Integration tested
- [ ] Mobile responsive tested
- [ ] Error cases tested

**Documentation:**
- [ ] README updated
- [ ] FEATURES.md updated
- [ ] DEVELOPMENT.md updated
- [ ] Inline comments added
- [ ] Code examples provided

**Review:**
- [ ] Code review completed
- [ ] No console warnings
- [ ] No TypeScript errors
- [ ] Accessibility checked
- [ ] Performance verified

---

## Git Workflow

### Starting a Feature

```bash
git checkout -b feature/my-feature
```

### Committing Changes

```bash
git add .
git commit -m "[feature] Add my awesome feature"
```

### Pushing to Remote

```bash
git push origin feature/my-feature
```

### Creating Pull Request

1. Go to GitHub/GitLab
2. Create PR from `feature/my-feature` to `main`
3. Add description
4. Request reviewers
5. Wait for approval
6. Merge when approved

---

## Resources

- **Flask:** https://flask.palletsprojects.com/
- **React:** https://react.dev/
- **TypeScript:** https://www.typescriptlang.org/
- **Tailwind:** https://tailwindcss.com/
- **shadcn/ui:** https://ui.shadcn.com/
- **Whisper:** https://github.com/openai/whisper
- **MDN:** https://developer.mozilla.org/

---

## Quick Commands

### Backend
```bash
# Setup
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

# Run
python app.py

# Test API
curl http://127.0.0.1:5000/api/health
```

### Frontend
```bash
# Setup
cd frontend/clear-view-interface-main
npm install

# Development
npm run dev

# Build
npm run build

# Test
npm run test
npm run test:watch
```

### Useful Tools
```bash
# Format code
npm run lint

# View database
sqlite3 app.db

# Kill process on port
taskkill /F /IM node.exe  # Windows
```

---

## Common Gotchas

1. **Port Already in Use**
   - Change port in config or kill process
   - Don't forget to restart after change

2. **Arduino COM Port Changes**
   - Update in Settings or config.py
   - Restart backend after change

3. **Microphone Permission**
   - Grant in browser, reload page
   - Test with https://webrtc.org/samples/audio/

4. **Changes Not Showing**
   - Hard refresh browser (Ctrl+Shift+Delete)
   - Restart backend (Ctrl+C then python app.py)
   - Check for build errors in console

5. **History Not Updating**
   - Check if polling is working (Network tab)
   - Verify backend is responding
   - Restart both services

---

**Last Updated:** February 13, 2026
**Status:** Complete and Verified ✅
