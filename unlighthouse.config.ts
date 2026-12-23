import { defineConfig } from 'unlighthouse'

export default defineConfig({
  site: '_site',
  scanner: {
    device: 'desktop',
    samples: 1,
    exclude: [
      '/assets/**',
      '/tag/**'
    ]
  },
  ci: {
    budget: {
      performance: 85,
      accessibility: 90,
      'best-practices': 90,
      seo: 90
    }
  }
})
