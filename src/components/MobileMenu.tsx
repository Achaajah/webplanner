"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Confirm from "./Confirm";
import Logo from "./Logo";
import NavLinks from "./NavLinks";

export default function MobileMenu({ name, email, photo }: { name: string; email: string; photo?: string }) {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const logout = async () => {
    await createClient().auth.signOut();
    location.assign("/login");
  };

  return (
    <div className="ml-auto md:hidden">
      <button onClick={() => setOpen(!open)} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open}
        className="h-11 w-11 rounded-xl border border-bd text-2xl">
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full z-20 flex max-h-[80dvh] flex-col gap-3 overflow-y-auto border-b border-bd bg-sf p-4 shadow-xl">
          <div onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }} className="flex flex-col gap-3">
            <Link href="/profile" className="flex items-center gap-3 rounded-2xl bg-sf2 p-3">
              {photo
                ? <img src={photo} alt="" referrerPolicy="no-referrer" className="h-12 w-12 rounded-full border-2 border-accent" />
                : <Logo size={48} />}
              <span className="min-w-0">
                <b className="block">{name}</b>
                <span className="block truncate text-sm text-tx2">{email}</span>
              </span>
            </Link>
            <nav className="flex flex-col gap-1"><NavLinks /></nav>
          </div>
          <button onClick={() => { setOpen(false); setAsking(true); }} className="rounded-xl border border-bd py-3 font-semibold text-[#dc4444]">Keluar</button>
        </div>
      )}
      {asking && (
        <Confirm danger title="Keluar dari akun?" text="Kamu perlu masuk lagi dengan Google untuk membuka aktivitasmu."
          ok="Ya, keluar" onOk={logout} onClose={() => setAsking(false)} />
      )}
    </div>
  );
}
