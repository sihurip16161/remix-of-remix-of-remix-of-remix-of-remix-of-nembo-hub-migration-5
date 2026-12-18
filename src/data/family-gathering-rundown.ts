import { z } from "zod";
import { familyGathering, fgKota, fgLama, fgRombongan, fgTeksPeserta, fgTotalPeserta, fgTujuanKota } from "./family-gathering-garut";

/** Rekomendasi rundown Family Gathering: bentuk permintaan dan jawaban, dipakai halaman dan server. */
export const RUNDOWN_MAKS_HARI = 7;
const tanggal = z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/);
const jumlah = z.number().int().min(0).max(1000);

export const mintaRundownSchema = z.object({
  jenis: z.enum(["perusahaan", "sekolah", "komunitas", "keluarga"]),
  kota: z.enum(["garut", "bandung", "bogor"]),
  berangkat: tanggal,
  pulang: tanggal,
  peserta: z.object({ dewasa: jumlah, anak: jumlah, balita: jumlah }),
  tujuan: z.array(z.string().max(80)).max(60),
  kegiatan: z.array(z.string().max(80)).max(20),
  /** Titik jemput, isian bebas pengunjung; boleh kosong. */
  jemput: z.string().max(120),
});
export type MintaRundown = z.infer<typeof mintaRundownSchema>;

export const rundownSchema = z.object({
  ringkasan: z.string(),
  hari: z.array(z.object({
    judul: z.string(),
    acara: z.array(z.object({ jam: z.string(), kegiatan: z.string(), keterangan: z.string() })),
  })).min(1),
  tips: z.array(z.string()),
});
export type RundownFg = z.infer<typeof rundownSchema>;

/** Jumlah hari rundown: dari tanggal bila diisi, selain itu contoh 2 hari. */
export const hariRundown = (m: Pick<MintaRundown, "berangkat" | "pulang">) => fgLama(m.berangkat, m.pulang)?.hari ?? 2;

/** Pesan untuk pengunjung bila permintaan belum bisa disusun; `null` berarti boleh lanjut. */
export function validasiMintaRundown(m: MintaRundown): string | null {
  if (fgTotalPeserta(m.peserta) < familyGathering.minimalPeserta) return `Isi dulu jumlah pesertanya, minimal ${familyGathering.minimalPeserta} orang.`;
  if (hariRundown(m) > RUNDOWN_MAKS_HARI) return `Rundown otomatis hanya sampai ${RUNDOWN_MAKS_HARI} hari. Untuk perjalanan lebih lama, kirim pilihanmu ke WhatsApp.`;
  return null;
}

/** Hanya tujuan dan kegiatan yang memang ada di daftar kota itu yang diteruskan ke model. */
export function rapikanMintaRundown(m: MintaRundown): MintaRundown {
  const kota = fgKota(m.kota);
  return { ...m, tujuan: fgTujuanKota(kota.id).filter((n) => m.tujuan.includes(n)), kegiatan: kota.kegiatan.filter((k) => m.kegiatan.includes(k)) };
}

const tgl = (iso: string) => new Date(`${iso}T00:00:00+07:00`).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });

/** Data rombongan yang dikirim ke model, sudah dirapikan. */
export function teksMintaRundown(asli: MintaRundown): string {
  const m = rapikanMintaRundown(asli);
  const kota = fgKota(m.kota);
  const lama = fgLama(m.berangkat, m.pulang);
  const hari = hariRundown(m);
  return [
    `Jenis rombongan: ${fgRombongan(m.jenis).label}`,
    `Kota tujuan: ${kota.nama}`,
    lama ? `Tanggal: ${tgl(m.berangkat)} sampai ${tgl(lama.hari > 1 ? m.pulang : m.berangkat)} (${lama.label})` : "Tanggal: belum ditentukan",
    `Jumlah hari rundown: ${hari}`,
    `Jumlah peserta: ${fgTeksPeserta(m.peserta)}`,
    `Titik jemput: ${m.jemput.replace(/\s+/g, " ").trim() || "belum ditentukan"}`,
    m.tujuan.length ? `Tujuan pilihan rombongan: ${m.tujuan.join("; ")}` : "Tujuan pilihan rombongan: belum memilih, mohon dipilihkan dari daftar tujuan yang tersedia",
    `Kegiatan pilihan: ${m.kegiatan.length ? m.kegiatan.join("; ") : "tidak ada"}`,
    `Daftar tujuan yang tersedia di ${kota.nama}: ${kota.kelompok.map((k) => `${k.judul} (${k.tujuan.map((t) => t.nama).join(", ")})`).join("; ")}`,
  ].join("\n");
}

/** Sidik pilihan, untuk tahu apakah rundown yang tampil masih sesuai pilihan terakhir. */
export const kunciRundown = (m: MintaRundown) => JSON.stringify(rapikanMintaRundown(m));
