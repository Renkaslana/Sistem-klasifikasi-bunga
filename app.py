import os
import cv2
import numpy as np
from PIL import Image
import tensorflow as tf
from flask import Flask, render_template, request, jsonify
import base64
import io

# Suppress TensorFlow warnings
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'
tf.get_logger().setLevel('ERROR')

from model_utils_copy import predict_flower, cat_to_name

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024

# Ensure upload directory exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Config
MODEL_FILE = 'flower_classification_model_MobileNetV2.keras'
BASE_DIR = "../dataset"
TRAIN_DIR = os.path.join(BASE_DIR, "train")

# Load Model & Classes
try:
    folders = sorted([f for f in os.listdir(TRAIN_DIR) if os.path.isdir(os.path.join(TRAIN_DIR, f))])
    class_names = {i: folder for i, folder in enumerate(folders)}
    model = tf.keras.models.load_model(MODEL_FILE)
    print(f"✅ Sistem siap! {len(class_names)} kelas bunga terdeteksi")
except FileNotFoundError as e:
    print(f"❌ Error: {e}")
    model = None
    class_names = {}

def get_flower_info(class_idx):
    """Get flower name from class index"""
    if class_idx not in class_names:
        return "Unknown", "Unknown"
    
    folder_name = class_names[class_idx]
    flower_name = "Unknown"
    
    for cat_id, name in cat_to_name.items():
        if folder_name.lower() in name.lower() or name.lower() in folder_name.lower():
            flower_name = name
            break
        elif any(char.isdigit() for char in folder_name):
            folder_digits = ''.join(filter(str.isdigit, folder_name))
            if folder_digits and int(folder_digits) == int(cat_id):
                flower_name = name
                break
    
    return folder_name, flower_name

def allowed_file(filename):
    """Check if file is allowed"""
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp'}
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def get_sample_images(flower_name, max_samples=3):
    """Get sample images for a flower"""
    target_folder = None
    
    # Cari folder yang sesuai dengan nama bunga
    for folder_id, folder_name in class_names.items():
        folder_flower_name = get_flower_info(folder_id)[1]
        if flower_name.lower() in folder_flower_name.lower():
            target_folder = folder_name
            break
    
    if not target_folder:
        return []
    
    folder_path = os.path.join(TRAIN_DIR, target_folder)
    if not os.path.exists(folder_path):
        return []
    
    # Ambil beberapa gambar contoh
    image_files = [f for f in os.listdir(folder_path) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
    
    sample_images = []
    for img_file in image_files[:max_samples]:
        img_path = os.path.join(folder_path, img_file)
        try:
            with Image.open(img_path) as img:
                # Convert image to base64
                buffered = io.BytesIO()
                img.save(buffered, format="JPEG")
                img_str = base64.b64encode(buffered.getvalue()).decode()
                sample_images.append(f"data:image/jpeg;base64,{img_str}")
        except:
            continue
    
    return sample_images

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    """Handle file upload"""
    if 'file' not in request.files:
        return jsonify({'error': 'No file selected'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    if file and allowed_file(file.filename):
        try:
            # Read and process image
            img = Image.open(file.stream)
            img_array = np.array(img)
            
            # Predict
            result = predict_flower(model, cat_to_name, class_names, img_array=img_array)
            if isinstance(result, tuple) and len(result) >= 4:
                flower_name, confidence, _, class_num = result
                folder_name, predicted_name = get_flower_info(class_num)
                
                # Convert image to base64 for display
                buffered = io.BytesIO()
                img.save(buffered, format="JPEG")
                img_str = base64.b64encode(buffered.getvalue()).decode()
                
                return jsonify({
                    'success': True,
                    'predicted_name': predicted_name,
                    'folder_name': folder_name,
                    'confidence': float(confidence),
                    'confidence_percent': f"{confidence:.2%}",
                    'image_data': f"data:image/jpeg;base64,{img_str}"
                })
            
        except Exception as e:
            return jsonify({'error': f'Prediction failed: {str(e)}'}), 500
    
    return jsonify({'error': 'Invalid file type'}), 400

@app.route('/capture', methods=['POST'])
def capture_image():
    """Handle camera capture"""
    try:
        data = request.get_json()
        if not data or 'image' not in data:
            return jsonify({'error': 'No image data'}), 400
        
        # Extract base64 image data
        image_data = data['image'].split(',')[1]
        image_bytes = base64.b64decode(image_data)
        
        # Convert to PIL Image
        img = Image.open(io.BytesIO(image_bytes))
        img_array = np.array(img)
        
        # Predict
        result = predict_flower(model, cat_to_name, class_names, img_array=img_array)
        if isinstance(result, tuple) and len(result) >= 4:
            flower_name, confidence, _, class_num = result
            folder_name, predicted_name = get_flower_info(class_num)
            
            return jsonify({
                'success': True,
                'predicted_name': predicted_name,
                'folder_name': folder_name,
                'confidence': float(confidence),
                'confidence_percent': f"{confidence:.2%}",
                'image_data': data['image']
            })
    
    except Exception as e:
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500
    
    return jsonify({'error': 'Prediction failed'}), 500

@app.route('/search', methods=['POST'])
def search_flower():
    """Search for flowers by name"""
    try:
        data = request.get_json()
        search_term = data.get('search_term', '').lower().strip()
        
        if not search_term:
            return jsonify({'error': 'Search term is required'}), 400
        
        # Search in flower names
        found_flowers = []
        for cat_id, name in cat_to_name.items():
            if search_term in name.lower():
                # Find corresponding folder
                folder_name = None
                folder_flower_name = None
                for idx, folder in class_names.items():
                    current_folder_name, current_flower_name = get_flower_info(idx)
                    if name.lower() == current_flower_name.lower():
                        folder_name = folder
                        folder_flower_name = current_flower_name
                        break
                
                # Get sample images
                sample_images = get_sample_images(name, max_samples=3)
                
                found_flowers.append({
                    'id': cat_id,
                    'name': name,
                    'folder_name': folder_name or 'Unknown',
                    'display_name': folder_flower_name or name,
                    'sample_images': sample_images
                })
        
        return jsonify({
            'success': True,
            'search_term': search_term,
            'results': found_flowers
        })
    
    except Exception as e:
        return jsonify({'error': f'Search failed: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)