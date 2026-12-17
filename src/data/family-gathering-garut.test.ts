import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FG_SEMUA_TUJUAN, familyGathering, pesanFamilyGathering, waFamilyGatheringUrl, type FgPesanan } from "./family-gathering-garut";
import { mainNavItems } from "./main-nav-items";

const dasar: FgPesanan = { nama: " Bu Rina ", durasi: "2h1m", peserta: "40", tanggal: "2027-01-16", jemput: "Bandung", tujuan: [], kegiatan: [], tujuanLain: "", catatan: "" };

describe("paket Family Gathering Garut City Tour", () => {
  it("memberi pilihan tujuan tanpa nama kembar dan dua pilihan durasi", () => {
    expect(new Set(FG_SEMUA_TUJUAN).size).toBe(FG_SEMUA_TUJUAN.length);
    expect(FG_SEMUA_TUJUAN.length).toBeGreaterThanOrEqual(8);
    expect(familyGathering.durasi.map((d) => d.label)).toEqual(["1 Hari", "2 Hari 1 Malam"]);
  });

  it("menulis tujuan yang dipilih pelanggan ke pesan WhatsApp, urut seperti di halaman", () => {
    const pesan = pesanFamilyGathering({ ...dasar, tujuan: ["Sentra Kulit Sukaregang", "Situ Bagendit", "Bukan di daftar"], kegiatan: ["Malam keakraban"], tujuanLain: "Pantai Santolo" });
    expect(pesan).toContain("*FAMILY GATHERING GARUT CITY TOUR*");
    expect(pesan).toContain("Nama: Bu Rina\nDurasi: 2 Hari 1 Malam\nJumlah peserta: 40 orang\nTanggal: Sabtu, 16 Januari 2027\nTitik jemput: Bandung");
    expect(pesan).toContain("*Tujuan Pilihan*\n1. Situ Bagendit\n2. Sentra Kulit Sukaregang\nTujuan lain: Pantai Santolo");
    expect(pesan).not.toContain("Bukan di daftar");
    expect(pesan).toContain("*Kegiatan Tambahan*\n- Malam keakraban");
  });

  it("meminta rekomendasi bila belum ada tujuan dipilih, dan tidak menyebut harga", () => {
    const pesan = pesanFamilyGathering({ ...dasar, durasi: "1h" });
    expect(pesan).toContain("Belum memilih, mohon rekomendasi tim Nempo.");
    expect(pesan).toContain("Durasi: 1 Hari");
    expect(pesan).not.toContain("Rp");
    expect(pesan).not.toContain("*Kegiatan Tambahan*");
    expect(waFamilyGatheringUrl(dasar)).toMatch(/^https:\/\/wa\.me\/6285724981356\?text=/);
  });

  it("punya menu sendiri di kotak menu beranda yang membuka halamannya", () => {
    expect(mainNavItems.find((i) => i.id === "family-gathering")?.href).toBe("/family-gathering");
    expect(readFileSync("src/nempo-app.tsx", "utf8")).toContain('path="/family-gathering"');
    expect(readFileSync("src/routes/family-gathering.tsx", "utf8")).toContain('createFileRoute("/family-gathering")');
  });
});
