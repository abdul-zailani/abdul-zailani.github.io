# Local Build & Deploy Guide

Deploy this Jekyll + Tailwind + Node.js website locally without any cloud runners.

## 🚀 Quick Start

```bash
# Make script executable (only once)
chmod +x build-deploy.sh

# Build & deploy in one command
./build-deploy.sh
```

## 📋 Manual Build Steps

If you prefer to run steps manually:

```bash
# 1. Install dependencies
npm install
bundle install

# 2. Build all assets
npm run build:css        # Tailwind CSS
npm run optimize:images  # Optimize images to WebP
npm run optimize:posts   # Optimize posts & sync reading time
npm run build:seo        # Generate OG images & LLMs.txt

# 3. Build Jekyll site
bundle exec jekyll build --destination _site

# 4. Generate search index & finalize
npm run build:search     # Pagefind search index
npm run merge:sitemap    # Merge XML sitemap
npm run minify:html      # Minify HTML output

# 5. Deploy to GitHub Pages (gh-pages branch)
git checkout -b gh-pages
git add -A
git commit -m "deploy: [skip ci]"
git push origin gh-pages
```

## 🔧 Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run build:css` | Build Tailwind CSS from input.css |
| `npm run optimize:images` | Optimize images to WebP format |
| `npm run optimize:posts` | Optimize posts & sync reading time |
| `npm run build:seo` | Generate Open Graph images & LLMs.txt |
| `npm run build:site` | Run all build steps (CSS → SEO → Jekyll) |
| `npm run build:search` | Generate Pagefind search index |
| `npm run merge:sitemap` | Merge sitemap files |
| `npm run minify:html` | Minify HTML in _site directory |

## 📦 Output Directory

The final site is built into `./_site`:
- `.nojekyll` file for GitHub Pages (skip Jekyll processing)
- All optimized HTML, CSS, and assets
- Search index in `_site/index/pagefind/`

## 🔐 Git Credentials

The script uses your existing Git credentials from `~/.ssh/id_rsa` or `~/.git-credentials`. Make sure you have SSH access configured:

```bash
# Test SSH connection to GitHub
ssh -T git@github.com
```

## ⚡ Speed Tips

- **Use caching**: After first build, `npm install` and `bundle install` are fast
- **Parallelize**: You can run some npm commands in parallel if needed
- **Skip certain steps**: For small changes, you might skip `optimize:images` or `minify:html`

## 🛠️ Troubleshooting

### Git push fails
- Ensure SSH keys are added to GitHub: `ssh-add -l`
- Test connectivity: `ssh -T git@github.com`
- Use HTTPS if SSH fails:
  ```bash
  git config --global url."https://github.com/".insteadOf git@github.com:
  ```

### Jekyll build fails
- Ensure Ruby 3.3+ is installed
- Check `_config.yml` for valid frontmatter
- Verify required plugins in Gemfile

### npm install fails
- Try clearing cache: `npm cache clean --force`
- Update npm: `npm install -g npm@latest`

### Image optimization fails
- Ensure input images exist in proper directories
- Check that Sharp (Node.js image library) is installed correctly

## 🔄 Workflow Example

```bash
# Make changes to content
vim index.md

# Rebuild & redeploy
./build-deploy.sh

# Site is live at https://abdul-zailani.github.io
```

## 📊 What Gets Deployed

Every time you run `./build-deploy.sh`:

✅ Tailwind CSS (minified)  
✅ Optimized images (WebP format)  
✅ Optimized blog posts (reading time, sanitized content)  
✅ Open Graph images (for social sharing)  
✅ LLMs.txt (for AI agents)  
✅ Jekyll-built HTML pages  
✅ Pagefind search index  
✅ Merged XML sitemap  
✅ Minified HTML  

## 🎯 Benefits of Local Build

- 🟢 **100% Free** (no runner minutes used)
- 🟢 **Full Control** (debugging locally)
- 🟢 **Fast Feedback** (build on your hardware)
- 🟢 **No Dependencies** (no GitHub Actions runners)
- 🟢 **Offline Capability** (can build without internet)

---

**Need help?** Check individual script files in `scripts/` or open an issue.
