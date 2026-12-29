# shakeeb.dev (Version 3)

Personal developer portfolio of **Muhammad Shakeeb**, built with Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion, Supabase PostgreSQL, and a dual-provider live AI assistant.

- **Live Portfolio:** https://shakeeb-portfolio-azure.vercel.app
- **Live Resume:** https://shakeeb-portfolio-azure.vercel.app/resume
- **Visitor Diary:** https://shakeeb-portfolio-azure.vercel.app/guestbook
- **GitHub:** https://github.com/mskb2005
- **LinkedIn:** https://www.linkedin.com/in/mskb2005

---

## Overview

Instead of a static brochure site, `shakeeb.dev` works like a live engineering dashboard. Projects sync directly from GitHub, internships and credentials sync from Google Sheets, visitor diary notes persist in Supabase PostgreSQL, and an embedded AI Guide answers questions using live portfolio data.

Version 3 was developed and tested on a dedicated `v3` preview branch on Vercel before merging into `main`.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide React, Native View Transitions API
- **Database:** Supabase (PostgreSQL) with `@supabase/supabase-js` and Row Level Security (RLS)
- **AI Backend:** Google Gemini Flash models (parallel racing) with automatic Groq backup (`llama-3.3-70b-versatile`, `llama-3.1-8b-instant`, `openai/gpt-oss-120b`, `openai/gpt-oss-20b`)
- **Live Integrations:** GitHub REST API, Google Sheets sync, Web3Forms (private contact form)
- **Deployment:** Vercel (branch preview deployments + production)

---

## Key Features

### 1. Blueprint-to-Live Preloader
- Renders immediately from frame 1 so the page never flashes before loading.
- Displays a live Sri Lanka clock (`UTC+5:30`), an animated wireframe that morphs into the hero identity, a continuous progress bar, and a **Skip intro** button.
- Uses `sessionStorage` so the intro plays once per browser tab.

### 2. Balanced Dark Glass Hero
- **Visitor Lens Tabs:** Lets recruiters, engineers, and quick visitors switch the hero summary to match what they care about.
- **Live Engineering Panel:** Shows an animated `GitHub -> Next.js -> AI + DB` flow (`LiveArchFlow`), the latest GitHub push, active internships (SWYNEX Technologies, Progree, Nexlvr), and core tech stack pills.
- **Direct Actions:** Crisp buttons for Resume, Contact, GitHub, and LinkedIn, plus a 20-second AI Tour trigger.

### 3. Live AI Portfolio Guide
- Floating bottom-right assistant orb that opens a responsive chat drawer.
- Races multiple Gemini Flash models in parallel with an 8-second timeout and automatically switches to Groq models if Gemini is slow or rate-limited.
- Strips noisy markdown formatting into clean plain-text answers grounded in live GitHub and Google Sheets context.

### 4. Dedicated Visitor Diary (`/guestbook`)
- Separate public logbook page backed by Supabase PostgreSQL (`guestbook_entries`).
- Visitors can choose a role (`Recruiter`, `Developer`, `Student`, `Designer`, `Friend`), pick a first impression tag, use one-tap starter prompts, and see a live ruled-notebook preview card as they type.
- Supports live role filtering and keyword search across all saved entries.

### 5. Scroll-Spy Floating Dock & Native GPU View Transitions
- Bottom floating navigation bar with a Framer Motion spring-sliding active pill (`layoutId`) that tracks your current section as you scroll (`Home`, `Projects`, `Experience`, `Open Source`, `Contact`).
- Features a glowing **Diary** button so visitors can find the Visitor Diary from the first screen without scrolling to the bottom.
- Uses the browser's native `document.startViewTransition` API for fast 200ms GPU cross-fades between Home, Diary, and Resume while keeping the dock steady.

### 6. Auto-Synced Projects & Credentials
- Pulls starred repositories (including `kids-story-app`, `easing-playground`, and the 4-repo SWYNEX ISO C11 suite) directly from GitHub with live descriptions and topics.
- Syncs internships, certificates, and credentials from Google Sheets.

---

## The Engineering Journey: What Broke and How It Was Fixed

Building Version 3 involved real debugging, mobile testing, and cutting features that hurt usability:

1. **AI Reliability Under Rate Limits**
   - *Problem:* Relying on a single Gemini model caused occasional timeouts or quota errors.
   - *Fix:* Built a parallel Gemini racing strategy in `src/app/api/chat/route.ts` with an automatic fallback chain to Groq live models.

2. **Mobile Layout Overflow & Overlapping Floating Controls**
   - *Problem:* Long URLs and grid columns pushed SWYNEX project cards wider than mobile screens, and the AI Guide button overlapped the bottom Floating Dock.
   - *Fix:* Added `grid-cols-1`, `min-w-0`, `max-w-full`, and truncated URL bars in `LiveFeaturedWork.tsx` and `AutoProjectPreview.tsx`, removed the duplicate AI button from the dock, and adjusted z-index and bottom spacing on `AIGuide.tsx`.

3. **Cutting Features That Hurt Speed and Feel**
   - *What was removed:* A 3D WebGL globe (`cobe`) that felt cluttered, `lenis` smooth-scrolling that froze mouse-wheel scrolling mid-page, and heavy full-section blur animations that made scrolling feel sluggish.
   - *What replaced them:* Native browser scrolling, a lightweight Framer Motion top reading-progress bar, a scroll-spy spring pill in `FloatingDock.tsx`, and 200ms GPU View Transitions.

4. **Scroll-Spy Fighting Click Navigation**
   - *Problem:* `IntersectionObserver` lost track of tall sections like `#projects`, and clicking a dock icon caused the active pill to bounce while scrolling past intermediate sections.
   - *Fix:* Switched to a `requestAnimationFrame` scroll tracker using `getBoundingClientRect()` with a short click-lock timer so the spring pill glides straight to the clicked icon and stays locked.

5. **Supabase PostgreSQL Permissions & Vercel Environments**
   - *Problem:* After connecting Supabase on Vercel Preview (`v3`), inserts failed with `permission denied for table guestbook_entries`.
   - *Fix:* Granted `service_role` privileges on the `public` schema, tables, and sequences while keeping RLS enabled, and configured `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` across both Preview and Production environments on Vercel.

6. **Broken External Screenshot on GitHub Pages**
   - *Problem:* Microlink captured raw HTML text instead of a visual preview for `easing-playground`.
   - *Fix:* Routed `easing-playground` in `AutoProjectPreview.tsx` directly to its clean GitHub OpenGraph preview card.

---

## Project Structure

```text
src/
  app/
    api/
      chat/route.ts           # Parallel Gemini + Groq backup AI route
      guestbook/route.ts      # Supabase PostgreSQL GET/POST diary API
      votes/route.ts          # Supabase project votes API
      github/                 # Live GitHub repo & activity routes
      updates/                # Live Google Sheets credentials sync
      contact/                # Private contact form handler
    components/
      Preloader.tsx           # 8-second Blueprint-to-Live intro
      HeroSection.tsx         # Balanced V3 hero with Visitor Lens tabs
      LiveArchFlow.tsx        # Animated GitHub -> Next.js -> AI + DB flow
      FloatingDock.tsx        # Scroll-spy spring pill + glowing Diary button
      AIGuide.tsx             # Floating corner AI assistant & drawer
      GuestbookCard.tsx       # Homepage Visitor Diary invitation card
      LiveFeaturedWork.tsx    # Responsive GitHub project showcase
      AutoProjectPreview.tsx  # Smart screenshot & OpenGraph fallback
      SmoothScroll.tsx        # Top reading-progress bar
      UpdatesCard.tsx         # Live internships & certificates section
      GitHubCard.tsx          # Open-source activity section
      ContactForm.tsx         # Private email contact section
    guestbook/page.tsx        # Dedicated Visitor Diary page
    resume/                   # Dedicated interactive resume page
    layout.tsx                # Root layout (Preloader, FloatingDock, SmoothScroll)
    page.tsx                  # Main portfolio homepage
  lib/
    supabase.ts               # Server-side Supabase admin client
```

---

## Environment Variables

Create a `.env.local` file in the project root (and add the same keys in Vercel under **Settings > Environment Variables**):

```env
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
GITHUB_TOKEN=your_github_token
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_secret_key
WEB3FORMS_ACCESS_KEY=your_web3forms_key
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Type-check before pushing
npx tsc --noEmit
```

Open `http://localhost:3000` in your browser.

---

## Author

**Muhammad Shakeeb**
Second-year B.Sc. student (Computer Science, Chemistry, and Physics) at the Open University of Sri Lanka.

- Portfolio: https://shakeeb-portfolio-azure.vercel.app
- GitHub: https://github.com/mskb2005
- LinkedIn: https://www.linkedin.com/in/mskb2005
- Email: mgmshakeeb2005@gmail.com