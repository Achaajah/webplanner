"use client";
import { useEffect, useState } from "react";
import Confirm from "@/components/Confirm";
import { isRude, rudeMessage } from "@/lib/profanity";
import { createClient } from "@/lib/supabase/client";

type Note = { id: string; title: string; content: string; pinned: boolean; updated_at: string };
const btn = "rounded-lg border border-bd px-4 py-2 font-semibold";

export default function Notes() {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [query, setQuery] = useState("");
  const [edit, setEdit] = useState<Note | null>(null);
  const [del, setDel] = useState<Note | null>(null);
  const [discard, setDiscard] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const table = () => createClient().from("notes");

  const load = async () => {
    const { data, error } = await table().select("*").order("pinned", { ascending: false }).order("updated_at", { ascending: false });
    if (error) setError(error.message);
    setNotes(data ?? []);
  };
  useEffect(() => { load(); }, []);

  const open = (n: Note) => { setEdit(n); setDirty(false); setError(""); };
  const change = (part: Partial<Note>) => { setEdit({ ...edit!, ...part }); setDirty(true); };
  const close = () => (dirty ? setDiscard(true) : setEdit(null));

  async function save() {
    if (!edit) return;
    if (!edit.title.trim() && !edit.content.trim()) return setError("Catatan masih kosong.");
    if (isRude(`${edit.title} ${edit.content}`)) return setError(rudeMessage);
    setSaving(true);
    const row = { title: edit.title.trim(), content: edit.content, pinned: edit.pinned, updated_at: new Date().toISOString() };
    const { error } = edit.id ? await table().update(row).eq("id", edit.id) : await table().insert(row);
    setSaving(false);
    if (error) return setError(error.message);
    setEdit(null); setError(""); load();
  }

  const q = query.toLowerCase();
  const shown = (notes ?? []).filter((n) => `${n.title} ${n.content}`.toLowerCase().includes(q));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">Catatan</h1>
        <button onClick={() => open({ id: "", title: "", content: "", pinned: false, updated_at: "" })} className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white">+ Catatan baru</button>
      </div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari catatan..." aria-label="Cari catatan" className="w-full max-w-md rounded-xl border border-bd bg-sf px-4 py-2.5" />
      {error && !edit && <p role="alert" className="text-[#dc4444]">{error}</p>}
      {notes === null && <p className="text-tx2">Memuat catatan...</p>}
      {notes !== null && shown.length === 0 && <p className="text-tx2">{query ? "Tidak ada catatan yang cocok." : "Belum ada catatan."}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((n) => (
          <button key={n.id} onClick={() => open(n)} className="flex min-h-40 flex-col gap-2 rounded-3xl border border-bd bg-sf p-5 text-left">
            <span className="break-words font-display text-lg font-bold">{n.pinned && "📌 "}{n.title || "Tanpa judul"}</span>
            <span className="line-clamp-4 whitespace-pre-wrap break-words text-tx2">{n.content}</span>
            <span className="mt-auto text-xs text-tx2">{new Date(n.updated_at).toLocaleDateString("id-ID", { dateStyle: "medium" })}</span>
          </button>
        ))}
      </div>
      {edit && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/45 p-3">
          <div role="dialog" aria-modal="true" aria-label="Catatan" className="flex h-[85dvh] w-full max-w-2xl flex-col gap-3 rounded-2xl bg-sf p-5">
            <input value={edit.title} onChange={(e) => change({ title: e.target.value })} maxLength={120} placeholder="Judul" aria-label="Judul" className="border-b border-bd bg-transparent py-2 font-display text-2xl font-bold outline-none" />
            <textarea value={edit.content} onChange={(e) => change({ content: e.target.value })} maxLength={20000} placeholder="Tulis di sini..." aria-label="Isi catatan" className="min-h-0 flex-1 resize-none bg-transparent text-base outline-none" />
            {error && <p role="alert" className="text-[#dc4444]">{error}</p>}
            <div className="flex flex-wrap justify-end gap-2 border-t border-bd pt-3">
              <button className={btn} onClick={() => change({ pinned: !edit.pinned })} aria-pressed={edit.pinned}>{edit.pinned ? "Lepas sematan" : "📌 Sematkan"}</button>
              {edit.id && <button className={`${btn} mr-auto text-[#dc4444]`} onClick={() => setDel(edit)}>Hapus</button>}
              <button className={btn} onClick={close}>Tutup</button>
              <button disabled={saving} onClick={save} className="rounded-lg bg-primary px-5 py-2 font-semibold text-white disabled:opacity-60">{saving ? "Menyimpan..." : "Simpan"}</button>
            </div>
          </div>
        </div>
      )}
      {discard && (
        <Confirm danger title="Buang perubahan?" text="Perubahan yang belum disimpan akan hilang." ok="Buang"
          onClose={() => setDiscard(false)} onOk={() => { setDiscard(false); setEdit(null); }} />
      )}
      {del && (
        <Confirm danger title="Hapus catatan?" text="Catatan akan dihapus permanen." ok="Hapus" onClose={() => setDel(null)}
          onOk={async () => {
            const { error } = await table().delete().eq("id", del.id);
            setDel(null);
            if (error) return setError(error.message);
            setEdit(null); load();
          }} />
      )}
    </>
  );
}
