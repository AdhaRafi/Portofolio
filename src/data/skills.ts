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
  titleEn: string;
  summary: string;
  summaryEn: string;
  tools: string[];
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Pengembangan Frontend & Mobile',
    titleEn: 'Frontend & Mobile Development',
    summary:
      'Membangun antarmuka responsif, pengalaman 3D interaktif, dan aplikasi mobile dengan Next.js, React, Astro, TypeScript, Tailwind CSS, Three.js, hingga Kotlin Jetpack Compose.',
    summaryEn:
      'Building responsive interfaces, interactive 3D experiences, and mobile apps with Next.js, React, Astro, TypeScript, Tailwind CSS, Three.js, and Kotlin Jetpack Compose.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Astro', 'Three.js', 'Kotlin'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & Basis Data',
    titleEn: 'Backend & Databases',
    summary:
      'Merancang aplikasi fullstack dan REST API dengan Laravel (Livewire, Filament, Inertia, Sanctum), PHP, Express, FastAPI, serta basis data PostgreSQL, MySQL, Supabase, Prisma, dan Firebase.',
    summaryEn:
      'Architecting fullstack apps and REST APIs with Laravel (Livewire, Filament, Inertia, Sanctum), PHP, Express, FastAPI, plus PostgreSQL, MySQL, Supabase, Prisma, and Firebase.',
    tools: ['Laravel', 'PHP', 'Express', 'FastAPI', 'PostgreSQL', 'MySQL', 'Supabase', 'Prisma'],
  },
  {
    id: 'uiux',
    index: '03',
    title: 'Perancangan UI/UX',
    titleEn: 'UI/UX Design',
    summary:
      'Menyusun alur pengguna, wireframe, sistem token desain, dan prototipe interaktif di Figma sebelum masuk tahap kode.',
    summaryEn:
      'Designing user flows, wireframes, design token systems, and interactive Figma prototypes before writing code.',
    tools: ['Figma', 'Canva'],
  },
  {
    id: 'workflow',
    index: '04',
    title: 'Alur Kerja & Kolaborasi Tim',
    titleEn: 'Workflow & Collaboration',
    summary:
      'Mengelola repositori dengan Git dan GitHub, pengembangan lintas platform dengan Expo, dokumentasi kode yang rapi, serta kolaborasi pengerjaan proyek perangkat lunak.',
    summaryEn:
      'Managing repositories with Git and GitHub, cross-platform builds with Expo, clean documentation, and collaborative software delivery.',
    tools: ['Git', 'GitHub', 'Expo', 'VS Code'],
  },
];

export const TECH_STACK_ITEMS: TechStackItem[] = [
  // Antarmuka & frontend (10 items)
  { name: 'Next.js', category: 'antarmuka', color: '#000000', logo: '/assets/logos/nextjs.svg', invertInDark: true },
  { name: 'React', category: 'antarmuka', color: '#61DAFB', logo: '/assets/logos/react.svg' },
  { name: 'TypeScript', category: 'antarmuka', color: '#3178C6', logo: '/assets/logos/typescript.svg' },
  { name: 'Tailwind CSS', category: 'antarmuka', color: '#06B6D4', logo: '/assets/logos/tailwindcss.svg' },
  { name: 'Astro', category: 'antarmuka', color: '#FF5D01', logo: '/assets/logos/astro.svg', invertInDark: true },
  { name: 'Three.js', category: 'antarmuka', color: '#000000', logo: '/assets/logos/threejs.svg', invertInDark: true },
  { name: 'JavaScript', category: 'antarmuka', color: '#F7DF1E', logo: '/assets/logos/javascript.svg' },
  { name: 'Kotlin', category: 'antarmuka', color: '#7F52FF', logo: '/assets/logos/kotlin.svg' },
  { name: 'HTML5', category: 'antarmuka', color: '#E34F26', logo: '/assets/logos/html5.svg' },
  { name: 'CSS3', category: 'antarmuka', color: '#1572B6', logo: '/assets/logos/css3.svg' },

  // Backend & basis data (10 items)
  { name: 'Laravel', category: 'backend', color: '#FF2D20', logo: '/assets/logos/laravel.svg' },
  { name: 'PHP', category: 'backend', color: '#777BB4', logo: '/assets/logos/php.svg' },
  { name: 'Express', category: 'backend', color: '#000000', logo: '/assets/logos/express.svg', invertInDark: true },
  { name: 'FastAPI', category: 'backend', color: '#009688', logo: '/assets/logos/fastapi.svg' },
  { name: 'Python', category: 'backend', color: '#3776AB', logo: '/assets/logos/python.svg' },
  { name: 'PostgreSQL', category: 'backend', color: '#4169E1', logo: '/assets/logos/postgresql.svg' },
  { name: 'MySQL', category: 'backend', color: '#4479A1', logo: '/assets/logos/mysql.svg' },
  { name: 'Supabase', category: 'backend', color: '#3ECF8E', logo: '/assets/logos/supabase.svg' },
  { name: 'Prisma', category: 'backend', color: '#2D3748', logo: '/assets/logos/prisma.svg', invertInDark: true },
  { name: 'Firebase', category: 'backend', color: '#FFCA28', logo: '/assets/logos/firebase.svg' },

  // Desain & alur kerja (6 items)
  { name: 'Figma', category: 'desain', color: '#F24E1E', logo: '/assets/logos/figma.svg' },
  { name: 'Canva', category: 'desain', color: '#00C4CC', logo: '/assets/logos/canva.svg' },
  { name: 'Expo', category: 'desain', color: '#000020', logo: '/assets/logos/expo.svg', invertInDark: true },
  { name: 'Git', category: 'desain', color: '#F05032', logo: '/assets/logos/git.svg' },
  { name: 'GitHub', category: 'desain', color: '#24292E', logo: '/assets/logos/github.svg', invertInDark: true },
  { name: 'VS Code', category: 'desain', color: '#007ACC', logo: '/assets/logos/vscode.svg' },
];
