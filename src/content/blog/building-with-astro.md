---
title: Building Personal Website with Astro
date: 2026-01-26
excerpt: Journey of migrating my personal website from HTML/CSS/JS to Astro framework, including challenges and learnings.
---

# Building Personal Website with Astro

This is my third blog post about my journey in web development. After learning Python and exploring various technologies, I decided to rebuild my personal website using Astro.

## Why Astro?

Astro is a modern web framework that focuses on performance and developer experience. Here are some reasons why I chose it:

- **Performance First** - Only ships JavaScript for interactive components
- **Framework Agnostic** - Use React, Vue, Svelte, or vanilla JavaScript
- **Content Focused** - Excellent for content-heavy sites like blogs
- **Modern Tooling** - Built on Vite with great developer experience

## Migration Process

The migration from plain HTML/CSS/JS to Astro involved several steps:

### 1. Project Setup
- Installed Astro with the blog template
- Set up the project structure
- Configured TypeScript and content collections

### 2. Component Migration
- Converted existing HTML components to Astro components
- Set up the layout system
- Implemented responsive navigation

### 3. Content Management
- Set up content collections for blog posts
- Migrated existing blog content
- Implemented dynamic routing

## Challenges Faced

### Learning Curve
Astro has a different mental model compared to traditional frameworks. The component-based approach with islands architecture took some time to understand.

### Content Collections
Setting up proper schemas and understanding how content collections work was initially confusing but became clearer with practice.

## Benefits Achieved

### Performance
The site now loads much faster, especially on slower connections. Astro's approach of shipping zero JavaScript by default is fantastic.

### Developer Experience
Hot reloading, TypeScript support, and the component system make development much more enjoyable.

### Maintainability
The code is now more organized and easier to maintain. Adding new features and content is straightforward.

## Future Plans

I'm excited to continue building with Astro. Some features I plan to add:

- Admin dashboard for content management
- Dark mode toggle
- Search functionality
- RSS feed
- Social media integration

Astro has proven to be an excellent choice for my personal website. The performance benefits and developer experience make it worth the initial learning curve.