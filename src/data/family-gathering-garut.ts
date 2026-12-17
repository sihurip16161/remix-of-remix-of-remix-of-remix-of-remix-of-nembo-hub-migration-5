import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";

/** Paket Family Gathering Garut City Tour: pelanggan memilih sendiri tujuannya, harga dikonfirmasi admin. */
export type FgDurasi = { id: "1h" | "2h1m"; label: string; saran: string; itinerary: Array<{ hari: string; acara: string[] }> };
export type FgTujuan = { nama: string; ket: string };
export type FgKelompok = { judul: string; tujuan: FgTujuan[] };

export const familyGathering = {
  label: "PAKET FAMILY GATHERING",
  judul: "Family Gathering Garut City Tour",
  catatanTangan: "pilih sendiri tujuannya",
  deskripsi:
    "Kumpul keluarga besar, kantor, atau komunitas sambil keliling Garut. Kamu yang menentukan mau ke mana saja: pilih tujuan di bawah, lalu tim Nempo menyusun rute, jadwal, dan penawarannya.",
  jemput: "Penjemputan dari Garut, Bandung, Tasikmalaya, Jakarta dan sekitarnya, atau titik kumpul lain yang disepakati.",
  fasilitas: [
    "Transportasi ber-AC pulang pergi, sesuai jumlah peserta",
    "Driver, BBM, dan parkir",
    "Tour leader",
    "Air mineral dan welcome snack",
    "Makan sesuai program",
    "Penginapan 1 malam (paket 2 hari 1 malam)",
    "Tiket masuk tempat wisata",
    "Dokumentasi foto dalam satu tautan",
    "P3K standar",
  ],
  durasi: [
    {
      id: "1h",
      label: "1 Hari",
      saran: "Enaknya 3 sampai 4 tujuan supaya tidak terburu-buru.",
      itinerary: [
        {
          hari: "Hari itu",
          acara: [
            "Penjemputan di titik kumpul yang disepakati",
            "Perjalanan menuju Garut",
            "Tujuan pilihan pertama dan kedua",
            "Makan siang menu khas Garut",
            "Fun games atau outbound ringan (bila dipilih)",
            "Tujuan pilihan berikutnya",
            "Belanja oleh-oleh khas Garut",
            "Pengantaran kembali ke titik kumpul",
          ],
        },
      ],
    },
    {
      id: "2h1m",
      label: "2 Hari 1 Malam",
      saran: "Leluasa untuk 5 sampai 7 tujuan, plus malam keakraban.",
      itinerary: [
        {
          hari: "Hari pertama",
          acara: [
            "Penjemputan di titik kumpul yang disepakati",
            "Perjalanan menuju Garut",
            "Tujuan pilihan pertama dan kedua",
            "Makan siang menu khas Garut",
            "Check in penginapan dan istirahat",
            "Outbound dan fun games (bila dipilih)",
            "Makan malam",
            "Malam keakraban",
            "Bermalam di penginapan",
          ],
        },
        {
          hari: "Hari kedua",
          acara: [
            "Sarapan dan check out",
            "City tour ke tujuan pilihan berikutnya",
            "Belanja oleh-oleh khas Garut",
            "Makan siang sebelum pulang",
            "Pengantaran kembali ke titik kumpul",
          ],
        },
      ],
    },
  ] satisfies FgDurasi[] as FgDurasi[],
  kelompok: [
    {
      judul: "Alam & danau",
      tujuan: [
        { nama: "Situ Bagendit", ket: "Danau, rakit bambu, sepeda air" },
        { nama: "Kebun Mawar Situhapa", ket: "Taman bunga di Samarang" },
        { nama: "Talaga Bodas", ket: "Kawah berair putih di Wanaraja" },
        { nama: "Kawah Kamojang", ket: "Kawah dan uap panas bumi" },
      ],
    },
    {
      judul: "Air panas & santai",
      tujuan: [
        { nama: "Cipanas Garut", ket: "Pemandian air panas kaki Gunung Guntur" },
        { nama: "Kawasan Darajat", ket: "Kolam air panas di ketinggian" },
      ],
    },
    {
      judul: "Sejarah & kota",
      tujuan: [
        { nama: "Candi Cangkuang & Kampung Pulo", ket: "Menyeberang naik rakit di Leles" },
        { nama: "Alun-Alun & Masjid Agung Garut", ket: "Ikon pusat kota" },
        { nama: "Kampung Batik Garutan", ket: "Melihat batik tulis khas Garut" },
      ],
    },
    {
      judul: "Belanja & kuliner",
      tujuan: [
        { nama: "Sentra Kulit Sukaregang", ket: "Jaket, tas, dan sepatu kulit" },
        { nama: "Pusat oleh-oleh dodol & cokelat", ket: "Dodol, cokelat, dan camilan Garut" },
        { nama: "Kuliner khas Garut", ket: "Nasi liwet, baso aci, burayot" },
      ],
    },
  ] satisfies FgKelompok[] as FgKelompok[],
  kegiatan: ["Outbound & fun games", "Malam keakraban", "Wisata Jeep Gunung Guntur", "Foto keluarga besar"],
  requestNote: "Tujuan yang kamu mau belum ada di daftar? Tulis saja di kolom tujuan lain.",
  hargaNote: "Harga belum tercantum: mengikuti tujuan yang dipilih, jumlah peserta, dan tanggal, lalu dikonfirmasi tim Nempo di WhatsApp.",
  perlengkapan: [
    { judul: "Pakaian & alas kaki", isi: ["Jaket atau sweater, udara Garut sejuk", "Pakaian ganti secukupnya", "Sepatu atau sandal yang nyaman untuk berjalan", "Sandal cadangan untuk ke pemandian air panas"] },
    { judul: "Perlengkapan pribadi", isi: ["Obat-obatan pribadi", "Topi dan kacamata hitam", "Payung atau jas hujan ringan", "Perlengkapan mandi"] },
    { judul: "Untuk danau & air panas", isi: ["Handuk kecil dan pakaian renang", "Kantong tahan air untuk baju basah", "Sunblock dan losion anti nyamuk"] },
    { judul: "Lain-lain", isi: ["Ponsel atau kamera dengan baterai penuh dan powerbank", "Uang tunai secukupnya", "Kartu identitas", "Perlengkapan ibadah"] },
  ],
};

export const FG_SEMUA_TUJUAN = familyGathering.kelompok.flatMap((k) => k.tujuan.map((t) => t.nama));

export type FgPesanan = {
  nama: string;
  durasi: FgDurasi["id"];
  peserta: string;
  tanggal: string;
  jemput: string;
  tujuan: string[];
  kegiatan: string[];
  tujuanLain: string;
  catatan: string;
};

const tanggalPanjang = (iso: string) => {
  const d = new Date(`${iso}T00:00:00+07:00`);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
};

export function pesanFamilyGathering(p: FgPesanan): string {
  // Urutan mengikuti daftar di halaman, dan hanya nama yang memang ada di daftar.
  const tujuan = FG_SEMUA_TUJUAN.filter((n) => p.tujuan.includes(n));
  const kegiatan = familyGathering.kegiatan.filter((k) => p.kegiatan.includes(k));
  const durasi = familyGathering.durasi.find((d) => d.id === p.durasi) ?? familyGathering.durasi[0];
  return susunPesanWa({
    judul: "Family Gathering Garut City Tour",
    salam: "Halo Nempo, saya ingin paket Family Gathering Garut City Tour.",
    bagian: [
      {
        judul: "Data Pemesan",
        baris: [
          `Nama: ${p.nama.trim()}`,
          `Durasi: ${durasi?.label ?? ""}`,
          `Jumlah peserta: ${p.peserta.trim()} orang`,
          `Tanggal: ${tanggalPanjang(p.tanggal) || "Fleksibel"}`,
          `Titik jemput: ${p.jemput.trim() || "Ingin diskusi"}`,
        ],
      },
      {
        judul: "Tujuan Pilihan",
        baris: tujuan.length || p.tujuanLain.trim()
          ? [...tujuan.map((n, i) => `${i + 1}. ${n}`), p.tujuanLain.trim() && `Tujuan lain: ${p.tujuanLain.trim()}`]
          : ["Belum memilih, mohon rekomendasi tim Nempo."],
      },
      { judul: "Kegiatan Tambahan", baris: kegiatan.map((k) => `- ${k}`) },
      { judul: "Catatan", baris: [p.catatan.trim()] },
    ],
    penutup: "Mohon susunan rute, fasilitas, dan penawaran harganya. Terima kasih.",
  });
}

export const waFamilyGatheringUrl = (p: FgPesanan) => `${NEMPO_CONSULT_URL}?text=${encodeURIComponent(pesanFamilyGathering(p))}`;
