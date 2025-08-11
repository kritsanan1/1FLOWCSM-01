
-- 1FLOW.CSM Database Schema
-- Run these commands in your Supabase SQL Editor

-- Enable Row Level Security
ALTER DEFAULT PRIVILEGES REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

-- User Accounts Table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.user_accounts (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  google_id TEXT UNIQUE,
  biometric_id TEXT UNIQUE,
  subscription_id UUID,
  profile_data JSONB DEFAULT '{}',
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscription Tiers Table
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tier TEXT NOT NULL CHECK (tier IN ('starter', 'professional', 'enterprise')),
  name TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  interval TEXT DEFAULT 'month',
  features JSONB DEFAULT '[]',
  limits JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Features Table
CREATE TABLE IF NOT EXISTS public.features (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  tier_id UUID REFERENCES public.subscriptions(id) ON DELETE CASCADE,
  is_active BOOLEAN DEFAULT true,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage Analytics Table
CREATE TABLE IF NOT EXISTS public.usage_analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.user_accounts(id) ON DELETE CASCADE,
  feature_id UUID REFERENCES public.features(id) ON DELETE CASCADE,
  feature_name TEXT,
  usage_count INTEGER DEFAULT 1,
  session_data JSONB DEFAULT '{}',
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Customer Data Table
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.user_accounts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  company TEXT,
  health_score INTEGER DEFAULT 50 CHECK (health_score >= 0 AND health_score <= 100),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'at_risk', 'churned', 'prospect')),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Subscriptions Table (active subscriptions)
CREATE TABLE IF NOT EXISTS public.user_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.user_accounts(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES public.subscriptions(id) ON DELETE CASCADE,
  stripe_subscription_id TEXT UNIQUE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'canceled', 'past_due', 'incomplete')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT false,
  usage_data JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add foreign key to user_accounts
ALTER TABLE public.user_accounts 
ADD CONSTRAINT fk_user_subscription 
FOREIGN KEY (subscription_id) REFERENCES public.user_subscriptions(id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_accounts_email ON public.user_accounts(email);
CREATE INDEX IF NOT EXISTS idx_usage_analytics_user_id ON public.usage_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_usage_analytics_timestamp ON public.usage_analytics(timestamp);
CREATE INDEX IF NOT EXISTS idx_customers_user_id ON public.customers(user_id);
CREATE INDEX IF NOT EXISTS idx_customers_health_score ON public.customers(health_score);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_user_id ON public.user_subscriptions(user_id);

-- Row Level Security Policies
ALTER TABLE public.user_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_subscriptions ENABLE ROW LEVEL SECURITY;

-- Subscriptions and features are public read-only
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.features ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own account" ON public.user_accounts
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own account" ON public.user_accounts
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own analytics" ON public.usage_analytics
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own customers" ON public.customers
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own subscriptions" ON public.user_subscriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Everyone can view subscription tiers" ON public.subscriptions
  FOR SELECT USING (true);

CREATE POLICY "Everyone can view features" ON public.features
  FOR SELECT USING (true);

-- Insert default subscription tiers
INSERT INTO public.subscriptions (tier, name, price, features, limits) VALUES
('starter', 'Starter', 29.00, 
 '["Up to 100 customers", "Basic health scoring", "Email notifications", "Standard support", "5 social media posts/month", "Basic analytics"]',
 '{"customers": 100, "socialPosts": 5, "aiInsights": 10, "teamMembers": 2}'),
('professional', 'Professional', 79.00,
 '["Up to 500 customers", "Advanced AI health scoring", "Predictive analytics", "Priority support", "25 social media posts/month", "Custom workflows", "Team collaboration", "Advanced reporting"]',
 '{"customers": 500, "socialPosts": 25, "aiInsights": 100, "teamMembers": 10}'),
('enterprise', 'Enterprise', 199.00,
 '["Unlimited customers", "Full AI suite", "Real-time predictive analytics", "Dedicated success manager", "Unlimited social media posts", "Custom integrations", "White-label options", "Advanced security", "Custom reporting", "API access"]',
 '{"customers": -1, "socialPosts": -1, "aiInsights": -1, "teamMembers": -1}');

-- Insert default features
INSERT INTO public.features (name, description, category, tier_id) 
SELECT 
  'Customer Health Scoring', 
  'AI-powered customer health analysis and scoring',
  'analytics',
  id 
FROM public.subscriptions WHERE tier = 'starter';

INSERT INTO public.features (name, description, category, tier_id)
SELECT 
  'Predictive Analytics', 
  'Advanced predictive insights and recommendations',
  'analytics',
  id 
FROM public.subscriptions WHERE tier = 'professional';

INSERT INTO public.features (name, description, category, tier_id)
SELECT 
  'Custom Integrations', 
  'Build custom integrations and API access',
  'enterprise',
  id 
FROM public.subscriptions WHERE tier = 'enterprise';

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_accounts_updated_at BEFORE UPDATE
    ON public.user_accounts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customers_updated_at BEFORE UPDATE
    ON public.customers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_subscriptions_updated_at BEFORE UPDATE
    ON public.user_subscriptions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
