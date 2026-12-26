import Logo from "@/components/Logo";
import Ornaments from "@/components/Ornaments";
import BackButton from "./BackButton";

// Ganti dengan email yang mau dihubungi pengguna
const CONTACT = "GANTI_EMAIL_KAMU@gmail.com";

const parts: [string, string, string][] = [
  ["👤", "Data yang dikumpulkan", "Saat masuk dengan Google, Life Planner menerima nama, alamat email, dan foto profil akunmu. Aplikasi juga menyimpan aktivitas, kategori, dan preferensi yang kamu buat."],
  ["🎯", "Penggunaan data", "Data hanya dipakai untuk menampilkan akun dan menjalankan fitur aplikasi. Data tidak dijual dan tidak dipakai untuk iklan."],
  ["🗄️", "Penyimpanan", "Data disimpan di Supabase dan aplikasi dijalankan di Vercel. Setiap pengguna hanya dapat mengakses datanya sendiri."],
  ["🍪", "Cookie", "Cookie dipakai untuk menjaga sesi login. Pilihan tema disimpan di browsermu."],
  ["🗑️", "Penghapusan data", "Kamu bisa menghapus aktivitas dan kategori kapan saja. Untuk menghapus akun beserta seluruh data, hubungi kami lewat email di bawah."],
];

export default function Privacy() {
  return (
    <div className="relative min-h-screen">
      <Ornaments />
      <main className="relative mx-auto flex max-w-3xl flex-col gap-4 p-4 md:p-8">
        <header className="flex flex-col items-start gap-5 rounded-3xl bg-gradient-to-br from-[#76649f] to-[#493c65] p-7 text-white">
          <BackButton />
          <div className="flex items-center gap-4">
            <Logo size={56} />
            <div>
              <h1 className="font-display text-3xl font-bold">Kebijakan Privasi</h1>
              <p className="text-white/80">Life Planner</p>
            </div>
          </div>
        </header>
        {parts.map(([icon, title, text]) => (
          <section key={title} className="flex gap-4 rounded-3xl border border-bd bg-sf p-5 shadow-lg shadow-[#493c65]/10">
            <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sf2 text-2xl">{icon}</span>
            <div>
              <h2 className="font-display text-xl font-bold">{title}</h2>
              <p className="mt-1 text-tx2">{text}</p>
            </div>
          </section>
        ))}
        <section className="rounded-3xl border-2 border-accent bg-sf p-5 text-center">
          <p className="font-semibold">Ada pertanyaan?</p>
          <a className="break-all underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>
        </section>
      </main>
    </div>
  );
}
