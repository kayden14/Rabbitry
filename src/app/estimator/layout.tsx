import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rabbit Farm Size, Cage & Feed Estimator — Nigeria Rabbit Market',
  description:
    'Plan your commercial rabbit farm in Nigeria. Estimate battery cages, automatic drinkers, daily feed, and startup economics for the Nigeria and global rabbit market.',
  keywords: [
    'rabbit farm',
    'rabbit in nigeria',
    'nigeria rabbit market',
    'global rabbit market',
    'buy rabbits',
    'rabbit buy sell',
  ],
  alternates: { canonical: '/estimator' },
};

export default function EstimatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
