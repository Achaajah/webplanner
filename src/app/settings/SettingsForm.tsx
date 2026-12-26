"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Confirm from "@/components/Confirm";
import { createClient } from "@/lib/supabase/client";

type Values = { timezone: string; time_format: string; week_start: string };
const fields: [keyof Values, string, [string, string][]][] = [
  ["timezone", "Zona waktu", [["Asia/Jakarta", "WIB"], ["Asia/Makassar", "WITA"], ["Asia/Jayapura", "WIT"]]],
  ["time_format", "Format jam", [["24", "24 jam"], ["12", "12 jam"]]],
  ["week_start", "Awal minggu", [["monday", "Senin"], ["sunday", "Minggu"]]],
];
const card = "flex max-w-3xl flex-col gap-4 rounded-3xl border border-bd bg-sf p-6";

export default function SettingsForm({ id, name, email, initial }: { id: string; name: string; email: string; initial: Values }) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [ask, setAsk] = useState<"save" | "out" | null>(null);
  const [message, setMessage] = useState("");

  async function confirm() {
    const supabase = createClient();
    if (ask === "out") {
      await supabase.auth.signOut();
      return location.assign("/login");
    }
    const { error } = await supabase.from("profiles").update(v).eq("id", id);
    setAsk(null);
    setMessage(error ? `Gagal: ${error.message}` : "✓ Perubahan tersimpan");
    router.refresh();
  }

  return (
    <>
      <section className={card}>
        <h2 className="font-display text-2xl font-bold">Akun</h2>
        <p><span className="text-tx2">Nama</span><br /><b>{name}</b></p>
        <p><span className="text-tx2">Email</span><br /><b className="break-all">{email}</b></p>
      </section>
      <section className={card}>
        <h2 className="font-display text-2xl font-bold">Preferensi</h2>
        {fields.map(([key, label, options]) => (
          <label key={key} className="font-semibold">{label}
            <select value={v[key]} onChange={(e) => { setV({ ...v, [key]: e.target.value }); setMessage(""); }} className="w-full rounded-lg border border-bd bg-sf px-3 py-2.5">
              {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
            </select>
          </label>
        ))}
      </section>
      {message && <p role="status" className="font-semibold">{message}</p>}
      <div className="flex max-w-3xl justify-between gap-3">
        <button onClick={() => setAsk("out")} className="rounded-lg border border-bd bg-sf px-5 py-2.5 font-semibold text-[#dc4444]">Keluar</button>
        <button onClick={() => setAsk("save")} className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white">Simpan perubahan</button>
      </div>
      {ask && (
        <Confirm danger={ask === "out"} onClose={() => setAsk(null)} onOk={confirm}
          title={ask === "out" ? "Keluar dari akun?" : "Simpan perubahan?"}
          text={ask === "out" ? "Kamu perlu masuk lagi dengan Google." : "Preferensi baru akan diterapkan."}
          ok={ask === "out" ? "Ya, keluar" : "Ya, simpan"} />
      )}
    </>
  );
}
