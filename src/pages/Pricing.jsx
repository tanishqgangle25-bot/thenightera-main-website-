import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import SEOHead from '../components/SEOHead'

const EMAIL = 'officialnightera@gmail.com'

function FadeUp({ children, delay = 0, y = 40 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Pricing() {
  return (
    <div style={{ minHeight: '100dvh', background: '#f5f5f7' }}>
      <SEOHead
        title="thenightera Pricing | Social and Web Services"
        description="Connect with thenightera to start a social media, brand or web subscription. Email us and we will shape a proposal around your business."
        path="/pricing"
      />
      <PageHeader
        label="Partnerships"
        title="Growth, considered."
        sub="Thoughtful creative. Consistent momentum. A partnership shaped around your ambition."
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem clamp(1.25rem, 5vw, 2.5rem) 6rem' }}>
        <FadeUp>
          <section style={{ padding: 'clamp(2rem, 5vw, 4rem)', borderRadius: '24px', background: '#1d1d1f', color: '#fff', textAlign: 'center' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c7bca1', fontWeight: 700 }}>Connect with us</p>
            <h2 style={{ marginTop: '0.8rem', fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '-0.04em', fontWeight: 600 }}>
              Email us to start your subscription
            </h2>
            <p style={{ margin: '0.9rem auto 0', maxWidth: '560px', color: 'rgba(255,255,255,.68)', lineHeight: 1.6 }}>
              Tell us about your business and what you need. We reply with a proposal shaped around it, and your subscription starts once you approve it.
            </p>
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent('Start my thenightera subscription')}`}
              style={{ display: 'inline-block', boxSizing: 'border-box', maxWidth: '100%', overflowWrap: 'anywhere', marginTop: '1.75rem', padding: '0.95rem 1.4rem', borderRadius: '999px', background: '#fff', color: '#1d1d1f', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none' }}
            >
              Email us at {EMAIL}
            </a>
          </section>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p style={{ textAlign: 'center', fontSize: '0.82rem', color: '#6e6e73', marginTop: '1.5rem' }}>
            Final deliverables and billing terms are confirmed in your proposal. Enterprise solutions are available for multi-location brands and organizations.
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div style={{ marginTop: '4rem', padding: '0 1rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1d1d1f', marginBottom: '1.5rem' }}>
              Frequently Asked Questions About Our Pricing
            </h2>
            <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '800px' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#1d1d1f' }}>How do I start a subscription?</h3>
                <p style={{ marginTop: '0.5rem', fontSize: '0.95rem', color: '#6e6e73', lineHeight: 1.6 }}>Email us at {EMAIL}. We confirm scope and terms in your proposal before any work begins.</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#1d1d1f' }}>How much does a custom website cost?</h3>
                <p style={{ marginTop: '0.5rem', fontSize: '0.95rem', color: '#6e6e73', lineHeight: 1.6 }}>
                  The cost depends on the scope: pages, features and integrations. Email us what you are building and we will send a clear quote. We build custom, fast, and SEO-optimized web experiences using React and Next.js, tailored specifically for brands looking to establish a strong digital presence worldwide.
                </p>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  )
}
