import tensorflow as tf
import numpy as np
import cv2
import json

class FaceRecognizer:
    def __init__(self, model_path='model.h5', label_map_path='label_map.json'):
        self.model = tf.keras.models.load_model(model_path)
        with open(label_map_path, 'r') as f:
            self.label_map = json.load(f)
        self.reverse_label_map = {v: k for k, v in self.label_map.items()}
    
    def preprocess_image(self, image):
        # Resize and normalize image
        image = cv2.resize(image, (160, 160))
        image = image / 255.0
        image = np.expand_dims(image, axis=0)
        return image
    
    def recognize_face(self, image):
        # Preprocess image
        processed_image = self.preprocess_image(image)
        
        # Make prediction
        predictions = self.model.predict(processed_image)
        predicted_class = np.argmax(predictions[0])
        confidence = np.max(predictions[0])
        
        # Get person name
        if confidence > 0.8:  # Confidence threshold
            person_name = self.reverse_label_map.get(str(predicted_class), "Unknown")
            return person_name, confidence
        else:
            return "Unknown", confidence

# Example usage
if __name__ == "__main__":
    recognizer = FaceRecognizer()
    
    # Load test image
    test_image = cv2.imread('path/to/test_image.jpg')
    
    # Recognize face
    name, confidence = recognizer.recognize_face(test_image)
    print(f"Recognized: {name} with confidence: {confidence:.2f}")