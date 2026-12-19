---
name: deploy-github-pages
description: "When the user wants to deploy this website to GitHub Pages locally (after editing content, styling, or blog posts). Use when user says 'deploy', 'publish', 'update site', 'push to gh-pages', or requests deployment after making changes."
---

# Deploy GitHub Pages Locally

Deploy this Jekyll + Tailwind + Node.js website locally to GitHub Pages (`gh-pages` branch) without using GitHub Actions runners.

## Prerequisites

**Check build environment:**

```bash
# Check Node.js version
node --version  # Should be 18+ (currently using 20)

# Check Ruby version
ruby --version   # Should be 3.3+ (currently using 3.0.2)

# Check if dependencies are installed
npm ci 2>/dev/null || npm install
bundle check 2>/dev/null || bundle install
```

If Ruby 3.3+ is not installed:

```bash
sudo apt-get update && sudo apt-get install -y ruby-full ruby-jekyll bundler
```

---

## Quick Deploy

**Single command deployment:**

```bash
./build-deploy.sh
```

Or via npm script:

```bash
npm run deploy
```

---

## Build Pipeline Steps

When you run the deployment script, the following happens in order:

### 1. Check Dependencies
- Install npm packages if `node_modules/` doesn't exist (`npm ci` or `npm install`)
- Install Ruby gems using Bundler (`bundle install`)

### 2. Build Assets
- **Tailwind CSS**: Compile from `assets/css/input.css` → `assets/css/tailwind.min.css`
- **Images**: Optimize PNG/JPG → WebP format (13 images optimized, ~85% size reduction)
- **Posts**: Optimize blog post metadata and reading time
- **SEO**: Generate Open Graph images (1200x630 PNG) and LLMs.txt files

### 3. Build Jekyll Site
- Run `bundle exec jekyll build --destination _site`
- Generates all HTML pages in `_site/` directory
- Creates `_site/pagefind/` search index
- Updates `sitemap.xml` in `_site/`
- Minifies all HTML files

### 4. Deploy to GitHub Pages
- Initialize new git repo in `_site/` (if needed)
- Create `.nojekyll` file (prevents Jekyll processing on GitHub)
- Commit all files with message: `deploy: [commit-sha] [skip ci]`
- Force push to `origin gh-pages`

---

## Manual Build & Deploy

If you want to run steps manually (useful for debugging):

```bash
# Step 1: Build assets
npm run build:css
npm run optimize:images
npm run optimize:posts
npm run build:seo

# Step 2: Build Jekyll site
bundle exec jekyll build --destination _site

# Step 3: Generate search index & finalize
npm run build:search
npm run merge:sitemap
npm run minify:html

# Step 4: Deploy to gh-pages
git checkout -b gh-pages
git add -A
git commit -m "deploy: [skip ci]"
git push -f origin gh-pages
```

---

## Troubleshooting

### npm install fails with ENOTEMPTY
```bash
rm -rf node_modules/.brace-expansion*
npm install
```

### Jekyll build fails with permission denied
```bash
sudo chown -R $USER:$USER .jekyll-cache
bundle exec jekyll build --destination _site
```

### Ruby not found
```bash
sudo apt-get update && sudo apt-get install -y ruby-full ruby-jekyll bundler
```

### Git push to gh-pages fails
- Ensure SSH keys are configured: `ssh -T git@github.com`
- Verify remote URL: `git remote -v`
- Use HTTPS if SSH fails (add credentials to URL temporarily)

### Gemfile.lock version mismatch
```bash
# Edit Gemfile.lock: Change "BUNDLED WITH" from 4.0.8 to 2.3.5
bundle update jekyll
```

---

## Build Statistics (Typical Output)

After deployment, you should see:

- **13 images converted** to WebP (avg 82% size reduction)
- **149 HTML pages** generated
- **33 pages indexed** by Pagefind search
- **~1820 files** pushed to `gh-pages` branch
- **~293K insertions** (new/modified files)

---

## What Gets Deployed

Every file in `_site/` is deployed, including:
- All HTML pages (blog posts, projects, tools)
- Compiled CSS (`assets/css/tailwind.min.css`)
- Optimized images (WebP format)
- Open Graph images (`assets/images/og/*.png`)
- LLMs.txt files (`llms.txt`, `llms-full.txt`)
- Search index (`pagefind/` directory)
- Sitemap (`sitemap.xml`)
- Metadata files (favicon, feed.xml, robots.txt)

---

## Sources and assumptions

- Uses Node 20 and Ruby 3.3+ compatible gems (Jekyll 4.3.4)
- Assumes SSH keys are configured for GitHub authentication
- The script creates a **fresh** `gh-pages` commit, overwriting previous content
- All assets are rebuilt from source (no cached artifacts deployed)
