"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Confirm from "@/components/Confirm";
import { createClient } from "@/lib/supabase/client";

export type Item = { id: string; title: string; description: string | null; priority: string; time: string; category: string; color: string; status: string };
const tabs = ["Semua", "Mendatang", "Berlangsung", "Terlewat", "Selesai", "Dibatalkan"];
const tone: Record<string, string> = { Berlangsung: "text-[#3b82f6]", Terlewat: "text-[#dc4444]", Selesai: "text-[#1f9d55]" };
const btn = "cursor-pointer rounded-lg border border-bd px-3 py-2 text-sm font-semibold";

export default function ActivityList({ items }: { items: Item[] }) {
  const router = useRouter();
  const [tab, setTab] = useState("Semua");
  const [detail, setDetail] = useState("");
  const [ask, setAsk] = useState<{ id: string; kind: "hapus" | "batal" } | null>(null);
  const [error, setError] = useState("");
  const table = () => createClient().from("activities");
  const done = ({ error }: { error: { message: string } | null }) => {
    setAsk(null);
    if (error) return setError(error.message);
    setError("");
    router.refresh();
  };
  const current = items.find((i) => i.id === detail);
  const shown = items.filter((i) => tab === "Semua" || i.status === tab);

  return (
    <>
      <div className="flex flex-wrap gap-1 border-b border-bd">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t}
            className={`cursor-pointer border-b-[3px] px-4 py-3 font-semibold ${tab === t ? "border-primary" : "border-transparent text-tx2"}`}>{t}</button>
        ))}
      </div>
      {error && <p role="alert" className="text-[#dc4444]">{error}</p>}
      <ul className="overflow-hidden rounded-3xl border border-bd bg-sf">
        {shown.length === 0 && <li className="p-5 text-tx2">Belum ada aktivitas.</li>}
        {shown.map((i) => {
          const open = i.status !== "Selesai" && i.status !== "Dibatalkan";
          return (
            <li key={i.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-bd p-4">
              <div className="flex gap-3">
                <span className="w-1.5 rounded-full" style={{ background: i.color }} />
                <div>
                  <p className="font-semibold">{i.title}</p>
                  <p className="text-sm text-tx2">{i.time} · {i.category} · {i.priority}</p>
                  <p className={`text-xs font-semibold ${tone[i.status] ?? "text-tx2"}`}>{i.status === "Selesai" ? "✓ " : ""}{i.status}</p>
                </div>
              </div>
              <div className="ml-auto flex gap-2">
                {open && <button className={`${btn} border-transparent bg-primary text-white`} onClick={async () => done(await table().update({ completed_at: new Date().toISOString() }).eq("id", i.id))}>Tandai selesai</button>}
                <button className={btn} onClick={() => setDetail(i.id)}>Detail</button>
              </div>
            </li>
          );
        })}
      </ul>
      {current && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/45 p-4" onClick={() => setDetail("")}>
          <div role="dialog" aria-modal="true" aria-label={current.title} onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85dvh] w-full max-w-md flex-col gap-3 overflow-y-auto rounded-2xl bg-sf p-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="break-words font-display text-2xl font-bold">{current.title}</h2>
              <button className={btn} onClick={() => setDetail("")} aria-label="Tutup">✕</button>
            </div>
            <p className="text-sm text-tx2">{current.time} · {current.category} · {current.priority}</p>
            <p className={`text-sm font-semibold ${tone[current.status] ?? "text-tx2"}`}>{current.status}</p>
            <p className="whitespace-pre-wrap break-words">{current.description || "Tidak ada deskripsi."}</p>
            <div className="mt-3 flex flex-wrap justify-end gap-2 border-t border-bd pt-4">
              <Link className={btn} href={`/activities/${current.id}/edit`}>Edit</Link>
              {current.status !== "Selesai" && current.status !== "Dibatalkan" && (
                <button className={btn} onClick={() => { setDetail(""); setAsk({ id: current.id, kind: "batal" }); }}>Batalkan</button>
              )}
              <button className={`${btn} text-[#dc4444]`} onClick={() => { setDetail(""); setAsk({ id: current.id, kind: "hapus" }); }}>Hapus</button>
            </div>
          </div>
        </div>
      )}
      {ask && (
        <Confirm danger onClose={() => setAsk(null)}
          title={ask.kind === "hapus" ? "Hapus aktivitas?" : "Batalkan aktivitas?"}
          text={ask.kind === "hapus" ? "Aktivitas akan dihapus permanen." : "Aktivitas akan ditandai dibatalkan."}
          ok={ask.kind === "hapus" ? "Hapus" : "Ya, batalkan"}
          onOk={async () => done(ask.kind === "hapus"
            ? await table().delete().eq("id", ask.id)
            : await table().update({ cancelled_at: new Date().toISOString() }).eq("id", ask.id))} />
      )}
    </>
  );
}
