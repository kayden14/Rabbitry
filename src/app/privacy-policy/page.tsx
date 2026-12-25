import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy / Notice — Danethicals Limited (rabbitry.com.ng)',
  description:
    'Privacy Notice for Danethicals Limited (rabbitry.com.ng) in accordance with the Nigeria Data Protection Act (NDPA) 2023 and NDPC regulations.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: '#f8fafc', padding: '3.5rem 0 5rem', minHeight: '75vh' }}>
        <div className="container" style={{ maxWidth: 880 }}>
          {/* Header Banner */}
          <div
            style={{
              background: 'linear-gradient(145deg, #082e11 0%, #145220 100%)',
              borderRadius: '20px',
              padding: '2.75rem 2.25rem',
              color: '#ffffff',
              marginBottom: '2.5rem',
              boxShadow: '0 20px 40px rgba(8,46,17,0.18)',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(246,199,61,0.18)',
                border: '1px solid rgba(246,199,61,0.45)',
                borderRadius: '30px',
                padding: '5px 14px',
                marginBottom: '1rem',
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
                NDPA 2023 Compliant
              </span>
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(1.75rem, 3.8vw, 2.5rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.2,
                marginBottom: '0.6rem',
              }}
            >
              PRIVACY NOTICE
            </h1>
            <p style={{ color: '#f6c73d', fontWeight: 700, fontSize: '0.95rem', margin: 0, letterSpacing: '0.04em' }}>
              DANETHICALS LIMITED (rabbitry.com.ng)
            </p>
          </div>

          {/* Policy Document Body */}
          <article
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
              padding: 'clamp(1.5rem, 4vw, 3rem)',
              color: '#334155',
              lineHeight: 1.8,
              fontSize: '0.96rem',
            }}
          >
            {/* Section 1 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                1. Introduction and Data Controller
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>1.1</strong> Danethicals Limited (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;)
                operates the website rabbitry.com.ng and is committed to protecting the privacy and personal data
                of our website visitors, customers, and business contacts in accordance with the Nigeria Data
                Protection Act (NDPA) 2023 and the regulations issued by the Nigeria Data Protection Commission
                (NDPC).
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>1.2</strong> This Privacy Notice explains how we collect, use, store, share, and protect
                your personal data when you visit our website, purchase products (including dressed rabbit meat,
                live rabbits, pelts, fur, and rabbitry tools), use our general Escrow Services (an approved
                service of Danethicals Limited), or communicate with us.
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>1.3 Data Protection Officer (DPO):</strong> We have designated a Data Protection Officer
                to oversee compliance with this Notice. If you have any questions or wish to exercise your
                privacy rights, please contact:
              </p>
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '0.9rem 1.25rem',
                  fontSize: '0.92rem',
                }}
              >
                <div>
                  <strong>Data Protection Officer:</strong> Rosemary Johnson
                </div>
                <div>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:danethicals@gmail.com" style={{ color: '#145220', fontWeight: 600 }}>
                    danethicals@gmail.com
                  </a>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                2. Personal Data We Collect
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>2.1 Contact and Order Information:</strong> When you place an order or contact us
                through our website, email, or WhatsApp, we may collect your full name, phone number, WhatsApp
                number, email address, delivery address, company or business name (where applicable), and order
                details. We do not collect Tax Identification Numbers (TIN).
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>2.2 Payment Information:</strong> Payments are currently accepted via direct bank
                transfer and cash. When you pay by bank transfer, we may collect payment confirmation details,
                transaction receipts, or account names solely to verify payment. We do not currently collect or
                store credit/debit card details on our website. Should we integrate third-party online payment
                gateways in the future, such payments will be processed directly and securely by those licensed
                gateways.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>2.3 Defect and Refund Verification Media:</strong> If you submit a claim regarding
                damaged, defective, or wrongly supplied products, you may send photographs or videos via email
                or WhatsApp. Once your claim is resolved and closed, we delete those media files from our
                devices, including permanently removing them from the recycle bin.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>2.4 Technical and Cookie Data:</strong> We may collect basic technical data and use
                cookies or similar technologies to help our website function properly, improve site performance,
                and understand visitor traffic (including through tools such as Google Search Console). You can
                control or disable cookies through your browser settings. You may as well chose to accept or
                deny accordingly.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>2.5 Escrow Service Information:</strong> When you use our general Escrow Services for
                third-party transactions, we collect only the minimal information necessary to facilitate the
                agreement safely and verify both parties without being intrusive. This includes the full names,
                phone numbers, email addresses, and relevant transaction details (such as agreed amount,
                delivery/milestone terms, bank account details for disbursement or refunds, and handover
                confirmations) of the participating buyer and seller. Where a dispute arises, we may also
                process submitted evidence (such as chat logs, receipts, photos, or videos). Any basic identity
                verification requested is strictly proportionate to the transaction and limited to what is
                reasonably necessary to prevent fraud and release funds accurately.
              </p>
            </section>

            {/* Section 3 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                3. How and Why We Use Your Personal Data (Lawful Basis)
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>3.1 Order Fulfilment and Customer Support (Contract Performance):</strong> We process your
                data to confirm orders, prepare custom specifications, coordinate delivery, process approved
                refunds or replacements, and respond to your inquiries.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>3.2 Legal and Accounting Compliance (Legal Obligation):</strong> We maintain order
                invoices, receipts, and transaction records as required by applicable Nigerian tax, financial,
                and commercial laws.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>3.3 Website Improvement and Security (Legitimate Interest):</strong> We use technical
                and search performance data to keep rabbitry.com.ng secure, troubleshoot issues, and improve our
                online services.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>3.4 Marketing and Promotional Messages (Consent):</strong> We will only send you
                promotional newsletters, product updates, or WhatsApp broadcast messages if you have explicitly
                given us your consent to do so. Without your consent, we will not use your contact details for
                marketing. You may withdraw your consent at any time by contacting our DPO or opting out of the
                message.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>3.5 Escrow Facilitation and Dispute Resolution (Contract Performance and Legal Obligation):</strong>{' '}
                We process escrow participant data to verify transaction terms, confirm payment receipt and
                delivery milestones, disburse funds to the intended recipient or issue approved refunds, resolve
                disputes fairly, and comply with applicable financial record-keeping and anti-fraud obligations.
              </p>
            </section>

            {/* Section 4 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                4. Third-Party Sharing and Cross-Border Data Transfers
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>4.1</strong> We do not sell, rent, or trade your personal data to third parties.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>4.2 Logistics and Delivery Partners:</strong> We share only the necessary delivery
                details (your name, phone number, and delivery address) with third-party dispatch riders or
                haulage drivers strictly to complete the delivery of your order.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>4.3 Escrow Counterparties and Financial Institutions:</strong> For general Escrow
                Services, we share only the limited contact and transaction details necessary between the
                participating buyer and seller to complete delivery or handover. Bank account and payment
                verification details are shared strictly with relevant banks or licensed payment institutions to
                process disbursements or refunds.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>4.4 Cloud, Email, and Website Service Providers:</strong> We use third-party tools such
                as Google (Gmail, Zoho and Google Search Console) and our website hosting providers to run our
                business communications and website. Some of these service providers may process or store data
                on servers located outside Nigeria. Where cross-border transfers occur, we ensure appropriate
                safeguards are in place in line with the NDPA 2023.
              </p>
            </section>

            {/* Section 5 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                5. Data Retention and Security
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>5.1 Invoices, Orders, Escrow Records, and Financial Records:</strong> We may retain
                order invoices, escrow transaction records, payment confirmations, disbursement logs, and
                related financial records for 6 to 7 years to comply with Nigerian statutory tax and corporate
                record-keeping obligations.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>5.2 General Inquiries and Claim/Dispute Media:</strong> General customer service
                inquiries and WhatsApp chats are retained for up to 12 months after resolution, after which they
                are securely deleted. Defect, refund, or escrow dispute photos and videos are deleted (including
                permanently from the recycle bin) promptly after the claim or dispute is resolved.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>5.3 Security Measures:</strong> We apply reasonable administrative and technical
                measures to protect personal data against unauthorized access, loss, misuse, or unlawful
                disclosure.
              </p>
            </section>

            {/* Section 6 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                6. Your Data Protection Rights
              </h2>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>6.1</strong> Under the Nigeria Data Protection Act (NDPA) 2023, you have the right to:
              </p>
              <ul style={{ paddingLeft: '1.25rem', marginBottom: '0.85rem', listStyle: 'none' }}>
                <li style={{ marginBottom: '0.35rem' }}>
                  <strong>6.1.1</strong> Request access to the personal data we hold about you.
                </li>
                <li style={{ marginBottom: '0.35rem' }}>
                  <strong>6.1.2</strong> Request correction or updating of inaccurate or incomplete personal
                  data.
                </li>
                <li style={{ marginBottom: '0.35rem' }}>
                  <strong>6.1.3</strong> Request deletion of your personal data where there is no longer a legal
                  or contractual reason for us to keep it.
                </li>
                <li style={{ marginBottom: '0.35rem' }}>
                  <strong>6.1.4</strong> Object to or restrict the processing of your personal data in applicable
                  circumstances.
                </li>
                <li style={{ marginBottom: '0.35rem' }}>
                  <strong>6.1.5</strong> Withdraw your consent at any time where processing is based on consent
                  (such as marketing).
                </li>
                <li>
                  <strong>6.1.6</strong> Request data portability where applicable.
                </li>
              </ul>
              <p style={{ marginBottom: 0 }}>
                <strong>6.2 How to Exercise Your Rights and Response Time:</strong> To exercise any of these
                rights, please email our Data Protection Officer, Rosemary Johnson, at{' '}
                <a href="mailto:danethicals@gmail.com" style={{ color: '#145220', fontWeight: 600 }}>
                  danethicals@gmail.com
                </a>
                . To protect your privacy, we will verify your identity before releasing, correcting, or
                deleting any personal data. We will respond to your request within 30 days.
              </p>
            </section>

            {/* Section 7 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                7. Age Restriction (Children&apos;s Privacy)
              </h2>
              <p style={{ marginBottom: 0 }}>
                <strong>7.1</strong> Our website, products, and Escrow Services are intended strictly for adults
                aged 18 years and above for personal, commercial, or agricultural transactions. We do not
                knowingly collect personal data from children. If we become aware that personal data of a minor
                has been provided without verifiable parental or guardian consent, we will promptly delete it.
              </p>
            </section>

            {/* Section 8 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                8. Right to Lodge a Complaint
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>8.1</strong> If you have concerns about how we handle your personal data, we encourage
                you to contact our Data Protection Officer first, so we can resolve the issue promptly.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>8.2</strong> If you are unsatisfied with our response, you have the right to lodge a
                formal complaint with the Nigeria Data Protection Commission (NDPC) through its official
                channels.
              </p>
            </section>

            {/* Section 9 */}
            <section style={{ marginBottom: '2.25rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                9. Updates to This Privacy Notice
              </h2>
              <p style={{ marginBottom: 0 }}>
                <strong>9.1</strong> We may update this Privacy Notice from time to time to reflect changes in
                our website features (such as the addition of online payment gateways), business practices, or
                legal requirements. Any updates will be published on this page with a revised effective date.
              </p>
            </section>

            {/* Section 10 */}
            <section style={{ marginBottom: '2rem' }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: '1.35rem',
                  color: '#082e11',
                  fontWeight: 800,
                  marginBottom: '0.85rem',
                  borderBottom: '2px solid #e2e8f0',
                  paddingBottom: '0.4rem',
                }}
              >
                10. Contact Us
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>10.1</strong> For all privacy inquiries, Data Subject Rights requests, or complaints:
              </p>
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '1rem 1.25rem',
                  fontSize: '0.92rem',
                }}
              >
                <div>
                  <strong>Data Protection Officer:</strong> Rosemary Johnson
                </div>
                <div>
                  <strong>Company:</strong> Danethicals Limited
                </div>
                <div>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:danethicals@gmail.com" style={{ color: '#145220', fontWeight: 600 }}>
                    danethicals@gmail.com
                  </a>
                </div>
              </div>
            </section>

            {/* Footer nav links */}
            <div
              style={{
                borderTop: '1px solid #e2e8f0',
                paddingTop: '1.5rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Link href="/refund-policy" style={{ color: '#145220', fontWeight: 700, fontSize: '0.9rem' }}>
                View Return &amp; Refund Policy →
              </Link>
              <Link href="/shop" className="btn btn-primary btn-sm">
                Continue Shopping
              </Link>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
