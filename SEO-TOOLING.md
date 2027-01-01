# SEO & Marketing Tooling Recommendations

## Overview
This document maps marketing and SEO tools and skills suitable for the SRE blog to actionable integration patterns in your existing static site architecture.

## Architecture
```
Static Site
├── Markdown Content
├── Frontmatter (title, date, tags, image, excerpt)
├── Static Assets (images, slides)
└── Build Pipeline (Tailwind → Pagefind → Sitemap → OG Images)
```

---

## Claude Skills (Agents)

### 1. `seo-agentic` - Universal SEO for Claude Code
**Purpose:** End-to-end SEO strategy and implementation

**Why it fits:**
- Handles technical SEO, E-E-A-T, schema markup, GEO/AEO optimization
- Agent-ready for Lighthouse Agentic Browsing, WebMCP, llms.txt
- Backlinks, local SEO, international SEO, and reporting integration
- Extensible with live SEO data connections

**Integration Pattern:**
```bash
# Install from skill catalog
/claude-mcp
```

**Use Cases:**
- Audit current content for E-E-A-T signals
- Generate comprehensive schema markup (JSON-LD)
- Create GEO-first content strategy for AI search
- Generate PDF/HTML/Excel SEO reports

---

### 2. `seo-content-brief` - Competitive Content Planning
**Purpose:** Research-driven content outlines

**Why it fits:**
- Competitive scoring for section word counts
- Keyword placement guidance
- Page-type templates for blog posts
- Both new-page and improve-existing-page workflows

**Integration Pattern:**
```bash
# Use when planning new posts
/seo-content-brief "supply chain security CI/CD best practices"
```

**Use Cases:**
- Plan posts with keyword density and structure
- Benchmark against competitor blogs
- Generate content briefs for guest writers

---

### 3. `seo-cluster` - Content Topic Organization
**Purpose:** Map topics to topical authority clusters

**Why it fits:**
- Organize blog posts into SEO clusters
- Define pillar pages and cluster content
- Improve internal linking strategy
- Enhance topical authority signals

**Integration Pattern:**
```bash
# Organize content into clusters
/seo-cluster
```

**Use Cases:**
- Group related posts by theme (e.g., "Kubernetes Security")
- Identify gaps in content coverage
- Strengthen topical authority for target keywords

---

### 4. `seo-backlinks` - Backlink Strategy & Outreach
**Purpose:** Build and manage backlinks

**Why it fits:**
- Outreach email templates
- Competitor backlink analysis
- Link prospecting workflow
- Outreach management

**Integration Pattern:**
```bash
# Build backlink strategy for key posts
/seo-backlinks
```

**Use Cases:**
- Identify link-building opportunities
- Generate outreach campaigns for featured articles
- Track backlink acquisition progress

---

## MCP Servers (Data Sources)

### 1. `seo-monster` - Integrated SEO Data
**Purpose:** Real-time SEO data through MCP server

**Why it fits:**
- Connects to Search Console, GA4, PageSpeed Insights, Cloudflare
- Real-time crawl data for agents
- Read-first workflow for accurate SEO decisions

**Integration Pattern:**
```bash
# Add MCP server to settings.json
{
  "mcpServers": {
    "seo-monster": {
      "command": "npx",
      "args": ["-y", "@avansaber/seo-monster"]
    }
  }
}
```

**Use Cases:**
- Access real-time keyword rankings
- Monitor backlinks in real-time
- Track core web vitals across pages
- Optimize based on actual user behavior data

---

### 2. `reverse-engineer-marketing` - Marketing Machine Analysis
**Purpose:** Reverse-engineer competitor marketing strategy

**Why it fits:**
- Analyzes paid ads, organic social, SEO, Reddit
- Cites evidence for every claim
- CLI, MCP server, and local web app integration

**Integration Pattern:**
```bash
# Install MCP server
npm install -g reverse-engineer-marketing-cli

# Or use as skill
/reverse-engineer-marketing
```

**Use Cases:**
- Analyze competitor SEO content strategy
- Identify successful outreach patterns
- Understand competitor's funnel design
- Find gaps in competitor coverage

---

### 3. `crawlseo` - Site Crawler & Audit Dashboard
**Purpose:** Comprehensive SEO site audit

**Why it fits:**
- Search Console and Bing integration
- Site crawler with audit reports
- Core Web Vitals monitoring
- Read-only MCP server for Claude Code

**Integration Pattern:**
```bash
# Start local instance
npx crawlseo --port 3000
```

**Use Cases:**
- Automated site audits with crawler
- Monitor core web vitals
- Generate audit reports
- Track SEO issues over time

---

## CLI Tools & Audit Engines

### 1. `geo-optimizer-skill` - AI Answer Engine Optimization
**Purpose:** Audit and optimize for AI search engines

**Why it fits:**
- Open-source GEO engine from GeoReady
- Comprehensive AI readiness audit
- Citability scoring
- CLI, Python, and MCP integration

**Integration Pattern:**
```bash
# Install as skill
/claude-mcp
# Select: geo-optimizer-skill
```

**Use Cases:**
- Audit site readiness for AI crawlers (Perplexity, ChatGPT, Claude)
- Check structured data for AI visibility
- Improve citability and brand authority
- Generate GEO-specific reports

---

### 2. `siteone-crawler` - Cross-Platform Crawler
**Purpose:** Multi-criteria site analysis

**Why it fits:**
- SEO, security, accessibility, and performance
- Cross-platform (Windows, macOS, Linux)
- CLI tool for automation
- Great for periodic audits

**Integration Pattern:**
```bash
# Install globally
npm install -g siteone-crawler

# Run audit
siteone-crawler https://abdul-zailani.github.io
```

**Use Cases:**
- Periodic comprehensive audits
- Accessibility testing
- Security vulnerability scanning
- Cross-platform validation

---

### 3. `squirrelscan` - QA Tool for Coding Agents
**Purpose:** Automated rule-based auditing

**Why it fits:**
- 350+ audit rules across categories
- SEO, performance, security, accessibility, agent experience
- Agent-native workflow
- Evidence-based findings

**Integration Pattern:**
```bash
# Install
npm install -g squirrelscan

# Run audit
squirrelscan -u https://abdul-zailani.github.io
```

**Use Cases:**
- Automated rule checks
- SEO compliance verification
- Performance regression detection
- Accessibility validation

---

### 4. `viasite/site-audit-seo` - Web Service Audit
**Purpose:** Server-side SEO auditing with browser rendering

**Why it fits:**
- Crawls entire site
- Runs Lighthouse on all pages
- Browser-based rendering for JS analysis
- Public web reports + CLI output

**Integration Pattern:**
```bash
# Run as web service
docker run -p 8080:8080 viasite/site-audit-seo:latest
```

**Use Cases:**
- Full site Lighthouse audits
- JavaScript rendering analysis
- Visual report generation
- Integration with CI/CD

---

## Performance & Lighthouse Tools

### 1. `unlighthouse` - Site-Wide Lighthouse
**Purpose:** Run Lighthouse on entire site

**Why it fits:**
- 5000+ stars on GitHub
- Local web dashboard
- Full site coverage
- CI-ready

**Integration Pattern:**
```bash
# Install
npm install -g unlighthouse

# Run
npx unlighthouse --site https://abdul-zailani.github.io
```

**Use Cases:**
- Full site Lighthouse scores
- Track performance regression
- Identify pages needing optimization
- Generate visual reports

---

### 2. `lighthouse-ci` - CI-Integrated Performance
**Purpose:** Automated performance testing in CI

**Why it fits:**
- 7193+ stars
- Run Lighthouse on every commit
- Prevent performance regressions
- Integration with GitHub Actions

**Integration Pattern:**
```yaml
# Add to .github/workflows/lighthouse.yml
- name: Run Lighthouse CI
  uses: treosh/lighthouse-ci-action@v10
  with:
    urls: |
      https://abdul-zailani.github.io/
      https://abdul-zailani.github.io/posts/*
```

**Use Cases:**
- CI performance testing
- Prevent regressions
- Track performance over time
- Alert on score drops

---

### 3. `lighthousebot` - GitHub Action Lighthouse Runner
**Purpose:** Run Lighthouse in GitHub Actions

**Why it fits:**
- Docker-based web service
- Pass/Fail pull requests
- Easy integration
- Run as GitHub Action

**Integration Pattern:**
```yaml
# .github/workflows/lighthouse.yml
- name: Lighthouse CI
  uses: GoogleChromeLabs/lighthousebot@v4
  with:
    uploadArtifacts: true
    temporaryPublicStorage: true
    paths: |
      https://abdul-zailani.github.io/
```

**Use Cases:**
- Pull request performance checks
- Automated quality gates
- GitHub integration
- Public Lighthouse reports

---

## LLM/AI Search Tools

### 1. `llmstxt-generator` - llms.txt Production
**Purpose:** Generate llms.txt for AI indexing

**Why it fits:**
- 539+ stars
- Generate llms.txt and llms-full.txt for any website
- Firecrawl-based extraction
- Already building llms.txt in your pipeline

**Integration Pattern:**
```bash
# Install
npm install -g llmstxt-generator

# Run
llmstxt-generator https://abdul-zailani.github.io
```

**Use Cases:**
- AI crawler indexing optimization
- Claude/Perplexity/Grok visibility
- llms.txt production generation
- Compliance with AI indexing standards

---

### 2. `searchstack-aeo` - AEO/GEO Tech Stack
**Purpose:** Monitor visibility across AI search engines

**Why it fits:**
- 115+ stars
- CLI with 22 commands
- Monitor Google, AI Overviews, ChatGPT, Perplexity, Claude, Grok
- llms.txt generator included
- Cron-ready monitoring

**Integration Pattern:**
```bash
# Install
npm install -g searchstack-aeo

# Monitor visibility
searchstack-aeo monitor --urls https://abdul-zailani.github.io
```

**Use Cases:**
- AI search engine visibility monitoring
- Keyword rankings across AI engines
- llms.txt generation
- Automated AEO reports

---

### 3. `caldrin-search-oss` - AI-Visibility Platform
**Purpose:** SEO and AI-visibility platform

**Why it fits:**
- Self-hosted on Cloudflare
- MCP server integration
- AI search optimization
- Google and AI crawler monitoring

**Integration Pattern:**
```bash
# Docker setup
docker run -p 3000:3000 caldrin-search
```

**Use Cases:**
- Self-hosted AI visibility platform
- Keyword research for AI search
- Competitor analysis for AI engines
- Real-time AI search optimization

---

## Schema & Structured Data

### Current State
Your site already has:
- `rehype-slug` for semantic headings
- `remark`/`rehype` unified pipeline
- Static site structure
- OG image generation

### Recommendations
1. **Add Schema Generator Skill:**
   ```bash
   /seo-schema
   ```

2. **Implement JSON-LD for:**
   - Article schema (for blog posts)
   - Organization schema (for brand)
   - BreadcrumbList schema (navigation)
   - WebSite schema (search engines)
   - FAQPage schema (for Q&A content)

3. **Auto-generate schema in build:**
   - Extract frontmatter data
   - Inject JSON-LD blocks
   - Validate with Schema Validator

---

## Content Strategy Tools

### 1. `content-strategy` - Content Planning
**Purpose:** Strategic content roadmap

**Why it fits:**
- Competitive content analysis
- Gap identification
- Topic prioritization
- Content calendar creation

**Integration Pattern:**
```bash
# Plan content strategy
/content-strategy
```

**Use Cases:**
- Identify content gaps
- Plan pillar post themes
- Prioritize topics based on SEO opportunity
- Create editorial calendar

---

### 2. `competitor-profiling` - Competitive Analysis
**Purpose:** Deep competitor research

**Why it fits:**
- Backlink analysis
- Content strategy analysis
- SEO tactic analysis
- SEO funnel analysis

**Integration Pattern:**
```bash
# Analyze competitor
/competitor-profiling "techblog.com"
```

**Use Cases:**
- Analyze competitor content strategy
- Identify competitor backlinks
- Find content gaps
- Benchmark SEO performance

---

## Workflow Integration

### Build Pipeline Enhancement
```json
// package.json
{
  "scripts": {
    "build:seo": "npm run generate:og && npm run generate:llms && npm run generate:schema",
    "audit:seo": "npx unlighthouse --site https://abdul-zailani.github.io",
    "audit:geo": "npx geo-optimizer-skill",
    "audit:performance": "npm run audit:seo && npx lighthouse https://abdul-zailani.github.io --view"
  }
}
```

### CI/CD Integration
```yaml
# .github/workflows/seo-audit.yml
name: SEO Audit
on:
  pull_request:
  schedule:
    - cron: '0 0 * * 0' # Weekly

jobs:
  seo-audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Run Lighthouse CI
        uses: treosh/lighthouse-ci-action@v10
        with:
          urls: |
            https://abdul-zailani.github.io/
            https://abdul-zailani.github.io/posts/*

      - name: Run Geo Optimizer
        run: npx geo-optimizer-skill

      - name: Upload Reports
        uses: actions/upload-artifact@v4
        with:
          name: seo-reports
          path: .lighthouseci/
```

---

## Priority Recommendations

### Immediate (Week 1-2)
1. **Add `seo-agentic` skill** - Comprehensive SEO strategy
2. **Integrate `llmstxt-generator`** - AI search optimization
3. **Implement JSON-LD schema** - Enhanced search appearance
4. **Set up `unlighthouse`** - Full site Lighthouse monitoring

### Short-term (Week 3-4)
1. **Add `seo-content-brief` skill** - Content planning
2. **Integrate `seo-monster` MCP** - Real-time SEO data
3. **Implement `seo-cluster` skill** - Content organization
4. **Set up Lighthouse CI** - CI performance testing

### Medium-term (Month 2-3)
1. **Add `seo-backlinks` skill** - Link building strategy
2. **Integrate `reverse-engineer-marketing` MCP** - Competitive analysis
3. **Add `geo-optimizer-skill`** - AI search optimization
4. **Implement `seo-schema` skill** - Structured data automation

### Long-term (Month 4+)
1. **Integrate `caldrin-search-oss`** - AI-visibility platform
2. **Add `content-strategy` skill** - Strategic planning
3. **Implement `competitor-profiling`** - Competitive analysis
4. **Set up `siteone-crawler`** - Periodic audits

---

## Metrics & Success Indicators

### Track These KPIs:
1. **Lighthouse Scores:**
   - Performance: 90+
   - Accessibility: 95+
   - Best Practices: 90+
   - SEO: 95+

2. **Core Web Vitals:**
   - LCP: < 2.5s
   - FID: < 100ms
   - CLS: < 0.1

3. **Search Visibility:**
   - Organic traffic growth: 20%+
   - Keyword rankings: Top 10 for target terms
   - Backlink growth: 10+/month

4. **AI Search Visibility:**
   - llms.txt generation: Successful
   - AI crawler indexing: Verified
   - Citability score: 70%+

---

## Implementation Checklist

### Setup Phase
- [ ] Install `seo-agentic` skill
- [ ] Install `seo-content-brief` skill
- [ ] Install `seo-cluster` skill
- [ ] Add `llmstxt-generator` to build pipeline
- [ ] Implement JSON-LD schema generation

### Integration Phase
- [ ] Set up `unlighthouse` for monitoring
- [ ] Integrate Lighthouse CI into GitHub Actions
- [ ] Add `seo-monster` MCP server
- [ ] Implement Schema Validator

### Content Phase
- [ ] Audit existing content with `seo-agentic`
- [ ] Generate content briefs for planned posts
- [ ] Organize content into topical clusters
- [ ] Implement backlink strategy

### Optimization Phase
- [ ] Generate llms.txt for all posts
- [ ] Audit for AI search engine readiness
- [ ] Optimize based on audit findings
- [ ] Implement recommendations

### Monitoring Phase
- [ ] Set up automated Lighthouse reporting
- [ ] Monitor AI search visibility
- [ ] Track SEO metrics in GA4
- [ ] Review and refine strategy

---

## Documentation & Resources

### Built-in Skills (Available in Claude Code)
- `seo-agentic` - Universal SEO implementation
- `seo-content-brief` - Content planning
- `seo-cluster` - Topic organization
- `seo-backlinks` - Link building
- `seo-audit` - Technical SEO auditing
- `seo-technical` - Technical SEO checks
- `seo-images` - Image optimization
- `seo-local` - Local SEO optimization

### External Resources
- [Unlighthouse Documentation](https://unlighthouse.dev/)
- [Lighthouse CI Documentation](https://github.com/GoogleChrome/lighthouse-ci)
- [Schema.org Documentation](https://schema.org/)
- [llms.txt Generator](https://github.com/firecrawl/llmstxt-generator)

---

## Next Steps

1. **Choose top 3 skills** to implement first
2. **Set up monitoring** with Lighthouse CI
3. **Audit current site** with `seo-agentic`
4. **Generate content briefs** for next 10 posts
5. **Implement schema markup** for existing content
6. **Set up llms.txt generation** in build pipeline
7. **Begin link building** with `seo-backlinks`

---

**Last Updated:** 2026-12-18
**Project:** Abdul Zailani GitHub IO
**Focus:** SRE Blog SEO & Marketing Optimization
