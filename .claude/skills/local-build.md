---
name: local-build
description: "When the user wants to build or rebuild this website locally (after editing HTML, CSS, blog posts, images, or configuration). Use when user says 'build', 'rebuild', 'test changes', or requests to compile assets."
---

# Local Build Pipeline

Build this Jekyll + Tailwind + Node.js website locally without deploying to GitHub Pages.

## Purpose

Use this skill when:
- You're editing blog posts in `_posts/`
- You changed CSS, JavaScript, or Tailwind configuration
- You updated images or added new assets
- You modified `_config.yml` or frontmatter
- You want to test changes locally before deploying

---

## Quick Build

**Fast rebuild (without optimization):**

```bash
# Build only, skip deploy
npm run build:css && npm run optimize:images && npm run optimize:posts && npm run build:seo
bundle exec jekyll build --destination _site
```

**Full rebuild with all steps:**

```bash
# Rebuild everything (slower)
npm run build:css && npm run optimize:images && npm run optimize:posts && npm run build:seo
bundle exec jekyll build --destination _site
npm run build:search && npm run merge:sitemap && npm run minify:html
```

---

## Individual Build Steps

### 1. Tailwind CSS Compilation

```bash
npm run build:css
```

Compiles `assets/css/input.css` → `assets/css/tailwind.min.css`

### 2. Image Optimization

```bash
npm run optimize:images
```

Optimizes PNG/JPG → WebP (13 images, ~85% reduction)

### 3. Post Optimization

```bash
npm run optimize:posts
```

Sanitizes content, updates reading time metadata

### 4. SEO Assets

```bash
npm run build:seo
```

Generates Open Graph images + LLMs.txt

### 5. Jekyll Build

```bash
bundle exec jekyll build --destination _site
```

Generates HTML pages, feed, sitemap

### 6. Search Index & Finalize

```bash
npm run build:search && npm run merge:sitemap && npm run minify:html
```

- Pagefind search index
- Merged sitemap.xml
- Minified HTML files

---

## View Built Site Locally

**Option 1: Jekyll Server (recommended)**

```bash
bundle exec jekyll serve --host 0.0.0.0
```

Open http://localhost:4000 to preview changes

**Option 2: Navigate to _site**

```bash
cd _site && python3 -m http.server 8000
```

Open http://localhost:8000

---

## What Gets Built

- **CSS**: Minified Tailwind CSS
- **Images**: WebP format (smaller size, faster load)
- **Blog Posts**: Updated with reading time, sanitized
- **SEO**: OG images, LLMs.txt for AI agents
- **HTML**: Generated Jekyll pages
- **Search**: Pagefind index for site search
- **Sitemap**: Updated XML sitemap
- **HTML Minification**: Compressed for performance

---

## Typical Build Times

- CSS compilation: < 1s
- Image optimization: ~3-5s
- Jekyll build: ~2-5s
- Search index: ~0.1s
- Full rebuild: ~10-15s

---

## Troubleshooting

### Tailwind warnings about browserslist
```bash
npx update-browserslist-db@latest
```

### Missing npm packages
```bash
export PATH="/home/aazizzailani/.local/node/bin:$PATH"
npm ci  # Clean install (wajib di git worktree baru)
```

### Jekyll build gagal: `cannot load such file -- sass (LoadError)` dari `/usr/lib/ruby/vendor_ruby`
Pada host Ubuntu dengan paket apt `ruby-colorator`, `/usr/lib/ruby/vendor_ruby/colorator.rb` menjalankan `$:.unshift File.dirname(__FILE__)` sehingga menggeser `vendor_ruby` ke urutan teratas `$LOAD_PATH` dan membayangi `jekyll-sass-converter-3.0.0` dengan versi `vendor_ruby` lama. Perbaiki dengan memasang `colorator` di ruang gem pengguna (jalankan `bundle exec` dengan `BypassSandbox: true` agar `~/.local/share/gem` terbaca):
```bash
gem install --user-install colorator -v 1.1.0 --no-document
```

### Jekyll configuration errors
- Check `_config.yml` frontmatter syntax
- Verify relative paths in `include/` and `layouts/`
- Check Ruby version compatibility (need 3.0+)

### Image optimization errors
- Ensure source images exist in proper directories
- Verify `sharp` library is installed (Node.js image library)

---

## Sources and assumptions

- Local host uses Node 22 (`~/.local/node/bin`) and Ruby 3.0.2 (CI uses Node 20 and Ruby 3.3+)
- Builds to `_site/` directory (not live GitHub Pages)
- All optimizations are destructive (overwrite existing files)
- For deployment to GitHub Pages, use the `deploy-github-pages` skill instead
