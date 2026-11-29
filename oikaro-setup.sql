-- Oikaro relaunch: full database setup (run once on a new Supabase project)

-- ===== supabase-schema.sql =====
-- Supabase Database Schema for RealEstate SaaS
-- Run this script in your Supabase SQL editor to set up the database

-- Enable UUID extension (if not already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
-- This table stores additional user profile information
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table
-- Stores property listing projects created by users
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  property_type TEXT CHECK (property_type IN ('house', 'apartment', 'condo', 'land', 'commercial')),
  property_info JSONB DEFAULT '{}',
  images JSONB DEFAULT '[]',
  ai_content JSONB,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'in_progress', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Brand kits table
-- Stores user's branding preferences (logo, colors, fonts)
CREATE TABLE IF NOT EXISTS brand_kits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  logo_url TEXT,
  primary_color TEXT NOT NULL DEFAULT '#0ea5e9',
  secondary_color TEXT,
  accent_color TEXT,
  font_family TEXT NOT NULL DEFAULT 'Inter',
  font_style TEXT DEFAULT 'normal',
  font_weight INTEGER DEFAULT 400,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Calendar connections table
-- Stores OAuth connections to Google Calendar and Outlook
CREATE TABLE IF NOT EXISTS calendar_connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL CHECK (provider IN ('google', 'outlook')),
  email TEXT NOT NULL,
  access_token TEXT NOT NULL, -- Should be encrypted in production
  refresh_token TEXT, -- Should be encrypted in production
  token_expiry TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, provider) -- User can only have one connection per provider
);

-- Calendar events table
-- Stores calendar events created by users or synced from connected calendars
CREATE TABLE IF NOT EXISTS calendar_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  location TEXT,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  event_type TEXT DEFAULT 'other' CHECK (event_type IN ('showing', 'open_house', 'meeting', 'other')),
  attendees TEXT[], -- Array of email addresses
  google_event_id TEXT UNIQUE, -- Google Calendar event ID (if synced) - UNIQUE for upsert
  outlook_event_id TEXT UNIQUE, -- Outlook Calendar event ID (if synced) - UNIQUE for upsert
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Clients table (CRM)
-- Stores client information for CRM functionality
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Client notes table
-- Stores notes associated with clients
CREATE TABLE IF NOT EXISTS client_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reminders table
-- Stores follow-up reminders for clients
CREATE TABLE IF NOT EXISTS reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  reminder_date TIMESTAMP WITH TIME ZONE NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_brand_kits_user_id ON brand_kits(user_id);
CREATE INDEX IF NOT EXISTS idx_calendar_connections_user_id ON calendar_connections(user_id);
CREATE INDEX IF NOT EXISTS idx_calendar_connections_provider ON calendar_connections(provider);
CREATE INDEX IF NOT EXISTS idx_calendar_events_user_id ON calendar_events(user_id);
CREATE INDEX IF NOT EXISTS idx_calendar_events_start_time ON calendar_events(start_time);
CREATE INDEX IF NOT EXISTS idx_calendar_events_project_id ON calendar_events(project_id);
CREATE INDEX IF NOT EXISTS idx_clients_user_id ON clients(user_id);
CREATE INDEX IF NOT EXISTS idx_clients_email ON clients(email);
CREATE INDEX IF NOT EXISTS idx_clients_status ON clients(status);
CREATE INDEX IF NOT EXISTS idx_client_notes_client_id ON client_notes(client_id);
CREATE INDEX IF NOT EXISTS idx_client_notes_user_id ON client_notes(user_id);
CREATE INDEX IF NOT EXISTS idx_reminders_client_id ON reminders(client_id);
CREATE INDEX IF NOT EXISTS idx_reminders_user_id ON reminders(user_id);
CREATE INDEX IF NOT EXISTS idx_reminders_reminder_date ON reminders(reminder_date);
CREATE INDEX IF NOT EXISTS idx_reminders_is_completed ON reminders(is_completed);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_kits ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (for re-running the script)
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS "Users can view own projects" ON projects;
DROP POLICY IF EXISTS "Users can create own projects" ON projects;
DROP POLICY IF EXISTS "Users can update own projects" ON projects;
DROP POLICY IF EXISTS "Users can delete own projects" ON projects;
DROP POLICY IF EXISTS "Users can view own brand kit" ON brand_kits;
DROP POLICY IF EXISTS "Users can manage own brand kit" ON brand_kits;
DROP POLICY IF EXISTS "Users can view own calendar connections" ON calendar_connections;
DROP POLICY IF EXISTS "Users can manage own calendar connections" ON calendar_connections;
DROP POLICY IF EXISTS "Users can view own calendar events" ON calendar_events;
DROP POLICY IF EXISTS "Users can manage own calendar events" ON calendar_events;
DROP POLICY IF EXISTS "Users can view own clients" ON clients;
DROP POLICY IF EXISTS "Users can manage own clients" ON clients;
DROP POLICY IF EXISTS "Users can view own client notes" ON client_notes;
DROP POLICY IF EXISTS "Users can manage own client notes" ON client_notes;
DROP POLICY IF EXISTS "Users can view own reminders" ON reminders;
DROP POLICY IF EXISTS "Users can manage own reminders" ON reminders;

-- Create RLS policies for users table
CREATE POLICY "Users can view own profile" 
  ON users FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
  ON users FOR UPDATE 
  USING (auth.uid() = id);

-- Create RLS policies for projects table
CREATE POLICY "Users can view own projects" 
  ON projects FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own projects" 
  ON projects FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects" 
  ON projects FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects" 
  ON projects FOR DELETE 
  USING (auth.uid() = user_id);

-- Create RLS policies for brand_kits table
CREATE POLICY "Users can view own brand kit" 
  ON brand_kits FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own brand kit" 
  ON brand_kits FOR ALL 
  USING (auth.uid() = user_id);

-- Create RLS policies for calendar_connections table
CREATE POLICY "Users can view own calendar connections" 
  ON calendar_connections FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own calendar connections" 
  ON calendar_connections FOR ALL 
  USING (auth.uid() = user_id);

-- Create RLS policies for calendar_events table
CREATE POLICY "Users can view own calendar events" 
  ON calendar_events FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own calendar events" 
  ON calendar_events FOR ALL 
  USING (auth.uid() = user_id);

-- Create RLS policies for clients table
CREATE POLICY "Users can view own clients" 
  ON clients FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own clients" 
  ON clients FOR ALL 
  USING (auth.uid() = user_id);

-- Create RLS policies for client_notes table
CREATE POLICY "Users can view own client notes" 
  ON client_notes FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own client notes" 
  ON client_notes FOR ALL 
  USING (auth.uid() = user_id);

-- Create RLS policies for reminders table
CREATE POLICY "Users can view own reminders" 
  ON reminders FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own reminders" 
  ON reminders FOR ALL 
  USING (auth.uid() = user_id);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update updated_at
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_brand_kits_updated_at ON brand_kits;
CREATE TRIGGER update_brand_kits_updated_at
  BEFORE UPDATE ON brand_kits
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_calendar_connections_updated_at ON calendar_connections;
CREATE TRIGGER update_calendar_connections_updated_at
  BEFORE UPDATE ON calendar_connections
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_calendar_events_updated_at ON calendar_events;
CREATE TRIGGER update_calendar_events_updated_at
  BEFORE UPDATE ON calendar_events
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_clients_updated_at ON clients;
CREATE TRIGGER update_clients_updated_at
  BEFORE UPDATE ON clients
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_client_notes_updated_at ON client_notes;
CREATE TRIGGER update_client_notes_updated_at
  BEFORE UPDATE ON client_notes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_reminders_updated_at ON reminders;
CREATE TRIGGER update_reminders_updated_at
  BEFORE UPDATE ON reminders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to create user profile when a new user signs up
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to automatically create user profile
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Database schema created successfully!';
  RAISE NOTICE 'You can now use the RealEstate SaaS application.';
END $$;



-- ===== supabase-usage-tracking.sql =====
-- Usage Tracking Schema
-- Tracks monthly usage per user for plan limit enforcement
-- Run this in your Supabase SQL Editor

-- Add subscription columns to users table if they don't exist
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_status TEXT DEFAULT 'active';
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_plan TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS stripe_subscription_id TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_current_period_end TIMESTAMP WITH TIME ZONE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_cancel_at_period_end BOOLEAN DEFAULT FALSE;

-- Usage tracking table — one row per user per month per feature
CREATE TABLE IF NOT EXISTS usage_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  feature TEXT NOT NULL, -- 'projects', 'property_lookups', 'ai_messages', 'clients', 'transactions', 'calendar_events'
  period TEXT NOT NULL, -- 'YYYY-MM' for monthly limits, 'total' for lifetime limits
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, feature, period)
);

-- Enable RLS
ALTER TABLE usage_tracking ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view own usage" ON usage_tracking FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own usage" ON usage_tracking FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own usage" ON usage_tracking FOR UPDATE USING (auth.uid() = user_id);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_usage_tracking_user_feature_period ON usage_tracking(user_id, feature, period);

-- Trigger to update updated_at
DROP TRIGGER IF EXISTS update_usage_tracking_updated_at ON usage_tracking;
CREATE TRIGGER update_usage_tracking_updated_at
  BEFORE UPDATE ON usage_tracking
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();


-- ===== supabase-subscription-cancel-flag.sql =====
-- Track Stripe cancel-at-period-end on users (run in Supabase SQL Editor)
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_cancel_at_period_end BOOLEAN DEFAULT FALSE;


-- ===== property-research-cache.sql =====
-- Cached property research results (per user) to reduce Rentcast/BatchData API calls.
-- Run in Supabase SQL Editor if not already applied.

CREATE TABLE IF NOT EXISTS property_research_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  cache_type TEXT NOT NULL CHECK (cache_type IN ('property_lookup', 'market_analysis', 'market_prefill')),
  cache_key TEXT NOT NULL,
  payload JSONB NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, cache_type, cache_key)
);

CREATE INDEX IF NOT EXISTS idx_property_research_cache_user
  ON property_research_cache(user_id, cache_type, cache_key);

CREATE INDEX IF NOT EXISTS idx_property_research_cache_expires
  ON property_research_cache(expires_at);

ALTER TABLE property_research_cache ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own research cache" ON property_research_cache;
CREATE POLICY "Users manage own research cache"
  ON property_research_cache
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);


-- ===== feedback-table.sql =====
-- Feedback sent from the in-app "Share Feedback" button.
-- Only the server (service role) reads or writes it, so no user policies are needed.

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text,
  type text not null default 'general',
  message text not null,
  page text,
  created_at timestamptz not null default now()
);

create index if not exists feedback_created_at_idx on public.feedback (created_at desc);

alter table public.feedback enable row level security;


-- ===== relaunch-credits.sql =====
-- Relaunch: research credits (owner lookups + CMA share one monthly pool).
-- Monthly usage lives in usage_tracking (feature = 'research_credits').
-- Purchased credits live here and never expire.
-- Run in the Supabase SQL Editor after supabase-schema.sql and supabase-usage-tracking.sql.

CREATE TABLE IF NOT EXISTS credit_balances (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  bonus_credits INTEGER NOT NULL DEFAULT 0 CHECK (bonus_credits >= 0),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE credit_balances ENABLE ROW LEVEL SECURITY;

-- Users can read their own balance. There are no insert/update policies on purpose:
-- balances only change through the two functions below.
DROP POLICY IF EXISTS "Users read own credit balance" ON credit_balances;
CREATE POLICY "Users read own credit balance"
  ON credit_balances FOR SELECT
  USING (auth.uid() = user_id);

-- One row per paid Stripe checkout, so a webhook delivered twice can't add credits twice.
CREATE TABLE IF NOT EXISTS credit_purchases (
  stripe_session_id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  credits INTEGER NOT NULL CHECK (credits > 0),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE credit_purchases ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users read own credit purchases" ON credit_purchases;
CREATE POLICY "Users read own credit purchases"
  ON credit_purchases FOR SELECT
  USING (auth.uid() = user_id);

-- Spend one purchased credit. Server only (called with the service role key).
-- Returns false when none are left.
DROP FUNCTION IF EXISTS consume_bonus_credit();
CREATE OR REPLACE FUNCTION consume_bonus_credit(p_user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  changed INTEGER;
BEGIN
  UPDATE credit_balances
     SET bonus_credits = bonus_credits - 1,
         updated_at = NOW()
   WHERE user_id = p_user_id
     AND bonus_credits > 0;
  GET DIAGNOSTICS changed = ROW_COUNT;
  RETURN changed > 0;
END;
$$;

REVOKE ALL ON FUNCTION consume_bonus_credit(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION consume_bonus_credit(UUID) TO service_role;

-- Add purchased credits. Server only (Stripe webhook with the service role key).
CREATE OR REPLACE FUNCTION add_bonus_credits(p_user_id UUID, p_credits INTEGER)
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  INSERT INTO credit_balances (user_id, bonus_credits)
  VALUES (p_user_id, p_credits)
  ON CONFLICT (user_id)
  DO UPDATE SET bonus_credits = credit_balances.bonus_credits + EXCLUDED.bonus_credits,
                updated_at = NOW();
$$;

REVOKE ALL ON FUNCTION add_bonus_credits(UUID, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION add_bonus_credits(UUID, INTEGER) TO service_role;

-- ── Lock down usage counters ────────────────────────────────────────────────
-- Usage is now written only by the server (service role). Without this, a signed-in
-- user could reset their own usage count from the browser and run unlimited paid lookups.
DROP POLICY IF EXISTS "Users can insert own usage" ON usage_tracking;
DROP POLICY IF EXISTS "Users can update own usage" ON usage_tracking;

-- ── Lock down billing columns on users ──────────────────────────────────────
-- The "Users can update own profile" policy lets a user edit their own row. This trigger
-- stops anyone except the server from changing plan/billing fields, so nobody can mark
-- their own account as paid.
CREATE OR REPLACE FUNCTION protect_user_billing_columns()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  -- Through the API, current_user is the caller's role: 'authenticated' for signed-in
  -- users, 'service_role' for the server. Dashboard / SQL editor runs as postgres.
  IF current_user NOT IN ('postgres', 'supabase_admin', 'service_role') THEN
    IF NEW.subscription_status IS DISTINCT FROM OLD.subscription_status
       OR NEW.subscription_plan IS DISTINCT FROM OLD.subscription_plan
       OR NEW.stripe_customer_id IS DISTINCT FROM OLD.stripe_customer_id
       OR NEW.stripe_subscription_id IS DISTINCT FROM OLD.stripe_subscription_id
       OR NEW.subscription_current_period_end IS DISTINCT FROM OLD.subscription_current_period_end
       OR NEW.subscription_cancel_at_period_end IS DISTINCT FROM OLD.subscription_cancel_at_period_end THEN
      RAISE EXCEPTION 'Billing fields can only be changed by the server';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_user_billing_columns ON users;
CREATE TRIGGER protect_user_billing_columns
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION protect_user_billing_columns();

-- New sign-ups start with no plan. (supabase-usage-tracking.sql gave this column a default
-- of 'active', which would let every new account in without paying.)
ALTER TABLE users ALTER COLUMN subscription_status SET DEFAULT NULL;

