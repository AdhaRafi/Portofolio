export interface Service {
  num: string;
  title: string;
  titleEn: string;
  scope: string;
  scopeEn: string;
  desc: string;
  descEn: string;
  iconName: 'database' | 'code' | 'figma' | 'tool';
}

export const SERVICES_DATA: Service[] = [
  {
    num: '01',
    title: 'Pengembangan Web Fullstack',
    titleEn: 'Fullstack Web Development',
    scope: 'Laravel, Next.js, PostgreSQL & REST API',
    scopeEn: 'Laravel, Next.js, PostgreSQL & REST API',
    desc: 'Membangun aplikasi web fungsional yang terhubung dengan basis data MySQL/PostgreSQL, sistem autentikasi, manajemen CRUD, dan integrasi API.',
    descEn: 'Building production-ready web apps connected to MySQL/PostgreSQL databases, authentication, admin dashboards, and API integrations.',
    iconName: 'database',
  },
  {
    num: '02',
    title: 'Antarmuka Frontend Responsif',
    titleEn: 'Responsive Frontend Engineering',
    scope: 'Next.js, React, TypeScript & Tailwind CSS',
    scopeEn: 'Next.js, React, TypeScript & Tailwind CSS',
    desc: 'Menerjemahkan rancangan menjadi antarmuka web yang cepat, rapi, dan nyaman diakses di layar desktop maupun ponsel.',
    descEn: 'Translating designs into fast, polished, accessible web interfaces that adapt cleanly across desktop and mobile.',
    iconName: 'code',
  },
  {
    num: '03',
    title: 'Perancangan UI/UX & Prototipe',
    titleEn: 'UI/UX Design & Prototyping',
    scope: 'Figma, Wireframe & Design Tokens',
    scopeEn: 'Figma, Wireframes & Design Tokens',
    desc: 'Menyusun alur pengguna, wireframe, dan prototipe klik interaktif di Figma berbasis sistem komponen yang terukur.',
    descEn: 'Structuring user journeys, wireframes, and clickable Figma prototypes backed by scalable component systems.',
    iconName: 'figma',
  },
  {
    num: '04',
    title: 'Pemeliharaan & Optimasi',
    titleEn: 'Maintenance & Optimization',
    scope: 'Refactoring, Audit & Perbaikan Bug',
    scopeEn: 'Refactoring, Audits & Bug Fixing',
    desc: 'Merapikan struktur kode, melacak dan memperbaiki galat, serta meningkatkan konsistensi tampilan lintas perangkat.',
    descEn: 'Refactoring codebases, resolving bugs, and tightening UI consistency and performance across devices.',
    iconName: 'tool',
  },
];
