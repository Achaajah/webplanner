"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const names: Record<string, string> = {
  dashboard: "Dashboard", calendar: "Calendar", activities: "Activities",
  categories: "Categories", notes: "Notes", settings: "Settings", profile: "Profil",
};

export default function LoadingScreen() {
  const name = names[usePathname().split("/")[1]];
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div role="status" className="flex min-h-[70vh] w-full flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <div aria-hidden className="loading-sky relative h-52 w-full max-w-xs overflow-hidden rounded-[32px]">
        <span className="sun absolute right-7 top-6 h-12 w-12 rounded-full" />
        <span className="twinkle absolute left-8 top-7 text-2xl text-white">✦</span>
        <span className="twinkle absolute left-20 top-16 text-sm text-white [animation-delay:.6s]">✦</span>
        <span className="twinkle absolute right-24 top-5 text-base text-white [animation-delay:1.1s]">✦</span>
        <div className="float absolute left-1/2 top-12 -ml-12"><Logo size={96} /></div>
        <span className="drift absolute -bottom-10 left-0 text-[120px] leading-none text-white/70">☁</span>
        <span className="drift absolute -bottom-12 right-0 text-[140px] leading-none text-white/45 [animation-direction:alternate-reverse]">☁</span>
      </div>
      <p className="font-display text-xl font-bold">{name ? `Membuka ${name}...` : "Memuat..."}</p>
      <div aria-hidden className="h-2 w-40 overflow-hidden rounded-full bg-bd">
        <div className="slide h-full w-1/3 rounded-full bg-primary" />
      </div>
      {slow && <p className="text-tx2">Agak lama, coba cek koneksi internetmu.</p>}
    </div>
  );
}
