import pickle
import pandas as pd

class RecommendationEngine:
    def __init__(self, model_path='recommendation_model.pkl'):
        with open(model_path, 'rb') as f:
            model_data = pickle.load(f)
        
        self.tfidf = model_data['tfidf']
        self.cosine_sim = model_data['cosine_sim']
        self.students = model_data['students']
        self.resources = model_data['resources']
    
    def get_recommendations(self, student_id, num_recommendations=3):
        # Find student index
        student_idx = self.students[self.students['student_id'] == student_id].index[0]
        
        # Get similarity scores
        sim_scores = list(enumerate(self.cosine_sim[student_idx]))
        sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
        
        # Get top similar students (excluding the student themselves)
        similar_students = [i[0] for i in sim_scores[1:4]]
        
        # Get resources completed by similar students
        similar_student_profiles = self.students.iloc[similar_students]['profile'].values
        
        # Recommend resources based on similar students' interests
        recommendations = []
        
        for profile in similar_student_profiles:
            # Find resources matching the profile
            for _, resource in self.resources.iterrows():
                if any(tag.lower() in profile.lower() for tag in resource['tags'].split(', ')):
                    recommendations.append({
                        'title': resource['title'],
                        'category': resource['category'],
                        'duration': resource['duration'],
                        'difficulty': resource['difficulty']
                    })
        
        # Remove duplicates and limit recommendations
        unique_recommendations = []
        seen_titles = set()
        
        for rec in recommendations:
            if rec['title'] not in seen_titles:
                unique_recommendations.append(rec)
                seen_titles.add(rec['title'])
                
                if len(unique_recommendations) >= num_recommendations:
                    break
        
        return unique_recommendations

# Example usage
if __name__ == "__main__":
    engine = RecommendationEngine()
    recommendations = engine.get_recommendations(student_id=1)
    
    print("Recommendations for Student 1:")
    for i, rec in enumerate(recommendations, 1):
        print(f"{i}. {rec['title']} ({rec['category']}, {rec['duration']} min)")