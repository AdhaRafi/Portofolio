export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  message: string;
  rating: number;
  timestamp: number;
  approved?: boolean;
}

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'init_1',
    name: 'Bagas Pratama',
    role: 'Rekan SMK Telkom',
    message:
      'Struktur kodenya rapi dan alur logika PHP serta MySQL pada proyek PasarNusa mudah dipahami.',
    rating: 5,
    timestamp: Date.UTC(2026, 2, 18),
    approved: true,
  },
  {
    id: 'init_2',
    name: 'Rizky Ramadhan',
    role: 'Rekan Tim Esports',
    message:
      'Sebagai kapten tim saat POCO Extreme League S3, pengambilan keputusannya tenang dan koordinasi tim berjalan solid.',
    rating: 5,
    timestamp: Date.UTC(2026, 2, 12),
    approved: true,
  },
  {
    id: 'init_3',
    name: 'Dwi Nugroho',
    role: 'Klien UI/UX',
    message:
      'Berkas Figma tersusun sistematis dengan auto-layout dan token warna yang konsisten. Komunikasi selama revisi juga cepat.',
    rating: 5,
    timestamp: Date.UTC(2026, 2, 4),
    approved: true,
  },
  {
    id: 'init_4',
    name: 'Fajar Santoso',
    role: 'Pengunjung',
    message:
      'Portofolionya tertata jelas dan mudah dinavigasi. Proyek yang ditampilkan terasa nyata dan terukur.',
    rating: 5,
    timestamp: Date.UTC(2026, 1, 25),
    approved: true,
  },
];
