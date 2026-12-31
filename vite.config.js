import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { meta, contact, ui } from './src/data/content.js'

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]))

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const deployedHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  const siteUrl = meta.siteUrl || env.VITE_SITE_URL || (deployedHost ? `https://${deployedHost}` : '')
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'portfolio-content-metadata',
        // Render real metadata into HTML at build/dev time, rather than relying
        // on social crawlers to execute React. Copy still lives in content.js.
        transformIndexHtml(html) {
          const tags = [
            { tag: 'meta', attrs: { name: 'description', content: meta.description } },
            { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
            { tag: 'meta', attrs: { property: 'og:title', content: meta.title } },
            { tag: 'meta', attrs: { property: 'og:description', content: meta.description } },
            { tag: 'meta', attrs: { name: 'twitter:card', content: siteUrl ? 'summary_large_image' : 'summary' } },
          ]
          if (siteUrl) {
            const canonical = new URL(siteUrl).href
            const image = new URL(meta.socialImage, canonical).href
            tags.push(
              { tag: 'link', attrs: { rel: 'canonical', href: canonical } },
              { tag: 'meta', attrs: { property: 'og:url', content: canonical } },
              { tag: 'meta', attrs: { property: 'og:image', content: image } },
              { tag: 'meta', attrs: { property: 'og:image:alt', content: meta.name } },
            )
          }
          return {
            html: html
              .replace('<!-- portfolio-title -->', `<title>${escapeHtml(meta.title)}</title>`)
              .replace('<!-- portfolio-noscript -->', `<noscript><div style="padding:3rem;font-family:system-ui;background:#0E0F12;color:#F2EFE9"><h1>${escapeHtml(meta.name)}</h1><p>${escapeHtml(ui.noScript)}</p><a style="color:#FF5B1F" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a></div></noscript>`),
            tags,
          }
        },
      },
    ],
  }
})
