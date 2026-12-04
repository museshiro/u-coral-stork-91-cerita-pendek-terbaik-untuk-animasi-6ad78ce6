import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Setiap malam, Lastri membuka Bioskop Melati yang sudah tutup tujuh tahun. " +
  "Ia menyalakan proyektor tua, debu menari di sorot cahaya, dan tiga ratus kursi beludru merah duduk menghadap layar kosong. " +
  "Ia memutar film bisu yang sama: seorang lelaki muda meniup terompet di dermaga. " +
  "'Untukmu,' bisiknya, 'yang dulu selalu telat.' " +
  "Suatu malam, di baris tengah, duduk seorang anak laki-laki, kakinya menggantung tak sampai lantai. " +
  "'Nek, kenapa filmnya tidak pernah selesai?' " +
  "Lastri tersenyum. 'Karena ayahmu yang main terompet itu belum pulang.' " +
  "Anak itu menunjuk layar. 'Dia sudah pulang, Nek. Dia yang menyuruhku menonton bersamamu.' " +
  "Layar berkedip. Lelaki di dermaga menurunkan terompetnya, menoleh, dan melambai. " +
  "Lastri menangis\u2014bukan karena sedih, melainkan karena untuk pertama kalinya, kursi-kursi itu tidak lagi kosong.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Gate guard: the entry must be 1-1000 characters. Fail loudly instead of
// writing an invalid entry if the story is ever edited past the limit.
if (STORY.length < 1 || STORY.length > 1000) {
  throw new Error(`Story is ${STORY.length} characters; gate requires 1-1000.`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(`Wrote ${STORY.length} characters to ${join(outDir, "entry.txt")}`);
