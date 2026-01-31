import pickle
import numpy as np
from pathlib import Path
from typing import Dict, Any, Tuple
from models.lead import LeadClassification


MODEL_PATH = Path(__file__).parent.parent / "models_ml" / "lead_model.pkl"
ENCODERS_PATH = Path(__file__).parent.parent / "models_ml" / "encoders.pkl"

_model_cache = None
_encoders_cache = None


def load_model():
    """Load the trained model and scaler."""
    global _model_cache
    
    if _model_cache is None:
        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"Model not found at {MODEL_PATH}. "
                "Run 'python ml/train_model.py' to train the model first."
            )
        
        with open(MODEL_PATH, "rb") as f:
            _model_cache = pickle.load(f)
    
    return _model_cache


def load_encoders():
    """Load the label encoders."""
    global _encoders_cache
    
    if _encoders_cache is None:
        if not ENCODERS_PATH.exists():
            raise FileNotFoundError(
                f"Encoders not found at {ENCODERS_PATH}. "
                "Run 'python ml/train_model.py' to train the model first."
            )
        
        with open(ENCODERS_PATH, "rb") as f:
            _encoders_cache = pickle.load(f)
    
    return _encoders_cache


def prepare_features(lead_data: Dict[str, Any]) -> np.ndarray:
    """Prepare lead data for prediction."""
    model_data = load_model()
    encoders = load_encoders()
    
    # Encode categorical variables
    industry = lead_data.get("industry", "Technology")
    job_title = lead_data.get("job_title", "Manager")
    
    # Handle unknown categories
    if industry not in encoders["industries"]:
        industry = encoders["industries"][0]
    if job_title not in encoders["job_titles"]:
        job_title = encoders["job_titles"][0]
    
    industry_encoded = encoders["industry_encoder"].transform([industry])[0]
    title_encoded = encoders["title_encoder"].transform([job_title])[0]
    
    # Build feature array
    features = np.array([[
        industry_encoded,
        title_encoded,
        lead_data.get("pages_visited", 0),
        lead_data.get("time_on_site", 0),
        lead_data.get("email_opens", 0),
        lead_data.get("email_clicks", 0),
        lead_data.get("form_submissions", 0),
        lead_data.get("downloads", 0)
    ]])
    
    # Scale features
    features_scaled = model_data["scaler"].transform(features)
    
    return features_scaled


def classify_score(probability: float) -> LeadClassification:
    """Classify lead based on conversion probability."""
    if probability >= 0.7:
        return LeadClassification.HOT
    elif probability >= 0.4:
        return LeadClassification.WARM
    else:
        return LeadClassification.COLD


def predict_lead_score(lead_data: Dict[str, Any]) -> Tuple[float, LeadClassification]:
    """Predict lead conversion probability and classification."""
    model_data = load_model()
    features = prepare_features(lead_data)
    
    # Get probability of conversion (class 1)
    probabilities = model_data["model"].predict_proba(features)
    score = float(probabilities[0][1])
    
    classification = classify_score(score)
    
    return score, classification


def get_feature_names() -> list:
    """Get feature names for SHAP explanation."""
    return [
        "Industry", "Job Title", "Pages Visited", "Time on Site",
        "Email Opens", "Email Clicks", "Form Submissions", "Downloads"
    ]
