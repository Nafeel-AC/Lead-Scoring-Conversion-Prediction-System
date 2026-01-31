-- Supabase SQL Schema for Lead Scoring System
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT NOT NULL,
    job_title TEXT,
    industry TEXT,
    
    -- Engagement metrics
    pages_visited INTEGER DEFAULT 0,
    time_on_site FLOAT DEFAULT 0,
    email_opens INTEGER DEFAULT 0,
    email_clicks INTEGER DEFAULT 0,
    form_submissions INTEGER DEFAULT 0,
    downloads INTEGER DEFAULT 0,
    
    -- ML scoring fields
    score FLOAT,
    classification TEXT CHECK (classification IN ('Hot', 'Warm', 'Cold')),
    shap_explanation JSONB,
    
    -- AI email
    ai_email TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_leads_classification ON leads(classification);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_score ON leads(score DESC);

-- Enable Row Level Security (optional)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Create policy for authenticated users (optional)
-- CREATE POLICY "Enable all access for authenticated users" ON leads
--     FOR ALL
--     TO authenticated
--     USING (true)
--     WITH CHECK (true);

-- Allow anonymous access for development
CREATE POLICY "Enable all access for anon" ON leads
    FOR ALL
    TO anon
    USING (true)
    WITH CHECK (true);

-- Function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for updated_at
CREATE TRIGGER update_leads_updated_at
    BEFORE UPDATE ON leads
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
