"use client";
import Link from "next/link";
import Logo from "@/components/Logo";
import { createClient } from "@/lib/supabase/client";

const cards = [
  ["Kuliah", "Academic · 08.00", "#6689c7", "-rotate-2"],
  ["Rapat HIMTIKA", "Organization · 13.00", "#9a78be", "ml-14 rotate-2"],
  ["Olahraga sore", "Personal · 16.30", "#d69a56", "ml-5 -rotate-1"],
];

export default function LoginPage() {
  const login = () =>
    createClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback` },
    });

  return (
    <div className="flex min-h-screen flex-wrap">
      <section className="relative flex flex-[1_1_440px] flex-col justify-center gap-8 overflow-hidden bg-gradient-to-br from-[#76649f] to-[#493c65] p-14 text-white">
        <span aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
        <span aria-hidden className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-accent/30" />
        <h2 className="relative font-display text-5xl font-bold">Atur harimu,<br />tanpa ribet.</h2>
        <div className="relative flex flex-col gap-4">
          {cards.map(([t, s, c, cls]) => (
            <div key={t} className={`max-w-72 rounded-2xl border-l-[6px] bg-white p-4 text-[#292437] shadow-xl ${cls}`} style={{ borderColor: c }}>
              <p className="font-semibold">{t}</p>
              <p className="text-xs text-[#625c6e]">{s}</p>
            </div>
          ))}
        </div>
      </section>
      <main className="flex flex-[1_1_400px] items-center justify-center bg-bg p-10">
        <div className="flex w-full max-w-sm flex-col gap-4 rounded-3xl bg-sf p-9 text-center shadow-2xl shadow-[#493c65]/15">
          <div className="flex flex-col items-center gap-2 font-display text-lg font-bold">
            <Logo size={72} />Life Planner
          </div>
          <h1 className="font-display text-3xl font-bold">Selamat datang!</h1>
          <p className="text-tx2">Masuk dengan akun Google, tanpa password baru.</p>
          <button onClick={login} className="h-13 cursor-pointer rounded-xl bg-primary py-3 font-semibold text-white">Masuk dengan Google</button>
          <p className="text-xs text-tx2">Akun dibuat otomatis saat pertama kali masuk.</p>
          <p className="text-xs text-tx2">Dengan masuk, kamu menyetujui <Link href="/privacy" className="font-semibold underline">Kebijakan Privasi</Link>.</p>
        </div>
      </main>
    </div>
  );
}
