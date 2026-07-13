# Frontend Plan: Portfolio Seni — UI/UX & Navigasi

Portfolio seni minimalis bergaya **yoneyamai.com** menggunakan **Astro**, desain monokrom, dan sidebar fixed navigation.

---

## Proposed Changes

### 1. Project Setup & Foundation

#### [NEW] Astro Project Initialization

Inisialisasi project Astro dengan konfigurasi:
- **Astro** dengan TypeScript (strict)
- **Alpine.js** integration via `@astrojs/alpinejs`
- **GSAP** untuk animasi premium
- Sitemap otomatis via `@astrojs/sitemap`

```
Portofolio-art/
├── src/
│   ├── layouts/
│   │   └── Layout.astro          ← Base layout (head, splash, nav, slot)
│   ├── components/
│   │   ├── Splash.astro          ← Cinematic splash screen
│   │   ├── Sidebar.astro         ← Desktop fixed sidebar
│   │   ├── MobileHeader.astro    ← Mobile sticky header
│   │   ├── MobileMenu.astro      ← Mobile fullscreen overlay menu
│   │   ├── GalleryGrid.astro     ← Grid karya seni
│   │   ├── GalleryItem.astro     ← Individual gallery card
│   │   └── Pagination.astro      ← Navigasi halaman
│   ├── pages/
│   │   ├── index.astro           ← Home (semua karya)
│   │   ├── category/
│   │   │   └── [category]/
│   │   │       └── [page].astro  ← Halaman kategori dinamis
│   │   └── about.astro           ← Halaman About
│   ├── styles/
│   │   ├── global.css            ← Reset + CSS Variables + typography
│   │   ├── splash.css            ← Splash screen styles
│   │   ├── sidebar.css           ← Sidebar navigation styles
│   │   ├── mobile.css            ← Mobile header & menu styles
│   │   └── gallery.css           ← Gallery grid & card styles
│   ├── scripts/
│   │   ├── splash.ts             ← Splash animation logic (GSAP)
│   │   ├── navigation.ts         ← SPA-like navigation transitions
│   │   └── gallery.ts            ← Gallery interactions & lazy loading
│   └── data/
│       └── works.json            ← Data karya seni (sementara, sebelum CMS)
├── public/
│   ├── videos/
│   │   ├── splash-sign.mp4       ← Video signature/logo
│   │   ├── splash-desktop.mp4    ← Splash ilustrasi (desktop)
│   │   └── splash-mobile.mp4     ← Splash ilustrasi (mobile)
│   └── fonts/                    ← Self-hosted fonts (jika ada)
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

### 2. Design System

#### [NEW] `src/styles/global.css` — Foundation

**Color Palette (Monochrome):**

```css
:root {
  /* Colors — Monochrome */
  --c-bg:        #ffffff;
  --c-bg-overlay: rgba(255, 255, 255, 0.97);
  --c-surface:   #fafafa;
  --c-text:      #808080;
  --c-text-on:   #000000;
  --c-text-muted: #b0b0b0;
  --c-border:    #e5e5e5;
  --c-accent:    #333333;

  /* Typography */
  --ff-sans:  'Inter', 'Helvetica Neue', sans-serif;
  --ff-jp:    'Noto Sans JP', sans-serif;
  --fs-xs:    10px;
  --fs-sm:    11px;
  --fs-base:  12px;
  --fs-md:    14px;
  --fs-lg:    18px;
  --fs-xl:    24px;
  --fs-2xl:   clamp(28px, 4vw, 48px);  /* Fluid heading */

  /* Spacing */
  --pad:      20px;
  --pad-lg:   50px;
  --sidebar-w: 110px;
  --sidebar-offset: 50px;

  /* Transitions */
  --ease-out:     cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out:  cubic-bezier(0.65, 0, 0.35, 1);
  --dur-fast:     200ms;
  --dur-normal:   400ms;
  --dur-slow:     800ms;

  /* Z-index scale */
  --z-gallery:    1;
  --z-sidebar:    10;
  --z-mob-header: 20;
  --z-mob-menu:   15;
  --z-splash:     100;
}

@media (min-width: 640px) {
  :root {
    --pad: 50px;
  }
}
```

**Typography System:**
- **Body text**: Inter (Google Fonts) — sans-serif bersih, 12px base
- **Japanese text**: Noto Sans JP — class `.f-jp` dengan `font-weight: 300`
- `font-feature-settings: "palt"` untuk spacing huruf Jepang proporsional
- `-webkit-font-smoothing: antialiased` untuk render halus

**CSS Reset:**
- Box-sizing inherit, margin/padding 0
- `overscroll-behavior: none` — mencegah bounce scroll
- `user-select: none` pada gambar/video/svg
- Image/video default: `display: block; width: 100%`

---

### 3. Navigasi — Arsitektur & Komponen

#### Filosofi Navigasi

> Navigasi harus **selalu accessible tapi tidak mengganggu** — user fokus ke karya seni, bukan UI.

---

#### [NEW] `Sidebar.astro` — Desktop Fixed Sidebar

**Behavior:**
- `position: fixed` — selalu terlihat saat scroll
- Ditempatkan di **kiri layar** (`left: 50px; top: 50px`)
- Lebar hanya **110px** — sangat compact
- Hidden di mobile (`display: none` pada `< 640px`)

**Struktur:**

```
┌──────────────────────────────────────────────┐
│                                              │
│  ┌────────┐                                  │
│  │ Illust │ 93                               │
│  │ Anim   │  5                               │
│  │ Art    │  3     [      GALLERY GRID      ]│
│  │ Exhib  │  4                               │
│  │        │                                  │
│  │ ✦ MAI  │                                  │  ← Nama rotated di tengah
│  │ YONEYAMA│                                 │
│  │        │                                  │
│  │        │     [      GALLERY GRID      ]   │
│  │        │                                  │
│  │ About  │  6                               │
│  │────────│                                  │
│  │ Older  │                                  │
│  │•Newer  │                                  │
│  └────────┘                                  │
│                                              │
└──────────────────────────────────────────────┘
```

**CSS Layout:**
```css
.sideBar {
  position: fixed;
  z-index: var(--z-sidebar);
  left: var(--sidebar-offset);
  top: var(--sidebar-offset);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: var(--sidebar-w);
  height: calc(100dvh - calc(var(--sidebar-offset) * 2));
}
```

**Fitur Sidebar:**
| Elemen | Detail |
|---|---|
| **Category Links** | Illustration, Animation, Artwork, Exhibition — masing-masing dengan count badge |
| **Active State** | Link aktif: `color: #000; font-weight: 700` (hitam, bold) |
| **Judul** | "MAI YONEYAMA" diposisikan `absolute` di tengah sidebar, `white-space: nowrap` |
| **Sort Toggle** | Tombol "Older" / "Newer" dengan italic active state |
| **Hover Effect** | Subtle color transition dari `#808080` → `#000000` |

---

#### [NEW] `MobileHeader.astro` — Mobile Sticky Header

**Behavior:**
- `position: fixed` di atas layar
- Hanya muncul di mobile (`< 640px`)
- Layout: `[About]  ——  MAI YONEYAMA  ——  [Menu]`

```css
.mobHeader {
  position: fixed;
  z-index: var(--z-mob-header);
  left: 0;
  top: 38px;
  width: 100%;
  padding: 0 var(--pad);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

---

#### [NEW] `MobileMenu.astro` — Fullscreen Overlay Menu

**Behavior:**
- Fullscreen white overlay (`position: fixed; inset: 0`)
- Muncul saat tombol "Menu" di header ditekan
- Animasi: fade in/out via `opacity` + `pointer-events`
- Content: daftar kategori (sama seperti sidebar) + sort toggle
- Centered content secara vertikal dan horizontal

**Animasi Open/Close (Alpine.js + GSAP):**
```
Menu Button Click → 
  1. Set opacity: 0 → 1 (fade in, GSAP 400ms)
  2. Set pointer-events: none → auto
  3. Stagger category links masuk dari bawah

Menu Close →
  1. Fade out opacity: 1 → 0
  2. Set pointer-events: auto → none
```

**Alpine.js State Management:**
```html
<div x-data="{ menuOpen: false }">
  <button @click="menuOpen = !menuOpen">Menu</button>
  <div class="mobMenu" 
       :style="{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none' }">
    <!-- menu content -->
  </div>
</div>
```

---

### 4. Splash Screen

#### [NEW] `Splash.astro` — Cinematic Intro

**Sequence Animation (GSAP Timeline):**

```
t=0s     Video sign mulai play (centered, 320px/480px)
         │
t≈2s     Sign video selesai → fade in splash_illustration
         │  opacity: 0 → 1 (GSAP, 800ms)
         │
t≈4s     Splash mulai fade out keseluruhan
         │  opacity: 1 → 0 (GSAP, 600ms)
         │  Splash element di-hide (display: none)
         │
t≈5s     Gallery content terlihat ✓
```

**Responsive Video:**
```html
<video class="splash_illustration" muted playsinline>
  <source src="/videos/splash-desktop.mp4" media="(min-width: 960px)">
  <source src="/videos/splash-mobile.mp4" media="(max-width: 959px)">
</video>
```

**CSS:**
```css
.splash {
  position: fixed;
  z-index: var(--z-splash);
  inset: 0;
  background-color: #fff;
}

.splash_sign {
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -42%);
  width: 320px;
}

.splash_illustration {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

> [!TIP]
> Splash hanya ditampilkan **sekali per session**. Gunakan `sessionStorage` untuk mengecek apakah user sudah pernah melihat splash. Jika sudah, langsung tampilkan gallery.

---

### 5. Gallery Grid

#### [NEW] `GalleryGrid.astro` + `GalleryItem.astro`

**Layout Grid:**
- CSS Grid responsive tanpa media query menggunakan `auto-fill` + `minmax`
- Grid offset dari sidebar (desktop): `margin-left: calc(var(--sidebar-offset) + var(--sidebar-w) + var(--pad-lg))`
- Gap antar item: `4px` (sangat rapat, ala yoneyamai.com)

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 4px;
  padding: var(--pad);
}

@media (min-width: 640px) {
  .gallery {
    margin-left: calc(var(--sidebar-offset) + var(--sidebar-w) + var(--pad-lg));
    padding: var(--pad-lg);
  }
}
```

**Gallery Item Features:**
| Feature | Detail |
|---|---|
| **Lazy Loading** | `loading="lazy"` + `decoding="async"` pada `<img>` |
| **Hover Effect** | Subtle scale `1 → 1.02` dengan `transition: transform 400ms var(--ease-out)` |
| **Aspect Ratio** | `aspect-ratio: auto` — menyesuaikan rasio asli karya |
| **Link Wrapping** | Setiap item adalah `<a>` link ke halaman detail |

---

### 6. Page Transitions (SPA-like)

#### [NEW] `src/scripts/navigation.ts` — Astro View Transitions

Alih-alih membangun custom router "Onyx" dari nol, kita akan memanfaatkan **Astro View Transitions API** yang sudah built-in:

```astro
---
// Layout.astro
import { ViewTransitions } from 'astro:transitions';
---
<head>
  <ViewTransitions />
</head>
```

**Transition Behavior:**
- Navigasi antar halaman **tanpa full reload** (SPA-like)
- Fade transition default antar halaman
- Sidebar dan mobile header **persist** antar navigasi (tidak re-render)
- Gallery grid mendapat `transition:animate="slide"` untuk efek masuk

**Custom Transition Animation (GSAP):**
```ts
document.addEventListener('astro:before-swap', () => {
  // Fade out current gallery
  gsap.to('.gallery', { opacity: 0, y: 20, duration: 0.3 });
});

document.addEventListener('astro:after-swap', () => {
  // Fade in new gallery
  gsap.from('.gallery', { opacity: 0, y: 20, duration: 0.5, ease: 'easeOut' });
});
```

---

### 7. Interaksi & Animasi (GSAP)

**Scroll Reveal:**
- Gallery items muncul dengan stagger saat masuk viewport
- `IntersectionObserver` + GSAP: `opacity: 0, y: 30` → `opacity: 1, y: 0`

**Hover Interactions:**
- Gallery item: subtle scale up
- Sidebar links: color transition `#808080` → `#000`
- Mobile menu items: slide-in stagger dari bawah

**Custom Easing:**
```ts
CustomEase.create("easeOut", "M0,0,C0.3,0.1,0.282,0.674,0.44,0.822,0.632,1,0.818,1,1,1");
gsap.defaults({ overwrite: "auto", ease: "easeOut" });
```

---

### 8. Responsive Breakpoints

| Breakpoint | Navigasi | Gallery | Splash |
|---|---|---|---|
| `< 640px` (Mobile) | Header sticky + Fullscreen menu | 1-2 kolom, full-width | Video mobile |
| `640px–959px` (Tablet) | Sidebar fixed (compact) | 2-3 kolom | Video mobile |
| `≥ 960px` (Desktop) | Sidebar fixed (full) | 3-4 kolom | Video desktop |

---

## Verification Plan

### Automated Tests
```bash
npx astro check          # TypeScript & Astro validation
npx astro build          # Production build (memastikan 0 errors)
```

### Manual Verification
- **Lighthouse Audit** — Target: Performance ≥ 95, Accessibility ≥ 90
- **Cross-browser** — Chrome, Firefox, Safari, Edge
- **Responsive test** — 375px (iPhone), 768px (iPad), 1440px (Desktop), 1920px (FHD)
- **Splash screen** — Verifikasi sequence animasi berjalan lancar
- **Navigation flow** — Test semua link kategori, about, dan back/forward browser
- **Mobile menu** — Test open/close, stagger animation, dan pointer-events

