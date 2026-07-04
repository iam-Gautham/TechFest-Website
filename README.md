# IGNITO 2026

IGNITO 2026 is a high-performance, space-themed technology and innovation festival website. The project offers an interactive, visually rich, and smooth experience designed for developers, recruiters, and judges. It features dynamic sections for events, live registration, visual archives, and interactive FAQs, all optimized for mobile performance and search engines.

Live Demo Link: https://tech-fest-website-sable.vercel.app/

---

## Features

* Hero Section: Space-themed landing area featuring interactive parallax effects, shooting stars, and a responsive starfield.
* Navigation: Fixed navigation bar with active section tracking driven by an Intersection Observer.
* Event Explorer: Detailed view of flagship techfest events, including prize pools, difficulty tags, and specific timelines.
* Competitions Dashboard: Real-time seat availability gauges and interactive cards for live tournaments.
* Registration Flow: Multi-pass credential form generating a custom visual boarding ticket on completion.
* Visual Gallery: A responsive gallery showing visual archives with layout-optimized images.
* Interactive FAQ: Smooth accordion interface designed with proper accessibility tags for assistive technology.
* Performance Architecture: Optimized asset pipelines, custom code splitting, and hardware-accelerated animations.

---

## Tech Stack

* Core Library: React 19
* Build Tool and Bundler: Vite 8 / Rolldown
* Styling and Layout: Tailwind CSS 4 and Custom CSS
* Animation Engine: Framer Motion 12
* Iconography: React Icons 5
* Font Hosting: Google Fonts (Inter and Orbitron)
* Deployment: Vercel CDN

---

## Project Structure

```text
website/
├── public/                 # Static assets and icons
├── src/
│   ├── assets/             # Brand logos and global media assets
│   ├── components/         # Modular and reusable UI sections
│   │   ├── Navbar.jsx      # Navigation bar with scroll tracking
│   │   ├── Hero.jsx        # Space-themed interactive landing page
│   │   ├── About.jsx       # Event introduction and core statistics
│   │   ├── Events.jsx      # Flagship events cards and modal trigger
│   │   └── ...             # FAQ, Contact, Register, and modals
│   ├── data/               # Static JavaScript objects defining event data
│   ├── App.jsx             # Main application shell and layout
│   ├── index.css           # Global Tailwind imports and GPU keyframes
│   └── main.jsx            # React root entry point
├── vite.config.js          # Vite build options and Rollup configurations
└── package.json            # Scripts and dependencies configurations
```

---

## Getting Started

Follow these steps to run the website locally.

### Prerequisites

Ensure you have Node.js version 18 or higher installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/iam-Gautham/TechFest-Website.git
   ```

2. Navigate to the project directory:
   ```bash
   cd website
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

### Running Locally

To launch the local development server with Hot Module Replacement (HMR):
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` to see the live site.

---

## Build and Deployment

### Production Build

To build the project for production, run:
```bash
npm run build
```
This generates a production-ready `dist` folder containing optimized assets and code-split JavaScript chunks.

### Local Preview

To preview the production build locally:
```bash
npm run preview
```

### Deployment

The application is deployed on the Vercel platform. Any updates pushed to the `main` branch are automatically built and served via Vercel edge networks.

---

## Performance Optimizations

The application is optimized to run smoothly at 60 frames per second (FPS) on mid-range mobile devices:

* Code Splitting: Extracted vendor libraries (React, React-DOM, and Framer Motion) into separate asynchronous chunks via Rollup configuration, reducing the initial bundle size by 95% (from 355.19 kB to 17.54 kB).
* CSS Animation Offloading: Replaced continuous Framer Motion JS ticker loops (such as starfields, rotating planets, and float elements) with compositor-threaded, GPU-accelerated CSS keyframe animations.
* Scroll Listener Optimization: Replaced expensive scroll-frame DOM queries with a single native MutationObserver, removing CPU overhead during scroll operations.
* Layout Shift Prevention: Set independent Suspense boundaries with estimated height fallbacks to reduce Cumulative Layout Shift (CLS) during asynchronous loading.
* Asset Optimization: Restructured Unsplash image requests with strict width boundaries and quality parameters, combined with asynchronous image decoding, to reduce network payloads.
* Resource Parallelization: Migrated blocking font imports out of the stylesheets and into parallel link headers in index.html to minimize first contentful paint blocking times.
