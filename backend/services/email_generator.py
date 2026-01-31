import google.generativeai as genai
from typing import Dict, Any
from config import get_settings


def get_gemini_model():
    """Get Gemini model instance."""
    settings = get_settings()
    if not settings.gemini_api_key:
        raise ValueError("GEMINI_API_KEY is not configured")
    
    genai.configure(api_key=settings.gemini_api_key)
    return genai.GenerativeModel('gemini-1.5-flash')


def generate_follow_up_email(lead_data: Dict[str, Any], classification: str) -> Dict[str, str]:
    """Generate personalized follow-up email for a lead."""
    model = get_gemini_model()
    
    # Build context from lead data
    lead_context = f"""
Lead Information:
- Name: {lead_data.get('name', 'Unknown')}
- Company: {lead_data.get('company', 'Unknown')}
- Job Title: {lead_data.get('job_title', 'Unknown')}
- Industry: {lead_data.get('industry', 'Unknown')}
- Lead Score: {lead_data.get('score', 'Not scored')}
- Classification: {classification}

Engagement Metrics:
- Pages Visited: {lead_data.get('pages_visited', 0)}
- Time on Site: {lead_data.get('time_on_site', 0):.1f} minutes
- Email Opens: {lead_data.get('email_opens', 0)}
- Email Clicks: {lead_data.get('email_clicks', 0)}
- Form Submissions: {lead_data.get('form_submissions', 0)}
- Downloads: {lead_data.get('downloads', 0)}
"""

    # Customize prompt based on classification
    urgency_prompts = {
        "Hot": "This is a high-priority lead showing strong buying signals. Create an urgent, action-oriented email proposing a meeting or demo.",
        "Warm": "This lead shows moderate interest. Create a nurturing email that provides value and encourages further engagement.",
        "Cold": "This lead needs warming up. Create an educational email that establishes expertise and offers valuable content."
    }
    
    urgency = urgency_prompts.get(classification, urgency_prompts["Warm"])
    
    prompt = f"""You are a professional sales representative. Generate a personalized follow-up email for the following lead.

{lead_context}

Instructions:
{urgency}

Requirements:
1. Keep the email concise (under 200 words)
2. Personalize based on their industry and role
3. Reference their engagement if relevant
4. Include a clear call-to-action
5. Be professional but conversational

Generate the email with a subject line and body. Format as:
SUBJECT: [subject line]
BODY:
[email body]
"""

    response = model.generate_content(prompt)
    content = response.text
    
    # Parse response
    lines = content.strip().split('\n')
    subject = ""
    body = ""
    
    in_body = False
    for line in lines:
        if line.startswith("SUBJECT:"):
            subject = line.replace("SUBJECT:", "").strip()
        elif line.startswith("BODY:"):
            in_body = True
        elif in_body:
            body += line + "\n"
    
    return {
        "subject": subject,
        "body": body.strip()
    }


def generate_sales_pitch(lead_data: Dict[str, Any]) -> str:
    """Generate a sales pitch suggestion for a lead."""
    model = get_gemini_model()
    
    prompt = f"""Generate a brief sales pitch talking points for approaching this lead:

Lead: {lead_data.get('name')} 
Role: {lead_data.get('job_title')} at {lead_data.get('company')}
Industry: {lead_data.get('industry')}

Provide 3-5 bullet points for the sales rep to use in a conversation.
Focus on likely pain points and value propositions for their industry and role.
"""

    response = model.generate_content(prompt)
    return response.text
