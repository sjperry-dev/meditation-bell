'use client'
import Image from "next/image";
import DropDown from "./components/DropDown";
import Bell from "./components/Bell";
import { BellTimer } from "./components/Bell";
import { useState } from "react";

export default function Home() {
  const [intervalMinutes, setInterval] = useState("20")
  return (
    <div className="flex min-h-screen items-center justify-center font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center  py-32 px-16  dark:bg-black">
      
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Meditation Bell
          </h1>
          <BellTimer intervalMinutes={Number(intervalMinutes)} />
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Choose how often you would like the bell to ring (in minutes) from the drop-down menu below, then click the bell to begin.
          </p>
          <DropDown value={intervalMinutes} onChange={setInterval}/>
        </div>
      </main>
    </div>
  );
}
