import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Roasted Barbeque Rabbit & Event Catering in Nigeria',
  description:
    'Order roasted barbeque rabbit, suya rabbit skewers, and gourmet lean rabbit meat platters for weddings, corporate events, and banquets in Nigeria.',
  keywords: [
    'roasted barbeque rabbit',
    'lean rabbit meat',
    'bush meat',
    'fresh rabbit meat',
    'rabbit in nigeria',
    'nigeria rabbit market',
  ],
  alternates: { canonical: '/catering' },
};

export default function CateringLayout({ children }: { children: React.ReactNode }) {
  return children;
}
