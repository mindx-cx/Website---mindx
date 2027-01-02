import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/**
 * Open Graph image (A11): lilac and peach background, purple "MindX" eyebrow,
 * the page H1 in dark plum, 1200 × 630.
 */
export function ogImage(title: string, eyebrow = 'MindX AI · The Ecommerce Brain') {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #FFD0B8 0%, #F0D6FF 50%, #FFC9DE 100%)',
          color: '#2E1538',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: '#8B35B8' }} />
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 4, color: '#6F2596', textTransform: 'uppercase' }}>
            {eyebrow}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: title.length > 48 ? 64 : 76, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#422A4E' }}>
          <span>themindx.ai</span>
          <span>On the Shopify App Store</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
