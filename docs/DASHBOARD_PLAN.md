# Dashboard Feature - Planning Document
**Created:** January 26, 2026  
**Status:** AWAITING FINAL APPROVAL  
**Updated:** January 26, 2026

---

## 📋 Overview

Membuat dashboard admin yang proper dengan sistem autentikasi dan database untuk mengelola konten website.

---

## ✅ Decisions Made (UPDATED)

| Question | Answer |
|----------|--------|
| Hosting | Vercel (free tier) - fokus lokal dulu, deployment later |
| Auth | **Email/Password** (simpler untuk development) |
| Database | Supabase |
| Admin Users | Single user (kamu), scalable untuk multiple |

---

## 🛠️ Tech Stack (Updated)

- **Framework**: Astro dengan SSR mode
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth dengan Email/Password
- **Hosting**: Local development dulu → Vercel nanti
- **Adapter**: @astrojs/node (local) → @astrojs/vercel (production)

---

## 📝 Step-by-Step Implementation Plan

### Phase 1: Setup Supabase Project
1. [ ] Buat akun Supabase (jika belum ada)
2. [ ] Create new project di Supabase dashboard
3. [ ] Setup database tables:
   - `blog_posts` (id, title, slug, date, excerpt, content, thumbnail, created_at, updated_at)
   - `projects` (id, title, description, thumbnail, tags, link, github, created_at)
   - `books` (id, title, author, status, thumbnail, rating, created_at)
   - `gallery` (id, src, caption, tags, created_at)
4. [ ] Configure Google OAuth di Supabase Auth settings
5. [ ] Get API keys (SUPABASE_URL, SUPABASE_ANON_KEY)

### Phase 2: Setup Astro SSR
6. [ ] Install Node adapter: `@astrojs/node`
7. [ ] Update `astro.config.mjs` untuk SSR mode
8. [ ] Install Supabase client: `@supabase/supabase-js`
9. [ ] Create `.env` file dengan Supabase credentials
10. [ ] Create Supabase client utility (`src/lib/supabase.ts`)

### Phase 3: Authentication System
11. [ ] Create login page (`/admin/login`)
12. [ ] Implement Google OAuth login
13. [ ] Create auth callback handler
14. [ ] Session management dengan cookies
15. [ ] Protected route middleware
16. [ ] Logout functionality

### Phase 4: Admin Layout & Navigation
17. [ ] Remove "Admin" tab dari public navigation
18. [ ] Create AdminLayout component
19. [ ] Create admin sidebar navigation
20. [ ] Dashboard overview page (`/admin`)

### Phase 5: Blog Management
21. [ ] Blog posts list page (`/admin/blog`)
22. [ ] Create new blog post page (`/admin/blog/new`)
23. [ ] Edit blog post page (`/admin/blog/[id]`)
24. [ ] Delete blog post functionality
25. [ ] Markdown editor integration

### Phase 6: Other Content Management
26. [ ] Projects CRUD (`/admin/projects`)
27. [ ] Books CRUD (`/admin/books`)
28. [ ] Gallery CRUD (`/admin/photos`)

### Phase 7: Frontend Integration
29. [ ] Update public pages to fetch from Supabase
30. [ ] Migrate existing static data ke database
31. [ ] Error handling & loading states

### Phase 8: Polish & Testing
32. [ ] UI/UX improvements
33. [ ] Testing all CRUD operations
34. [ ] Security review

### Phase 9: Deployment (LATER)
35. [ ] Switch to Vercel adapter
36. [ ] Setup environment variables di Vercel
37. [ ] Configure production OAuth redirect URLs
38. [ ] Deploy to Vercel

---

## 📁 New File Structure

```
src/
├── lib/
│   └── supabase.ts              # Supabase client
├── middleware.ts                 # Auth middleware
├── pages/
│   ├── admin/
│   │   ├── index.astro          # Dashboard overview
│   │   ├── login.astro          # Login page
│   │   ├── logout.astro         # Logout handler
│   │   ├── callback.astro       # OAuth callback
│   │   ├── blog/
│   │   │   ├── index.astro      # Blog list
│   │   │   ├── new.astro        # New blog post
│   │   │   └── [id].astro       # Edit blog post
│   │   ├── projects/
│   │   │   ├── index.astro
│   │   │   ├── new.astro
│   │   │   └── [id].astro
│   │   ├── books/
│   │   │   ├── index.astro
│   │   │   ├── new.astro
│   │   │   └── [id].astro
│   │   └── photos/
│   │       ├── index.astro
│   │       └── new.astro
├── layouts/
│   └── AdminLayout.astro        # Admin-specific layout
└── components/
    └── admin/
        ├── Sidebar.astro
        ├── Header.astro
        ├── DataTable.astro
        └── MarkdownEditor.astro
```

---

## 🔧 Environment Variables (.env)

```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJxxxxx
SUPABASE_SERVICE_ROLE_KEY=eyJxxxxx  # untuk server-side operations
```

---

## 📊 Database Schema

### blog_posts
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key, auto-generated |
| title | text | Required |
| slug | text | Unique, URL-friendly |
| date | date | Publication date |
| excerpt | text | Short description |
| content | text | Markdown content |
| thumbnail | text | Gradient or image URL |
| created_at | timestamp | Auto |
| updated_at | timestamp | Auto |

### projects
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| title | text | Required |
| description | text | |
| thumbnail | text | Image path or gradient |
| tags | text[] | Array of strings |
| link | text | Project URL |
| github | text | GitHub repo URL |
| created_at | timestamp | Auto |

### books
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| title | text | Required |
| author | text | Required |
| status | text | 'reading', 'completed', 'want' |
| thumbnail | text | Image path |
| rating | numeric | 0-5, for completed books |
| created_at | timestamp | Auto |

### gallery
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| src | text | Image path |
| caption | text | |
| tags | text[] | Array of strings |
| created_at | timestamp | Auto |

---

## ⚡ Quick Start (After Approval)

Setelah approved, langkah pertama:
1. Kamu perlu buat akun Supabase di https://supabase.com
2. Create new project
3. Setup Google OAuth di Supabase dashboard
4. Kasih saya credentials (SUPABASE_URL dan SUPABASE_ANON_KEY)
5. Saya akan setup sisanya

---

## ❓ Pre-Execution Checklist

- [x] Tech stack approved (Supabase + Google OAuth)
- [x] Hosting decision (Vercel, lokal dulu)
- [x] Auth method confirmed (Google OAuth)
- [x] User model confirmed (single, scalable)
- [ ] **FINAL APPROVAL untuk eksekusi**

---

**Apakah planning ini sudah sesuai? Jika ya, saya akan mulai eksekusi dari Phase 1.**

