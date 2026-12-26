"use client";
import Link from "next/link";
import { useState } from "react";
import Confirm from "./Confirm";
import { createClient } from "@/lib/supabase/client";

export default function ProfileMenu({ name, email, photo }: { name: string; email: string; photo?: string }) {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const logout = async () => {
    await createClient().auth.signOut();
    location.assign("/login");
  };
  return (
    <div className="relative">
      <button onClick={() => { setOpen(!open); }} aria-label="Menu profil" aria-expanded={open}
        className="h-11 w-11 cursor-pointer overflow-hidden rounded-full border-2 border-accent bg-primary text-sm font-semibold text-white">
        {photo ? <img src={photo} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" /> : initials}
      </button>
      {open && (
        <div className="absolute right-0 top-14 z-20 w-64 rounded-2xl border border-bd bg-sf p-4 shadow-xl">
          <p className="font-semibold">{name}</p>
          <p className="mb-3 break-all text-sm text-tx2">{email}</p>
          <Link href="/profile" onClick={() => setOpen(false)} className="mb-2 block rounded-lg bg-primary py-2 text-center text-white">Lihat profil</Link>
          <button onClick={() => { setOpen(false); setAsking(true); }} className="w-full rounded-lg border border-bd py-2">Keluar</button>
        </div>
      )}
      {asking && (
        <Confirm danger title="Keluar dari akun?" text="Kamu perlu masuk lagi dengan Google untuk membuka aktivitasmu."
          ok="Ya, keluar" onOk={logout} onClose={() => setAsking(false)} />
      )}
    </div>
  );
}
