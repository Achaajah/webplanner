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
                  {detail === i.id && <p className="mt-2 whitespace-pre-wrap text-sm">{i.description || "Tidak ada deskripsi."}</p>}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className={btn} onClick={() => setDetail(detail === i.id ? "" : i.id)}>Detail</button>
                <Link className={btn} href={`/activities/${i.id}/edit`}>Edit</Link>
                {open && <button className={btn} onClick={async () => done(await table().update({ completed_at: new Date().toISOString() }).eq("id", i.id))}>Tandai selesai</button>}
                {open && <button className={btn} onClick={() => setAsk({ id: i.id, kind: "batal" })}>Batalkan</button>}
                <button className={btn} onClick={() => setAsk({ id: i.id, kind: "hapus" })}>Hapus</button>
              </div>
            </li>
          );
        })}
      </ul>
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
