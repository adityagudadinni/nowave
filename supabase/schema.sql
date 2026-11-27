-- Supabase Schema for NoWave.in B2B Hospitality Hardware
-- Table: trial_requests
-- Admin Account: nowave07.in@gmail.com

CREATE TABLE IF NOT EXISTS public.trial_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  venue_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  role TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  area TEXT NOT NULL,
  tables_count INTEGER NOT NULL,
  ambient_color TEXT DEFAULT 'Warm Candlelight',
  notes TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'trial_dispatched', 'active_pilot', 'converted', 'closed')),
  ip_address TEXT,
  user_agent TEXT
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.trial_requests ENABLE ROW LEVEL SECURITY;

-- 1. Strict Anonymous Insert Policy: Public can ONLY insert new trial booking requests
CREATE POLICY "Public anon users can only insert trial requests"
ON public.trial_requests
FOR INSERT
TO anon
WITH CHECK (true);

-- 2. Authenticated Admin Policy: Only authenticated users (admins e.g. nowave07.in@gmail.com) can view, edit, or delete leads
CREATE POLICY "Admins have full access to trial requests"
ON public.trial_requests
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Revoke select, update, delete from public anon role
REVOKE SELECT, UPDATE, DELETE ON public.trial_requests FROM anon;
