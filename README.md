# Meditation Bell

A small repeating timer I built with Next.js and TypeScript. Choose an interval from 5 to 30 minutes and click the bell. It rings straight away, then again at the end of each interval.

![Meditation Bell with the countdown and interval selector](public/Screenshot%202026-03-07%20at%2011.28.51%E2%80%AFPM.png)

Clicking the bell again rings it and restarts the countdown. Changing the interval resets the countdown without ringing the bell. It defaults to 20 minutes.

## Run locally

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). The countdown and audio are in [BellTimer](app/components/Bell.tsx). It counts down one second at a time, so the timer can drift if the browser slows down a background tab.
