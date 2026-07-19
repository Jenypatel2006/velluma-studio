-- ==============================================================================
-- VELLUMA STUDIO - PRODUCTION SUPABASE / POSTGRESQL DATABASE SCHEMA
-- Version: 2.5.0 (Enterprise Digital Notebook & Productivity Suite)
-- Architecture: Row Level Security (RLS) enabled, UUID primary keys, JSONB canvas paths
-- ==============================================================================

-- Enable required PostgreSQL extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- For fast fuzzy text and tag searching

-- ------------------------------------------------------------------------------
-- 1. PROFILES TABLE (User Accounts, Preferences & Cloud Sync Settings)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    auth_provider TEXT DEFAULT 'email' CHECK (auth_provider IN ('email', 'google', 'apple', 'guest')),
    active_theme TEXT DEFAULT 'sakura' CHECK (active_theme IN (
        'sakura', 'ocean', 'lavender', 'forest', 'coffee', 'dark-academia',
        'galaxy', 'sunset', 'nordic', 'minimal', 'autumn', 'spring', 'winter', 'summer', 'luxury-gold'
    )),
    cloud_backup_provider TEXT DEFAULT 'none' CHECK (cloud_backup_provider IN ('none', 'gdrive', 'dropbox', 'onedrive', 'icloud', 'supabase')),
    auto_save_interval INTEGER DEFAULT 10, -- in seconds
    writing_streak_days INTEGER DEFAULT 1,
    last_active_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 2. FOLDERS TABLE (Nested Folders, Colors, Hidden Vault status)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.folders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    parent_id UUID REFERENCES public.folders(id) ON DELETE CASCADE, -- Supports nested folders
    name TEXT NOT NULL,
    color TEXT DEFAULT '#8b5cf6',
    icon TEXT DEFAULT 'folder',
    is_hidden BOOLEAN DEFAULT FALSE,
    is_favorite BOOLEAN DEFAULT FALSE,
    is_archived BOOLEAN DEFAULT FALSE,
    is_in_trash BOOLEAN DEFAULT FALSE,
    position INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 3. NOTEBOOKS TABLE (Digital Books, Covers, Bookshelf Placement)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.notebooks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    folder_id UUID REFERENCES public.folders(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    subtitle TEXT DEFAULT '',
    category TEXT DEFAULT 'notebook' CHECK (category IN (
        'notebook', 'journal', 'planner', 'scrapbook', 'study-notes', 'sketchbook', 'bullet-journal', 'workbook', 'novel', 'recipe-book'
    )),
    cover_style TEXT DEFAULT 'leather-brown',
    cover_color TEXT DEFAULT '#7c2d12',
    cover_texture TEXT DEFAULT 'leather',
    cover_custom_json JSONB DEFAULT '{}'::jsonb, -- Stores custom badges, stickers & gold foil overlays
    bookshelf_id TEXT DEFAULT 'shelf-1',
    shelf_type TEXT DEFAULT 'wooden' CHECK (shelf_type IN ('wooden', 'minimal', 'floating', 'grid', 'list', 'custom-walnut')),
    is_locked BOOLEAN DEFAULT FALSE,
    lock_pin TEXT,
    is_favorite BOOLEAN DEFAULT FALSE,
    is_archived BOOLEAN DEFAULT FALSE,
    is_in_trash BOOLEAN DEFAULT FALSE,
    page_count INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 4. PAGES TABLE (Vector Strokes, Templates, Stickers, Audio & Split Screen)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.pages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    notebook_id UUID REFERENCES public.notebooks(id) ON DELETE CASCADE NOT NULL,
    page_number INTEGER NOT NULL,
    title TEXT DEFAULT 'Untitled Page',
    template_type TEXT DEFAULT 'cornell' CHECK (template_type IN (
        'blank', 'ruled', 'college-ruled', 'wide-ruled', 'dot-grid', 'graph', 'engineering',
        'cornell', 'music-staff', 'hexagonal', 'isometric', 'calligraphy', 'storyboard',
        'daily-journal', 'gratitude-journal', 'reflection-journal', 'dream-journal', 'mood-journal',
        'fitness-journal', 'recipe-journal', 'travel-journal', 'daily-planner', 'weekly-planner',
        'monthly-planner', 'budget-planner', 'project-planner', 'study-planner', 'scrapbook-polaroid', 'scrapbook-washi'
    )),
    template_config JSONB DEFAULT '{"lineSpacing": 24, "gridSize": 20, "color": "#e2e8f0"}'::jsonb,
    vector_strokes JSONB DEFAULT '[]'::jsonb, -- Stored as [{id, tool, color, thickness, opacity, points: [{x,y,pressure}]}]
    raster_data_url TEXT, -- Base64 thumbnail or background screenshot for quick preview
    stickers_elements JSONB DEFAULT '[]'::jsonb, -- [{id, stickerId, x, y, width, height, rotation}]
    text_blocks JSONB DEFAULT '[]'::jsonb, -- [{id, text, x, y, fontSize, fontFamily, color}]
    is_bookmarked BOOLEAN DEFAULT FALSE,
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 5. INFINITE CANVAS WORKSPACES TABLE (Mind Maps, Brainstorms, Whiteboards)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.infinite_canvases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL DEFAULT 'Brainstorming Workspace',
    nodes JSONB DEFAULT '[]'::jsonb, -- [{id, type: 'sticky'|'shape'|'text', x, y, width, height, content, color}]
    connections JSONB DEFAULT '[]'::jsonb, -- [{id, fromNodeId, toNodeId, style, label}]
    freehand_paths JSONB DEFAULT '[]'::jsonb,
    zoom_level REAL DEFAULT 1.0,
    pan_x REAL DEFAULT 0.0,
    pan_y REAL DEFAULT 0.0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 6. TEMPLATES CATALOG TABLE (500+ Built-in & Custom User Templates)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Notebook Papers', 'Journals', 'Planners', 'Scrapbooks', 'Books')),
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    default_config JSONB NOT NULL,
    is_pro BOOLEAN DEFAULT FALSE,
    is_community BOOLEAN DEFAULT FALSE,
    author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    downloads_count INTEGER DEFAULT 0,
    rating REAL DEFAULT 5.0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 7. STICKERS CATALOG TABLE (10,000+ Stickers in 19 Categories)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.stickers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
        'Cute', 'Floral', 'Minimal', 'School', 'Study', 'Business', 'Travel', 'Nature', 'Food',
        'Emoji', 'Vintage', 'Washi Tape', 'Frames', 'Decorative', 'Seasonal', 'Holidays', 'Animals', 'Motivation', 'Icons'
    )),
    svg_content TEXT NOT NULL, -- Inline SVG or Vector Path representation
    tags TEXT[] DEFAULT '{}',
    is_favorite BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 8. PRODUCTIVITY & HABIT TRACKERS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.habit_trackers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    habit_name TEXT NOT NULL,
    icon TEXT DEFAULT 'check-circle',
    color TEXT DEFAULT '#10b981',
    target_days_per_week INTEGER DEFAULT 7,
    completed_dates DATE[] DEFAULT '{}',
    streak INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 9. SECURITY VAULT & PIN LOCKS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.vault_locks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    vault_pin_hash TEXT NOT NULL,
    biometric_enabled BOOLEAN DEFAULT TRUE,
    failed_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 10. COMMUNITY POSTS (Share & Download Templates, Covers & Stickers)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.community_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    item_type TEXT CHECK (item_type IN ('template', 'cover', 'sticker-pack', 'theme')),
    payload JSONB NOT NULL,
    preview_svg TEXT,
    likes_count INTEGER DEFAULT 0,
    downloads_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- INDEXES FOR MAXIMUM PERFORMANCE & INSTANT QUERYING
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_notebooks_user_folder ON public.notebooks(user_id, folder_id);
CREATE INDEX IF NOT EXISTS idx_pages_notebook_num ON public.pages(notebook_id, page_number);
CREATE INDEX IF NOT EXISTS idx_pages_tags ON public.pages USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_stickers_category ON public.stickers(category);
CREATE INDEX IF NOT EXISTS idx_templates_category ON public.templates(category);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.folders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notebooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.infinite_canvases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habit_trackers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vault_locks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own profile" ON public.profiles
    FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage their own folders" ON public.folders
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own notebooks" ON public.notebooks
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own pages" ON public.pages
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.notebooks
            WHERE notebooks.id = pages.notebook_id AND notebooks.user_id = auth.uid()
        )
    );

CREATE POLICY "Public read access to community posts" ON public.community_posts
    FOR SELECT USING (true);
