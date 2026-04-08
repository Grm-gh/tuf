# Interactive Wall Calendar

A polished calendar application built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Overview

This project focuses on turning a standard calendar into a more tactile, aesthetic experience. The UI is designed to feel closer to a premium desk or wall calendar, while still supporting practical interactions like:

- Month navigation
- Light and dark theme switching
- Date-range selection
- Per-day notes
- Monthly notes
- Local persistence with `localStorage`

## Why I Built It This Way

### Visual direction

I chose an editorial, glass-and-paper style rather than a plain dashboard layout. The goal was to make the interface feel more intentional and pleasant to use, with:

- A framed calendar shell
- A large seasonal hero panel
- Softer surfaces and depth through gradients, borders, and blur
- Clear visual hierarchy for navigation, notes, and calendar states

### Technical choices

- `Next.js` with the App Router for a straightforward modern React setup
- `TypeScript` for safer component contracts and calendar interactions
- `Tailwind CSS` for fast visual iteration and consistent styling
- `Framer Motion` for subtle motion in the hero and controls
- `date-fns` for lightweight date formatting and calendar logic

### State and persistence

- Theme state is managed through a small React context provider
- Notes are stored in `localStorage`
- Selection-specific notes and month notes use stable storage keys
- The local storage hook uses `useSyncExternalStore` so updates stay consistent across the app

## Project Structure

Key files:

- `app/page.tsx` - page shell and overall layout
- `components/Calendar.tsx` - main calendar composition
- `components/HeroImage.tsx` - visual hero section
- `components/CalendarGrid.tsx` - weekday headers and day grid
- `components/DayCell.tsx` - individual day interactions and note editing
- `components/NotesPanel.tsx` - monthly and selection note areas
- `hooks/useTheme.tsx` - theme provider and hook

## Running Locally

### Requirements

- Node.js 18+ recommended
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

### Lint the project

```bash
npm run lint
```

### Build for production

```bash
npm run build
```

## Notes

- The app stores notes and theme preferences locally in the browser.
- Because of that, data is not shared across devices or browsers.
- Hero imagery is loaded from external image URLs, so network access is needed for those assets to appear.

## Repository Link

Add your public GitHub or GitLab repository URL here after publishing the project.


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
