export type ProjectCategory = 'web' | '3d' | 'mobile' | 'tools';

export interface Project {
  id: string;
  repoName: string;
  title: string;
  category: ProjectCategory;
  categoryBadge: string;
  statusPill: string;
  year: string;
  stars?: number;
  browserUrl: string;
  image: string;
  previewKind: 'image';
  desc: string;
  highlights: string[];
  tags: string[];
  primaryBtnText: string;
  primaryBtnUrl: string;
  secondaryBtnText?: string;
  secondaryBtnUrl?: string;
}

export const DEFAULT_PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'proj_antigravity_mcp',
    repoName: 'antigravity-mcp-starter-pack',
    title: 'Antigravity MCP & Skills Starter Pack',
    category: 'tools',
    categoryBadge: 'Open source & CLI',
    statusPill: '101 bintang GitHub',
    year: '2026',
    stars: 101,
    browserUrl: 'github.com/AdhaRafi/antigravity-mcp-starter-pack',
    image: '/assets/images/antigravity-banner.jpg',
    previewKind: 'image',
    desc: 'Paket kurasi 39 MCP Server, 7 bundle siap pakai, panduan berbahasa Indonesia, serta CLI installer tanpa dependensi untuk Google Antigravity.',
    highlights: [
      '39 MCP Server terkurasi dalam 7 bundle tematik',
      'CLI installer zero-dependency berbasis Node.js',
      '101+ bintang dari komunitas developer di GitHub',
    ],
    tags: ['JavaScript', 'MCP', 'CLI', 'Open Source'],
    primaryBtnText: 'Lihat repositori',
    primaryBtnUrl: 'https://github.com/AdhaRafi/antigravity-mcp-starter-pack',
  },
  {
    id: 'proj_pasarnusa',
    repoName: 'remakepasarnusa',
    title: 'PasarNusa — Marketplace Kriya & UMKM',
    category: 'web',
    categoryBadge: 'Web fullstack',
    statusPill: 'Repositori GitHub',
    year: '2026',
    browserUrl: 'github.com/AdhaRafi/remakepasarnusa',
    image: '/assets/images/Pasarnusa.png',
    previewKind: 'image',
    desc: 'Platform marketplace kriya dan produk UMKM Nusantara yang dibangun ulang dengan Next.js 15 App Router, TypeScript, Tailwind CSS v4, dan Supabase PostgreSQL.',
    highlights: [
      'Arsitektur fullstack Next.js 15 + TypeScript',
      'Skema PostgreSQL Supabase dengan Row Level Security',
      'Sistem desain editorial kriya Nusantara',
    ],
    tags: ['Next.js 15', 'TypeScript', 'Tailwind v4', 'Supabase'],
    primaryBtnText: 'Lihat repositori',
    primaryBtnUrl: 'https://github.com/AdhaRafi/remakepasarnusa',
  },
  {
    id: 'proj_dunia_ikan',
    repoName: 'Dunia-ikan',
    title: 'Dunia Ikan — Marketplace Ikan Hias & Aquascape',
    category: 'web',
    categoryBadge: 'Web fullstack',
    statusPill: 'Live di Railway',
    year: '2026',
    browserUrl: 'dunia-ikan-production.up.railway.app',
    image: '/assets/images/projects/dunia-ikan-live.png',
    previewKind: 'image',
    desc: 'Marketplace multi-penjual untuk ikan hias tropis, varian genetik, dan aquascape berbasis Laravel 13, React 18, Inertia.js v2, Filament v5, dan Tailwind CSS.',
    highlights: [
      'Katalog taksonomi ikan air tawar, laut, dan payau',
      'Panel admin Filament v5 & SPA Inertia.js v2',
    ],
    tags: ['Laravel 13', 'React 18', 'Inertia.js', 'Filament v5'],
    primaryBtnText: 'Buka live demo',
    primaryBtnUrl: 'https://dunia-ikan-production.up.railway.app/',
    secondaryBtnText: 'GitHub',
    secondaryBtnUrl: 'https://github.com/AdhaRafi/Dunia-ikan',
  },
  {
    id: 'proj_kickflip',
    repoName: 'kickflip-skateboard',
    title: 'KICKFLIP — 3D Skateboard Builder & Storefront',
    category: '3d',
    categoryBadge: '3D & interaktif',
    statusPill: 'Repositori GitHub',
    year: '2026',
    browserUrl: 'github.com/AdhaRafi/kickflip-skateboard',
    image: '/assets/images/projects/kickflip-live.png',
    previewKind: 'image',
    desc: 'Storefront perlengkapan skateboard dengan 3D custom skateboard builder interaktif, simulasi fisika, dan admin dashboard berbasis Next.js 16 dan Three.js.',
    highlights: [
      'Kustomisasi deck, truck, dan roda 3D langsung di browser',
      'Animasi GSAP dan fisika interaktif Matter.js',
    ],
    tags: ['Next.js 16', 'Three.js', 'GSAP', 'TypeScript'],
    primaryBtnText: 'Lihat repositori',
    primaryBtnUrl: 'https://github.com/AdhaRafi/kickflip-skateboard',
  },
  {
    id: 'proj_arkiva_edu',
    repoName: 'arkiva-edu',
    title: 'Arkiva Edu — Interactive AI E-Magazine',
    category: 'web',
    categoryBadge: 'Web fullstack',
    statusPill: 'Repositori GitHub',
    year: '2026',
    browserUrl: 'github.com/AdhaRafi/arkiva-edu',
    image: '/assets/images/projects/arkiva-edu-home.png',
    previewKind: 'image',
    desc: 'Majalah digital pembelajaran AI berbahasa Inggris berisi 4 edisi interaktif (20 halaman) yang dibangun dengan Laravel, Livewire, Alpine.js, Tailwind CSS, dan WebGL.',
    highlights: [
      '4 edisi lengkap seputar AI, prompt engineering, dan etika digital',
      'Navigasi interaktif WebGL dan perpindahan halaman tanpa reload',
    ],
    tags: ['Laravel', 'Livewire', 'Alpine.js', 'WebGL'],
    primaryBtnText: 'Lihat repositori',
    primaryBtnUrl: 'https://github.com/AdhaRafi/arkiva-edu',
  },
  {
    id: 'proj_mobilku',
    repoName: 'mobilku',
    title: 'MobilKu — Car Rental Web, API & Expo App',
    category: 'mobile',
    categoryBadge: 'Fullstack & mobile',
    statusPill: 'Repositori GitHub',
    year: '2026',
    browserUrl: 'github.com/AdhaRafi/mobilku',
    image: '/assets/images/projects/mobilku-home.png',
    previewKind: 'image',
    desc: 'Sistem penyewaan mobil lengkap mencakup situs pemesanan, dashboard admin, Sanctum REST API berbasis Laravel 13, serta aplikasi seluler Expo.',
    highlights: [
      'Backend terpusat Laravel 13 + Sanctum REST API',
      'Sinkronisasi antara website, dashboard admin, dan aplikasi Expo',
    ],
    tags: ['Laravel 13', 'Sanctum API', 'Expo', 'Tailwind CSS'],
    primaryBtnText: 'Lihat repositori',
    primaryBtnUrl: 'https://github.com/AdhaRafi/mobilku',
  },
  {
    id: 'proj_wengpixel',
    repoName: 'WengPixel',
    title: 'WengPixel — AI Background Remover & Upscaler',
    category: 'mobile',
    categoryBadge: 'Android & AI',
    statusPill: 'Repositori GitHub',
    year: '2026',
    browserUrl: 'github.com/AdhaRafi/WengPixel',
    image: '/assets/images/projects/wengpixel-home.png',
    previewKind: 'image',
    desc: 'Aplikasi Android Jetpack Compose terhubung dengan backend FastAPI dan model ONNX u2net untuk menghapus latar foto menjadi PNG transparan serta upscaling 2x dan 4x.',
    highlights: [
      'Android Photo Picker modern dengan Jetpack Compose',
      'Inferensi model u2net (ONNX Runtime) & pembanding sebelum-sesudah',
    ],
    tags: ['Kotlin', 'Jetpack Compose', 'FastAPI', 'ONNX'],
    primaryBtnText: 'Lihat repositori',
    primaryBtnUrl: 'https://github.com/AdhaRafi/WengPixel',
  },
  {
    id: 'proj_web_smktelkom',
    repoName: 'web_smktelkom',
    title: 'Web SMK Telkom — Astro SSR & Custom Admin',
    category: 'web',
    categoryBadge: 'Web fullstack',
    statusPill: 'Repositori GitHub',
    year: '2026',
    browserUrl: 'github.com/AdhaRafi/web_smktelkom',
    image: '/assets/images/projects/web-smktelkom-live.png',
    previewKind: 'image',
    desc: 'Sistem website sekolah berarsitektur SSR dengan Astro 7 dan React 19 Islands, API backend Express 5 TypeScript, serta Prisma 7 PostgreSQL tanpa CMS pihak ketiga.',
    highlights: [
      'Server-Side Rendering Astro 7 + React 19 Islands',
      'Custom Admin internal dengan Express 5 dan Prisma PostgreSQL',
    ],
    tags: ['Astro 7', 'React 19', 'Express 5', 'Prisma'],
    primaryBtnText: 'Lihat repositori',
    primaryBtnUrl: 'https://github.com/AdhaRafi/web_smktelkom',
  },
  {
    id: 'proj_villa_mawar',
    repoName: 'villa_mawar',
    title: 'Villa Mawar: Sandi Terakhir',
    category: '3d',
    categoryBadge: 'Game & edukasi',
    statusPill: 'Repositori GitHub',
    year: '2026',
    browserUrl: 'github.com/AdhaRafi/villa_mawar',
    image: '/assets/images/projects/villa-mawar-live.png',
    previewKind: 'image',
    desc: 'Game misteri detektif 2D pixel-art berbasis HTML5 Canvas yang memadukan alur investigasi interaktif dengan teka-teki matematika fungsi dan inversi.',
    highlights: [
      'Mesin game 2D pixel-art murni di HTML5 Canvas',
      'Teka-teki fungsi dan inversi terintegrasi dalam narasi detektif',
    ],
    tags: ['JavaScript', 'HTML5 Canvas', 'Pixel Art', 'Game'],
    primaryBtnText: 'Lihat repositori',
    primaryBtnUrl: 'https://github.com/AdhaRafi/villa_mawar',
  },
];
