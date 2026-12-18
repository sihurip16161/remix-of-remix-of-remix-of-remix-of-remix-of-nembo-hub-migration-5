import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";

/** Paket Family Gathering City Tour: pelanggan memilih kota lalu tujuannya, harga dikonfirmasi admin. `{kota}` di teks diganti nama kota pilihan. */
export type FgDurasi = { id: "1h" | "2h1m"; label: string; saran: string; itinerary: Array<{ hari: string; acara: string[] }> };
export type FgTujuan = { nama: string; ket: string };
export type FgKelompok = { judul: string; tujuan: FgTujuan[] };
export type FgKota = { id: "garut" | "bandung" | "bogor"; nama: string; ket: string; kelompok: FgKelompok[]; kegiatan: string[] };

const KEGIATAN_UMUM = ["Fun Game", "Company Building", "Gala Dinner", "Entertainment", "Malam keakraban", "Foto keluarga besar"];

export const familyGathering = {
  label: "PAKET FAMILY GATHERING",
  judul: "Family Gathering City Tour",
  catatanTangan: "pilih kota dan tujuannya",
  deskripsi:
    "Kumpul keluarga besar, kantor, atau komunitas sambil keliling Garut, Bandung, atau Bogor. Kamu yang menentukan mau ke mana saja: pilih kota dan tujuannya, lalu tim Nempo menyusun rute, jadwal, dan penawarannya.",
  jemput: "Penjemputan dari Garut, Bandung, Bogor, Tasikmalaya, Jakarta dan sekitarnya, atau titik kumpul lain yang disepakati.",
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
            "Perjalanan menuju {kota}",
            "Tujuan pilihan pertama dan kedua",
            "Makan siang menu khas {kota}",
            "Fun games atau outbound ringan (bila dipilih)",
            "Tujuan pilihan berikutnya",
            "Belanja oleh-oleh khas {kota}",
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
            "Perjalanan menuju {kota}",
            "Tujuan pilihan pertama dan kedua",
            "Makan siang menu khas {kota}",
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
            "Belanja oleh-oleh khas {kota}",
            "Makan siang sebelum pulang",
            "Pengantaran kembali ke titik kumpul",
          ],
        },
      ],
    },
  ] satisfies FgDurasi[] as FgDurasi[],
  kota: [
    {
      id: "garut",
      nama: "Garut",
      ket: "Danau, kawah, curug, pantai, dan kulit",
      kegiatan: [...KEGIATAN_UMUM, "Wisata Jeep Gunung Guntur"],
      kelompok: [
        {
          judul: "Danau & taman",
          tujuan: [
            { nama: "Situ Bagendit", ket: "Danau, rakit bambu, sepeda air" },
            { nama: "Situ Cangkuang", ket: "Danau tenang di Leles" },
            { nama: "Situ Cibeureum", ket: "Danau kecil di kaki gunung" },
            { nama: "Kebun Mawar Situhapa", ket: "Taman bunga di Samarang" },
            { nama: "Taman Satwa Cikembulan", ket: "Kebun binatang mini di Kadungora" },
            { nama: "Kebun Teh Dayeuhmanggung", ket: "Hamparan teh di Cilawu" },
            { nama: "Hutan Pinus Cirorek", ket: "Teduh, cocok untuk foto rombongan" },
          ],
        },
        {
          judul: "Kawah & gunung",
          tujuan: [
            { nama: "Kawah Papandayan", ket: "Kawah, hutan mati, jalur landai" },
            { nama: "Talaga Bodas", ket: "Kawah berair putih di Wanaraja" },
            { nama: "Kawah Kamojang", ket: "Kawah dan uap panas bumi" },
            { nama: "Kawasan Gunung Guntur", ket: "Pemandangan kota dari kaki gunung" },
          ],
        },
        {
          judul: "Air terjun & sungai",
          tujuan: [
            { nama: "Curug Orok", ket: "Air terjun di kebun teh Cikajang" },
            { nama: "Curug Sanghyang Taraje", ket: "Air terjun kembar di Pamulihan" },
            { nama: "Curug Cihanyawar", ket: "Air terjun sejuk di Cilawu" },
            { nama: "Leuwi Jurig", ket: "Sungai jernih bertebing batu" },
          ],
        },
        {
          judul: "Air panas & santai",
          tujuan: [
            { nama: "Cipanas Garut", ket: "Pemandian air panas kaki Gunung Guntur" },
            { nama: "Kawasan Darajat", ket: "Kolam air panas di ketinggian" },
            { nama: "Waterpark air panas Cipanas", ket: "Seluncuran dan kolam untuk anak" },
          ],
        },
        {
          judul: "Pantai Garut selatan",
          tujuan: [
            { nama: "Pantai Santolo", ket: "Pasir putih dan perahu nelayan" },
            { nama: "Pantai Sayang Heulang", ket: "Karang dan ombak, dekat Santolo" },
            { nama: "Pantai Rancabuaya", ket: "Pantai karang di Caringin" },
            { nama: "Puncak Guha", ket: "Tebing dengan pemandangan laut lepas" },
          ],
        },
        {
          judul: "Sejarah & budaya",
          tujuan: [
            { nama: "Candi Cangkuang & Kampung Pulo", ket: "Menyeberang naik rakit di Leles" },
            { nama: "Alun-Alun & Masjid Agung Garut", ket: "Ikon pusat kota" },
            { nama: "Kampung Batik Garutan", ket: "Melihat batik tulis khas Garut" },
            { nama: "Kampung Adat Dukuh", ket: "Kampung adat di Cikelet" },
            { nama: "Makam Godog", ket: "Wisata ziarah di Karangpawitan" },
          ],
        },
        {
          judul: "Belanja & kuliner",
          tujuan: [
            { nama: "Sentra Kulit Sukaregang", ket: "Jaket, tas, dan sepatu kulit" },
            { nama: "Pusat oleh-oleh dodol & cokelat", ket: "Dodol, cokelat, dan camilan Garut" },
            { nama: "Sentra Akar Wangi", ket: "Kerajinan akar wangi khas Garut" },
            { nama: "Kuliner khas Garut", ket: "Nasi liwet, baso aci, burayot" },
            { nama: "Sate & domba Garut", ket: "Makan bersama menu domba Garut" },
          ],
        },
      ],
    },
    {
      id: "bandung",
      nama: "Bandung",
      ket: "Ikon kota, Lembang, Dago, dan Ciwidey",
      kegiatan: KEGIATAN_UMUM,
      kelompok: [
        {
          judul: "Ikon kota",
          tujuan: [
            { nama: "Gedung Sate", ket: "Ikon Kota Bandung" },
            { nama: "Gedung Merdeka & Jalan Asia Afrika", ket: "Kawasan bersejarah" },
            { nama: "Alun-Alun Bandung", ket: "Masjid Raya dan taman kota" },
            { nama: "Jalan Braga", ket: "Jalan tua untuk jalan santai dan foto" },
            { nama: "Masjid Raya Al Jabbar", ket: "Masjid terapung di Gedebage" },
            { nama: "Museum Geologi", ket: "Fosil dan batuan, cocok untuk anak" },
            { nama: "Kebun Binatang Bandung", ket: "Satwa di tengah kota" },
            { nama: "Bandung Tour on Bus (Bandros)", ket: "Keliling kota naik bus wisata" },
          ],
        },
        {
          judul: "Lembang",
          tujuan: [
            { nama: "Tangkuban Perahu", ket: "Kawah gunung di Lembang" },
            { nama: "Floating Market Lembang", ket: "Pasar apung dan wahana keluarga" },
            { nama: "Farmhouse Susu Lembang", ket: "Rumah ala Eropa dan susu segar" },
            { nama: "The Great Asia Africa", ket: "Miniatur negara Asia dan Afrika" },
            { nama: "Orchid Forest Cikole", ket: "Hutan pinus dan taman anggrek" },
            { nama: "Dusun Bambu", ket: "Danau, saung, dan taman bermain" },
            { nama: "De Ranch", ket: "Berkuda dan wahana anak" },
            { nama: "Observatorium Bosscha", ket: "Teropong bintang bersejarah" },
          ],
        },
        {
          judul: "Bandung utara & Dago",
          tujuan: [
            { nama: "Tebing Keraton", ket: "Pemandangan hutan dari atas tebing" },
            { nama: "Taman Hutan Raya Djuanda", ket: "Hutan kota, Goa Jepang dan Goa Belanda" },
            { nama: "Punclut", ket: "Makan sambil melihat kota dari atas" },
            { nama: "Curug Dago", ket: "Air terjun dekat kota" },
          ],
        },
        {
          judul: "Ciwidey & Pangalengan",
          tujuan: [
            { nama: "Kawah Putih Ciwidey", ket: "Danau kawah di Bandung selatan" },
            { nama: "Situ Patenggang", ket: "Danau di tengah kebun teh" },
            { nama: "Kebun Teh Rancabali", ket: "Hamparan teh untuk foto rombongan" },
            { nama: "Ranca Upas", ket: "Penangkaran rusa dan perkemahan" },
            { nama: "Glamping Lakeside Rancabali", ket: "Resto kapal pinisi di tepi danau" },
            { nama: "Situ Cileunca", ket: "Danau dan arung jeram Pangalengan" },
            { nama: "Nimo Highland", ket: "Jembatan kaca di kebun teh" },
          ],
        },
        {
          judul: "Air panas & budaya",
          tujuan: [
            { nama: "Sari Ater Hot Spring", ket: "Pemandian air panas Ciater" },
            { nama: "Air panas Ciwalini", ket: "Kolam air panas di kebun teh Ciwidey" },
            { nama: "Saung Angklung Udjo", ket: "Pertunjukan angklung" },
            { nama: "Museum Konferensi Asia Afrika", ket: "Sejarah KAA 1955" },
          ],
        },
        {
          judul: "Wahana keluarga",
          tujuan: [
            { nama: "Trans Studio Bandung", ket: "Taman bermain dalam ruangan" },
            { nama: "Kampung Gajah Wonderland", ket: "Wahana keluarga di Parongpong" },
            { nama: "Kiara Artha Park", ket: "Taman kota dan air mancur" },
          ],
        },
        {
          judul: "Belanja & kuliner",
          tujuan: [
            { nama: "Pusat oleh-oleh Bandung", ket: "Bolu, brownies, batagor" },
            { nama: "Factory outlet", ket: "Belanja pakaian" },
            { nama: "Pasar Baru Trade Center", ket: "Kain, pakaian, dan oleh-oleh" },
            { nama: "Sentra sepatu Cibaduyut", ket: "Sepatu dan tas kulit" },
            { nama: "Kuliner khas Bandung", ket: "Nasi timbel, batagor, surabi" },
          ],
        },
      ],
    },
    {
      id: "bogor",
      nama: "Bogor",
      ket: "Kebun Raya, Puncak, curug, dan Sentul",
      kegiatan: KEGIATAN_UMUM,
      kelompok: [
        {
          judul: "Ikon kota",
          tujuan: [
            { nama: "Kebun Raya Bogor", ket: "Taman luas di tengah kota" },
            { nama: "Kawasan Istana Bogor", ket: "Melihat istana dan rusa dari luar pagar" },
            { nama: "Jalan Suryakencana", ket: "Kawasan pecinan dan jajanan" },
            { nama: "Tugu Kujang", ket: "Tugu ikon kota Bogor" },
            { nama: "Museum Zoologi Bogor", ket: "Koleksi satwa awetan dan kerangka paus" },
            { nama: "Museum PETA", ket: "Sejarah tentara Pembela Tanah Air" },
            { nama: "Taman Sempur", ket: "Lapangan dan taman kota" },
          ],
        },
        {
          judul: "Puncak",
          tujuan: [
            { nama: "Kebun Teh Puncak", ket: "Jalan santai di kebun teh" },
            { nama: "Kebun Teh Gunung Mas", ket: "Tea walk dan agrowisata teh" },
            { nama: "Telaga Warna", ket: "Danau di kawasan Puncak" },
            { nama: "Masjid Atta'awun", ket: "Masjid di Puncak Pass" },
            { nama: "Taman Wisata Riung Gunung", ket: "Bukit pandang kebun teh" },
            { nama: "Taman Bunga Nusantara", ket: "Taman bunga bertema" },
            { nama: "Kebun Raya Cibodas", ket: "Kebun raya di kaki Gunung Gede" },
          ],
        },
        {
          judul: "Curug & alam",
          tujuan: [
            { nama: "Curug Cilember", ket: "Air terjun bertingkat" },
            { nama: "Curug Bidadari", ket: "Air terjun dengan kolam di Sentul" },
            { nama: "Curug Leuwi Hejo", ket: "Sungai jernih berbatu" },
            { nama: "Curug Nangka", ket: "Air terjun di kaki Gunung Salak" },
            { nama: "Gunung Pancar", ket: "Hutan pinus dan air panas" },
            { nama: "Situ Gede", ket: "Danau di tepi hutan penelitian" },
            { nama: "Gunung Salak Endah", ket: "Kawasan curug dan udara sejuk" },
          ],
        },
        {
          judul: "Wisata keluarga",
          tujuan: [
            { nama: "Taman Safari Bogor", ket: "Melihat satwa dari kendaraan" },
            { nama: "Cimory Dairyland", ket: "Peternakan dan taman bermain" },
            { nama: "Taman Wisata Matahari", ket: "Wahana dan permainan keluarga" },
            { nama: "The Jungle Waterpark", ket: "Wahana air untuk keluarga" },
            { nama: "JungleLand Sentul", ket: "Taman bermain wahana" },
            { nama: "Kuntum Farmfield", ket: "Memberi makan ternak dan memetik sayur" },
            { nama: "Taman Wisata Mekarsari", ket: "Kebun buah dan wahana keluarga" },
            { nama: "Devoyage Bogor", ket: "Taman bertema bangunan Eropa" },
          ],
        },
        {
          judul: "Budaya & edukasi",
          tujuan: [
            { nama: "Kampung Budaya Sindang Barang", ket: "Kampung adat Sunda" },
            { nama: "Prasasti Batutulis", ket: "Peninggalan Kerajaan Pajajaran" },
            { nama: "Pura Parahyangan Agung Jagatkarta", ket: "Pura di kaki Gunung Salak" },
            { nama: "Sentra kerajinan Bogor", ket: "Melihat pembuatan kerajinan lokal" },
          ],
        },
        {
          judul: "Belanja & kuliner",
          tujuan: [
            { nama: "Pusat oleh-oleh Bogor", ket: "Roti unyil, lapis talas, asinan" },
            { nama: "Kuliner khas Bogor", ket: "Soto mi, doclang, cungkring" },
            { nama: "Factory outlet Pajajaran", ket: "Belanja pakaian" },
            { nama: "Sentra tas Tajur", ket: "Belanja tas dan koper" },
          ],
        },
      ],
    },
  ] satisfies FgKota[] as FgKota[],
  requestNote: "Tujuan yang kamu mau belum ada di daftar? Tulis saja di kolom tujuan lain.",
  hargaNote: "Harga belum tercantum: mengikuti tujuan yang dipilih, jumlah peserta, dan tanggal, lalu dikonfirmasi tim Nempo di WhatsApp.",
  perlengkapan: [
    { judul: "Pakaian & alas kaki", isi: ["Jaket atau sweater, udara pegunungan sejuk", "Pakaian ganti secukupnya", "Sepatu atau sandal yang nyaman untuk berjalan", "Sandal cadangan untuk ke pemandian air panas"] },
    { judul: "Perlengkapan pribadi", isi: ["Obat-obatan pribadi", "Topi dan kacamata hitam", "Payung atau jas hujan ringan", "Perlengkapan mandi"] },
    { judul: "Untuk danau & air panas", isi: ["Handuk kecil dan pakaian renang", "Kantong tahan air untuk baju basah", "Sunblock dan losion anti nyamuk"] },
    { judul: "Lain-lain", isi: ["Ponsel atau kamera dengan baterai penuh dan powerbank", "Uang tunai secukupnya", "Kartu identitas", "Perlengkapan ibadah"] },
  ],
};

export const fgKota = (id: string): FgKota => familyGathering.kota.find((k) => k.id === id) ?? (familyGathering.kota[0] as FgKota);
export const fgTujuanKota = (id: string) => fgKota(id).kelompok.flatMap((k) => k.tujuan.map((t) => t.nama));
/** Mengganti `{kota}` di teks gambaran acara dengan nama kota pilihan. */
export const fgTeks = (teks: string, kota: FgKota) => teks.replaceAll("{kota}", kota.nama);

export type FgPesanan = {
  nama: string;
  kota: FgKota["id"];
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
  const kota = fgKota(p.kota);
  // Urutan mengikuti daftar di halaman, dan hanya nama yang memang ada di daftar kota itu.
  const tujuan = fgTujuanKota(kota.id).filter((n) => p.tujuan.includes(n));
  const kegiatan = kota.kegiatan.filter((k) => p.kegiatan.includes(k));
  const durasi = familyGathering.durasi.find((d) => d.id === p.durasi) ?? familyGathering.durasi[0];
  return susunPesanWa({
    judul: `Family Gathering ${kota.nama} City Tour`,
    salam: `Halo Nempo, saya ingin paket Family Gathering ${kota.nama} City Tour.`,
    bagian: [
      {
        judul: "Data Pemesan",
        baris: [
          `Nama: ${p.nama.trim()}`,
          `Kota tujuan: ${kota.nama}`,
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
