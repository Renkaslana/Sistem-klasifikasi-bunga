"""
Predict Route - Handles image upload and prediction requests
"""

from flask import Blueprint, request, jsonify
from PIL import Image
import io
import sys
import os

# Add parent directory to path for imports
parent_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if parent_dir not in sys.path:
    sys.path.insert(0, parent_dir)

from services.model_service import ModelService

predict_bp = Blueprint('predict', __name__)
model_service = ModelService()

@predict_bp.route('/predict', methods=['POST'])
def predict():
    """Handle image prediction request"""
    try:
        # Check if file is present
        if 'image' not in request.files:
            return jsonify({
                'error': 'No image file provided',
                'message': 'Please upload an image file'
            }), 400
        
        file = request.files['image']
        
        # Validate file
        if file.filename == '':
            return jsonify({
                'error': 'Empty file',
                'message': 'Please select a valid image file'
            }), 400
        
        # Validate file type
        allowed_extensions = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
        if not ('.' in file.filename and 
                file.filename.rsplit('.', 1)[1].lower() in allowed_extensions):
            return jsonify({
                'error': 'Invalid file type',
                'message': f'Allowed formats: {", ".join(allowed_extensions)}'
            }), 400
        
        # Read and validate image
        try:
            image_bytes = file.read()
            image = Image.open(io.BytesIO(image_bytes))
            image.verify()  # Verify it's a valid image
            
            # Reopen after verify (verify closes the image)
            image = Image.open(io.BytesIO(image_bytes))
        except Exception as e:
            return jsonify({
                'error': 'Invalid image file',
                'message': 'The uploaded file is not a valid image'
            }), 400
        
        # Run prediction
        result = model_service.predict(image)
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({
            'error': 'Prediction failed',
            'message': str(e)
        }), 500

