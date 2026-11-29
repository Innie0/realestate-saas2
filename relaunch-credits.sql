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
