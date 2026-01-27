# Panduan Migrasi ke Astro

Dokumen ini menjelaskan langkah-langkah yang diperlukan untuk memigrasikan website personal dari HTML/CSS/JS murni ke framework Astro.

---

## Apa itu Astro?

Astro adalah framework web modern yang menghasilkan website statis yang cepat. Keunggulannya:
- **Zero JavaScript by default** - Hanya mengirim JS yang dibutuhkan
- **Component-based** - Bisa pakai komponen dari React, Vue, Svelte, dll
- **File-based routing** - Folder `pages/` otomatis jadi routes
- **Markdown support** - Blog posts dalam `.md` langsung jadi halaman
- **Fast build times** - Proses build sangat cepat

---

## Prasyarat

Sebelum memulai, pastikan sudah terinstall:

1. **Node.js** (versi 18 atau lebih baru)
   ```bash
   node --version
   ```

2. **npm** atau **pnpm** (package manager)
   ```bash
   npm --version
   ```

---

## Step 1: Buat Project Astro Baru

```bash
# Buat project baru
npm create astro@latest personal-website-astro

# Pilih opsi:
# - Template: Empty
# - Install dependencies: Yes
# - TypeScript: Optional (pilih sesuai preferensi)
# - Git: Yes
```

Struktur folder Astro:
```
personal-website-astro/
├── public/           # File statis (gambar, fonts)
├── src/
│   ├── components/   # Komponen reusable
│   ├── layouts/      # Layout templates
│   ├── pages/        # Halaman (auto-routing)
│   └── styles/       # CSS files
├── astro.config.mjs  # Konfigurasi Astro
└── package.json
```

---

## Step 2: Pindahkan Assets

### 2.1 Gambar
Pindahkan semua folder gambar ke `public/`:
```
public/
├── blog/images/
├── projects/images/
├── books/images/
└── hobbies/images/
```

### 2.2 Favicon & Static Files
Pindahkan file statis lainnya ke `public/`

---

## Step 3: Buat Layout Utama

Buat file `src/layouts/MainLayout.astro`:

```astro
---
// Frontmatter (seperti JavaScript)
const { title = "Rifky Maulana" } = Astro.props;
---

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Quicksand&display=swap" rel="stylesheet">
</head>
<body>
    <slot /> <!-- Konten halaman akan masuk di sini -->
</body>
</html>

<style is:global>
    /* Pindahkan CSS dari style.css ke sini */
    /* atau import: @import '../styles/global.css'; */
</style>
```

---

## Step 4: Konversi Komponen

### 4.1 Header Component
Buat `src/components/Header.astro`:

```astro
---
// Props jika diperlukan
---

<header class="hero">
    <h1 class="name">Rifky Maulana</h1>
    <p class="tagline">
        <span class="role">Writer</span> & 
        <span class="role">Dreamer</span>
    </p>
</header>

<style>
    /* CSS khusus untuk header */
</style>
```

### 4.2 Tab Navigation Component
Buat `src/components/TabNavigation.astro`:

```astro
---
const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'blog', label: 'Blog' },
    { id: 'projects', label: 'Projects' },
    { id: 'books', label: 'Books' },
    { id: 'photography', label: 'Photography' },
];
const { activeTab = 'home' } = Astro.props;
---

<nav class="tab-navigation">
    {tabs.map(tab => (
        <a 
            href={tab.id === 'home' ? '/' : `/${tab.id}`}
            class:list={['tab-btn', { active: activeTab === tab.id }]}
        >
            {tab.label}
        </a>
    ))}
</nav>
```

### 4.3 Card Component
Buat `src/components/Card.astro`:

```astro
---
const { title, description, image, link, date } = Astro.props;
---

<article class="card">
    {image && <img src={image} alt={title} class="card-image" />}
    <div class="card-content">
        <h3 class="card-title">{title}</h3>
        {date && <span class="card-date">{date}</span>}
        <p class="card-description">{description}</p>
        {link && <a href={link} class="card-link">Read more →</a>}
    </div>
</article>

<style>
    /* CSS untuk card */
</style>
```

---

## Step 5: Buat Halaman

### 5.1 Homepage
Buat `src/pages/index.astro`:

```astro
---
import MainLayout from '../layouts/MainLayout.astro';
import Header from '../components/Header.astro';
import TabNavigation from '../components/TabNavigation.astro';
import Card from '../components/Card.astro';

// Import data dari config files
import { blogPosts } from '../data/blog';
import { projects } from '../data/projects';
---

<MainLayout title="Rifky Maulana - Home">
    <Header />
    <TabNavigation activeTab="home" />
    
    <main class="container">
        <section class="recent-content">
            <h2>Recent Blog Posts</h2>
            <div class="cards-grid">
                {blogPosts.slice(0, 3).map(post => (
                    <Card 
                        title={post.title}
                        description={post.excerpt}
                        date={post.date}
                        link={`/blog/${post.slug}`}
                    />
                ))}
            </div>
        </section>
        
        <!-- Recent projects, books, photos... -->
    </main>
</MainLayout>
```

### 5.2 Blog Page
Buat `src/pages/blog/index.astro`:

```astro
---
import MainLayout from '../../layouts/MainLayout.astro';
import TabNavigation from '../../components/TabNavigation.astro';
import Card from '../../components/Card.astro';

// Ambil semua blog posts dari folder content
const posts = await Astro.glob('../../content/blog/*.md');
---

<MainLayout title="Blog - Rifky Maulana">
    <TabNavigation activeTab="blog" />
    
    <main class="container">
        <h1>Blog</h1>
        <div class="cards-grid">
            {posts.map(post => (
                <Card 
                    title={post.frontmatter.title}
                    description={post.frontmatter.excerpt}
                    date={post.frontmatter.date}
                    link={`/blog/${post.frontmatter.slug}`}
                />
            ))}
        </div>
    </main>
</MainLayout>
```

### 5.3 Individual Blog Post
Buat `src/pages/blog/[slug].astro`:

```astro
---
import MainLayout from '../../layouts/MainLayout.astro';

export async function getStaticPaths() {
    const posts = await Astro.glob('../../content/blog/*.md');
    return posts.map(post => ({
        params: { slug: post.frontmatter.slug },
        props: { post }
    }));
}

const { post } = Astro.props;
const { Content } = post;
---

<MainLayout title={post.frontmatter.title}>
    <article class="blog-post">
        <h1>{post.frontmatter.title}</h1>
        <time>{post.frontmatter.date}</time>
        <Content />
    </article>
</MainLayout>
```

---

## Step 6: Migrasi Data/Config Files

### 6.1 Pindahkan Config ke Data Files
Buat `src/data/` folder dan konversi config files:

**src/data/blog.js:**
```javascript
export const blogPosts = [
    {
        slug: 'first-post',
        title: 'My First Post',
        excerpt: 'This is my first blog post...',
        date: '2024-01-15',
        file: 'first-post.md'
    },
    // ... posts lainnya
];
```

### 6.2 Pindahkan Markdown Files
Pindahkan file `.md` ke `src/content/blog/`:
```
src/content/blog/
├── first-post.md
└── learning-python.md
```

Tambahkan frontmatter ke setiap file markdown:
```markdown
---
title: "My First Post"
date: "2024-01-15"
slug: "first-post"
excerpt: "This is my first blog post..."
---

Konten artikel di sini...
```

---

## Step 7: Migrasi CSS

### Opsi A: Global CSS
Buat `src/styles/global.css` dan import di layout:

```astro
---
// MainLayout.astro
import '../styles/global.css';
---
```

### Opsi B: Scoped CSS per Component
Setiap komponen Astro bisa punya CSS sendiri yang scoped:

```astro
<style>
    /* CSS ini hanya berlaku untuk komponen ini */
    .card {
        background: white;
    }
</style>
```

### Opsi C: CSS Modules atau Tailwind
Astro mendukung Tailwind CSS:
```bash
npx astro add tailwind
```

---

## Step 8: Migrasi JavaScript

### 8.1 Client-side Interactivity
Untuk interaksi seperti lightbox, gunakan `client:` directive:

```astro
---
import Lightbox from '../components/Lightbox.jsx'; // React component
---

<Lightbox client:load images={photos} />
```

Directive options:
- `client:load` - Load segera
- `client:idle` - Load saat browser idle
- `client:visible` - Load saat element visible

### 8.2 Atau Pakai Vanilla JS
```astro
<script>
    // JavaScript yang berjalan di client
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            // lightbox logic
        });
    });
</script>
```

---

## Step 9: Photography Gallery

Untuk gallery dengan lightbox, buat komponen khusus:

**src/components/PhotoGallery.astro:**
```astro
---
const { photos } = Astro.props;
---

<div class="gallery-masonry">
    {photos.map((photo, index) => (
        <div class="gallery-item" data-index={index}>
            <img src={photo.src} alt={photo.caption} loading="lazy" />
        </div>
    ))}
</div>

<!-- Lightbox Modal -->
<div id="lightbox" class="lightbox hidden">
    <button class="lightbox-close">&times;</button>
    <button class="lightbox-prev">&#10094;</button>
    <img id="lightbox-img" src="" alt="" />
    <button class="lightbox-next">&#10095;</button>
    <p id="lightbox-caption"></p>
</div>

<script define:vars={{ photos }}>
    // Lightbox JavaScript
    const lightbox = document.getElementById('lightbox');
    let currentIndex = 0;
    
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            currentIndex = parseInt(item.dataset.index);
            openLightbox();
        });
    });
    
    function openLightbox() {
        const photo = photos[currentIndex];
        document.getElementById('lightbox-img').src = photo.src;
        document.getElementById('lightbox-caption').textContent = photo.caption;
        lightbox.classList.remove('hidden');
    }
    
    // ... navigasi dan close logic
</script>
```

---

## Step 10: Build & Deploy

### 10.1 Local Development
```bash
npm run dev
# Website berjalan di http://localhost:4321
```

### 10.2 Build untuk Production
```bash
npm run build
# Output di folder dist/
```

### 10.3 Preview Build
```bash
npm run preview
```

### 10.4 Deploy ke GitHub Pages

1. Install adapter:
```bash
npx astro add @astrojs/sitemap
```

2. Update `astro.config.mjs`:
```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
    site: 'https://rifkymol.github.io',
    base: '/', // atau '/repo-name' jika bukan user site
});
```

3. Buat GitHub Action `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

---

## Checklist Migrasi

### Persiapan
- [ ] Install Node.js versi 18+
- [ ] Buat project Astro baru
- [ ] Pahami struktur folder Astro

### Migrasi Konten
- [ ] Pindahkan gambar ke `public/`
- [ ] Konversi blog posts ke markdown dengan frontmatter
- [ ] Migrasi data config files

### Migrasi Komponen
- [ ] Buat MainLayout
- [ ] Buat Header component
- [ ] Buat TabNavigation component
- [ ] Buat Card component
- [ ] Buat PhotoGallery component dengan lightbox

### Migrasi Halaman
- [ ] Buat homepage (`/`)
- [ ] Buat blog index (`/blog`)
- [ ] Buat dynamic blog posts (`/blog/[slug]`)
- [ ] Buat projects page (`/projects`)
- [ ] Buat books page (`/books`)
- [ ] Buat photography page (`/photography`)

### Styling
- [ ] Migrasi CSS ke global styles atau scoped styles
- [ ] Test responsive design
- [ ] Test dark mode (jika ada)

### Testing & Deploy
- [ ] Test semua halaman di local
- [ ] Test semua links
- [ ] Test lightbox gallery
- [ ] Build untuk production
- [ ] Deploy ke GitHub Pages

---

## Keuntungan Setelah Migrasi

1. **Performa lebih baik** - Static HTML, minimal JavaScript
2. **Developer Experience** - Hot reload, component-based
3. **Markdown native** - Blog posts lebih mudah ditulis
4. **SEO friendly** - HTML statis, mudah di-crawl
5. **Type safety** - Optional TypeScript support
6. **Scalable** - Mudah tambah halaman dan fitur baru

---

## Resources

- [Astro Documentation](https://docs.astro.build/)
- [Astro Blog Tutorial](https://docs.astro.build/en/tutorial/0-introduction/)
- [Astro Themes](https://astro.build/themes/)
- [Astro Integrations](https://astro.build/integrations/)

---

*Dokumen ini dibuat: Januari 2026*
*Terakhir diupdate: -* 

