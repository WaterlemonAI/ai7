import { ImageResponse } from 'next/og'

export const alt = 'ai7global — Products and partnerships for trust'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', overflow: 'hidden', background: '#fff', color: '#171717', padding: '70px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ position: 'absolute', width: 760, height: 760, borderRadius: 760, right: -230, top: -300, background: 'radial-gradient(circle at 40% 45%, #b4dcf355, #f5f9fd 48%, transparent 70%)' }} />
      <div style={{ position: 'relative', display: 'flex', width: '100%', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span style={{ fontSize: 32, fontWeight: 700, letterSpacing: -1 }}>ai7global</span><span style={{ fontSize: 18, letterSpacing: 4, color: '#777' }}>DUBAI · UAE</span></div>
        <div style={{ display: 'flex', maxWidth: 960, flexDirection: 'column' }}><span style={{ fontSize: 18, fontWeight: 600, letterSpacing: 3, color: '#626262' }}>PRODUCTS &amp; PARTNERSHIPS FOR TRUST</span><div style={{ marginTop: 24, fontSize: 63, fontWeight: 500, lineHeight: 1.05, letterSpacing: -3 }}>AI products that simplify global compliance and trust.</div><div style={{ marginTop: 28, maxWidth: 830, fontSize: 25, lineHeight: 1.4, color: '#626262' }}>AI-led compliance and fintech solutions for enterprises and trust providers.</div></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><div style={{ width: 80, height: 4, background: '#7dbce9' }} /><span style={{ display: 'flex', fontSize: 19, color: '#626262' }}>Vendoreye · KYCProbe</span></div>
      </div>
    </div>,
    size,
  )
}
