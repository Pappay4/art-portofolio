# Frontend Implementation Plan — Portfolio Art Website

Rencana implementasi bagian **frontend** untuk website portofolio hybrid (Full Stack Developer + Graphic Designer/Illustrator). Dokumen ini fokus pada **UI/UX design system**, **navigasi**, dan **arsitektur komponen**.

---

## Tech Stack Frontend

| Layer | Technology | Alasan |
|---|---|---|
| Framework | **Next.js 15+ (App Router, TypeScript)** | SSR/SSG untuk SEO, performa, dan routing modern |
| Styling | **Tailwind CSS 4** + **CSS Modules** | Tailwind untuk utility cepat, CSS Modules untuk animasi kompleks |
| Animation | **Framer Motion 12+** | Transisi komponen, layout animation, page transitions |
| Scroll Animation | **GSAP + ScrollTrigger** | Scroll-triggered animations, parallax, timeline |
| 3D (Hero) | **Three.js / React Three Fiber** | Hero section interaktif WebGL |
| Dark Mode | **next-themes** | Persistent theme dengan custom transition |
| Icons/Assets | **Custom SVG** (bukan FontAwesome) | Menunjukkan skill ilustrasi |
| Font | **Google Fonts (Inter + satu display font)** | Tipografi premium |

---

## User Review Required

> [!IMPORTANT]
> **Bahasa Website**: Apakah konten website akan dalam Bahasa Inggris, Bahasa Indonesia, atau bilingual? Ini mempengaruhi copywriting dan SEO strategy.

> [!IMPORTANT]
> **Content / Data**: Untuk fase awal ini, saya akan menggunakan data dummy (placeholder projects, bio text, dll). Apakah Anda sudah memiliki konten yang siap (foto, deskripsi proyek, ilustrasi) atau kita gunakan dummy dulu?

> [!WARNING]
> **Backend Contact Form**: Sesuai permintaan, plan ini hanya mencakup frontend. Backend (Node.js/Express + PostgreSQL untuk contact form) akan direncanakan terpisah. Frontend form akan disiapkan dengan validasi client-side dan siap diintegrasikan.

---

## Open Questions

1. **Warna Brand**: Apakah Anda sudah memiliki palet warna brand? Jika belum, saya akan membuat color system yang modern dan sesuai dengan persona "creative developer".
2. **Domain / Deployment**: Apakah akan di-deploy ke Vercel, atau platform lain?
3. **Konten Playground/Lab**: Apakah Anda sudah memiliki ide spesifik untuk eksperimen di halaman Lab? (CSS art, mini-game, dll)
4. **CMS**: Apakah ingin menggunakan Headless CMS (Sanity/Strapi) dari awal, atau hard-code data dulu untuk MVP?

---

## Navigasi & Sitemap

```mermaid
graph TD
    A["🏠 Landing Page (/)"] --> B["👤 About (/about)"]
    A --> C["💼 Portfolio (/portfolio)"]
    A --> D["🧪 Playground (/playground)"]
    A --> E["📬 Contact (/contact)"]
    C --> F["📄 Project Detail (/portfolio/[slug])"]
    D --> G["🎮 Experiment Detail (/playground/[slug])"]

    style A fill:#6366f1,color:#fff
    style C fill:#8b5cf6,color:#fff
    style F fill:#a78bfa,color:#fff
```

### Navigasi Detail

| Route | Tipe | Deskripsi |
|---|---|---|
| `/` | Static Page | Hero + preview sections (About teaser, Featured Projects, CTA) |
| `/about` | Static Page | Full bio, timeline, skills, tech stack |
| `/portfolio` | Dynamic Page | Grid/filter semua proyek dengan kategori |
| `/portfolio/[slug]` | Dynamic Page | Detail proyek dengan Code/Design toggle |
| `/playground` | Static Page | Grid eksperimen kreatif |
| `/playground/[slug]` | Dynamic Page | Detail eksperimen individual |
| `/contact` | Static Page | Form kontak + social links |

### Navigation Component

- **Desktop**: Sticky navbar transparan di atas, dengan efek blur/glassmorphism saat scroll.
- **Mobile**: Hamburger menu dengan full-screen overlay animation.
- **Active state**: Indikator halaman aktif dengan animated underline.
- **Scroll progress**: Progress bar tipis di bagian atas halaman.
- **Logo**: Custom illustrated logo/monogram.

---

## UI/UX Design System

### Color Palette

```
Light Mode:
├── Background:     #FAFAFA (off-white)
├── Surface:        #FFFFFF
├── Primary:        #6366F1 (Indigo 500)
├── Primary Hover:  #4F46E5 (Indigo 600)
├── Accent:         #F59E0B (Amber 500) — untuk highlight/CTA
├── Text Primary:   #1E1B4B (Indigo 950)
├── Text Secondary: #6B7280 (Gray 500)
├── Border:         #E5E7EB (Gray 200)

Dark Mode:
├── Background:     #0F0D1A (deep purple-black)
├── Surface:        #1A1730
├── Primary:        #818CF8 (Indigo 400)
├── Primary Hover:  #A5B4FC (Indigo 300)
├── Accent:         #FBBF24 (Amber 400)
├── Text Primary:   #F1F0FF
├── Text Secondary: #9CA3AF (Gray 400)
├── Border:         #2D2A42
```

### Typography

| Element | Font | Size | Weight |
|---|---|---|---|
| Display / Hero | **Outfit** (Google Fonts) | 64–80px | 700 (Bold) |
| Headings (H1–H3) | **Outfit** | 32–48px | 600 (Semibold) |
| Body | **Inter** | 16–18px | 400 (Regular) |
| Code / Mono | **JetBrains Mono** | 14px | 400 |
| Caption / Small | **Inter** | 12–14px | 400 |

### Spacing System (8px grid)

```
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px
--space-5:  20px
--space-6:  24px
--space-8:  32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
--space-20: 80px
--space-24: 96px
```

### Border Radius

```
--radius-sm: 6px    (buttons, inputs)
--radius-md: 12px   (cards)
--radius-lg: 20px   (modals, sections)
--radius-xl: 28px   (hero elements)
--radius-full: 9999px (pills, avatars)
```

### Shadows & Effects

```
--shadow-sm:  0 1px 2px rgba(0,0,0,0.05)
--shadow-md:  0 4px 6px -1px rgba(0,0,0,0.1)
--shadow-lg:  0 10px 25px -5px rgba(0,0,0,0.15)
--shadow-glow: 0 0 30px rgba(99,102,241,0.3)  /* primary glow */

/* Glassmorphism */
--glass-bg:   rgba(255,255,255,0.05)
--glass-blur: blur(16px)
--glass-border: 1px solid rgba(255,255,255,0.1)
```

---

## Proposed Changes — Komponen & Halaman

### 1. Project Setup & Configuration

#### [NEW] Project initialization
- `npx create-next-app@latest ./` dengan TypeScript, Tailwind CSS, App Router, ESLint
- Install dependencies: `framer-motion`, `gsap`, `@react-three/fiber`, `@react-three/drei`, `next-themes`
- Setup folder structure

#### [NEW] Folder Structure
```
src/
├── app/
│   ├── layout.tsx          # Root layout + providers
│   ├── page.tsx            # Landing page
│   ├── about/page.tsx
│   ├── portfolio/
│   │   ├── page.tsx        # Portfolio grid
│   │   └── [slug]/page.tsx # Project detail
│   ├── playground/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileMenu.tsx
│   │   └── ScrollProgress.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── FilterTabs.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── CustomCursor.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx        # Three.js hero
│   │   ├── AboutPreview.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── SkillsShowcase.tsx
│   │   └── CTASection.tsx
│   ├── portfolio/
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectGrid.tsx
│   │   ├── CodeDesignToggle.tsx
│   │   └── TechStackBadges.tsx
│   ├── three/
│   │   ├── HeroCanvas.tsx
│   │   └── FloatingShapes.tsx
│   └── animations/
│       ├── PageTransition.tsx
│       ├── FadeInOnScroll.tsx
│       └── StaggerChildren.tsx
├── styles/
│   ├── globals.css          # Tailwind + custom properties
│   └── animations.module.css
├── lib/
│   ├── data.ts              # Static project data (MVP)
│   └── utils.ts
├── hooks/
│   ├── useScrollDirection.ts
│   ├── useMousePosition.ts
│   └── useMediaQuery.ts
├── types/
│   └── index.ts
└── public/
    ├── fonts/
    ├── images/
    └── illustrations/
```

---

### 2. Layout & Navigation Components

#### [NEW] `src/components/layout/Navbar.tsx`
Navbar dengan fitur:
- **Glassmorphism effect**: Background transparan + blur yang muncul saat scroll
- **Scroll-aware**: Menyusut (compact) saat user scroll ke bawah, expand saat di atas
- **Logo animated**: Custom SVG logo dengan hover animation
- **Nav links**: Smooth animated underline indicator pada active page
- **Theme toggle**: Custom sun/moon toggle dengan circle-reveal transition
- **Mobile**: Hamburger icon yang morph menjadi X dengan animated menu overlay
- **Scroll progress bar**: Garis tipis indigo di atas navbar menunjukkan posisi scroll

#### [NEW] `src/components/layout/Footer.tsx`
- Social media links dengan custom SVG icons (GitHub, LinkedIn, Behance, Dribbble)
- Mini CTA "Let's work together"
- Copyright dengan tahun dinamis
- Subtle animated gradient border di atas

#### [NEW] `src/components/layout/MobileMenu.tsx`
- Full-screen overlay dengan backdrop blur
- Menu items muncul dengan stagger animation (Framer Motion)
- Social links di bagian bawah
- Close saat klik link (auto-navigate)

#### [NEW] `src/components/layout/ScrollProgress.tsx`
- Thin progress bar di top of viewport
- Warna primary gradient
- Smooth update menggunakan `requestAnimationFrame`

---

### 3. Landing Page (Hero Section) — `/`

#### [NEW] `src/app/page.tsx`
Halaman landing terdiri dari beberapa sections yang di-scroll:

**Section 1: Hero**
- Full viewport height (100vh)
- Three.js canvas background dengan floating geometric shapes yang bergerak mengikuti mouse (parallax)
- Headline besar: *"Crafting Digital Experiences with Clean Code and Custom Illustrations"*
- Sub-headline: Deskripsi singkat 1–2 kalimat
- Dua CTA button: "View My Work" → `/portfolio`, "Get In Touch" → `/contact`
- Scroll indicator animated arrow di bawah
- Custom cursor effect: cursor berubah menjadi blob/circle yang mengikuti mouse

**Section 2: About Preview**
- Layout split: Kiri = avatar/ilustrasi diri (animated), Kanan = teks singkat
- 2–3 highlight stats (misal: "5+ Projects", "3 Years Experience", "Full Stack + Design")
- CTA: "Read More About Me" → `/about`
- Scroll-triggered fade-in animation

**Section 3: Featured Projects**
- Heading: "Selected Works"
- 3–4 project cards terbaik dalam layout grid asimetris
- Setiap card memiliki:
  - Thumbnail image dengan hover zoom effect
  - Title, kategori badge (Dev / Design / Illustration)
  - Subtle parallax pada hover
- CTA: "View All Projects" → `/portfolio`

**Section 4: Skills Showcase**
- Visual animated skill bars atau interactive skill cloud
- Dibagi: "Development" (React, Node, PostgreSQL, dll) dan "Design" (Figma, Illustrator, dll)
- Animated icons/illustrations custom

**Section 5: CTA Section**
- Full-width section dengan gradient background
- Headline: "Have a project in mind? Let's create something amazing together."
- CTA button besar ke `/contact`
- Floating custom illustrations di background

---

### 4. About Page — `/about`

#### [NEW] `src/app/about/page.tsx`
- **Hero mini**: Nama + tagline + avatar/foto
- **Bio section**: Cerita narasi tentang latar belakang S1 Teknik Informatika → passion desain/ilustrasi
- **Timeline**: Vertical timeline interaktif (pendidikan + karir) dengan scroll-triggered animations
  - Setiap node: tahun, title, deskripsi singkat, ikon custom
- **Tech Stack Grid**: Grid ikon teknologi dengan tooltip nama + level
- **Philosophy / Values**: 2–3 card tentang prinsip kerja
- **Download CV**: Button untuk download resume/CV (PDF)

---

### 5. Portfolio Page — `/portfolio`

#### [NEW] `src/app/portfolio/page.tsx`
- **Filter tabs** di atas: All | Full Stack | Graphic Design | Illustrations
  - Filter menggunakan React state (tanpa reload)
  - Animated pill indicator yang slide ke tab aktif
  - Cards animate in/out dengan Framer Motion `AnimatePresence` + layout animation
- **Project Grid**: Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)
  - Masonry-style layout untuk variasi visual
  - Setiap `ProjectCard`:
    - Thumbnail dengan hover overlay (judul + kategori + arrow icon)
    - Smooth scale + shadow transition on hover
    - Klik → navigate ke detail page dengan shared layout animation

#### [NEW] `src/app/portfolio/[slug]/page.tsx`
- **Hero image** full-width dengan project title overlay
- **Code vs Design Toggle** (fitur signature):
  - Toggle button stylish di atas konten
  - **Design view**: Mockup, screenshots, palet warna, tipografi, proses sketsa
  - **Code view**: Tech stack badges, arsitektur diagram, code snippets (syntax highlighted), folder structure
  - Smooth crossfade transition antara kedua view
- **Project info**: Deskripsi, role, durasi, client/personal
- **Links**: GitHub repo, Live demo (button prominent)
- **Navigation**: Previous / Next project arrows
- **Related projects**: 2–3 project cards terkait di bawah

---

### 6. Playground Page — `/playground`

#### [NEW] `src/app/playground/page.tsx`
- Heading: "Creative Lab" / "Playground"
- Deskripsi: "A space for creative experiments, micro-interactions, and code art."
- Grid eksperimen dengan preview thumbnails
- Setiap card menunjukkan mini preview (animated thumbnail)
- Kategori: CSS Art, Micro-interactions, WebGL, Mini Games

---

### 7. Contact Page — `/contact`

#### [NEW] `src/app/contact/page.tsx`
- **Split layout**: Kiri = form, Kanan = info & ilustrasi
- **Form fields**: Name, Email, Subject (dropdown), Message
  - Real-time validation (client-side)
  - Animated error/success states
  - Submit button dengan loading state animation
  - Success state: Konfirmasi ilustrasi custom
- **Contact info**: Email, lokasi, availability status
- **Social links**: Dengan custom SVG icons
- **Map atau ilustrasi**: Ilustrasi custom atau animasi ringan

---

### 8. Shared Animation Components

#### [NEW] `src/components/animations/PageTransition.tsx`
- Framer Motion `AnimatePresence` wrapper
- Fade + slide transition antar halaman
- Exit animation sebelum route change

#### [NEW] `src/components/animations/FadeInOnScroll.tsx`
- Intersection Observer + Framer Motion
- Reusable wrapper: fade up, fade in, slide in dari kiri/kanan
- Configurable: delay, duration, threshold

#### [NEW] `src/components/animations/StaggerChildren.tsx`
- Container yang animate children satu per satu (stagger)
- Untuk list items, grid items, dll

---

### 9. Dark/Light Mode — Custom Transition

#### [NEW] `src/components/ui/ThemeToggle.tsx`
- Toggle button dengan custom sun/moon SVG icon
- **Circle reveal transition**: Saat toggle, efek circle expand dari posisi toggle button menggunakan CSS `clip-path` animation
- Ilustrasi di hero section berubah (siang → malam) saat theme switch
- Persistence via `next-themes` (localStorage)

---

### 10. Custom Cursor

#### [NEW] `src/components/ui/CustomCursor.tsx`
- Cursor custom hanya di desktop (hide di mobile/touch)
- Default: Small dot + larger circle yang follow dengan smooth delay
- Hover state: Circle membesar saat hover interactive elements
- Blend mode: `mix-blend-mode: difference` untuk kontras

---

## Verification Plan

### Automated Tests
```bash
# Type checking
npx tsc --noEmit

# Linting
npx next lint

# Build check (memastikan SSR/SSG berjalan)
npm run build

# Lighthouse CI (target score 90+)
npx lighthouse http://localhost:3000 --output=json
```

### Manual Verification
- ✅ Responsive check: Mobile (375px), Tablet (768px), Desktop (1440px)
- ✅ Dark/Light mode transition smooth di semua halaman
- ✅ Navigasi antar halaman smooth (page transitions)
- ✅ Filter portfolio bekerja tanpa reload, animasi smooth
- ✅ Code/Design toggle transition di project detail
- ✅ Custom cursor muncul di desktop, hidden di mobile
- ✅ Scroll animations trigger di waktu yang tepat
- ✅ Three.js hero render tanpa error di berbagai browser
- ✅ Keyboard navigation accessible (tab, enter, escape)
- ✅ Lighthouse score ≥ 90 untuk Performance, Accessibility, Best Practices, SEO
