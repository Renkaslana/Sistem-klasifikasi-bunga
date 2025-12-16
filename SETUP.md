# FlowerID Setup Guide

## Initial Setup

### 1. Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended):**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - Linux/Mac:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Verify model files are accessible:**
   - `flower_classification_model_MobileNetV2.keras` should be in project root
   - `cat_to_name.json` should be in project root

6. **Run backend:**
   ```bash
   python app.py
   ```
   
   Backend will start at `http://localhost:5000`

### 2. Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   
   Frontend will start at `http://localhost:3000`

## Quick Start Scripts (Windows)

- **Backend:** Double-click `start_backend.bat`
- **Frontend:** Double-click `start_frontend.bat`

## Troubleshooting

### Backend Issues

**Import Errors:**
- Ensure you're running from the backend directory
- Check that all `__init__.py` files are present

**Model Not Found:**
- Verify `flower_classification_model_MobileNetV2.keras` is in project root
- Check file path in `services/model_service.py`

**Port Already in Use:**
- Change `PORT` in `app.py` or create `.env` file

### Frontend Issues

**Module Not Found:**
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then reinstall

**API Connection Failed:**
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `.env` file

**Build Errors:**
- Clear Vite cache: `rm -rf node_modules/.vite`
- Reinstall dependencies

## Production Deployment

### Backend

1. Use a production WSGI server:
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

2. Or use uWSGI:
   ```bash
   pip install uwsgi
   uwsgi --http :5000 --module app:app
   ```

### Frontend

1. Build for production:
   ```bash
   npm run build
   ```

2. Serve with a static server:
   ```bash
   npm install -g serve
   serve -s dist
   ```

3. Or deploy to Vercel, Netlify, etc.

## Environment Configuration

### Backend (.env)
```
FLASK_ENV=production
PORT=5000
```

### Frontend (.env)
```
VITE_API_URL=https://your-api-domain.com
```

## Next Steps

1. ✅ Backend running on port 5000
2. ✅ Frontend running on port 3000
3. ✅ Test image upload at `/identify`
4. ✅ Verify predictions are returned correctly

Happy coding! 🌸

