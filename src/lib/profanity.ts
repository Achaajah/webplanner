// Tambah atau hapus kata di sini sesuai kebutuhan
const words = [
  "anjing", "anjg", "anjir", "bangsat", "bajingan", "kontol", "kntl", "memek", "mmk", "ngentot", "ngntd",
  "jancok", "jancuk", "asu", "tolol", "goblok", "goblog", "perek", "lonte", "pepek", "jembut", "kampret",
  "fuck", "fucking", "shit", "bitch", "asshole", "bastard", "dick", "pussy",
];

const squash = (w: string) => w.replace(/(.)\1+/g, "$1");
const banned = new Set(words.map(squash));
const swaps: Record<string, string> = { "4": "a", "@": "a", "1": "i", "3": "e", "0": "o", "5": "s", $: "s" };

export function isRude(text: string) {
  return text
    .toLowerCase()
    .replace(/[4@1305$]/g, (c) => swaps[c])
    .split(/[^a-z]+/)
    .some((w) => [w, w.replace(/(nya|lu|mu)$/, "")].some((x) => banned.has(squash(x))));
}

export const rudeMessage = "Mengandung kata yang tidak pantas. Ganti dengan kata lain.";
