import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PHONE_1, PHONE_2, WHATSAPP_NUMBER } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Escrow Services — Danethicals Limited (rabbitry.com.ng)',
  description:
    'Safe, neutral third-party Escrow Services by Danethicals Limited. Protecting buyers and sellers with verified milestones, secure fund holding, and fair dispute resolution.',
  alternates: {
    canonical: '/escrow',
  },
};

const STEPS = [
  {
    step: '01',
    title: 'Agree on Transaction Terms',
    desc: 'Buyer and seller agree on item details, price, delivery timeline, and inspection/milestone conditions with Danethicals Limited.',
  },
  {
    step: '02',
    title: 'Buyer Funds the Escrow',
    desc: 'The buyer pays the agreed amount into the designated Danethicals Limited escrow account. Both parties receive confirmation once verified.',
  },
  {
    step: '03',
    title: 'Delivery & Handover',
    desc: 'The seller dispatches or delivers the goods or service as agreed. The buyer inspects the delivery against the agreed terms.',
  },
  {
    step: '04',
    title: 'Verified Release of Funds',
    desc: 'Once handover is confirmed, funds are disbursed to the seller. If a dispute arises, submitted evidence is reviewed fairly before release or refund.',
  },
];

export default function EscrowPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: '#f8fafc', padding: '3.5rem 0 5rem', minHeight: '75vh' }}>
        <div className="container" style={{ maxWidth: 920 }}>
          {/* Hero Card */}
          <div
            style={{
              background: 'linear-gradient(145deg, #082e11 0%, #145220 100%)',
              borderRadius: '20px',
              padding: '3rem 2.25rem',
              color: '#ffffff',
              marginBottom: '2.5rem',
              boxShadow: '0 20px 40px rgba(8,46,17,0.18)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <img
                src="/images/danethicals-logo.png"
                alt="Danethicals Limited Official Logo"
                style={{
                  width: 74,
                  height: 74,
                  borderRadius: '14px',
                  objectFit: 'contain',
                  padding: '4px',
                  background: '#ffffff',
                  border: '2px solid rgba(246,199,61,0.6)',
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'rgba(246,199,61,0.18)',
                    border: '1px solid rgba(246,199,61,0.45)',
                    borderRadius: '30px',
                    padding: '5px 14px',
                    marginBottom: '0.65rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: '#f6c73d',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    🔒 Approved Service of Danethicals Limited
                  </span>
                </div>
                <h1
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
                    fontWeight: 900,
                    color: '#ffffff',
                    lineHeight: 1.2,
                    marginBottom: 0,
                  }}
                >
                  General Escrow Services
                </h1>
              </div>
            </div>
            <p
              style={{
                color: 'rgba(255,255,255,0.88)',
                fontSize: '1.02rem',
                lineHeight: 1.7,
                maxWidth: 680,
                marginBottom: '1.75rem',
              }}
            >
              Transact with confidence. Danethicals Limited acts as a trusted, neutral intermediary for
              third-party buyer and seller agreements—protecting both parties from fraud, non-delivery, and
              payment disputes.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hello Danethicals Limited, I would like to initiate an Escrow transaction.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Start Escrow on WhatsApp →
              </a>
              <a href="mailto:danethicals@gmail.com?subject=Escrow%20Service%20Inquiry" className="btn btn-gold">
                Email Escrow Desk
              </a>
            </div>
          </div>

          {/* How It Works */}
          <section style={{ marginBottom: '2.5rem' }}>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '1.65rem',
                color: '#082e11',
                fontWeight: 800,
                marginBottom: '1.25rem',
              }}
            >
              How Our Escrow Process Works
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                gap: '1.25rem',
              }}
            >
              {STEPS.map((s) => (
                <div
                  key={s.step}
                  style={{
                    background: '#ffffff',
                    borderRadius: '14px',
                    border: '1px solid #e2e8f0',
                    padding: '1.5rem',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      background: '#e2f4e8',
                      color: '#082e11',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      marginBottom: '0.75rem',
                    }}
                  >
                    Step {s.step}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Privacy & Terms Card */}
          <section
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
              color: '#334155',
              lineHeight: 1.75,
            }}
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '1.4rem',
                color: '#082e11',
                fontWeight: 800,
                marginBottom: '0.85rem',
              }}
            >
              Minimal Data, Fair Verification &amp; Dispute Protection
            </h2>
            <p style={{ marginBottom: '0.85rem' }}>
              We collect only the minimal information needed to safely facilitate your transaction—such as full
              names, phone numbers, email addresses, agreed terms, bank details for disbursement or refunds, and
              handover confirmations. Any basic identity verification requested is strictly proportionate to the
              transaction and solely to prevent fraud and release funds accurately.
            </p>
            <p style={{ marginBottom: '1.25rem' }}>
              Our Escrow Services are intended strictly for adults aged 18 years and above and are governed by
              the laws of the Federal Republic of Nigeria. Please review our{' '}
              <Link href="/privacy-policy" style={{ color: '#145220', fontWeight: 700, textDecoration: 'underline' }}>
                Privacy Policy / Notice
              </Link>{' '}
              and{' '}
              <Link href="/refund-policy" style={{ color: '#145220', fontWeight: 700, textDecoration: 'underline' }}>
                Return &amp; Refund Policy
              </Link>{' '}
              for full details.
            </p>

            <div
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '1rem 1.25rem',
                fontSize: '0.9rem',
              }}
            >
              <div>
                <strong>Escrow Desk Email:</strong>{' '}
                <a href="mailto:danethicals@gmail.com" style={{ color: '#145220', fontWeight: 600 }}>
                  danethicals@gmail.com
                </a>
              </div>
              <div>
                <strong>Phone:</strong> {PHONE_1} / {PHONE_2}
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
