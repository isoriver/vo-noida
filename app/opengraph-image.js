import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Virtual Office Bangalore — Premium Business Address'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#1d4ed8',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
        }}
      >
        <div style={{ fontSize: 28, color: '#93c5fd', marginBottom: 16, letterSpacing: 2 }}>
          VIRTUALOFFICEBANGALORE.IN
        </div>
        <div style={{ fontSize: 58, fontWeight: 'bold', color: '#ffffff', textAlign: 'center', lineHeight: 1.2 }}>
          Virtual Office in Bangalore
        </div>
        <div style={{ fontSize: 26, color: '#bfdbfe', marginTop: 24, textAlign: 'center' }}>
          Premium Business Address · Starting ₹625/month
        </div>
        <div
          style={{
            display: 'flex',
            gap: 16,
            marginTop: 36,
          }}
        >
          {['GST Registration', 'Company Registration', 'Mail Handling', 'Meeting Rooms'].map((tag) => (
            <div
              key={tag}
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: '#ffffff',
                padding: '8px 18px',
                borderRadius: 999,
                fontSize: 18,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}
