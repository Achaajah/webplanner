import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Activity = {
  id: string; title: string; start_at: string; end_at: string; is_all_day: boolean;
  completed_at: string | null; cancelled_at: string | null;
  categories: { name: string; color: string } | null;
};

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("timezone, time_format").maybeSingle();
  const { data, error } = await supabase
    .from("activities")
    .select("id, title, start_at, end_at, is_all_day, completed_at, cancelled_at, categories(name, color)")
    .order("start_at");

  const timeZone = profile?.timezone ?? "Asia/Jakarta";
  const hour12 = profile?.time_format === "12";
  const now = new Date();
  const day = (d: Date) => d.toLocaleDateString("en-CA", { timeZone });
  const today = day(now);

  const open = ((data ?? []) as unknown as Activity[]).filter((a) => !a.completed_at && !a.cancelled_at);
  const todays = open.filter((a) => day(new Date(a.start_at)) <= today && day(new Date(Date.parse(a.end_at) - 1)) >= today);
  const upcoming = open.filter((a) => day(new Date(a.start_at)) > today);
  const late = open.filter((a) => new Date(a.end_at) < now);

  const when = (a: Activity) =>
    new Date(a.start_at).toLocaleString("id-ID", {
      timeZone, hour12, weekday: "short", day: "numeric", month: "short",
      ...(a.is_all_day ? {} : { hour: "2-digit", minute: "2-digit" }),
    });

  const panel = (title: string, list: Activity[]) => (
    <section className="rounded-3xl border border-bd bg-sf p-5 shadow-lg shadow-[#493c65]/10">
      <h2 className="mb-3 font-display text-2xl font-bold">{title}</h2>
      {list.length === 0 && <p className="text-tx2">Belum ada aktivitas.</p>}
      <ul className="flex flex-col gap-2">
        {list.map((a) => (
          <li key={a.id} className="flex items-center gap-3 rounded-2xl bg-sf2 p-3">
            <span className="h-10 w-1.5 rounded-full" style={{ background: a.categories?.color ?? "#8b7bb5" }} />
            <div>
              <p className="font-semibold">{a.title}</p>
              <p className="text-xs text-tx2">{when(a)} · {a.categories?.name ?? "Tanpa kategori"}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );

  const name = (user?.user_metadata.display_name ?? user?.user_metadata.full_name)?.split(" ")[0] ?? "kamu";

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#625183] to-[#8b7bb5] p-8 text-white">
        <span aria-hidden className="absolute right-12 top-7 h-[72px] w-[72px] rounded-full bg-[#f0cf9a] ring-[14px] ring-[#f0cf9a]/25" />
        <span aria-hidden className="absolute -bottom-10 right-24 text-[130px] leading-none text-white/30">☁</span>
        <p>{now.toLocaleDateString("id-ID", { timeZone, dateStyle: "full" })}</p>
        <h1 className="font-display text-4xl font-bold">Halo, {name}!</h1>
        <p className="mt-2">Ada {todays.length} aktivitas yang menunggumu hari ini.</p>
        <Link href="/activities/new" className="relative mt-4 inline-block rounded-full bg-white px-5 py-3 font-semibold text-[#493c65]">+ Tambah aktivitas</Link>
      </section>
      {error && <p role="alert" className="rounded-xl bg-sf p-4">Gagal memuat aktivitas: {error.message}</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Hari ini", todays.length], ["Mendatang", upcoming.length], ["Perlu ditandai", late.length]].map(([label, n]) => (
          <div key={label} className="rounded-3xl border border-bd bg-sf p-5">
            <p className="text-tx2">{label}</p>
            <p className="font-display text-4xl font-bold">{n}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {panel("Aktivitas hari ini", todays)}
        {panel("Akan datang", upcoming.slice(0, 5))}
      </div>
    </>
  );
}
