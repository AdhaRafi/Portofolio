export interface Achievement {
  id: string;
  title: string;
  category: string;
  badgeType: 'gold' | 'blue' | 'emerald' | 'purple';
  badgeIcon: string;
  badgeText: string;
  year: string;
  categoryLabel: string;
  subtitle: string;
  desc: string;
  tags: string[];
  image?: string;
  previewType: 'image' | 'tech' | 'cert' | 'design';
}

export const DEFAULT_PORTFOLIO_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'achieve_poco_s3',
    title: 'Juara 1 POCO Extreme League Season 3',
    category: 'esport',
    badgeType: 'gold',
    badgeIcon: '',
    badgeText: 'Peringkat pertama',
    year: '2024',
    categoryLabel: 'Kompetisi esports Free Fire',
    subtitle: 'Regional Banyumas · POCO Indonesia',
    desc: 'Meraih peringkat pertama pada turnamen Free Fire POCO Extreme League Season 3 Regional Banyumas bersama tim, memimpin koordinasi strategi dan eksekusi di bawah tekanan pertandingan.',
    tags: ['Juara 1', 'Regional Banyumas', 'Strategi tim'],
    image: '/assets/images/Juara.jpeg',
    previewType: 'image',
  },
  {
    id: 'achieve_pplg_showcase',
    title: 'Showcase Karya Web & Inovasi PPLG',
    category: 'tech',
    badgeType: 'blue',
    badgeIcon: '',
    badgeText: 'Presentasi proyek',
    year: '2025',
    categoryLabel: 'Showcase akademik kejuruan',
    subtitle: 'SMK Telkom Purwokerto · Jurusan PPLG',
    desc: 'Terpilih mempresentasikan aplikasi web responsif yang terhubung dengan basis data waktu nyata dalam pameran karya jurusan Pengembangan Perangkat Lunak dan Gim.',
    tags: ['Web fullstack', 'SMK Telkom', 'Basis data real-time'],
    image: '',
    previewType: 'tech',
  },
  {
    id: 'achieve_frontend_cert',
    title: 'Penguasaan Frontend Web & JavaScript',
    category: 'cert',
    badgeType: 'emerald',
    badgeIcon: '',
    badgeText: 'Kurikulum mandiri',
    year: '2024–2025',
    categoryLabel: 'Sertifikasi & pembelajaran teknis',
    subtitle: 'Pembelajaran mandiri & kurikulum web daring',
    desc: 'Menyelesaikan modul rekayasa frontend meliputi manipulasi DOM modern, JavaScript asinkron, integrasi Web API, serta penulisan markup semantik yang aksesibel.',
    tags: ['HTML5 & CSS3', 'JavaScript ES6+', 'Aksesibilitas'],
    image: '',
    previewType: 'cert',
  },
  {
    id: 'achieve_uiux_concept',
    title: 'Eksplorasi UI/UX & Sistem Identitas',
    category: 'design',
    badgeType: 'purple',
    badgeIcon: '',
    badgeText: 'Konsep desain',
    year: '2025',
    categoryLabel: 'Perancangan antarmuka',
    subtitle: 'Figma Design Exploration',
    desc: 'Menyusun studi konsep antarmuka berbasis pengalaman pengguna, mulai dari wireframe, prototipe high-fidelity, hingga dokumentasi token warna dan komponen.',
    tags: ['Figma', 'Token desain', 'Prototipe interaktif'],
    image: '',
    previewType: 'design',
  },
];
