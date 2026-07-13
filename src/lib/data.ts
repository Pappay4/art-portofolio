import { Project, Experiment, TimelineItem, Skill, NavLink } from "@/types";

// ─── Navigation Links ────────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Playground", href: "/playground" },
  { label: "Contact", href: "/contact" },
];

// ─── Dummy Projects ──────────────────────────────────────────
export const projects: Project[] = [
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    title_id: "Platform E-Commerce",
    description: "A full-featured e-commerce platform built with Next.js, featuring real-time inventory management, payment processing with Stripe, and a custom CMS for product management. The design emphasizes clean product photography and an intuitive checkout flow.",
    description_id: "Platform e-commerce berfitur lengkap yang dibangun dengan Next.js, menampilkan manajemen inventaris real-time, pemrosesan pembayaran dengan Stripe, dan CMS kustom untuk manajemen produk. Desainnya menekankan fotografi produk yang bersih dan alur checkout yang intuitif.",
    shortDescription: "Modern e-commerce with real-time inventory & Stripe payments",
    shortDescription_id: "E-commerce modern dengan inventaris real-time & pembayaran Stripe",
    category: "fullstack",
    thumbnail: "/illustrations/cyberpunk.png",
    images: ["/illustrations/cyberpunk.png", "/illustrations/cyberpunk.png"],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    designTools: ["Figma"],
    role: "Full Stack Developer & Designer",
    role_id: "Full Stack Developer & Desainer",
    duration: "3 months",
    duration_id: "3 bulan",
    client: "Personal Project",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: true,
    codeDetails: {
      architecture: "Monorepo with Next.js App Router, PostgreSQL via Prisma ORM, Stripe webhooks for payment processing.",
      architecture_id: "Monorepo dengan Next.js App Router, PostgreSQL via Prisma ORM, webhook Stripe untuk pemrosesan pembayaran.",
      snippets: [
        {
          language: "typescript",
          label: "Product API Route",
          code: `export async function GET(request: Request) {
  const products = await prisma.product.findMany({
    include: { category: true, images: true },
    orderBy: { createdAt: 'desc' },
  });
  return Response.json(products);
}`
        }
      ]
    },
    designDetails: {
      colorPalette: ["#1a1a2e", "#16213e", "#0f3460", "#e94560"],
      typography: "Inter for body, Playfair Display for headings",
      process: ["User research", "Wireframes", "High-fidelity mockups", "Prototyping"],
      mockups: ["/illustrations/cyberpunk.png"]
    }
  },
  {
    slug: "brand-identity-coffeeshop",
    title: "Coffee Shop Brand Identity",
    title_id: "Identitas Merek Kedai Kopi",
    description: "Complete brand identity design for a premium artisan coffee shop, including logo, color palette, typography system, packaging design, and social media templates. Inspired by Japanese minimalism with warm, earthy tones.",
    description_id: "Desain identitas merek lengkap untuk kedai kopi artisan premium, termasuk logo, palet warna, sistem tipografi, desain kemasan, dan template media sosial. Terinspirasi oleh minimalisme Jepang dengan nada warna bumi yang hangat.",
    shortDescription: "Complete brand identity with Japanese minimalist aesthetics",
    shortDescription_id: "Identitas merek lengkap dengan estetika minimalis Jepang",
    category: "design",
    thumbnail: "/illustrations/cyberpunk.png",
    images: ["/illustrations/cyberpunk.png", "/illustrations/cyberpunk.png"],
    techStack: [],
    designTools: ["Illustrator", "Photoshop", "Figma"],
    role: "Brand Designer",
    role_id: "Desainer Merek",
    duration: "6 weeks",
    duration_id: "6 minggu",
    client: "Kopi Nusantara",
    featured: true,
    designDetails: {
      colorPalette: ["#2C1810", "#8B6914", "#D4A843", "#F5E6CC", "#FAFAF5"],
      typography: "Cormorant Garamond for display, DM Sans for body",
      process: ["Mood board", "Logo sketches", "Digital refinement", "Brand guide"],
      mockups: ["/illustrations/cyberpunk.png"]
    }
  },
  {
    slug: "fantasy-illustration-series",
    title: "Fantasy World Illustration Series",
    title_id: "Seri Ilustrasi Dunia Fantasi",
    description: "A series of digital illustrations depicting fantastical landscapes and characters for a tabletop RPG game. Each piece combines traditional painting techniques with digital tools to create immersive, story-rich visuals.",
    description_id: "Serangkaian ilustrasi digital yang menggambarkan pemandangan dan karakter fantastik untuk game RPG tabletop. Setiap karya menggabungkan teknik melukis tradisional dengan alat digital untuk menciptakan visual yang imersif dan kaya cerita.",
    shortDescription: "Digital illustration series for tabletop RPG worldbuilding",
    shortDescription_id: "Seri ilustrasi digital untuk pembangunan dunia RPG tabletop",
    category: "illustration",
    thumbnail: "/illustrations/cyberpunk.png",
    images: ["/illustrations/cyberpunk.png", "/illustrations/cyberpunk.png"],
    techStack: [],
    designTools: ["Procreate", "Photoshop", "Clip Studio Paint"],
    role: "Illustrator",
    role_id: "Ilustrator",
    duration: "2 months",
    duration_id: "2 bulan",
    client: "Realm of Arcadia (Indie Game)",
    featured: true,
    designDetails: {
      colorPalette: ["#1B0A3C", "#4A1C7A", "#7B3FA0", "#C084FC", "#E9D5FF"],
      typography: "Hand-lettered titles",
      process: ["Concept sketches", "Line art", "Base coloring", "Lighting & effects"],
      mockups: ["/illustrations/cyberpunk.png"]
    }
  },
  {
    slug: "task-management-app",
    title: "Task Management Dashboard",
    title_id: "Dasbor Manajemen Tugas",
    description: "A real-time collaborative task management app with drag-and-drop Kanban boards, team chat, and analytics dashboard. Built for remote teams to stay organized with a beautiful dark-mode-first interface.",
    description_id: "Aplikasi manajemen tugas kolaboratif real-time dengan papan Kanban seret-dan-lepas, obrolan tim, dan dasbor analitik. Dibangun untuk tim jarak jauh agar tetap terorganisir dengan antarmuka yang mengutamakan mode gelap.",
    shortDescription: "Real-time Kanban board with team collaboration features",
    shortDescription_id: "Papan Kanban real-time dengan fitur kolaborasi tim",
    category: "fullstack",
    thumbnail: "/illustrations/cyberpunk.png",
    images: ["/illustrations/cyberpunk.png"],
    techStack: ["React", "Node.js", "Socket.io", "MongoDB", "Tailwind CSS"],
    role: "Full Stack Developer",
    role_id: "Full Stack Developer",
    duration: "2 months",
    duration_id: "2 bulan",
    client: "Personal Project",
    githubUrl: "https://github.com/example/taskapp",
    featured: false,
    codeDetails: {
      architecture: "MERN stack with Socket.io for real-time sync, JWT auth, and React DnD for Kanban.",
      architecture_id: "Stack MERN dengan Socket.io untuk sinkronisasi real-time, autentikasi JWT, dan React DnD untuk Kanban.",
      snippets: [
        {
          language: "typescript",
          label: "WebSocket Event Handler",
          code: `socket.on('task:move', async ({ taskId, newColumn }) => {
  await Task.findByIdAndUpdate(taskId, { column: newColumn });
  socket.to(roomId).emit('task:updated', { taskId, newColumn });
});`
        }
      ]
    }
  },
  {
    slug: "music-app-ui-design",
    title: "Music Streaming App UI",
    title_id: "UI Aplikasi Streaming Musik",
    description: "UI/UX design for a music streaming application with focus on gesture-based navigation, personalized recommendations, and an immersive full-screen player with lyric sync.",
    description_id: "Desain UI/UX untuk aplikasi streaming musik dengan fokus pada navigasi berbasis gestur, rekomendasi yang dipersonalisasi, dan pemutar layar penuh yang imersif dengan sinkronisasi lirik.",
    shortDescription: "Immersive music app UI with gesture navigation",
    shortDescription_id: "UI aplikasi musik imersif dengan navigasi gestur",
    category: "design",
    thumbnail: "/illustrations/cyberpunk.png",
    images: ["/illustrations/cyberpunk.png"],
    techStack: [],
    designTools: ["Figma", "After Effects"],
    role: "UI/UX Designer",
    role_id: "Desainer UI/UX",
    duration: "4 weeks",
    duration_id: "4 minggu",
    client: "Personal Concept",
    featured: false,
    designDetails: {
      colorPalette: ["#0D0D0D", "#1DB954", "#535353", "#B3B3B3", "#FFFFFF"],
      typography: "Circular Std for all text",
      process: ["Competitor analysis", "User flows", "Wireframes", "Motion prototypes"],
      mockups: ["/illustrations/cyberpunk.png"]
    }
  },
  {
    slug: "character-design-collection",
    title: "Character Design Collection",
    title_id: "Koleksi Desain Karakter",
    description: "A collection of original character designs for animation and game development. Each character has a fully developed backstory, expression sheet, and turnaround reference.",
    description_id: "Koleksi desain karakter orisinal untuk animasi dan pengembangan game. Setiap karakter memiliki latar belakang yang berkembang penuh, lembar ekspresi, dan referensi berputar.",
    shortDescription: "Original character designs for animation & games",
    shortDescription_id: "Desain karakter orisinal untuk animasi & game",
    category: "illustration",
    thumbnail: "/illustrations/cyberpunk.png",
    images: ["/illustrations/cyberpunk.png"],
    techStack: [],
    designTools: ["Procreate", "Illustrator"],
    role: "Character Designer",
    role_id: "Desainer Karakter",
    duration: "Ongoing",
    duration_id: "Berjalan",
    client: "Personal",
    featured: false,
    designDetails: {
      colorPalette: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      typography: "Custom hand-lettered",
      process: ["Thumbnail sketches", "Silhouette study", "Detail pass", "Color exploration"],
      mockups: []
    }
  }
];

// ─── Experiments (Playground) ────────────────────────────────
export const experiments: Experiment[] = [
  {
    slug: "css-morphing-shapes",
    title: "CSS Morphing Shapes",
    title_id: "Bentuk Morphing CSS",
    description: "Pure CSS animated shapes that morph between geometric forms using clip-path transitions.",
    description_id: "Bentuk animasi CSS murni yang berubah wujud antara bentuk geometris menggunakan transisi clip-path.",
    category: "css-art",
    thumbnail: "/images/playground/morph-thumb.jpg",
  },
  {
    slug: "particle-cursor",
    title: "Particle Cursor Trail",
    title_id: "Jejak Kursor Partikel",
    description: "Canvas-based particle system that follows your cursor and reacts to click events.",
    description_id: "Sistem partikel berbasis Canvas yang mengikuti kursor Anda dan bereaksi terhadap peristiwa klik.",
    category: "micro-interaction",
    thumbnail: "/images/playground/particle-thumb.jpg",
  },
  {
    slug: "3d-card-stack",
    title: "3D Card Stack",
    title_id: "Tumpukan Kartu 3D",
    description: "Interactive 3D card carousel built with Three.js and custom shaders.",
    description_id: "Korsel kartu 3D interaktif yang dibangun dengan Three.js dan shader khusus.",
    category: "webgl",
    thumbnail: "/images/playground/card-thumb.jpg",
  },
  {
    slug: "memory-match",
    title: "Memory Match Game",
    title_id: "Game Pencocokan Memori",
    description: "A simple memory card matching game with custom illustrations and smooth flip animations.",
    description_id: "Permainan mencocokkan kartu memori sederhana dengan ilustrasi kustom dan animasi balik yang halus.",
    category: "mini-game",
    thumbnail: "/images/playground/memory-thumb.jpg",
  },
];

// ─── Timeline ────────────────────────────────────────────────
export const timeline: TimelineItem[] = [
  {
    year: "2024 - Saat Ini",
    title: "Freelance Full-Stack Developer & Illustrator",
    title_id: "Freelance Full-Stack Developer & Illustrator",
    description: "Building interactive web applications, designing visual assets, and integrating third-party APIs.",
    description_id: "Membangun aplikasi web interaktif, merancang aset visual, dan mengintegrasikan API pihak ketiga.",
    type: "career",
  },
  {
    year: "2021 - 2025",
    title: "Computer Science (S1)",
    title_id: "Teknik Informatika S1",
    description: "Muhadi Setiabudi University (GPA 3.73). Software development, Algorithms, Databases, and Networking.",
    description_id: "Universitas Muhadi Setiabudi (IPK 3.73). Pengembangan perangkat lunak, Algoritma, Basis Data, dan Jaringan.",
    type: "education",
  },
  {
    year: "2018 - 2025",
    title: "Administration & Operational Staff",
    title_id: "Staf Administrasi & Operasional",
    description: "KPRI KAKANDA Kemenag Brebes Cooperative. Managing daily administration, serving members, and digitizing cooperative reports.",
    description_id: "Koperasi KPRI KAKANDA Kemenag Brebes. Mengelola administrasi harian, melayani anggota, dan digitalisasi laporan koperasi.",
    type: "career",
  },
  {
    year: "2015 - 2016",
    title: "Drafter & 3D Visualizer",
    title_id: "Drafter & 3D Visualizer",
    description: "PT Charisma Maestro Indonesia Architecture Studio. 3D modeling and rendering of interior/exterior visualizations.",
    description_id: "PT Charisma Maestro Indonesia Studio Arsitektur. Pemodelan 3D dan rendering visualisasi interior/eksterior.",
    type: "career",
  },
];

// ─── Skills ──────────────────────────────────────────────────
export const skills: Skill[] = [
  // Development
  { name: "React.js", level: 90, category: "development" },
  { name: "Next.js", level: 85, category: "development" },
  { name: "Python", level: 80, category: "development" },
  { name: "MySQL", level: 80, category: "development" },
  { name: "Data Analyst", level: 75, category: "development" },
  // Design
  { name: "3D Modeling", level: 85, category: "design" },
  { name: "Desain Visual", level: 85, category: "design" },
  { name: "Adobe Photoshop", level: 80, category: "design" },
  { name: "Adobe Illustrator", level: 80, category: "design" },
  { name: "Clip Studio Paint", level: 75, category: "design" },
  // Other
  { name: "Manajemen Administrasi", level: 90, category: "other" },
];

// ─── Helper functions ────────────────────────────────────────
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: Project["category"]): Project[] {
  return projects.filter((p) => p.category === category);
}

export function getExperimentBySlug(slug: string): Experiment | undefined {
  return experiments.find((e) => e.slug === slug);
}
