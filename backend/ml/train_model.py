import pickle
import pandas as pd
import numpy as np
from pathlib import Path
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
import json


MODEL_PATH = Path(__file__).parent.parent / "models_ml" / "lead_model.pkl"
ENCODERS_PATH = Path(__file__).parent.parent / "models_ml" / "encoders.pkl"


def create_sample_training_data() -> pd.DataFrame:
    """Create synthetic training data for lead scoring."""
    np.random.seed(42)
    n_samples = 500
    
    industries = ["Technology", "Finance", "Healthcare", "Retail", "Manufacturing", "Education"]
    job_titles = ["CEO", "CTO", "Manager", "Director", "VP", "Analyst", "Engineer", "Consultant"]
    
    data = {
        "industry": np.random.choice(industries, n_samples),
        "job_title": np.random.choice(job_titles, n_samples),
        "pages_visited": np.random.randint(1, 50, n_samples),
        "time_on_site": np.random.uniform(0.5, 30, n_samples),
        "email_opens": np.random.randint(0, 20, n_samples),
        "email_clicks": np.random.randint(0, 10, n_samples),
        "form_submissions": np.random.randint(0, 5, n_samples),
        "downloads": np.random.randint(0, 10, n_samples),
    }
    
    df = pd.DataFrame(data)
    
    # Create target based on engagement signals
    engagement_score = (
        df["pages_visited"] * 0.1 +
        df["time_on_site"] * 0.15 +
        df["email_opens"] * 0.2 +
        df["email_clicks"] * 0.3 +
        df["form_submissions"] * 0.5 +
        df["downloads"] * 0.25
    )
    
    # Add industry weight
    industry_weights = {"Technology": 0.3, "Finance": 0.25, "Healthcare": 0.2, "Retail": 0.1, "Manufacturing": 0.1, "Education": 0.05}
    df["industry_weight"] = df["industry"].map(industry_weights)
    engagement_score += df["industry_weight"] * 5
    
    # Add job title weight
    title_weights = {"CEO": 0.4, "CTO": 0.35, "VP": 0.3, "Director": 0.25, "Manager": 0.2, "Consultant": 0.15, "Engineer": 0.1, "Analyst": 0.05}
    df["title_weight"] = df["job_title"].map(title_weights)
    engagement_score += df["title_weight"] * 5
    
    # Normalize and add noise
    engagement_score = (engagement_score - engagement_score.min()) / (engagement_score.max() - engagement_score.min())
    engagement_score += np.random.normal(0, 0.1, n_samples)
    engagement_score = np.clip(engagement_score, 0, 1)
    
    # Convert to binary classification (converted or not)
    df["converted"] = (engagement_score > 0.5).astype(int)
    
    # Drop temp columns
    df = df.drop(columns=["industry_weight", "title_weight"])
    
    return df


def train_model():
    """Train the lead scoring model."""
    print("Creating training data...")
    df = create_sample_training_data()
    
    # Encode categorical variables
    industry_encoder = LabelEncoder()
    title_encoder = LabelEncoder()
    
    df["industry_encoded"] = industry_encoder.fit_transform(df["industry"])
    df["job_title_encoded"] = title_encoder.fit_transform(df["job_title"])
    
    # Feature columns
    feature_cols = [
        "industry_encoded", "job_title_encoded", "pages_visited",
        "time_on_site", "email_opens", "email_clicks",
        "form_submissions", "downloads"
    ]
    
    X = df[feature_cols]
    y = df["converted"]
    
    # Scale features
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # Train/test split
    X_train, X_test, y_train, y_test = train_test_split(
        X_scaled, y, test_size=0.2, random_state=42
    )
    
    print("Training Random Forest model...")
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42,
        n_jobs=-1
    )
    model.fit(X_train, y_train)
    
    # Evaluate
    train_score = model.score(X_train, y_train)
    test_score = model.score(X_test, y_test)
    print(f"Train accuracy: {train_score:.3f}")
    print(f"Test accuracy: {test_score:.3f}")
    
    # Save model and encoders
    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    
    with open(MODEL_PATH, "wb") as f:
        pickle.dump({
            "model": model,
            "scaler": scaler,
            "feature_cols": feature_cols
        }, f)
    
    with open(ENCODERS_PATH, "wb") as f:
        pickle.dump({
            "industry_encoder": industry_encoder,
            "title_encoder": title_encoder,
            "industries": list(industry_encoder.classes_),
            "job_titles": list(title_encoder.classes_)
        }, f)
    
    print(f"Model saved to {MODEL_PATH}")
    print(f"Encoders saved to {ENCODERS_PATH}")
    
    return model, scaler, industry_encoder, title_encoder


if __name__ == "__main__":
    train_model()
