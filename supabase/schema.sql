-- DevBoard Supabase PostgreSQL Database Schema
-- Run this script in the Supabase SQL Editor to set up all tables and security policies.

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -----------------------------------------------------------------------------
-- 1. PROFILES TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  location TEXT,
  website TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone" 
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" 
  ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" 
  ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 2. CONNECTED ACCOUNTS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.connected_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  platform TEXT NOT NULL, -- 'github', 'leetcode', 'codeforces', 'hackerrank', etc.
  username TEXT NOT NULL,
  profile_url TEXT,
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true NOT NULL,
  last_synced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, platform)
);

ALTER TABLE public.connected_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own connected accounts" 
  ON public.connected_accounts FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own connected accounts" 
  ON public.connected_accounts FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own connected accounts" 
  ON public.connected_accounts FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own connected accounts" 
  ON public.connected_accounts FOR DELETE USING (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 3. GITHUB STATS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.github_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  username TEXT NOT NULL,
  public_repos INT DEFAULT 0,
  followers INT DEFAULT 0,
  following INT DEFAULT 0,
  total_stars INT DEFAULT 0,
  total_forks INT DEFAULT 0,
  contributions INT DEFAULT 0,
  pull_requests INT DEFAULT 0,
  issues INT DEFAULT 0,
  commits INT DEFAULT 0,
  top_languages JSONB DEFAULT '[]'::jsonb,
  recent_repos JSONB DEFAULT '[]'::jsonb,
  last_updated TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id)
);

ALTER TABLE public.github_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own github stats" 
  ON public.github_stats FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own github stats" 
  ON public.github_stats FOR ALL USING (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 4. LEETCODE STATS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.leetcode_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  username TEXT NOT NULL,
  total_solved INT DEFAULT 0,
  easy_solved INT DEFAULT 0,
  medium_solved INT DEFAULT 0,
  hard_solved INT DEFAULT 0,
  ranking INT DEFAULT 0,
  acceptance_rate NUMERIC(5, 2) DEFAULT 0,
  contest_rating INT DEFAULT 0,
  contests_attended INT DEFAULT 0,
  recent_submissions JSONB DEFAULT '[]'::jsonb,
  last_updated TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id)
);

ALTER TABLE public.leetcode_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own leetcode stats" 
  ON public.leetcode_stats FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own leetcode stats" 
  ON public.leetcode_stats FOR ALL USING (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 5. PROJECTS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  github_url TEXT,
  live_url TEXT,
  technologies TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'Completed', -- 'In Progress', 'Completed', 'Archived'
  is_featured BOOLEAN DEFAULT false,
  screenshot_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Public Read Policies for Sharing / Public REST API & Postman
CREATE POLICY "Public can view all projects" 
  ON public.projects FOR SELECT USING (true);

CREATE POLICY "Public can view github stats" 
  ON public.github_stats FOR SELECT USING (true);

CREATE POLICY "Public can view leetcode stats" 
  ON public.leetcode_stats FOR SELECT USING (true);

-- -----------------------------------------------------------------------------
-- 6. CERTIFICATES TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.certificates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issue_date TEXT NOT NULL,
  credential_id TEXT,
  verification_url TEXT,
  score TEXT,
  status TEXT DEFAULT 'Verified',
  category TEXT DEFAULT 'Cloud',
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view all certificates" 
  ON public.certificates FOR SELECT USING (true);

-- -----------------------------------------------------------------------------
-- 7. USER SETTINGS TABLE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  theme TEXT DEFAULT 'system', -- 'light', 'dark', 'system'
  visible_widgets JSONB DEFAULT '{"github": true, "leetcode": true, "score": true, "activity": true, "charts": true, "projects": true}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own settings" 
  ON public.user_settings FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own settings" 
  ON public.user_settings FOR ALL USING (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- INDEXES FOR PERFORMANCE
-- -----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_connected_accounts_user ON public.connected_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_user ON public.projects(user_id);
CREATE INDEX IF NOT EXISTS idx_github_stats_user ON public.github_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_leetcode_stats_user ON public.leetcode_stats(user_id);

-- -----------------------------------------------------------------------------
-- AUTOMATED USER CREATION TRIGGER
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, username, display_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', SPLIT_PART(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'full_name', SPLIT_PART(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  
  INSERT INTO public.user_settings (user_id)
  VALUES (NEW.id);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger execution on auth.users signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
