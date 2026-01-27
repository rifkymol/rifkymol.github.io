# How This Website Works

A simple guide to understanding and managing this personal website.

## Overview

This is a static website (no backend/database needed) that uses:
- **HTML** - Structure
- **CSS** - Styling
- **JavaScript** - Interactivity
- **Config Files** - Content management

## Folder Structure

```
personal-website/
├── index.html          # Main HTML file
├── style.css           # All styling
├── script.js           # All JavaScript logic
├── blog/
│   ├── blog-config.js  # Blog posts configuration
│   ├── *.md            # Blog post content (Markdown)
│   └── images/         # Blog images
├── projects/
│   ├── projects-config.js  # Projects configuration
│   └── images/             # Project screenshots
├── books/
│   ├── books-config.js     # Reading list configuration
│   └── images/             # Book covers
├── hobbies/
│   ├── hobbies-config.js   # Photography gallery configuration
│   └── images/             # Photography images
└── docs/                   # Documentation
```

## How to Add Content

### Adding a Blog Post

1. Create a new `.md` file in `blog/` folder (e.g., `my-new-post.md`)
2. Write your content in Markdown format
3. Add the post to `blog/blog-config.js`:

```javascript
{
    id: "my-new-post",
    title: "My New Post Title",
    date: "2026-01-15",
    excerpt: "A short description...",
    thumbnail: "blog/images/my-image.jpg",  // or use gradient
    file: "blog/my-new-post.md"
}
```

### Adding a Project

Edit `projects/projects-config.js`:

```javascript
{
    id: 'project-name',
    title: 'Project Title',
    description: 'What this project does...',
    thumbnail: 'projects/images/screenshot.jpg',  // or gradient
    tags: ['React', 'Node.js'],
    link: 'https://project-url.com',      // optional
    github: 'https://github.com/...'      // optional
}
```

### Adding a Book

Edit `books/books-config.js`:

```javascript
{
    id: 'book-name',
    title: 'Book Title',
    author: 'Author Name',
    status: 'reading',  // or 'completed' or 'want'
    thumbnail: 'books/images/cover.jpg',  // or gradient
    note: 'Your thoughts...',             // optional
    rating: 5                             // optional, 1-5
}
```

### Adding Photos to Gallery

1. Add images to `hobbies/images/` folder
2. Edit `hobbies/hobbies-config.js`, find the photography gallery array:

```javascript
gallery: [
    { 
        src: 'hobbies/images/photo-name.jpg',
        caption: 'Optional caption',     // optional
        tags: ['Street', 'Night']        // optional
    },
    { src: 'hobbies/images/another-photo.jpg' }  // minimal
]
```

## Thumbnails

You can use either:
- **Image path**: `'folder/images/filename.jpg'`
- **CSS gradient**: `'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'`

## Navigation

The website uses a tab-based navigation:
- **Home** - Overview with recent content previews
- **Projects** - All projects
- **Blog** - All blog posts with Markdown rendering
- **Reading** - Book list with filters
- **Photography** - Photo gallery with lightbox
- **About** - Contact info and social links

## Running Locally

```bash
# Using Python
python -m http.server 8000

# Then open http://localhost:8000 in browser
```

## Deploying

This is a static site, so you can host it on:
- GitHub Pages (free)
- Netlify (free)
- Vercel (free)
- Any web hosting

Just upload all files and it works!

## Key Features

1. **Tab Navigation** - Single page app feel without reload
2. **URL Hash** - Direct links work (e.g., `site.com/#blog`)
3. **Responsive** - Works on mobile/tablet/desktop
4. **Lightbox** - Click photos for full view with keyboard navigation
5. **Markdown** - Blog posts support full Markdown formatting
6. **Filters** - Reading list can be filtered by status
