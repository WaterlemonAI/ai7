import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AI7',
    short_name: 'AI7',
    description: 'AI-led compliance and fintech solutions built in Dubai.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#294f8f',
    icons: [{ src: '/ai7global-icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
