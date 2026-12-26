import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { dayKey, prefs, when } from "@/lib/time";

export default async function Calendar({ searchParams }: { searchParams: Promise<{ m?: string; d?: string }> }) {
  const q = await searchParams;
  const supabase = await createClient();
  const { timeZone, hour12, monday } = await prefs(supabase);
  const today = dayKey(new Date(), timeZone);
  const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(q.m ?? "") ? q.m! : today.slice(0, 7);
  const selected = q.d ?? (today.startsWith(month) ? today : `${month}-01`);
  const [y, m] = month.split("-").map(Number);
  const { data } = await supabase.from("activities").select("*, categories(color)").is("cancelled_at", null).order("start_at");
  const events = (data ?? []).map((a) => ({ ...a, from: dayKey(new Date(a.start_at), timeZone), to: dayKey(new Date(Date.parse(a.end_at) - 1), timeZone) }));
  const on = (k: string) => events.filter((e) => e.from <= k && e.to >= k);

  const first = new Date(Date.UTC(y, m - 1, 1));
  const lead = (first.getUTCDay() - (monday ? 1 : 0) + 7) % 7;
  const total = Math.ceil((lead + new Date(Date.UTC(y, m, 0)).getUTCDate()) / 7) * 7;
  const cells = Array.from({ length: total }, (_, i) => new Date(Date.UTC(y, m - 1, 1 - lead + i)).toISOString().slice(0, 10));
  const shift = (n: number) => `/calendar?m=${new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7)}`;
  const names = monday ? ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] : ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const nav = "rounded-lg border border-bd bg-sf px-4 py-2 font-semibold";

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">{first.toLocaleDateString("id-ID", { timeZone: "UTC", month: "long", year: "numeric" })}</h1>
        <div className="flex gap-2">
          <Link className={nav} href={shift(-1)} aria-label="Bulan sebelumnya">‹</Link>
          <Link className={nav} href="/calendar">Hari ini</Link>
          <Link className={nav} href={shift(1)} aria-label="Bulan berikutnya">›</Link>
        </div>
      </div>
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start">
        <div className="flex-1 overflow-x-auto rounded-3xl border border-bd bg-sf">
          <div className="grid min-w-[600px] grid-cols-7">
            {names.map((n) => <div key={n} className="p-3 text-center font-semibold">{n}</div>)}
            {cells.map((k) => (
              <Link key={k} href={`/calendar?m=${month}&d=${k}`}
                className={`flex min-h-24 flex-col gap-1 border-l border-t border-bd p-1.5 ${k.startsWith(month) ? "" : "bg-sf2 text-tx2"} ${k === selected ? "outline-2 -outline-offset-2 outline-primary" : ""}`}>
                <span className={k === today ? "w-fit rounded-full bg-primary px-2 text-white" : ""}>{Number(k.slice(8))}</span>
                {on(k).slice(0, 3).map((e) => (
                  <span key={e.id} className="truncate rounded border-l-4 bg-sf2 px-1 text-xs" style={{ borderColor: e.categories?.color ?? "#8b7bb5" }}>{e.title}</span>
                ))}
                {on(k).length > 3 && <span className="text-xs">+{on(k).length - 3} lagi</span>}
              </Link>
            ))}
          </div>
        </div>
        <aside className="rounded-3xl border border-bd bg-sf p-5 xl:w-72">
          <h2 className="mb-3 font-display text-2xl font-bold">{new Date(selected).toLocaleDateString("id-ID", { timeZone: "UTC", day: "numeric", month: "long" })}</h2>
          {on(selected).length === 0 && <p className="text-tx2">Belum ada aktivitas.</p>}
          {on(selected).map((e) => (
            <Link key={e.id} href={`/activities/${e.id}/edit`} className="block border-t border-bd py-3">
              <p className="font-semibold">{e.title}</p>
              <p className="text-sm text-tx2">{when(e.start_at, e.is_all_day, timeZone, hour12)}</p>
            </Link>
          ))}
          <Link href={`/activities/new?date=${selected}`} className="mt-3 block rounded-lg bg-primary py-2.5 text-center font-semibold text-white">+ Tambah aktivitas</Link>
        </aside>
      </div>
    </>
  );
}
