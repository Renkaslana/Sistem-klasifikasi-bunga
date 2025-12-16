"""
Model Service - Handles model loading and inference
Singleton pattern to load model once
"""

import os
import numpy as np
import tensorflow as tf
from PIL import Image
import json
from typing import Dict, List, Tuple, Optional

class ModelService:
    _instance = None
    _model = None
    _cat_to_name = None
    _class_names = None
    _flower_info = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ModelService, cls).__new__(cls)
        return cls._instance
    
    def __init__(self):
        if self._model is None:
            self._load_model()
            self._load_category_mapping()
            self._load_flower_info()
    
    def _load_model(self):
        """Load the trained Keras model"""
        # Try multiple possible paths
        possible_paths = [
            os.path.join(os.path.dirname(os.path.dirname(__file__)), 
                        'flower_classification_model_MobileNetV2.keras'),
            'flower_classification_model_MobileNetV2.keras',
            os.path.join('..', 'flower_classification_model_MobileNetV2.keras'),
        ]
        
        model_path = None
        for path in possible_paths:
            if os.path.exists(path):
                model_path = path
                break
        
        if model_path is None:
            raise FileNotFoundError(
                f"Model file not found. Tried: {possible_paths}"
            )
        
        try:
            self._model = tf.keras.models.load_model(model_path)
            print(f"✅ Model loaded successfully from {model_path}")
        except Exception as e:
            raise Exception(f"Failed to load model: {str(e)}")
    
    def _load_category_mapping(self):
        """Load category to name mapping"""
        possible_paths = [
            os.path.join(os.path.dirname(os.path.dirname(__file__)), 
                        'cat_to_name.json'),
            'cat_to_name.json',
            os.path.join('..', 'cat_to_name.json'),
        ]
        
        mapping_path = None
        for path in possible_paths:
            if os.path.exists(path):
                mapping_path = path
                break
        
        if mapping_path is None:
            raise FileNotFoundError(
                f"Category mapping file not found. Tried: {possible_paths}"
            )
        
        try:
            with open(mapping_path, 'r') as f:
                self._cat_to_name = json.load(f)
            
            # IMPORTANT: Keras flow_from_directory sorts folder names ALPHABETICALLY as strings
            # So "1" < "10" < "100" < "101" < "102" < "11" < "12" < ... < "2" < "20" < "21" < ...
            # We need to match this sorting to correctly map model output indices to category IDs
            
            category_ids = list(self._cat_to_name.keys())
            # Sort alphabetically as strings (same as flow_from_directory)
            sorted_category_ids = sorted(category_ids, key=str)
            
            self._class_names = {}
            for idx, cat_id in enumerate(sorted_category_ids):
                self._class_names[idx] = {
                    'id': cat_id,
                    'name': self._cat_to_name[cat_id]
                }
            
            print(f"✅ Category mapping loaded: {len(self._cat_to_name)} categories")
            print(f"   First 5 mappings: {[(k, v['name']) for k, v in list(self._class_names.items())[:5]]}")
            
        except Exception as e:
            raise Exception(f"Failed to load category mapping: {str(e)}")
    
    def _load_flower_info(self):
        """Load flower information database"""
        # Try to load from flower_info.json, or use default
        possible_paths = [
            os.path.join(os.path.dirname(os.path.dirname(__file__)), 
                        'flower_info.json'),
            'flower_info.json',
            os.path.join('..', 'flower_info.json'),
        ]
        
        info_path = None
        for path in possible_paths:
            if os.path.exists(path):
                info_path = path
                break
        
        if info_path:
            try:
                with open(info_path, 'r') as f:
                    self._flower_info = json.load(f)
                print(f"✅ Flower info loaded from {info_path}")
            except:
                self._flower_info = {}
        else:
            self._flower_info = {}
            print("ℹ️ No flower_info.json found, using defaults")
    
    def get_flower_info(self, flower_name: str) -> Dict:
        """Get additional information about a flower"""
        # Check if we have specific info
        name_lower = flower_name.lower()
        
        if name_lower in self._flower_info:
            return self._flower_info[name_lower]
        
        # Default info based on common flower knowledge
        default_info = {
            'description': f'{flower_name.title()} is a beautiful flowering plant with unique characteristics that make it stand out in gardens and natural habitats.',
            'characteristics': ['Beautiful petals', 'Ornamental value', 'Seasonal bloomer'],
            'colors': ['Various'],
            'habitat': 'Gardens and natural habitats'
        }
        
        # Add some specific descriptions for common flowers
        flower_descriptions = {
            'rose': {
                'description': 'Roses are iconic flowering plants known for their layered petals and fragrant aroma. Symbolizing love and beauty, they are among the most popular flowers worldwide.',
                'characteristics': ['Layered petals', 'Thorny stems', 'Fragrant', 'Various colors'],
                'colors': ['Red', 'Pink', 'White', 'Yellow', 'Orange'],
                'habitat': 'Temperate gardens worldwide'
            },
            'sunflower': {
                'description': 'Sunflowers are heliotropic plants famous for their large, sun-like flower heads. They follow the sun across the sky and are cultivated for seeds and oil.',
                'characteristics': ['Large flower head', 'Heliotropic', 'Edible seeds', 'Tall stem'],
                'colors': ['Yellow', 'Orange', 'Red'],
                'habitat': 'Open fields, prairies, gardens'
            },
            'tulip': {
                'description': 'Tulips are elegant spring-blooming flowers originally from Central Asia. They are known for their cup-shaped blooms and vibrant colors.',
                'characteristics': ['Cup-shaped bloom', 'Spring flowering', 'Bulbous plant', 'Elegant form'],
                'colors': ['Red', 'Yellow', 'Pink', 'Purple', 'White'],
                'habitat': 'Temperate regions, gardens'
            },
            'daisy': {
                'description': 'Daisies are cheerful flowers with a distinctive yellow center surrounded by white petals. They symbolize innocence and purity.',
                'characteristics': ['Yellow center', 'White petals', 'Simple beauty', 'Hardy plant'],
                'colors': ['White', 'Yellow', 'Pink'],
                'habitat': 'Meadows, lawns, gardens'
            },
            'orchid': {
                'description': 'Orchids are exotic flowering plants known for their stunning beauty and variety. With over 25,000 species, they are one of the largest flower families.',
                'characteristics': ['Exotic appearance', 'Long-lasting blooms', 'Diverse species', 'Elegant'],
                'colors': ['White', 'Purple', 'Pink', 'Yellow'],
                'habitat': 'Tropical and subtropical regions'
            },
            'lily': {
                'description': 'Lilies are elegant flowering plants known for their large, showy blooms and sweet fragrance. They are popular in gardens and floral arrangements.',
                'characteristics': ['Large blooms', 'Fragrant', 'Trumpet-shaped', 'Bulbous plant'],
                'colors': ['White', 'Orange', 'Pink', 'Yellow'],
                'habitat': 'Temperate gardens, woodlands'
            },
            'hibiscus': {
                'description': 'Hibiscus are tropical flowering plants known for their large, colorful blooms. They are popular ornamental plants and are used to make herbal tea.',
                'characteristics': ['Large petals', 'Prominent stamen', 'Tropical origin', 'Medicinal uses'],
                'colors': ['Red', 'Pink', 'Orange', 'Yellow', 'White'],
                'habitat': 'Tropical and subtropical regions'
            },
            'lotus': {
                'description': 'Lotus is an aquatic plant sacred in many Asian cultures. It grows in muddy water but produces beautiful flowers, symbolizing purity and enlightenment.',
                'characteristics': ['Aquatic plant', 'Sacred symbolism', 'Large leaves', 'Fragrant'],
                'colors': ['Pink', 'White'],
                'habitat': 'Ponds, lakes, wetlands'
            },
            'iris': {
                'description': 'Iris flowers are known for their sword-like leaves and distinctive three-petaled blooms. Named after the Greek goddess of the rainbow.',
                'characteristics': ['Sword-like leaves', 'Three petals', 'Rhizome plant', 'Elegant form'],
                'colors': ['Purple', 'Blue', 'Yellow', 'White'],
                'habitat': 'Temperate gardens, wetlands'
            },
            'carnation': {
                'description': 'Carnations are popular flowers known for their ruffled petals and spicy fragrance. They are widely used in bouquets and have symbolic meanings.',
                'characteristics': ['Ruffled petals', 'Spicy fragrance', 'Long-lasting', 'Symbolic'],
                'colors': ['Red', 'Pink', 'White', 'Yellow'],
                'habitat': 'Mediterranean origin, gardens worldwide'
            },
            'marigold': {
                'description': 'Marigolds are vibrant flowers known for their orange and yellow blooms. They are easy to grow and are believed to repel garden pests.',
                'characteristics': ['Bright colors', 'Pest repellent', 'Easy to grow', 'Annual plant'],
                'colors': ['Orange', 'Yellow', 'Red'],
                'habitat': 'Gardens, borders, containers'
            },
            'magnolia': {
                'description': 'Magnolias are ancient flowering trees known for their large, fragrant blooms. They are among the earliest flowering plants in evolutionary history.',
                'characteristics': ['Large fragrant flowers', 'Ancient lineage', 'Tree or shrub', 'Spring blooming'],
                'colors': ['White', 'Pink', 'Purple'],
                'habitat': 'Temperate and subtropical forests'
            },
            'dandelion': {
                'description': 'Dandelions are common wildflowers with bright yellow blooms that turn into fluffy seed heads. Every part of the plant is edible and medicinal.',
                'characteristics': ['Yellow blooms', 'Fluffy seeds', 'Edible', 'Medicinal'],
                'colors': ['Yellow', 'White (seeds)'],
                'habitat': 'Lawns, meadows, worldwide'
            },
            'petunia': {
                'description': 'Petunias are popular garden flowers known for their trumpet-shaped blooms and wide color range. They are excellent for hanging baskets and borders.',
                'characteristics': ['Trumpet-shaped', 'Prolific bloomer', 'Trailing habit', 'Fragrant'],
                'colors': ['Purple', 'Pink', 'Red', 'White', 'Yellow'],
                'habitat': 'Gardens, containers, hanging baskets'
            }
        }
        
        # Check if any keyword matches
        for key, info in flower_descriptions.items():
            if key in name_lower:
                return info
        
        return default_info
    
    def preprocess_image(self, image: Image.Image) -> np.ndarray:
        """Preprocess image for model input"""
        # Resize to 224x224
        image = image.resize((224, 224))
        
        # Convert to RGB if needed
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Convert to array and normalize
        img_array = np.array(image, dtype=np.float32)
        img_array = img_array / 255.0
        
        # Add batch dimension
        img_array = np.expand_dims(img_array, axis=0)
        
        return img_array
    
    def predict(self, image: Image.Image) -> Dict:
        """Run inference on preprocessed image"""
        if self._model is None:
            raise Exception("Model not loaded")
        
        # Preprocess
        img_array = self.preprocess_image(image)
        
        # Predict
        predictions = self._model.predict(img_array, verbose=0)
        predictions = predictions[0]  # Remove batch dimension
        
        # Get top 3 predictions
        top_3_indices = np.argsort(predictions)[-3:][::-1]
        top_3_predictions = []
        
        for idx in top_3_indices:
            confidence = float(predictions[idx])
            class_info = self._class_names.get(idx, {'id': str(idx), 'name': f'Unknown {idx}'})
            flower_name = class_info['name']
            flower_info = self.get_flower_info(flower_name)
            
            top_3_predictions.append({
                'label': flower_name.title(),
                'confidence': confidence,
                'category_id': class_info['id'],
                'description': flower_info.get('description', ''),
                'characteristics': flower_info.get('characteristics', []),
                'colors': flower_info.get('colors', []),
                'habitat': flower_info.get('habitat', '')
            })
        
        # Determine confidence level
        top_confidence = top_3_predictions[0]['confidence']
        if top_confidence >= 0.8:
            confidence_level = 'high'
        elif top_confidence >= 0.6:
            confidence_level = 'medium'
        else:
            confidence_level = 'low'
        
        return {
            'top_prediction': top_3_predictions[0],
            'top_3': top_3_predictions,
            'confidence_level': confidence_level
        }
    
    def is_model_loaded(self) -> bool:
        """Check if model is loaded"""
        return self._model is not None
