"use client";
import { useEffect, useState } from "react";
import Confirm from "@/components/Confirm";
import { isRude, rudeMessage } from "@/lib/profanity";
import { createClient } from "@/lib/supabase/client";

type Cat = { id: string; name: string; color: string };
const btn = "cursor-pointer rounded-lg border border-bd px-4 py-2 font-semibold";

export default function Categories() {
  const [list, setList] = useState<Cat[]>([]);
  const [form, setForm] = useState<Cat | null>(null);
  const [del, setDel] = useState<Cat | null>(null);
  const [error, setError] = useState("");
  const table = () => createClient().from("categories");
  const load = async () => {
    const { data, error } = await table().select("id, name, color").order("name");
    if (error) setError(error.message);
    else setList(data);
  };
  useEffect(() => { load(); }, []);
  const clash = list.find((c) => c.id !== form?.id && c.color === form?.color);

  async function save() {
    if (!form || !form.name.trim() || clash || isRude(form.name)) return;
    const row = { name: form.name.trim(), color: form.color.toLowerCase() };
    const { error } = form.id ? await table().update(row).eq("id", form.id) : await table().insert(row);
    if (error) return setError(error.message);
    setForm(null); setError(""); load();
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">Kategori</h1>
        <button onClick={() => setForm({ id: "", name: "", color: "#000000" })} className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white">+ Tambah kategori</button>
      </div>
      {error && <p role="alert" className="text-[#dc4444]">{error}</p>}
      <ul className="overflow-hidden rounded-3xl border border-bd bg-sf">
        {list.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-3 border-b border-bd p-4">
            <span className="flex items-center gap-3 font-semibold"><span className="h-5 w-5 rounded-full" style={{ background: c.color }} />{c.name}</span>
            <span className="flex gap-2">
              <button className={btn} onClick={() => setForm(c)}>Edit</button>
              <button className={btn} onClick={() => setDel(c)}>Hapus</button>
            </span>
          </li>
        ))}
      </ul>
      {form && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4">
          <div role="dialog" aria-modal="true" className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-sf p-6">
            <h2 className="font-display text-2xl font-bold">{form.id ? "Edit" : "Tambah"} kategori</h2>
            <label className="font-semibold">Nama
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-bd bg-sf px-3 py-2" />
            </label>
            <label className="font-semibold">Warna
              <input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="h-14 w-full cursor-pointer" />
            </label>
            {isRude(form.name) && <p role="alert" className="text-[#dc4444]">{rudeMessage}</p>}
            {clash && <p role="alert" className="text-[#dc4444]">Warna ini sudah dipakai {clash.name}.</p>}
            <div className="flex justify-end gap-3">
              <button className={btn} onClick={() => setForm(null)}>Batal</button>
              <button onClick={save} disabled={!form.name.trim() || !!clash} className="rounded-lg bg-primary px-4 py-2 text-white disabled:opacity-50">Simpan</button>
            </div>
          </div>
        </div>
      )}
      {del && (
        <Confirm danger title="Hapus kategori?" ok="Hapus" text={`Kategori ${del.name} akan dihapus. Aktivitasnya tetap ada tanpa kategori.`}
          onClose={() => setDel(null)}
          onOk={async () => { const { error } = await table().delete().eq("id", del.id); setError(error?.message ?? ""); setDel(null); load(); }} />
      )}
    </>
  );
}
