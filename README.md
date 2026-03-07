# Meditation Bell

A simple meditation timer built with Next.js.
![App Screenshot](public/Screenshot%202026-03-07%20at%2011.28.51%E2%80%AFPM.png)

## What It Does

- Lets you choose a bell interval in minutes.
- Starts a countdown when you click the bell.
- Plays a bell sound at the selected interval.
- Resets and continues looping after each ring.

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

- `npm run dev` - start development server
- `npm run build` - build for production
- `npm run start` - run production build
- `npm run lint` - run ESLint

## Project Structure

- `app/page.tsx` - main page and app layout
- `app/components/Bell.tsx` - bell UI and timer logic
- `app/components/DropDown.tsx` - interval selector
- `public/audio/meditationBell.mp3` - bell sound file
- `public/bell.png` - bell icon
