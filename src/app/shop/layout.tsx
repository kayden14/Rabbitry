import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop Live Rabbits, Fresh & Lean Rabbit Meat, Rabbit Manure & Cages',
  description:
    'Buy rabbits in Nigeria, fresh rabbit meat, lean rabbit meat, bush meat alternative, organic rabbit manure, and galvanized battery cages. Fast nationwide delivery from Danethicals Limited.',
  keywords: [
    'buy rabbits',
    'rabbit buy sell',
    'fresh rabbit meat',
    'lean rabbit meat',
    'bush meat',
    'rabbit manure',
    'organic product',
    'rabbit in nigeria',
    'nigeria rabbit market',
  ],
  alternates: { canonical: '/shop' },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
