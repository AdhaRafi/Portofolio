export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  roleEn?: string;
  message: string;
  messageEn?: string;
  rating: number;
  timestamp: number;
  approved?: boolean;
}

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'init_1',
    name: 'Bagas Pratama',
    role: 'Rekan SMK Telkom',
    roleEn: 'SMK Telkom Peer',
    message:
      'Struktur kodenya rapi dan alur logika PHP serta MySQL pada proyek PasarNusa mudah dipahami.',
    messageEn:
      'Clean code structure and clear backend logic across the PasarNusa project, making collaboration effortless.',
    rating: 5,
    timestamp: Date.UTC(2026, 2, 18),
    approved: true,
  },
  {
    id: 'init_2',
    name: 'Rizky Ramadhan',
    role: 'Rekan Pengembang',
    roleEn: 'Fellow Developer',
    message:
      'Implementasi antarmuka dan integrasi API-nya terstruktur dengan baik, dokumentasi repositori juga jelas dan mudah diikuti.',
    messageEn:
      'Well-structured UI implementation and API integration, backed by clear repository documentation that is easy to follow.',
    rating: 5,
    timestamp: Date.UTC(2026, 2, 12),
    approved: true,
  },
  {
    id: 'init_3',
    name: 'Dwi Nugroho',
    role: 'Klien UI/UX',
    roleEn: 'UI/UX Client',
    message:
      'Berkas Figma tersusun sistematis dengan auto-layout dan token warna yang konsisten. Komunikasi selama revisi juga cepat.',
    messageEn:
      'Figma files are organized systematically with auto-layout and consistent color tokens. Revision turnaround was super fast.',
    rating: 5,
    timestamp: Date.UTC(2026, 2, 4),
    approved: true,
  },
  {
    id: 'init_4',
    name: 'Fajar Santoso',
    role: 'Pengunjung',
    roleEn: 'Visitor',
    message:
      'Portofolionya tertata jelas dan mudah dinavigasi. Proyek yang ditampilkan terasa nyata dan terukur.',
    messageEn:
      'Well-organized portfolio that is easy to navigate, featuring real, tangible engineering work.',
    rating: 5,
    timestamp: Date.UTC(2026, 1, 25),
    approved: true,
  },
];
