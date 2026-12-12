export interface Service {
  num: string;
  title: string;
  scope: string;
  desc: string;
  iconName: 'database' | 'code' | 'figma' | 'tool';
}

export const SERVICES_DATA: Service[] = [
  {
    num: '01',
    title: 'Pengembangan Web Fullstack',
    scope: 'PHP, MySQL, OAuth & Payment API',
    desc: 'Membangun aplikasi web fungsional yang terhubung dengan basis data MySQL, sistem autentikasi, manajemen CRUD, dan gerbang pembayaran digital.',
    iconName: 'database',
  },
  {
    num: '02',
    title: 'Antarmuka Frontend Responsif',
    scope: 'Next.js, TypeScript & Tailwind CSS',
    desc: 'Menerjemahkan rancangan menjadi antarmuka web yang cepat, rapi, dan nyaman diakses di layar desktop maupun ponsel.',
    iconName: 'code',
  },
  {
    num: '03',
    title: 'Perancangan UI/UX & Prototipe',
    scope: 'Figma, Wireframe & Design Tokens',
    desc: 'Menyusun alur pengguna, wireframe, dan prototipe klik interaktif di Figma berbasis sistem komponen yang terukur.',
    iconName: 'figma',
  },
  {
    num: '04',
    title: 'Pemeliharaan & Optimasi',
    scope: 'Refactoring, Audit & Perbaikan Bug',
    desc: 'Merapikan struktur kode, melacak dan memperbaiki galat, serta meningkatkan konsistensi tampilan lintas perangkat.',
    iconName: 'tool',
  },
];
