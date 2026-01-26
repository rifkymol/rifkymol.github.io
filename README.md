# Personal Website - Astro

Website pribadi Rifky Maulana, dibangun dengan Astro framework. Berisi portofolio proyek, blog, daftar buku, dan galeri fotografi.

## 🚀 Fitur

- **Halaman Utama**: Intro dan highlight konten terbaru
- **Proyek**: Portofolio pengembangan software
- **Blog**: Postingan tentang tech dan pengalaman pribadi
- **Buku**: Daftar buku yang sedang dibaca/dibaca
- **Fotografi**: Galeri foto dengan lightbox
- **About**: Informasi pribadi

## 🛠️ Tech Stack

- **Framework**: Astro
- **Bahasa**: TypeScript, Markdown
- **Styling**: CSS dengan font Quicksand
- **Deployment**: GitHub Pages dengan GitHub Actions

## 📁 Struktur Proyek

```
personal-website-astro/
├── public/                 # Static assets (images, favicon)
├── src/
│   ├── components/         # Reusable Astro components
│   ├── content/blog/       # Markdown blog posts
│   ├── data/content.ts     # All content data
│   ├── layouts/            # Page layouts
│   ├── pages/              # File-based routing
│   └── styles/global.css   # Global styles
├── .github/workflows/      # GitHub Actions deployment
├── astro.config.mjs        # Astro configuration
└── package.json
```

## 🧞 Commands

| Command              | Action                                      |
|----------------------|---------------------------------------------|
| `npm install`        | Install dependencies                        |
| `npm run dev`        | Start dev server at `localhost:4321`        |
| `npm run build`      | Build untuk production ke `./dist/`         |
| `npm run preview`    | Preview build lokal sebelum deploy          |
| `npm run astro check`| Check errors                                 |

## 🚀 Deployment

Website di-deploy otomatis ke GitHub Pages saat push ke branch `main` melalui GitHub Actions.

Untuk deploy manual:
1. Push ke branch `main`
2. GitHub Actions akan build dan deploy otomatis
3. Akses di: https://rifkymol.github.io

## 📝 Cara Menambah Konten

### Blog Post Baru:
1. Buat file di `src/content/blog/nama-post.md`
2. Tambah frontmatter:
```markdown
---
title: "Judul Post"
date: "2026-01-26"
excerpt: "Deskripsi singkat..."
---

Konten di sini...
```
3. Tambah entry ke `src/data/content.ts` di array `blogPosts`

### Proyek Baru:
Edit `src/data/content.ts`:
```typescript
{
    id: 'unique-id',
    title: 'Nama Proyek',
    description: 'Deskripsi...',
    thumbnail: 'projects/images/screenshot.png',
    tags: ['React', 'Node.js'],
    link: 'https://...',
    github: 'https://github.com/...'
}
```

### Buku Baru:
Edit `src/data/content.ts`:
```typescript
{
    id: 'book-id',
    title: 'Judul Buku',
    author: 'Nama Penulis',
    status: 'reading' | 'completed' | 'want',
    thumbnail: 'books/images/cover.jpg',
    rating: 4.5 // untuk completed
}
```

### Foto ke Galeri:
1. Tambah gambar ke `public/hobbies/images/`
2. Edit `src/data/content.ts` array `gallery`:
```typescript
{ src: 'hobbies/images/foto.jpg', caption: 'Keterangan', tags: ['Tag'] }
```
