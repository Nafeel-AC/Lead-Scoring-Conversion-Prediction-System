from fastapi import APIRouter, HTTPException, Query, UploadFile, File
from typing import Optional
import csv
import io
from database import get_supabase
from models.lead import Lead, LeadCreate, LeadUpdate, LeadClassification

router = APIRouter(prefix="/api/leads", tags=["Leads"])


@router.post("/", response_model=Lead)
async def create_lead(lead: LeadCreate):
    """Create a new lead."""
    try:
        supabase = get_supabase()
        
        lead_data = lead.model_dump()
        result = supabase.table("leads").insert(lead_data).execute()
        
        if not result.data:
            raise HTTPException(status_code=500, detail="Failed to create lead")
        
        return result.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/", response_model=list[Lead])
async def get_leads(
    classification: Optional[LeadClassification] = None,
    industry: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = Query(default=50, le=100),
    offset: int = Query(default=0, ge=0)
):
    """Get all leads with optional filters."""
    try:
        supabase = get_supabase()
        
        query = supabase.table("leads").select("*")
        
        if classification:
            query = query.eq("classification", classification.value)
        if industry:
            query = query.eq("industry", industry)
        if search:
            query = query.or_(f"name.ilike.%{search}%,email.ilike.%{search}%,company.ilike.%{search}%")
        
        query = query.order("created_at", desc=True)
        query = query.range(offset, offset + limit - 1)
        
        result = query.execute()
        return result.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{lead_id}", response_model=Lead)
async def get_lead(lead_id: str):
    """Get a single lead by ID."""
    try:
        supabase = get_supabase()
        
        result = supabase.table("leads").select("*").eq("id", lead_id).single().execute()
        
        if not result.data:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        return result.data
    except Exception as e:
        if "404" in str(e) or "not found" in str(e).lower():
            raise HTTPException(status_code=404, detail="Lead not found")
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/{lead_id}", response_model=Lead)
async def update_lead(lead_id: str, lead_update: LeadUpdate):
    """Update a lead."""
    try:
        supabase = get_supabase()
        
        update_data = lead_update.model_dump(exclude_unset=True)
        if not update_data:
            raise HTTPException(status_code=400, detail="No fields to update")
        
        result = supabase.table("leads").update(update_data).eq("id", lead_id).execute()
        
        if not result.data:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        return result.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{lead_id}")
async def delete_lead(lead_id: str):
    """Delete a lead."""
    try:
        supabase = get_supabase()
        
        result = supabase.table("leads").delete().eq("id", lead_id).execute()
        
        if not result.data:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        return {"message": "Lead deleted successfully", "id": lead_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/stats/overview")
async def get_lead_stats():
    """Get lead statistics overview."""
    try:
        supabase = get_supabase()
        
        all_leads = supabase.table("leads").select("classification, score").execute()
        leads = all_leads.data
        
        total = len(leads)
        hot = sum(1 for l in leads if l.get("classification") == "Hot")
        warm = sum(1 for l in leads if l.get("classification") == "Warm")
        cold = sum(1 for l in leads if l.get("classification") == "Cold")
        unscored = sum(1 for l in leads if l.get("classification") is None)
        
        avg_score = sum(l.get("score", 0) or 0 for l in leads) / total if total > 0 else 0
        
        return {
            "total": total,
            "hot": hot,
            "warm": warm,
            "cold": cold,
            "unscored": unscored,
            "average_score": round(avg_score, 3)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/upload-csv")
async def upload_csv(file: UploadFile = File(...)):
    """Upload and import leads from a CSV file."""
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="File must be a CSV")
    
    try:
        # Read and decode the file
        contents = await file.read()
        decoded = contents.decode('utf-8')
        csv_reader = csv.DictReader(io.StringIO(decoded))
        
        supabase = get_supabase()
        imported_count = 0
        failed_count = 0
        errors = []
        
        for row_num, row in enumerate(csv_reader, start=2):  # Start at 2 for header
            try:
                # Create lead data from CSV row
                lead_data = LeadCreate(
                    name=row.get('name', '').strip(),
                    email=row.get('email', '').strip(),
                    company=row.get('company', '').strip(),
                    job_title=row.get('job_title', '').strip(),
                    industry=row.get('industry', 'Technology').strip(),
                    pages_visited=int(row.get('pages_visited', 0) or 0),
                    time_on_site=float(row.get('time_on_site', 0) or 0),
                    email_opens=int(row.get('email_opens', 0) or 0),
                    email_clicks=int(row.get('email_clicks', 0) or 0),
                    form_submissions=int(row.get('form_submissions', 0) or 0),
                    downloads=int(row.get('downloads', 0) or 0),
                )
                
                # Insert into database
                result = supabase.table("leads").insert(lead_data.model_dump()).execute()
                if result.data:
                    imported_count += 1
                else:
                    failed_count += 1
                    errors.append(f"Row {row_num}: Failed to insert")
                    
            except Exception as e:
                failed_count += 1
                errors.append(f"Row {row_num}: {str(e)}")
        
        return {
            "message": f"CSV import completed",
            "imported": imported_count,
            "failed": failed_count,
            "errors": errors[:10]  # Return only first 10 errors
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process CSV: {str(e)}")
