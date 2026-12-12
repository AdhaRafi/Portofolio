import type { Metadata } from 'next';
import VadimPortfolioExperience from '@/components/VadimPortfolioExperience';

export const metadata: Metadata = {
  title: 'Adha Rafi Nurfaiz — 3D Spatial Preview',
  description:
    'Halaman percobaan portofolio spasial 3D bergaya Vadim Carazan untuk Adha Rafi Nurfaiz.',
};

export default function PreviewPage() {
  return <VadimPortfolioExperience />;
}
