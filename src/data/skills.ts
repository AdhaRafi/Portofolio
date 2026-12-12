export type TechCategory = 'antarmuka' | 'backend' | 'desain';

export interface TechStackItem {
  name: string;
  category: TechCategory;
  color: string;
  logo: string;
  invertInDark?: boolean;
}

export interface SkillDomain {
  id: string;
  index: string;
  title: string;
  summary: string;
  tools: string[];
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Pengembangan Frontend',
    summary:
      'Membangun antarmuka responsif dan terstruktur dengan Next.js, TypeScript, Tailwind CSS, serta HTML5 dan CSS3 semantik.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & Basis Data',
    summary:
      'Merancang logika server, skema MySQL, autentikasi OAuth, CRUD dinamis, serta integrasi pembayaran digital dan Firebase.',
    tools: ['PHP Native', 'MySQL', 'Firebase', 'Python'],
  },
  {
    id: 'uiux',
    index: '03',
    title: 'Perancangan UI/UX',
    summary:
      'Menyusun alur pengguna, wireframe, sistem token desain, dan prototipe interaktif di Figma sebelum masuk tahap kode.',
    tools: ['Figma', 'Canva'],
  },
  {
    id: 'workflow',
    index: '04',
    title: 'Alur Kerja & Kepemimpinan Tim',
    summary:
      'Mengelola repositori dengan Git dan GitHub serta mengoordinasikan strategi tim dalam proyek kelompok dan kompetisi esports.',
    tools: ['Git', 'GitHub', 'VS Code'],
  },
];

export const TECH_STACK_ITEMS: TechStackItem[] = [
  { name: 'Next.js', category: 'antarmuka', color: '#000000', logo: '/assets/logos/nextjs.svg', invertInDark: true },
  { name: 'TypeScript', category: 'antarmuka', color: '#3178C6', logo: '/assets/logos/typescript.svg' },
  { name: 'Tailwind CSS', category: 'antarmuka', color: '#06B6D4', logo: '/assets/logos/tailwindcss.svg' },
  { name: 'JavaScript', category: 'antarmuka', color: '#F7DF1E', logo: '/assets/logos/javascript.svg' },
  { name: 'HTML5', category: 'antarmuka', color: '#E34F26', logo: '/assets/logos/html5.svg' },
  { name: 'CSS3', category: 'antarmuka', color: '#1572B6', logo: '/assets/logos/css3.svg' },
  { name: 'PHP Native', category: 'backend', color: '#777BB4', logo: '/assets/logos/php.svg' },
  { name: 'MySQL', category: 'backend', color: '#4479A1', logo: '/assets/logos/mysql.svg' },
  { name: 'Firebase', category: 'backend', color: '#FFCA28', logo: '/assets/logos/firebase.svg' },
  { name: 'Python', category: 'backend', color: '#3776AB', logo: '/assets/logos/python.svg' },
  { name: 'Figma', category: 'desain', color: '#F24E1E', logo: '/assets/logos/figma.svg' },
  { name: 'Canva', category: 'desain', color: '#00C4CC', logo: '/assets/logos/canva.svg' },
  { name: 'Git', category: 'desain', color: '#F05032', logo: '/assets/logos/git.svg' },
  { name: 'GitHub', category: 'desain', color: '#24292E', logo: '/assets/logos/github.svg', invertInDark: true },
  { name: 'VS Code', category: 'desain', color: '#007ACC', logo: '/assets/logos/vscode.svg' },
];
