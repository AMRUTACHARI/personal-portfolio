-- Migration: Create contact_messages table with Row Level Security
-- Run this in your Supabase SQL Editor or via Supabase CLI

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 5 AND 254),
  subject TEXT NOT NULL CHECK (char_length(subject) BETWEEN 2 AND 200),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 10 AND 5000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived'))
);

-- Index for chronological queries and status filtering
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON public.contact_messages (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_messages_status
  ON public.contact_messages (status);

-- Enable Row Level Security
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Deny all direct access to anonymous/public clients.
-- Only the server-side Next.js API route using SUPABASE_SERVICE_ROLE_KEY
-- bypasses RLS to insert validated submissions safely.
DROP POLICY IF EXISTS "Deny public read access" ON public.contact_messages;
CREATE POLICY "Deny public read access"
  ON public.contact_messages
  FOR SELECT
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Deny public insert access" ON public.contact_messages;
CREATE POLICY "Deny public insert access"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (false);

DROP POLICY IF EXISTS "Deny public update access" ON public.contact_messages;
CREATE POLICY "Deny public update access"
  ON public.contact_messages
  FOR UPDATE
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Deny public delete access" ON public.contact_messages;
CREATE POLICY "Deny public delete access"
  ON public.contact_messages
  FOR DELETE
  TO anon, authenticated
  USING (false);
