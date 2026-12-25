import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PHONE_1, PHONE_2, WHATSAPP_NUMBER } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Return & Refund Policy — Danethicals Limited (rabbitry.com.ng)',
  description:
    'Return and refund terms for dressed & frozen rabbit meat, live rabbits, rabbit pelts & fur, rabbitry tools & equipment, cancellations, and deposits at Danethicals Limited (rabbitry.com.ng).',
  alternates: {
    canonical: '/refund-policy',
  },
};

export default function RefundPolicyPage() {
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
                Official Store Policy
              </span>
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(1.75rem, 3.8vw, 2.5rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.2,
                marginBottom: '0.75rem',
              }}
            >
              Return &amp; Refund Policy — Danethicals Limited (rabbitry.com.ng)
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem', lineHeight: 1.7, margin: 0 }}>
              At Danethicals Limited, we are committed to supplying hygienically processed rabbit meat, healthy
              livestock, quality natural pelts/fur, and durable rabbitry equipment. Because we offer both
              perishable, live, and non-perishable items, our return and refund terms are organized by product
              category below.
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
                1. Dressed &amp; Frozen Rabbit Meat (Perishable Food Products)
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>1.1 No Physical Returns:</strong> Due to strict food safety and cold-chain integrity
                standards, all sales of fresh or frozen dressed rabbit meat are final once processed and
                delivered. We cannot accept physical returns or restock perishable food items.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>1.2 Reporting Window &amp; Proof:</strong> Buyers should inspect orders at the moment of
                delivery for visible damage, thawing, or wrong items. For hidden quality issues discovered after
                handover, you must notify us within 24 hours of delivery with clear photo or video evidence
                showing the sealed pack, the product, and your order reference number. Additional proof may be
                required.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>1.3 Unclaimed or Refused Deliveries:</strong> If a buyer provides an incorrect delivery
                address, is unavailable at the agreed delivery window, or refuses a non-defective perishable
                order at the door, the order cannot be withdrawn back to our farm. No refund will be issued, and
                the buyer bears the full cost of any spoilage or re-delivery arrangements.
              </p>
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
                2. Live Rabbits (Biosecurity &amp; Livestock Policy)
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>2.1 Strict Biosecurity (No Farm Returns):</strong> To protect the health of our herd
                from disease and cross-contamination, live rabbits cannot be returned to our farm under any
                circumstances once they leave our premises.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>2.2 Mandatory Inspection at Handover:</strong> Buyers (or their authorized
                representatives) should inspect live rabbits for general alertness, physical condition, breed,
                and sex before leaving the farm. Once accepted, all live rabbit sales are strictly final.
                Danethicals Limited is not liable for post-handover stress, housing conditions, feed changes,
                injury, or mortality.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>2.3 Third-Party Transport Disclaimer:</strong> Where a buyer arranges their own driver,
                courier, or waybill to transport live rabbits from our Ile-Ife facility, Danethicals Limited
                bears zero responsibility for injury, heat stress, delay, or mortality once the animals leave
                our premises.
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
                3. Rabbit Pelts &amp; Fur (Natural By-Products)
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>3.1 Defective Items Only:</strong> Returns are accepted within 7 days of delivery
                strictly for verified defective, damaged, or wrongly supplied items.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>3.2 Item Condition:</strong> Returned pelts/fur must be unused, unwashed, uncut, and in
                their original packaging. Items that have been altered, sewn, treated, or washed cannot be
                returned.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>3.3 Natural Variations Are Not Defects:</strong> Because tanned rabbit pelts and fur are
                natural agricultural products, minor variations in colour, shade, fur density, texture, or size
                are normal and are not considered defects or grounds for a refund.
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
                4. Rabbitry Tools &amp; Equipment
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>4.1 Defective or Wrong Items Only:</strong> Returns or exchanges are accepted within 7
                days of delivery strictly for verified defective, damaged-in-transit, or wrongly supplied items
                (with photo/video proof), and other proofs as may be required.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>4.2 Item Condition:</strong> Tools and equipment must be unused, unassembled, and in
                their original packaging with all accessories included. Items showing signs of use, improper
                installation, or customer damage are not eligible for return.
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
                5. Order Cancellations &amp; Deposits
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>5.1 Standard Pre-Processing Cancellations:</strong> Orders may be cancelled for a full
                refund at least 24 hours before processing, cutting, or dispatch begins.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>5.2 Custom Bulk Orders (e.g., Hotels, Commercial Meat or Pelt Orders):</strong> If a
                buyer cancels a confirmed custom specification or bulk order after processing has started, any
                refund will be deducted by the actual processing, cutting, packaging, and freezing costs already
                incurred by Danethicals Limited.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>5.3 Live Rabbit Bookings &amp; Deposits:</strong> If a buyer cancels a reserved live
                rabbit order before the animal leaves the farm, a 5% administrative fee applies. If no logistics
                costs have been incurred, the remaining balance may be offered as store credit (or refunded less
                the 5% fee and any logistics/handling costs already expended). Cancellations do not apply once
                the animal has left the farm.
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
                6. Remedies, Return Shipping &amp; Refund Processing
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>6.1 Choice of Remedy:</strong> For verified defective or wrongly supplied items backed
                by adequate proof, Danethicals Limited reserves the right to determine the appropriate
                resolution—whether a replacement, store credit, or refund—in fair consultation with the
                customer.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>6.2 Partial vs. Full Refunds:</strong> Where only a portion of an order is defective
                (e.g., 1 kg of a 10 kg meat order, or 1 item out of a multi-item order), any replacement or
                refund applies strictly to the affected item or weight only.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                <strong>6.3 Return Shipping &amp; Failed Delivery Costs:</strong> Danethicals Limited covers
                return delivery costs strictly for verified defective or wrongly supplied items supported by
                adequate proof. If a buyer refuses a healthy, non-defective live rabbit at delivery (before
                handover), the buyer bears the full round-trip transport and logistics costs—note that once
                accepted and handed over, live rabbits cannot be returned under any circumstances.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>6.4 Refund Method &amp; Bank Charges:</strong> Approved refunds are processed
                exclusively via bank transfer to the original paying account within 30 business days after
                verification or inspection. No cash refunds are issued for online or bank transfer orders. For
                any refund not caused by Danethicals Limited&apos;s fault, the buyer bears all applicable bank
                transfer charges.
              </p>
            </section>

            {/* Section 7 */}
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
                7. Governing Law
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                To submit a return, refund, or defect claim, please contact us with your order number, delivery
                date, and clear photo/video evidence:
              </p>
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '1rem 1.25rem',
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                }}
              >
                <div>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:danethicals@gmail.com" style={{ color: '#145220', fontWeight: 600 }}>
                    danethicals@gmail.com
                  </a>
                </div>
                <div>
                  <strong>Phone:</strong> {PHONE_1} / {PHONE_2}
                </div>
                <div>
                  <strong>WhatsApp:</strong>{' '}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      'Hello Danethicals Limited, I would like to submit a return or refund inquiry.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#16a34a', fontWeight: 600 }}
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <p style={{ marginBottom: 0 }}>
                This policy shall be governed by and construed in accordance with the laws of the Federal
                Republic of Nigeria.
              </p>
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
              <Link href="/privacy-policy" style={{ color: '#145220', fontWeight: 700, fontSize: '0.9rem' }}>
                View Privacy Policy / Notice →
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
