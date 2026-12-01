import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ai7global',
    short_name: 'ai7global',
    description: 'AI-led compliance and fintech solutions built in Dubai.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#171717',
    icons: [{ src: '/ai7global-icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
