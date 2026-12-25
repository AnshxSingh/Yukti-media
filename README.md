# Yukti Media

Yukti Media’s single-page portfolio uses the Next.js 14 App Router, TypeScript, React 18, Tailwind CSS and Framer Motion.

## Development

Install the locked dependencies and run the development server.

```sh
npm ci
npm run dev
```

Open [localhost on port 3001](http://localhost:3001). For a production check, stop the development server before reusing the same Next.js build directory.

```sh
npm run build
npm start
```

## Editing the site

- `app/page.tsx` controls the section order. `app/layout.tsx` loads local Inter and Instrument Serif fonts and restores the visitor’s theme. New visitors start in light mode.
- `app/globals.css` contains the colour palette, layout and responsive breakpoints.
- `components/MotionMark.tsx` draws the hero using SVG. `components/Spotlight.tsx` handles the headline and footer colour reveal. Motion preferences are configured in `components/Motion.tsx`.
- `components/ReelPlayer.tsx` lists the clips under `public/assets/videos`. Each reel has a small muted `.preview.mp4`, a full MP4 with its playback index at the start, and a WebM fallback. The grid in `WorkSection.tsx` loads only visible previews. Keep all three versions together when replacing a reel.
- `WebsitesSection.tsx` defines project screenshots and destination links. `WebsiteConcepts.tsx` and its CSS module supply three interactive portfolio concepts using sample data. `ProjectReference.tsx` keeps the chosen design reference in memory until the visitor removes it or reloads the page.
- `ServicesSection.tsx`, `AboutSection.tsx` and `ReviewsSection.tsx` contain the studio copy and testimonials.
- `DashboardMetrics.tsx` displays manually maintained figures. Review likes last until the page reloads.
- `ContactSection.tsx` creates an email draft in the visitor’s mail application. The visitor must send it. The two WhatsApp links open a chat with the selected number.
- `public/favicon/yuktilogo.png` is the original brand mark used by the header and footer.

## Quick checks

Verify the light and dark themes, mobile navigation, touch gestures, keyboard dismissal of dialogs, video playback, project filters, service links and contact details. Check both reduced motion and standard animation settings.
