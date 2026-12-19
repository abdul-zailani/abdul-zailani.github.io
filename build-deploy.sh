#!/bin/bash
set -e

echo "🚀 Starting full build & deploy process locally..."

# 1. Install dependencies
echo "📦 Checking dependencies..."
if [ ! -d "node_modules" ]; then
  npm ci || npm install
fi
bundle check || bundle install

# 2. Run build pipeline
echo "🎨 Building Tailwind CSS..."
npm run build:css

echo "🖼️  Optimizing images..."
npm run optimize:images

echo "📝 Optimizing posts..."
npm run optimize:posts

echo "🌐 Generating SEO assets..."
npm run build:seo

echo "🏗️  Building Jekyll site into _site..."
bundle exec jekyll build --destination _site

echo "🔍 Generating search index..."
npm run build:search

echo "🗺️  Merging sitemap..."
npm run merge:sitemap

echo "🗜️  Minifying HTML..."
npm run minify:html

echo "✅ Build complete! Folder _site is ready."

# 3. Deploy to gh-pages branch
echo "🚀 Deploying _site to gh-pages branch on GitHub..."
REMOTE_URL=$(git config --get remote.origin.url || echo "git@github.com:abdul-zailani/abdul-zailani.github.io.git")
CURRENT_SHA=$(git rev-parse --short HEAD)

cd _site
touch .nojekyll
rm -rf .git
git init -b gh-pages
git config user.name "$(git config user.name || echo 'Abdul Aziz Zailani')"
git config user.email "$(git config user.email || echo 'abdul-zailani')"
git add -A
git commit -m "deploy: ${CURRENT_SHA} [skip ci]"
git push -f "$REMOTE_URL" gh-pages

cd ..
echo "🎉 Successfully deployed to GitHub Pages (gh-pages branch)!"
