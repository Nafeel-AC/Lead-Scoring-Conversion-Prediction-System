from fastapi import APIRouter, HTTPException
from datetime import datetime
from database import get_supabase
from models.lead import EmailDraft, EmailUpdate
from services.email_generator import generate_follow_up_email, generate_sales_pitch

router = APIRouter(prefix="/api/leads", tags=["Email"])


@router.get("/{lead_id}/email", response_model=EmailDraft)
async def generate_email(lead_id: str, regenerate: bool = False):
    """Generate AI email draft for a lead."""
    try:
        supabase = get_supabase()
        
        # Get lead data
        result = supabase.table("leads").select("*").eq("id", lead_id).single().execute()
        
        if not result.data:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        lead_data = result.data
        
        # Return existing email if not regenerating
        if not regenerate and lead_data.get("ai_email"):
            return EmailDraft(
                lead_id=lead_id,
                subject="Follow-up",  # Stored as combined
                body=lead_data["ai_email"],
                generated_at=datetime.now()
            )
        
        # Get classification (default to Warm if not scored)
        classification = lead_data.get("classification", "Warm")
        
        # Generate email
        email = generate_follow_up_email(lead_data, classification)
        
        # Combine and save
        full_email = f"Subject: {email['subject']}\n\n{email['body']}"
        
        supabase.table("leads").update({
            "ai_email": full_email
        }).eq("id", lead_id).execute()
        
        return EmailDraft(
            lead_id=lead_id,
            subject=email["subject"],
            body=email["body"],
            generated_at=datetime.now()
        )
        
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/{lead_id}/email")
async def save_email(lead_id: str, email_update: EmailUpdate):
    """Save edited email draft."""
    try:
        supabase = get_supabase()
        
        result = supabase.table("leads").update({
            "ai_email": email_update.ai_email
        }).eq("id", lead_id).execute()
        
        if not result.data:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        return {"message": "Email saved successfully", "lead_id": lead_id}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{lead_id}/pitch")
async def get_sales_pitch(lead_id: str):
    """Generate sales pitch talking points for a lead."""
    try:
        supabase = get_supabase()
        
        result = supabase.table("leads").select("*").eq("id", lead_id).single().execute()
        
        if not result.data:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        pitch = generate_sales_pitch(result.data)
        
        return {
            "lead_id": lead_id,
            "pitch": pitch
        }
        
    except ValueError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
