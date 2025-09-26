import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pickle

# Load student data
def load_data():
    # This would typically come from a database
    data = {
        'student_id': [1, 2, 3, 4, 5],
        'name': ['John', 'Jane', 'Bob', 'Alice', 'Charlie'],
        'interests': ['AI, Machine Learning', 'Web Development, Data Science', 'Mobile Development', 'AI, Data Science', 'Web Development'],
        'courses_completed': ['AI101, CS101', 'WD101, DS101', 'MD101, CS101', 'AI101, DS101', 'WD101, CS101'],
        'performance': [85, 90, 75, 80, 88],
        'free_periods': [2, 3, 1, 2, 4]
    }
    
    # Available learning resources
    resources = {
        'resource_id': [1, 2, 3, 4, 5],
        'title': ['Introduction to Machine Learning', 'Advanced Web Development', 'Data Science Fundamentals', 'Mobile App Development', 'AI Ethics'],
        'category': ['AI', 'Web Development', 'Data Science', 'Mobile Development', 'AI'],
        'duration': [30, 45, 40, 60, 25],
        'difficulty': ['Beginner', 'Intermediate', 'Beginner', 'Intermediate', 'Advanced'],
        'tags': ['AI, ML, Algorithms', 'HTML, CSS, JavaScript', 'Statistics, Python', 'React Native, Flutter', 'Ethics, AI']
    }
    
    return pd.DataFrame(data), pd.DataFrame(resources)

# Create recommendation model
def train_model():
    students_df, resources_df = load_data()
    
    # Combine student interests and courses for better recommendations
    students_df['profile'] = students_df['interests'] + ', ' + students_df['courses_completed']
    
    # Create TF-IDF vectorizer
    tfidf = TfidfVectorizer(stop_words='english')
    tfidf_matrix = tfidf.fit_transform(students_df['profile'])
    
    # Calculate cosine similarity
    cosine_sim = cosine_similarity(tfidf_matrix, tfidf_matrix)
    
    # Save model components
    with open('recommendation_model.pkl', 'wb') as f:
        pickle.dump({
            'tfidf': tfidf,
            'cosine_sim': cosine_sim,
            'students': students_df,
            'resources': resources_df
        }, f)
    
    print("Recommendation model trained and saved.")

if __name__ == "__main__":
    train_model()