import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { prefs, when } from "@/lib/time";
import ActivityList, { type Item } from "./ActivityList";

export default async function Activities() {
  const supabase = await createClient();
  const { timeZone, hour12 } = await prefs(supabase);
  const { data } = await supabase.from("activities").select("*, categories(name, color)").order("start_at");
  const now = new Date();
  const items: Item[] = (data ?? []).map((a) => ({
    id: a.id, title: a.title, description: a.description, priority: a.priority,
    time: when(a.start_at, a.is_all_day, timeZone, hour12),
    category: a.categories?.name ?? "Tanpa kategori", color: a.categories?.color ?? "#8b7bb5",
    status: a.cancelled_at ? "Dibatalkan" : a.completed_at ? "Selesai"
      : new Date(a.end_at) < now ? "Terlewat" : new Date(a.start_at) > now ? "Mendatang" : "Berlangsung",
  }));
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">Aktivitas</h1>
        <Link href="/activities/new" className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white">+ Tambah aktivitas</Link>
      </div>
      <ActivityList items={items} />
    </>
  );
}
