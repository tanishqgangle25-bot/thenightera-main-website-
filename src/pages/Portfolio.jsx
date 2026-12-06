import { useEffect } from 'react'
import SEOHead from '../components/SEOHead'

// The portfolio now lives on its own site. /portfolio keeps working and forwards there.
const PORTFOLIO_URL = 'https://thenightera-portfolio.pages.dev/'

export default function Portfolio() {
  useEffect(() => {
    window.location.replace(PORTFOLIO_URL)
  }, [])

  return (
    <div style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', background: '#f5f5f7', textAlign: 'center', padding: '2rem' }}>
      <SEOHead
        title="thenightera Portfolio | Websites, Videos and Products"
        description="See thenightera's websites, video edits and products in our interactive portfolio."
        path="/portfolio"
      />
      <p style={{ color: '#1d1d1f', fontSize: '1rem' }}>
        Opening our portfolio…{' '}
        <a href={PORTFOLIO_URL} style={{ color: '#0071e3' }}>Tap here if it does not open</a>
      </p>
    </div>
  )
}
