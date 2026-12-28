import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { fisheryProducts } from '@/data/products';
import { PHONE_1, PHONE_2, WHATSAPP_NUMBER } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Fishery — Catfish Farming & Sale | Danethicals Limited (rabbitry.com.ng)',
  description:
    'Fresh live African catfish (Clarias gariepinus), oven-smoked catfish, healthy fingerlings & juveniles, and wholesale pond harvest supply in Nigeria by Danethicals Limited.',
  keywords: [
    'catfish farming Nigeria',
    'buy catfish Nigeria',
    'fresh African catfish',
    'smoked catfish Nigeria',
    'catfish fingerlings Ile-Ife',
    'Clarias gariepinus sale',
    'Danethicals Limited fishery',
  ],
  alternates: {
    canonical: '/fishery',
  },
};

const HIGHLIGHTS = [
  {
    icon: '🐟',
    title: 'Live Table-Size Catfish',
    desc: 'Pond-raised Clarias gariepinus fed quality floating pellets for firm, clean-tasting flesh with zero muddy aftertaste.',
  },
  {
    icon: '🔥',
    title: 'Oven-Smoked Catfish',
    desc: 'De-slimed, cleanly gutted, and slow oven-dried to golden perfection for homes, restaurants, and diaspora shipping.',
  },
  {
    icon: '🧬',
    title: 'Hatchery Fingerlings & Juveniles',
    desc: 'Fast-growing, uniform-graded catfish juveniles from selected broodstock with oxygenated transit packaging.',
  },
  {
    icon: '⚖️',
    title: 'Precision Scale Grading',
    desc: 'Every wholesale pond harvest and live catfish crate is weighed on calibrated digital scales before dispatch.',
  },
];

export default function FisheryPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: '#f8fafc', paddingBottom: '5rem' }}>
        {/* Hero Banner */}
        <section
          style={{
            background: 'linear-gradient(135deg, #06281c 0%, #0f4c3a 55%, #145220 100%)',
            color: '#ffffff',
            padding: '4.5rem 0 4rem',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '2.5rem',
                alignItems: 'center',
              }}
            >
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    background: 'rgba(246,199,61,0.18)',
                    border: '1px solid rgba(246,199,61,0.45)',
                    color: '#f6c73d',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '5px 14px',
                    borderRadius: '999px',
                    marginBottom: '1rem',
                  }}
                >
                  🐟 Danethicals Aquaculture Division
                </span>
                <h1
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(2rem, 4.2vw, 3rem)',
                    fontWeight: 900,
                    color: '#ffffff',
                    lineHeight: 1.15,
                    marginBottom: '1rem',
                  }}
                >
                  Catfish Farming &amp; Sale
                </h1>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.86)',
                    fontSize: '1rem',
                    lineHeight: 1.7,
                    marginBottom: '1.75rem',
                    maxWidth: 540,
                  }}
                >
                  Commercial African catfish (<em>Clarias gariepinus</em>) farming and nationwide supply from
                  Danethicals Limited. Order live table-size catfish, hygienically oven-smoked catfish, or
                  fast-growing juveniles weighed with digital precision.
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      'Hello Danethicals Fishery! I would like to order fresh/smoked catfish or fingerlings.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    Order Catfish on WhatsApp →
                  </a>
                  <Link href="/shop?cat=fishery" className="btn btn-gold">
                    Shop All Fishery Items
                  </Link>
                </div>
              </div>

              <div
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '2px solid rgba(255,255,255,0.2)',
                  boxShadow: '0 24px 48px rgba(0,0,0,0.3)',
                }}
              >
                <img
                  src="/images/catfish-pond.jpg"
                  alt="Danethicals Limited African catfish concrete pond farming"
                  style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section style={{ padding: '3.5rem 0 2rem' }}>
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                gap: '1.25rem',
              }}
            >
              {HIGHLIGHTS.map((h) => (
                <div
                  key={h.title}
                  style={{
                    background: '#ffffff',
                    borderRadius: '14px',
                    border: '1px solid #e2e8f0',
                    padding: '1.5rem',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                  }}
                >
                  <div style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>{h.icon}</div>
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.4rem' }}>
                    {h.title}
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: '#64748b', lineHeight: 1.55, margin: 0 }}>{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Catfish Products */}
        <section style={{ padding: '2.5rem 0 3.5rem' }}>
          <div className="container">
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#1d4ed8',
                    background: '#eff6ff',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    display: 'inline-block',
                    marginBottom: '8px',
                  }}
                >
                  Catfish Catalog
                </span>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                    fontWeight: 800,
                    color: '#0f172a',
                    margin: 0,
                  }}
                >
                  Fresh, Smoked &amp; Hatchery Catfish
                </h2>
              </div>
              <Link href="/shop?cat=fishery" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#082e11' }}>
                View in Store Catalog →
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
                gap: '1.5rem',
              }}
            >
              {fisheryProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} delay={i * 0.05} />
              ))}
            </div>
          </div>
        </section>

        {/* Wholesale CTA */}
        <section>
          <div className="container">
            <div
              style={{
                background: '#082e11',
                color: '#ffffff',
                borderRadius: '16px',
                padding: '2.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.5rem',
              }}
            >
              <div>
                <h3 style={{ color: '#ffffff', fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                  Need Bulk Pond Harvest or Restaurant Catfish Supply?
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', margin: 0 }}>
                  Direct pond harvest &amp; smoked catfish crates available weekly · Call {PHONE_1} / {PHONE_2}
                </p>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hello Danethicals Limited, I want to request a wholesale catfish quote.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Request Bulk Quote →
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
