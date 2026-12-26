"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button onClick={toggle} aria-label="Ganti tema" className="toggle relative h-11 w-[92px] cursor-pointer overflow-hidden rounded-full">
      <span className="sky absolute top-2 text-2xl">☁</span>
      <span className="knob absolute top-1 h-9 w-9 rounded-full bg-[#0b1b3d] ring-4 ring-white/25 transition-all" />
    </button>
  );
}
