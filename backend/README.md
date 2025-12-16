# FlowerID Backend API

Flask REST API for flower classification using MobileNetV2.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Copy `.env.example` to `.env` and configure:
```bash
cp .env.example .env
```

3. Ensure model file is in project root:
- `flower_classification_model_MobileNetV2.keras`
- `cat_to_name.json`

## Running

```bash
python app.py
```

API will be available at `http://localhost:5000`

## Endpoints

- `GET /api/health` - Health check
- `POST /api/predict` - Upload image and get prediction

## Request Format

```bash
curl -X POST http://localhost:5000/api/predict \
  -F "image=@path/to/image.jpg"
```

## Response Format

```json
{
  "top_prediction": {
    "label": "Rose",
    "confidence": 0.82,
    "category_id": "74"
  },
  "top_3": [
    {"label": "Rose", "confidence": 0.82, "category_id": "74"},
    {"label": "Tulip", "confidence": 0.11, "category_id": "..."},
    {"label": "Daisy", "confidence": 0.07, "category_id": "..."}
  ],
  "confidence_level": "high"
}
```

