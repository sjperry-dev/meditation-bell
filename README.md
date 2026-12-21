# Meditation Bell

A small repeating timer I built with Next.js and TypeScript. Choose an interval from 5 to 30 minutes and click the bell. It rings straight away, then again at the end of each interval. There's also an Electron desktop build.

<img src="public/Screenshot%202026-03-07%20at%2011.28.51%E2%80%AFPM.png" alt="Meditation Bell countdown and interval selector" width="580">

Clicking the bell again rings it and restarts the countdown. Changing the interval resets the countdown without ringing the bell. It defaults to 20 minutes.

## Run locally

From the project directory, with Node.js 22 and npm installed, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the reset behaviour without waiting 20 minutes, start the timer, then select five minutes. The display should reset to 300 seconds and keep counting down.

The countdown and audio are in [BellTimer](app/components/Bell.tsx). It counts down one second at a time, so the timer can drift if the browser slows down a background tab.
