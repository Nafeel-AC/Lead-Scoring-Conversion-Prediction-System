import shap
import numpy as np
from typing import Dict, Any, List
from ml.predictor import load_model, prepare_features, get_feature_names


def compute_shap_explanation(lead_data: Dict[str, Any]) -> Dict[str, Any]:
    """Compute SHAP values for a lead prediction."""
    model_data = load_model()
    model = model_data["model"]
    features = prepare_features(lead_data)
    feature_names = get_feature_names()
    
    # Create SHAP explainer for tree-based model
    explainer = shap.TreeExplainer(model)
    shap_values = explainer.shap_values(features)
    
    # For binary classification, use the positive class (converted)
    if isinstance(shap_values, list):
        shap_vals = shap_values[1][0]  # Class 1 (converted)
    else:
        shap_vals = shap_values[0]
    
    # Create explanation dict
    explanation = {}
    for i, name in enumerate(feature_names):
        explanation[name] = float(shap_vals[i])
    
    return explanation


def get_top_factors(shap_explanation: Dict[str, float], top_n: int = 5) -> List[Dict[str, Any]]:
    """Get top factors impacting the lead score."""
    sorted_factors = sorted(
        shap_explanation.items(),
        key=lambda x: abs(x[1]),
        reverse=True
    )[:top_n]
    
    factors = []
    for feature, value in sorted_factors:
        impact = "positive" if value > 0 else "negative"
        factors.append({
            "feature": feature,
            "impact": impact,
            "value": round(value, 4),
            "description": get_factor_description(feature, impact)
        })
    
    return factors


def get_factor_description(feature: str, impact: str) -> str:
    """Generate human-readable description for a factor."""
    descriptions = {
        ("Industry", "positive"): "Industry shows high conversion potential",
        ("Industry", "negative"): "Industry historically has lower conversion rates",
        ("Job Title", "positive"): "Decision-maker role increases conversion likelihood",
        ("Job Title", "negative"): "Role typically requires longer sales cycle",
        ("Pages Visited", "positive"): "High engagement with website content",
        ("Pages Visited", "negative"): "Limited website exploration",
        ("Time on Site", "positive"): "Significant time spent exploring offerings",
        ("Time on Site", "negative"): "Brief website visits",
        ("Email Opens", "positive"): "Strong email engagement",
        ("Email Opens", "negative"): "Low email engagement",
        ("Email Clicks", "positive"): "Active click-through on emails",
        ("Email Clicks", "negative"): "Limited email interactions",
        ("Form Submissions", "positive"): "Multiple form submissions show interest",
        ("Form Submissions", "negative"): "No form submissions yet",
        ("Downloads", "positive"): "Downloaded resources indicate interest",
        ("Downloads", "negative"): "No content downloads"
    }
    
    return descriptions.get((feature, impact), f"{feature} has {impact} impact on conversion")
