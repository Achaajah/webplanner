// Ganti dengan email yang mau dihubungi pengguna
const CONTACT = "GANTI_EMAIL_KAMU@gmail.com";

const parts: [string, string][] = [
  ["Data yang dikumpulkan", "Saat masuk dengan Google, Life Planner menerima nama, alamat email, dan foto profil akunmu. Aplikasi juga menyimpan aktivitas, kategori, dan preferensi yang kamu buat."],
  ["Penggunaan data", "Data hanya dipakai untuk menampilkan akun dan menjalankan fitur aplikasi. Data tidak dijual dan tidak dipakai untuk iklan."],
  ["Penyimpanan", "Data disimpan di Supabase dan aplikasi dijalankan di Vercel. Setiap pengguna hanya dapat mengakses datanya sendiri."],
  ["Cookie", "Cookie dipakai untuk menjaga sesi login. Pilihan tema disimpan di browsermu."],
  ["Penghapusan data", "Kamu bisa menghapus aktivitas dan kategori kapan saja. Untuk menghapus akun beserta seluruh data, hubungi email di bawah."],
];

export default function Privacy() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-5 p-8">
      <h1 className="font-display text-3xl font-bold">Kebijakan Privasi Life Planner</h1>
      {parts.map(([title, text]) => (
        <section key={title}>
          <h2 className="font-display text-xl font-bold">{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <p>Kontak: <a className="underline" href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
    </main>
  );
}
