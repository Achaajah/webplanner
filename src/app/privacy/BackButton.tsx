"use client";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  return (
    <button onClick={() => (history.length > 1 ? router.back() : router.push("/dashboard"))}
      className="rounded-full bg-white px-5 py-2.5 font-semibold text-[#493c65]">
      ← Kembali
    </button>
  );
}
