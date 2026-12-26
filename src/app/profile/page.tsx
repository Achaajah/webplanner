import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { prefs, when } from "@/lib/time";
import EditName from "./EditName";

const card = "rounded-3xl border border-bd bg-sf p-5";

export default async function Profile() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { timeZone, hour12 } = await prefs(supabase);
  const { data } = await supabase.from("activities").select("*").order("start_at");
  const { data: cats } = await supabase.from("categories").select("id, name, color").order("name");
  const all = data ?? [];
  const now = new Date();
  const done = all.filter((a) => a.completed_at);
  const open = all.filter((a) => !a.completed_at && !a.cancelled_at);
  const late = open.filter((a) => new Date(a.end_at) < now);
  const next = open.filter((a) => new Date(a.start_at) > now).slice(0, 3);
  const active = all.filter((a) => !a.cancelled_at).length;
  const percent = active ? Math.round((done.length / active) * 100) : 0;
  const name: string = user!.user_metadata.display_name ?? user!.user_metadata.full_name ?? "-";
  const photo: string | undefined = user!.user_metadata.avatar_url;
  const stats: [string, number][] = [["Total aktivitas", all.length], ["Selesai", done.length], ["Belum selesai", open.length], ["Terlewat", late.length]];

  const day = (d: Date) => d.toLocaleDateString("en-CA", { timeZone });
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getTime() + (i - 6) * 86400000);
    return {
      label: d.toLocaleDateString("id-ID", { timeZone, weekday: "short" }),
      n: all.filter((a) => !a.cancelled_at && day(new Date(a.start_at)) === day(d)).length,
    };
  });
  const max = Math.max(1, ...week.map((w) => w.n));
  const parts: [string, number, string][] = [
    ["Selesai", done.length, "#1f9d55"],
    ["Terlewat", late.length, "#dc4444"],
    ["Belum selesai", open.length - late.length, "#8b7bb5"],
    ["Dibatalkan", all.length - done.length - open.length, "#a19aaa"],
  ];
  let sum = 0;
  const slices = parts.map(([, n, color]) => {
    const from = sum;
    sum += all.length ? (n / all.length) * 100 : 0;
    return `${color} ${from}% ${sum}%`;
  }).join(", ");
  const topCount = Math.max(1, ...(cats ?? []).map((c) => all.filter((a) => a.category_id === c.id).length));

  return (
    <>
      <section className="flex flex-wrap items-center gap-5 rounded-3xl bg-gradient-to-r from-[#625183] to-[#8b7bb5] p-8 text-white">
        {photo
          ? <img src={photo} alt="" referrerPolicy="no-referrer" className="h-24 w-24 rounded-full border-4 border-accent" />
          : <span className="grid h-24 w-24 place-items-center rounded-full border-4 border-accent text-3xl">{name[0]}</span>}
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold">{name}</h1>
          <p className="break-all">{user!.email}</p>
          <p className="text-sm">Masuk dengan Google · Bergabung {new Date(user!.created_at).toLocaleDateString("id-ID", { dateStyle: "long", timeZone })}</p>
        </div>
        <EditName current={name} />
      </section>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([label, n]) => (
          <div key={label} className={card}>
            <p className="text-tx2">{label}</p>
            <p className="font-display text-4xl font-bold">{n}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className={card}>
          <h2 className="mb-4 font-display text-2xl font-bold">Status aktivitas</h2>
          <div className="flex flex-wrap items-center gap-6">
            <div aria-hidden className="grid h-40 w-40 place-items-center rounded-full"
              style={{ background: all.length ? `conic-gradient(${slices})` : "var(--bd)" }}>
              <div className="grid h-24 w-24 place-items-center rounded-full bg-sf font-display text-3xl font-bold">{all.length}</div>
            </div>
            <ul className="flex flex-col gap-2">
              {parts.map(([label, n, color]) => (
                <li key={label} className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: color }} />{label}: <b>{n}</b>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className={card}>
          <h2 className="mb-4 font-display text-2xl font-bold">7 hari terakhir</h2>
          <div className="flex h-40 items-end gap-3">
            {week.map((w) => (
              <div key={w.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <b className="text-xs">{w.n}</b>
                <div className="w-full rounded-t-lg bg-gradient-to-t from-[#625183] to-[#b2a2d7]" style={{ height: `${(w.n / max) * 70}%`, minHeight: 4 }} />
                <span className="text-xs text-tx2">{w.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className={card}>
        <h2 className="font-display text-2xl font-bold">Progres penyelesaian</h2>
        <p className="mb-2 text-tx2">{done.length} dari {active} aktivitas selesai ({percent}%)</p>
        <div className="h-3 overflow-hidden rounded-full bg-sf2">
          <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
        </div>
      </section>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className={card}>
          <h2 className="mb-3 font-display text-2xl font-bold">Per kategori</h2>
          {(cats ?? []).map((c) => (
            <div key={c.id} className="py-2">
              <p className="flex justify-between"><span>{c.name}</span><b>{all.filter((x) => x.category_id === c.id).length}</b></p>
              <div className="h-2.5 rounded-full bg-sf2">
                <div className="h-full rounded-full" style={{ background: c.color, width: `${(all.filter((x) => x.category_id === c.id).length / topCount) * 100}%` }} />
              </div>
            </div>
          ))}
        </section>
        <section className={card}>
          <h2 className="mb-3 font-display text-2xl font-bold">Jadwal terdekat</h2>
          {next.length === 0 && <p className="text-tx2">Belum ada jadwal mendatang.</p>}
          {next.map((a) => (
            <div key={a.id} className="border-t border-bd py-2">
              <p className="font-semibold">{a.title}</p>
              <p className="text-sm text-tx2">{when(a.start_at, a.is_all_day, timeZone, hour12)}</p>
            </div>
          ))}
          <Link href="/settings" className="mt-4 inline-block rounded-lg border border-bd px-4 py-2 font-semibold">Pengaturan akun</Link>
        </section>
      </div>
      <Link href="/privacy" className="flex justify-between rounded-3xl border border-bd bg-sf p-5 font-semibold">
        <span>Kebijakan Privasi</span><span aria-hidden>›</span>
      </Link>
    </>
  );
}
