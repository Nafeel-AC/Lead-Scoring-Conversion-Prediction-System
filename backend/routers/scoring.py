from fastapi import APIRouter, HTTPException
from database import get_supabase
from models.lead import LeadScore
from ml.predictor import predict_lead_score
from ml.explainer import compute_shap_explanation, get_top_factors

router = APIRouter(prefix="/api/leads", tags=["Scoring"])


@router.get("/{lead_id}/score", response_model=LeadScore)
async def score_lead(lead_id: str):
    """Score a lead and get SHAP explanation."""
    try:
        supabase = get_supabase()
        
        # Get lead data
        result = supabase.table("leads").select("*").eq("id", lead_id).single().execute()
        
        if not result.data:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        lead_data = result.data
        
        # Predict score
        score, classification = predict_lead_score(lead_data)
        
        # Get SHAP explanation
        shap_explanation = compute_shap_explanation(lead_data)
        top_factors = get_top_factors(shap_explanation)
        
        # Update lead in database
        supabase.table("leads").update({
            "score": score,
            "classification": classification.value,
            "shap_explanation": shap_explanation
        }).eq("id", lead_id).execute()
        
        return LeadScore(
            lead_id=lead_id,
            score=score,
            classification=classification,
            shap_explanation=shap_explanation,
            top_factors=top_factors
        )
        
    except FileNotFoundError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/score-batch")
async def score_leads_batch(lead_ids: list[str] = None):
    """Score multiple leads or all unscored leads."""
    try:
        supabase = get_supabase()
        
        if lead_ids:
            query = supabase.table("leads").select("*").in_("id", lead_ids)
        else:
            # Score all unscored leads
            query = supabase.table("leads").select("*").is_("score", "null")
        
        result = query.execute()
        leads = result.data
        
        if not leads:
            return {"message": "No leads to score", "scored": 0}
        
        scored_count = 0
        results = []
        
        for lead in leads:
            try:
                score, classification = predict_lead_score(lead)
                shap_explanation = compute_shap_explanation(lead)
                
                supabase.table("leads").update({
                    "score": score,
                    "classification": classification.value,
                    "shap_explanation": shap_explanation
                }).eq("id", lead["id"]).execute()
                
                results.append({
                    "lead_id": lead["id"],
                    "name": lead["name"],
                    "score": score,
                    "classification": classification.value
                })
                scored_count += 1
                
            except Exception as e:
                results.append({
                    "lead_id": lead["id"],
                    "error": str(e)
                })
        
        return {
            "message": f"Scored {scored_count} leads",
            "scored": scored_count,
            "results": results
        }
        
    except FileNotFoundError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
