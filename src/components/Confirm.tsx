"use client";
export default function Confirm({ title, text, ok, danger, onOk, onClose }: {
  title: string; text: string; ok: string; danger?: boolean; onOk: () => void; onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4">
      <div role="dialog" aria-modal="true" aria-label={title} className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-sf p-6 text-tx">
        <h2 className="font-display text-2xl font-bold">{title}</h2>
        <p>{text}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="rounded-lg border border-bd px-4 py-2">Batal</button>
          <button onClick={onOk} className={`rounded-lg px-4 py-2 text-white ${danger ? "bg-[#a32d2d]" : "bg-primary"}`}>{ok}</button>
        </div>
      </div>
    </div>
  );
}
