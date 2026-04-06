-- Phase 2 Technical Blueprint: Supabase Database Schema
-- Project: Divine Echo

-- Enable UUID extension if not already active
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- TABLE: daily_manna (The Fresh Anointing)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.daily_manna (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    date DATE NOT NULL UNIQUE,
    verse TEXT NOT NULL,
    explanation TEXT NOT NULL,
    prayer TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index for rapid date lookups
CREATE INDEX IF NOT EXISTS idx_daily_manna_date ON public.daily_manna(date);

-- ==========================================
-- TABLE: reading_plan (The Shepherd’s Path)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.reading_plan (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    month INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
    day INTEGER NOT NULL CHECK (day >= 1 AND day <= 31),
    ot_portion TEXT NOT NULL,
    nt_portion TEXT NOT NULL,
    psalm_portion TEXT NOT NULL,
    ot_completed BOOLEAN DEFAULT false,
    nt_completed BOOLEAN DEFAULT false,
    psalm_completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(month, day)
);

-- ==========================================
-- TABLE: story_workshop (The Creative Covenant)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.story_workshop (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    story_name TEXT NOT NULL,
    scripture_ref TEXT NOT NULL,
    craft_steps_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    memory_verse TEXT NOT NULL,
    verse_craft_idea TEXT NOT NULL,
    search_vector tsvector GENERATED ALWAYS AS (to_tsvector('english', story_name || ' ' || scripture_ref)) STORED,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index for full-text search capabilities in the workshop
CREATE INDEX IF NOT EXISTS idx_story_workshop_search ON public.story_workshop USING GIN(search_vector);

-- ==========================================
-- TABLE: materials (Resource Discovery)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.materials (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Quick seed for the materials table to ensure the site isn't empty after migration
INSERT INTO public.materials (title, category, content, image_url) VALUES 
('The Creation', 'Verse Cards', 'In the beginning God created the heavens and the earth. — Genesis 1:1', 'verse-card-creation.jpg'),
('Fruit of the Spirit', 'Crafts', 'But the fruit of the Spirit is love, joy... — Gal 5:22', 'craft-fruit.jpg'),
('The Lost Sheep', 'Lessons', 'Rejoice with me; I have found my lost sheep. — Luke 15:6', 'lesson-sheep.jpg')
ON CONFLICT DO NOTHING;
