"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { isRude, rudeMessage } from "@/lib/profanity";
import { createClient } from "@/lib/supabase/client";

export default function EditName({ current }: { current: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(current);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError("Nama tidak boleh kosong.");
    if (isRude(name)) return setError(rudeMessage);
    setSaving(true);
    // display_name tidak ditimpa Google saat login lagi
    const { error } = await createClient().auth.updateUser({ data: { display_name: name.trim() } });
    setSaving(false);
    if (error) return setError(error.message);
    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <button onClick={() => { setName(current); setError(""); setOpen(true); }} className="ml-auto rounded-full bg-white px-5 py-2.5 font-semibold text-[#493c65]">
        ✎ Edit nama
      </button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4">
          <form onSubmit={save} role="dialog" aria-modal="true" aria-label="Edit nama" className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-sf p-6 text-tx">
            <h2 className="font-display text-2xl font-bold">Edit nama</h2>
            <label className="font-semibold">Nama
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoFocus className="w-full rounded-lg border border-bd bg-sf px-3 py-2.5 text-base" />
            </label>
            {error && <p role="alert" className="text-[#dc4444]">{error}</p>}
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-bd px-4 py-2">Batal</button>
              <button disabled={saving} className="rounded-lg bg-primary px-4 py-2 text-white disabled:opacity-60">{saving ? "Menyimpan..." : "Simpan"}</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
