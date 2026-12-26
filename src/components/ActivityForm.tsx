"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { isRude, rudeMessage } from "@/lib/profanity";
import { createClient } from "@/lib/supabase/client";
import { offsets } from "@/lib/time";

export type Initial = {
  id?: string; title?: string; description?: string; category?: string;
  priority?: string; allDay?: boolean; start?: string; end?: string;
};
const input = "w-full rounded-lg border border-[#8b7bb5] bg-sf px-3 py-2.5 text-base text-tx";

export default function ActivityForm({ categories, timezone, initial = {} }: {
  categories: { id: string; name: string }[];
  timezone: string;
  initial?: Initial;
}) {
  const router = useRouter();
  const [allDay, setAllDay] = useState(!!initial.allDay);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function write(row: Record<string, unknown>) {
    const table = createClient().from("activities");
    return initial.id ? table.update(row).eq("id", initial.id) : table.insert(row);
  }

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const off = offsets[timezone] ?? "+07:00";

    const start = new Date(allDay ? `${get("start")}T00:00:00${off}` : `${get("start")}:00${off}`);
    const end = new Date(allDay ? `${get("end")}T00:00:00${off}` : `${get("end")}:00${off}`);
    if (allDay) end.setTime(end.getTime() + 24 * 60 * 60 * 1000);

    if (!get("title")) return setError("Judul wajib diisi.");
    if (isRude(`${get("title")} ${get("description")}`)) return setError(rudeMessage);
    if (!(end > start)) return setError("Waktu selesai harus setelah waktu mulai.");

    setError("");
    setSaving(true);
    const { error } = await write({
      title: get("title"),
      description: get("description") || null,
      category_id: get("category") || null,
      priority: get("priority"),
      is_all_day: allDay,
      start_at: start.toISOString(),
      end_at: end.toISOString(),
    });
    if (error) {
      setSaving(false);
      return setError(`Gagal menyimpan: ${error.message}`);
    }
    router.push("/activities");
    router.refresh();
  }

  const type = allDay ? "date" : "datetime-local";

  return (
    <form onSubmit={save} className="grid max-w-3xl gap-4 rounded-3xl border border-bd bg-sf p-6 sm:grid-cols-2">
      <label className="font-semibold sm:col-span-2">Judul
        <input name="title" defaultValue={initial.title} required className={input} />
      </label>
      <label className="font-semibold sm:col-span-2">Deskripsi (opsional)
        <textarea name="description" defaultValue={initial.description} rows={3} className={input} />
      </label>
      <label className="font-semibold">Kategori
        <select name="category" defaultValue={initial.category} className={input}>
          <option value="">Tanpa kategori</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="font-semibold">Prioritas
        <select name="priority" defaultValue={initial.priority ?? "medium"} className={input}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </label>
      <label className="flex items-center gap-3 font-semibold sm:col-span-2">
        <input type="checkbox" checked={allDay} onChange={(e) => setAllDay(e.target.checked)} className="h-5 w-5" />
        Sepanjang hari
      </label>
      <label className="font-semibold">Mulai
        <input key={`s-${type}`} name="start" type={type} defaultValue={initial.start?.slice(0, allDay ? 10 : 16)} required className={input} />
      </label>
      <label className="font-semibold">Selesai
        <input key={`e-${type}`} name="end" type={type} defaultValue={initial.end?.slice(0, allDay ? 10 : 16)} required className={input} />
      </label>
      {error && <p role="alert" className="text-[#d33] sm:col-span-2">{error}</p>}
      <div className="flex justify-end gap-3 sm:col-span-2">
        <Link href="/activities" className="rounded-lg border border-bd px-5 py-2.5 font-semibold">Batal</Link>
        <button disabled={saving} className="cursor-pointer rounded-lg bg-primary px-5 py-2.5 font-semibold text-white disabled:opacity-60">
          {saving ? "Menyimpan..." : "Simpan aktivitas"}
        </button>
      </div>
    </form>
  );
}
