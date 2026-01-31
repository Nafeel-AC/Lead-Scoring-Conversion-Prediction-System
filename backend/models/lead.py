from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Dict, Any
from datetime import datetime
from enum import Enum


class LeadClassification(str, Enum):
    HOT = "Hot"
    WARM = "Warm"
    COLD = "Cold"


class LeadBase(BaseModel):
    """Base lead data."""
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    company: str = Field(..., min_length=1, max_length=100)
    job_title: str = Field(..., max_length=100)
    industry: str = Field(..., max_length=100)
    
    # Lead behavior metrics
    pages_visited: int = Field(default=0, ge=0)
    time_on_site: float = Field(default=0.0, ge=0)
    email_opens: int = Field(default=0, ge=0)
    email_clicks: int = Field(default=0, ge=0)
    form_submissions: int = Field(default=0, ge=0)
    downloads: int = Field(default=0, ge=0)


class LeadCreate(LeadBase):
    """Schema for creating a new lead."""
    pass


class LeadUpdate(BaseModel):
    """Schema for updating a lead."""
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    company: Optional[str] = None
    job_title: Optional[str] = None
    industry: Optional[str] = None
    pages_visited: Optional[int] = None
    time_on_site: Optional[float] = None
    email_opens: Optional[int] = None
    email_clicks: Optional[int] = None
    form_submissions: Optional[int] = None
    downloads: Optional[int] = None
    ai_email: Optional[str] = None


class Lead(LeadBase):
    """Full lead model with computed fields."""
    id: str
    score: Optional[float] = None
    classification: Optional[LeadClassification] = None
    shap_explanation: Optional[Dict[str, Any]] = None
    ai_email: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True


class LeadScore(BaseModel):
    """Lead scoring response."""
    lead_id: str
    score: float = Field(..., ge=0, le=1)
    classification: LeadClassification
    shap_explanation: Dict[str, float]
    top_factors: list[Dict[str, Any]]


class EmailDraft(BaseModel):
    """AI-generated email draft."""
    lead_id: str
    subject: str
    body: str
    generated_at: datetime


class EmailUpdate(BaseModel):
    """Update email draft."""
    ai_email: str
