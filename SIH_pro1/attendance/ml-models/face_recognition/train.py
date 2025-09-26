import tensorflow as tf
from tensorflow.keras import layers, models
import numpy as np
import os
import cv2
from sklearn.model_selection import train_test_split

# Load face dataset
def load_dataset(data_dir):
    faces = []
    labels = []
    label_map = {}
    current_label = 0
    
    for person_name in os.listdir(data_dir):
        person_dir = os.path.join(data_dir, person_name)
        if os.path.isdir(person_dir):
            label_map[current_label] = person_name
            for image_name in os.listdir(person_dir):
                image_path = os.path.join(person_dir, image_name)
                image = cv2.imread(image_path)
                image = cv2.resize(image, (160, 160))
                image = image / 255.0  # Normalize
                faces.append(image)
                labels.append(current_label)
            current_label += 1
    
    return np.array(faces), np.array(labels), label_map

# Create CNN model
def create_model(input_shape=(160, 160, 3), num_classes=None):
    model = models.Sequential([
        layers.Conv2D(32, (3, 3), activation='relu', input_shape=input_shape),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(64, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(128, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(256, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Flatten(),
        layers.Dense(512, activation='relu'),
        layers.Dropout(0.5),
        layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(optimizer='adam',
                 loss='sparse_categorical_crossentropy',
                 metrics=['accuracy'])
    return model

# Main training function
def train_model():
    # Load dataset
    data_dir = 'path/to/face_dataset'
    faces, labels, label_map = load_dataset(data_dir)
    
    # Split dataset
    X_train, X_test, y_train, y_test = train_test_split(
        faces, labels, test_size=0.2, random_state=42)
    
    # Create model
    num_classes = len(label_map)
    model = create_model(num_classes=num_classes)
    
    # Train model
    history = model.fit(
        X_train, y_train,
        epochs=20,
        batch_size=32,
        validation_data=(X_test, y_test)
    )
    
    # Save model
    model.save('model.h5')
    
    # Save label map
    import json
    with open('label_map.json', 'w') as f:
        json.dump(label_map, f)
    
    print("Model training completed and saved.")

if __name__ == "__main__":
    train_model()