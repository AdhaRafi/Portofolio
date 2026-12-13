export interface Achievement {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  badgeType: 'gold' | 'blue' | 'emerald' | 'purple';
  badgeIcon: string;
  badgeText: string;
  badgeTextEn: string;
  year: string;
  categoryLabel: string;
  subtitle: string;
  subtitleEn: string;
  desc: string;
  descEn: string;
  tags: string[];
  tagsEn: string[];
  image?: string;
  previewType: 'image' | 'tech' | 'cert' | 'design';
}

export const DEFAULT_PORTFOLIO_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'achieve_antigravity_mcp',
    title: '101+ Bintang GitHub — Antigravity MCP Starter Pack',
    titleEn: '101+ GitHub Stars — Antigravity MCP Starter Pack',
    category: 'opensource',
    badgeType: 'gold',
    badgeIcon: '',
    badgeText: 'Open source',
    badgeTextEn: 'Open source',
    year: '2026',
    categoryLabel: 'Kontribusi open source',
    subtitle: 'github.com/AdhaRafi · Model Context Protocol',
    subtitleEn: 'github.com/AdhaRafi · Model Context Protocol',
    desc: 'Merilis repositori starter pack konfigurasi server Model Context Protocol (MCP) yang meraih lebih dari 101 bintang dari komunitas pengembang di GitHub.',
    descEn: 'Published a curated Model Context Protocol (MCP) server starter pack repository earning over 101 GitHub stars from the developer community.',
    tags: ['101★ GitHub', 'MCP', 'Open source'],
    tagsEn: ['101★ GitHub', 'MCP', 'Open source'],
    image: '/assets/images/antigravity-banner.webp',
    previewType: 'image',
  },
  {
    id: 'achieve_pplg_showcase',
    title: 'Showcase Karya Web & Inovasi PPLG',
    titleEn: 'PPLG Web & Innovation Showcase',
    category: 'tech',
    badgeType: 'blue',
    badgeIcon: '',
    badgeText: 'Presentasi proyek',
    badgeTextEn: 'Project showcase',
    year: '2025',
    categoryLabel: 'Showcase akademik kejuruan',
    subtitle: 'SMK Telkom Purwokerto · Jurusan PPLG',
    subtitleEn: 'SMK Telkom Purwokerto · Software Engineering',
    desc: 'Terpilih mempresentasikan aplikasi web responsif yang terhubung dengan basis data waktu nyata dalam pameran karya jurusan Pengembangan Perangkat Lunak dan Gim.',
    descEn: 'Selected to present a responsive real-time database web application at the Software & Game Engineering department exhibition.',
    tags: ['Web fullstack', 'SMK Telkom', 'Basis data real-time'],
    tagsEn: ['Fullstack web', 'SMK Telkom', 'Real-time database'],
    image: '',
    previewType: 'tech',
  },
  {
    id: 'achieve_frontend_cert',
    title: 'Penguasaan Frontend Web & JavaScript',
    titleEn: 'Frontend Web & JavaScript Mastery',
    category: 'cert',
    badgeType: 'emerald',
    badgeIcon: '',
    badgeText: 'Kurikulum mandiri',
    badgeTextEn: 'Self-paced track',
    year: '2024–2025',
    categoryLabel: 'Sertifikasi & pembelajaran teknis',
    subtitle: 'Pembelajaran mandiri & kurikulum web daring',
    subtitleEn: 'Independent study & online web curriculum',
    desc: 'Menyelesaikan modul rekayasa frontend meliputi manipulasi DOM modern, JavaScript asinkron, integrasi Web API, serta penulisan markup semantik yang aksesibel.',
    descEn: 'Completed modern frontend engineering modules covering DOM architecture, async JavaScript, Web API integration, and accessible semantic markup.',
    tags: ['HTML5 & CSS3', 'JavaScript ES6+', 'Aksesibilitas'],
    tagsEn: ['HTML5 & CSS3', 'JavaScript ES6+', 'Accessibility'],
    image: '',
    previewType: 'cert',
  },
  {
    id: 'achieve_uiux_concept',
    title: 'Eksplorasi UI/UX & Sistem Identitas',
    titleEn: 'UI/UX & Design System Exploration',
    category: 'design',
    badgeType: 'purple',
    badgeIcon: '',
    badgeText: 'Konsep desain',
    badgeTextEn: 'Design concept',
    year: '2025',
    categoryLabel: 'Perancangan antarmuka',
    subtitle: 'Figma Design Exploration',
    subtitleEn: 'Figma Design Exploration',
    desc: 'Menyusun studi konsep antarmuka berbasis pengalaman pengguna, mulai dari wireframe, prototipe high-fidelity, hingga dokumentasi token warna dan komponen.',
    descEn: 'Produced user-centered interface case studies from wireframes and high-fidelity prototypes to documented color tokens and component libraries.',
    tags: ['Figma', 'Token desain', 'Prototipe interaktif'],
    tagsEn: ['Figma', 'Design tokens', 'Interactive prototype'],
    image: '',
    previewType: 'design',
  },
];
