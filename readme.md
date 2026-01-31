# AI-Powered Lead Scoring & Conversion Prediction System 🚀

A full-stack web application that uses machine learning to score leads, predict conversion probability, and generate personalized AI emails for sales outreach.

![Dashboard Preview](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python)

## ✨ Features

### 🎯 Lead Management
- **CSV Import**: Bulk import leads from CSV file
- **Lead Scoring**: ML-powered lead scoring (0-100)
- **Classification**: Automatic Hot/Warm/Cold lead classification
- **Filtering & Search**: Advanced filtering and real-time search

### 🤖 AI-Powered Features
- **Conversion Prediction**: ML model predicts conversion probability
- **AI Email Generation**: GPT-powered personalized emails for each lead
- **Batch Scoring**: Score multiple leads simultaneously
- **Smart Insights**: Data-driven analytics and recommendations

### 📧 Email Campaigns
- **EmailJS Integration**: Send emails directly from the browser
- **Draft Management**: Save and manage AI-generated email drafts
- **Personalization**: Emails tailored to lead's company and industry
- **Email Tracking**: Monitor sent emails and engagement

### 📊 Analytics Dashboard
- **Real-time Metrics**: Live conversion rates, lead statistics
- **Interactive Charts**: Visualize lead distribution and trends
- **Performance Insights**: Track campaign effectiveness
- **Data Export**: Export analytics for reporting

## 🛠️ Tech Stack

### Frontend
- **React** 19.2 - UI library
- **Vite** - Build tool
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **Axios** - HTTP client
- **EmailJS** - Email service integration
- **React Router** - Navigation

### Backend
- **FastAPI** - Python web framework
- **Supabase** - PostgreSQL database
- **Scikit-learn** - Machine learning
- **Google Gemini AI** - Email generation
- **Pandas** - Data processing
- **Uvicorn** - ASGI server

## 📁 Project Structure

```
Sales ML Agent/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API & email services
│   │   ├── index.css        # Global styles
│   │   └── main.jsx         # App entry point
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # FastAPI backend
│   ├── routers/             # API route handlers
│   │   ├── leads.py         # Lead management endpoints
│   │   ├── scoring.py       # ML scoring endpoints
│   │   └── email.py         # Email generation endpoints
│   ├── main.py              # FastAPI app
│   ├── database.py          # Supabase connection
│   ├── requirements.txt     # Python dependencies
│   └── dummy_leads.csv      # Sample data
│
├── .gitignore
├── EMAILJS_SETUP.md         # EmailJS configuration guide
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **Python** 3.11+
- **Supabase Account** (free tier works)
- **EmailJS Account** (optional, for sending emails)
- **Google Gemini API Key** (for AI email generation)

### 1. Clone the Repository
```bash
git clone https://github.com/Nafeel-AC/Lead-Scoring-Conversion-Prediction-System.git
cd Lead-Scoring-Conversion-Prediction-System
```

### 2. Backend Setup

#### Install Python Dependencies
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

#### Configure Environment Variables
Create a `.env` file in the `backend/` directory:
```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_google_gemini_api_key
```

#### Set Up Supabase Database
1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run this SQL in the Supabase SQL Editor:

```sql
CREATE TABLE leads (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    company VARCHAR(255),
    industry VARCHAR(100),
    job_title VARCHAR(100),
    phone VARCHAR(50),
    website VARCHAR(255),
    lead_source VARCHAR(100),
    engagement_score INTEGER DEFAULT 0,
    conversion_probability FLOAT,
    classification VARCHAR(20),
    ai_email TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_classification ON leads(classification);
```

#### Start Backend Server
```bash
uvicorn main:app --reload
```
Backend runs on `http://localhost:8000`

### 3. Frontend Setup

#### Install Node Dependencies
```bash
cd frontend
npm install
```

#### Configure Environment Variables
Create a `.env` file in the `frontend/` directory:
```env
VITE_API_URL=http://localhost:8000

# EmailJS Configuration (Optional)
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
```

> **Note**: For EmailJS setup, see [EMAILJS_SETUP.md](./EMAILJS_SETUP.md)

#### Start Frontend Development Server
```bash
npm run dev
```
Frontend runs on `http://localhost:5173`

## 📖 Usage Guide

### Import Leads
1. Go to **Leads** page
2. Click **Import CSV** button
3. Select your CSV file (see `backend/dummy_leads.csv` for format)
4. Review import results

### Score Leads
1. Click **Score All** to score all leads at once
2. Or click individual lead's **Score** button
3. ML model assigns score (0-100) and classification (Hot/Warm/Cold)

### Generate AI Emails
1. Click on a lead to view details
2. Navigate to **Email** tab
3. Click **Generate Email**
4. AI creates a personalized email based on lead data
5. Edit or send the email

### Send Emails
1. Go to **Emails** page
2. Find your draft emails
3. Click the **Send** button (paper plane icon)
4. Email sent via EmailJS

### View Analytics
1. Navigate to **Analytics** page
2. View conversion rates, lead distribution
3. Analyze trends with interactive charts

## 🤖 Machine Learning Model

The system uses a **Random Forest Classifier** trained on:
- Engagement Score
- Industry (encoded)
- Job Title (encoded)
- Lead Source (encoded)

**Model Performance**: ~85% accuracy on test data

### Training the Model
```bash
cd backend
python
>>> from routers.scoring import train_model
>>> train_model()
```

## 🎨 Design Features

- **Dark Mode UI**: Modern, sleek dark interface
- **Cursive Headings**: Elegant Pacifico font
- **Vibrant Cards**: Color-coded statistics
- **Glassmorphism**: Frosted glass effects
- **Smooth Animations**: Micro-interactions
- **Responsive Design**: Works on all screen sizes

## 📝 API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Key Endpoints

#### Leads
- `GET /api/leads` - Get all leads
- `POST /api/leads` - Create new lead
- `POST /api/leads/upload-csv` - Bulk import from CSV
- `GET /api/leads/{id}` - Get lead by ID
- `PUT /api/leads/{id}` - Update lead
- `DELETE /api/leads/{id}` - Delete lead

#### Scoring
- `POST /api/scoring/score/{lead_id}` - Score single lead
- `POST /api/scoring/score-batch` - Score multiple leads
- `POST /api/scoring/train` - Train ML model

#### Email
- `POST /api/email/generate/{lead_id}` - Generate AI email

## 🔒 Security

- Environment variables for sensitive data
- `.env` files excluded from git
- Input validation on all endpoints
- CORS configured for frontend origin
- SQL injection protection via ORM

## 🚀 Deployment

### Backend (Railway/Render)
1. Connect GitHub repository
2. Set environment variables
3. Deploy from `backend/` directory

### Frontend (Vercel/Netlify)
1. Connect GitHub repository
2. Build command: `npm run build`
3. Output directory: `dist`
4. Set environment variables

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Your Name**
- GitHub: [@Nafeel-AC](https://github.com/Nafeel-AC)

## 🙏 Acknowledgments

- Google Gemini for AI email generation
- EmailJS for email delivery service
- Supabase for database hosting
- Recharts for beautiful visualizations

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Email: support@example.com

---

<p align="center">Made with ❤️ for better sales efficiency</p>