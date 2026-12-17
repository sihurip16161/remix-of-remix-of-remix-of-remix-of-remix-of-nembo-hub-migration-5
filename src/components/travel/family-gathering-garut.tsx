import { useEffect, useRef, useState, type FormEvent } from "react";
import type React from "react";
import { ArrowRight, BedDouble, ChevronLeft, ChevronRight, Pause, Play, Building2, Bus, Camera, Check, CupSoda, Flag, Fuel, HeartPulse, MapPin, MessageCircle, Mountain, Send, Route, Ticket, Trees, Utensils, type LucideIcon } from "lucide-react";
import coverUrl from "@/assets/family-gathering-garut.webp";
import { hand, Reveal } from "@/components/eo-style";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { familyGathering as fg, fgKota, fgTeks, waFamilyGatheringUrl, type FgDurasi, type FgKota } from "@/data/family-gathering-garut";

// Satu ukuran untuk semua kolom: tinggi 48px, lebar penuh, dan kolom tanggal mengikuti lebar kolom di iPhone.
const inputClass = "block h-12 min-w-0 w-full max-w-full rounded-md border border-input bg-background px-3 text-left text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
const dateClass = `${inputClass} appearance-none`;
const areaClass = "block min-h-24 min-w-0 w-full max-w-full rounded-md border border-input bg-background p-3 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
const labelClass = "mb-2 block text-sm font-semibold leading-5";
const chip = (on: boolean) => `flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition ${on ? "border-primary bg-primary/10" : "border-border bg-background hover:border-brand/40"}`;
const box = (on: boolean) => `mt-0.5 grid size-4 shrink-0 place-items-center rounded border ${on ? "border-primary bg-primary text-primary-foreground" : "border-input"}`;
const ikonFasilitas: LucideIcon[] = [Bus, Fuel, Flag, CupSoda, Utensils, BedDouble, Ticket, Camera, HeartPulse];
const ikonKota: Record<FgKota["id"], LucideIcon> = { garut: Mountain, bandung: Building2, bogor: Trees };
const caraKerja = [
  { icon: MapPin, judul: "Pilih kota & tujuan", ket: "Pilih kota di atas, lalu ketuk tempat yang mau dikunjungi." },
  { icon: Send, judul: "Kirim ke WhatsApp", ket: "Pilihanmu tersusun rapi dalam satu pesan." },
  { icon: Route, judul: "Nempo yang menyusun", ket: "Rute, jadwal, dan penawaran dikirim balik." },
];
const Langkah = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <span className="flex items-center gap-3 text-xl font-bold text-brand-navy"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-navy text-base text-primary-foreground">{n}</span><span className="min-w-0">{children}</span></span>
);
const toggle = (list: string[], name: string) => (list.includes(name) ? list.filter((x) => x !== name) : [...list, name]);

/** Paket Family Gathering City Tour: pelanggan memilih kota dan tujuan, lalu formulir membuka WhatsApp Nempo. */
export function FamilyGatheringGarut() {
  const [kotaId, setKotaId] = useState<FgKota["id"]>("garut");
  const [durasi, setDurasi] = useState<FgDurasi["id"]>("2h1m");
  const [nama, setNama] = useState("");
  const [peserta, setPeserta] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [jemput, setJemput] = useState("");
  const [tujuan, setTujuan] = useState<string[]>([]);
  const [kegiatan, setKegiatan] = useState<string[]>([]);
  const [tujuanLain, setTujuanLain] = useState("");
  const [catatan, setCatatan] = useState("");
  const rel = useRef<HTMLUListElement>(null);
  const [jalan, setJalan] = useState(false);
  const disentuh = useRef(0);
  const sentuh = () => { disentuh.current = Date.now(); };
  const geser = (arah: 1 | -1) => { sentuh(); rel.current?.scrollBy({ left: arah * rel.current.clientWidth * 0.8, behavior: "smooth" }); };
  // Mulai berjalan setelah halaman tampil, kecuali pengunjung meminta gerakan dikurangi.
  useEffect(() => { setJalan(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  // Maju satu kartu tiap 3 detik dan kembali ke awal di ujung; berhenti sebentar selagi pengunjung menggeser sendiri.
  useEffect(() => {
    if (!jalan) return;
    const id = setInterval(() => {
      const el = rel.current;
      if (!el || Date.now() - disentuh.current < 5000) return;
      const kartu = el.firstElementChild as HTMLElement | null;
      const langkah = (kartu?.offsetWidth ?? 160) + 12;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: langkah, behavior: "smooth" });
    }, 3000);
    return () => clearInterval(id);
  }, [jalan]);
  const kota = fgKota(kotaId);
  // Ganti kota: pilihan tujuan dan kegiatan kota sebelumnya dikosongkan.
  const gantiKota = (id: FgKota["id"]) => { if (id === kotaId) return; setKotaId(id); setTujuan([]); setKegiatan([]); };
  const pilihan = fg.durasi.find((d) => d.id === durasi) ?? fg.durasi[0];

  // Tidak ada yang disimpan: formulir langsung membuka WhatsApp Nempo dari klik ini.
  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(waFamilyGatheringUrl({ nama, kota: kotaId, durasi, peserta, tanggal, jemput, tujuan, kegiatan, tujuanLain, catatan }), "_blank", "noopener,noreferrer");
  };

  return (
    <>
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand to-brand px-5 pb-10 pt-8 text-primary-foreground sm:px-8 sm:pb-14 sm:pt-12">
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-brand-sky/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 right-0 size-96 rounded-full bg-brand-sky/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-x-12 md:gap-y-8">
        <div className="text-center md:text-left">
          <p className={`${hand} text-xl text-brand-sky sm:text-2xl`}>{fg.catatanTangan}</p>
          <h1 className="mt-1 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Family Gathering <span className="text-brand-sky md:block">City Tour</span></h1>
          <p className="mx-auto mt-4 hidden max-w-xl text-base leading-7 text-primary-foreground/90 md:mx-0 md:block">{fg.deskripsi}</p>
        </div>
        <figure className="relative order-3 mx-auto w-full max-w-sm rotate-2 rounded-md bg-card p-3 pb-4 shadow-2xl md:order-none md:max-w-md">
          <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 rounded-sm bg-brand-sky/80" />
          <img src={coverUrl} alt="Rombongan keluarga berfoto di atas jeep dengan latar pegunungan" className="aspect-[4/3] w-full rounded-sm object-cover" fetchPriority="high" width={1280} height={960} />
          <figcaption className={`${hand} mt-3 text-center text-xl text-brand-navy`}>seru bareng keluarga besar</figcaption>
        </figure>
        <div role="group" aria-label="Cari paket Family Gathering" data-no-deer className="rounded-3xl bg-card p-4 text-foreground shadow-2xl sm:p-6 md:col-span-2">
          <fieldset>
            <legend className="flex items-center gap-2 text-sm font-bold text-brand-navy"><MapPin className="size-4 text-primary" />Mau ke kota mana?</legend>
            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:gap-3">
              {fg.kota.map((k) => { const Ikon = ikonKota[k.id]; const on = kotaId === k.id; return (
                <button key={k.id} type="button" aria-pressed={on} onClick={() => gantiKota(k.id)} className={`relative flex min-w-0 flex-col items-center gap-1 rounded-2xl border-2 px-2 py-3 text-center transition sm:flex-row sm:gap-3 sm:px-4 sm:text-left ${on ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-lg" : "border-border bg-background hover:-translate-y-0.5 hover:border-brand/40"}`}>
                  {on && <span className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-brand-sky text-brand-navy"><Check className="size-3" strokeWidth={3} /></span>}
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full ${on ? "bg-primary-foreground/15 text-brand-sky" : "bg-brand-sky/60 text-brand-navy"}`}><Ikon className="size-5" /></span>
                  <span className="min-w-0"><span className="block text-base font-extrabold">{k.nama}</span><span className={`block text-[11px] leading-4 sm:text-xs ${on ? "text-primary-foreground/85" : "text-muted-foreground"}`}>{k.ket}</span></span>
                </button>
              ); })}
            </div>
          </fieldset>
          <div className="mt-4 grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
            <fieldset className="min-w-0 sm:col-span-2 lg:col-span-1">
              <legend className={labelClass}>Berapa lama?</legend>
              <div className="grid h-12 grid-cols-2 gap-1 rounded-md border border-input bg-background p-1">
                {fg.durasi.map((d) => (
                  <button key={d.id} type="button" aria-pressed={durasi === d.id} onClick={() => setDurasi(d.id)} className={`min-w-0 rounded px-2 text-sm font-semibold transition ${durasi === d.id ? "bg-brand-navy text-primary-foreground" : "text-foreground hover:bg-secondary"}`}>{d.label}</button>
                ))}
              </div>
            </fieldset>
            <div className="min-w-0"><label htmlFor="fg-tanggal" className={labelClass}>Rencana tanggal (opsional)</label><input id="fg-tanggal" form="susun" type="date" className={dateClass} value={tanggal} onChange={(e) => setTanggal(e.target.value)} /></div>
            <div className="min-w-0"><label htmlFor="fg-peserta" className={labelClass}>Jumlah peserta</label><input id="fg-peserta" form="susun" type="number" inputMode="numeric" min={2} max={1000} required className={inputClass} placeholder="Misal: 30" value={peserta} onChange={(e) => setPeserta(e.target.value)} /></div>
            <a href="#tujuan" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:opacity-90 sm:col-span-2 lg:col-span-1">Pilih tujuan di {kota.nama}<ArrowRight className="size-4" /></a>
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">{pilihan?.saran}</p>
        </div>
      </div>
    </section>
    <section id="family-gathering" className="bg-brand-sky/40 px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <ol className="grid gap-3 sm:grid-cols-3">
          {caraKerja.map((c, i) => (
            <li key={c.judul} className="relative flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-lg">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-sky text-brand-navy"><c.icon className="size-5" /></span>
              <span className="min-w-0"><span className="block text-xs font-bold tracking-wide text-primary">LANGKAH {i + 1}</span><span className="block font-bold text-brand-navy">{c.judul}</span><span className="block text-xs leading-5 text-muted-foreground">{c.ket}</span></span>
            </li>
          ))}
        </ol>

        <Reveal delay={80}>
          <div className="mt-8">
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">Semua sudah diurus</h2>
                <p className="mt-1 text-sm text-muted-foreground">Rombongan tinggal datang dan menikmati perjalanannya.</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" aria-label={jalan ? "Hentikan slider fasilitas" : "Jalankan slider fasilitas"} onClick={() => setJalan((j) => !j)} className="grid size-10 place-items-center rounded-full border border-border bg-card text-brand-navy transition hover:bg-secondary">{jalan ? <Pause className="size-4" /> : <Play className="size-4" />}</button>
                <button type="button" aria-label="Fasilitas sebelumnya" onClick={() => geser(-1)} className="hidden size-10 place-items-center rounded-full border border-border bg-card text-brand-navy transition hover:bg-secondary sm:grid"><ChevronLeft className="size-5" /></button>
                <button type="button" aria-label="Fasilitas berikutnya" onClick={() => geser(1)} className="hidden size-10 place-items-center rounded-full border border-border bg-card text-brand-navy transition hover:bg-secondary sm:grid"><ChevronRight className="size-5" /></button>
              </div>
            </div>
            <ul ref={rel} aria-label="Fasilitas paket" onPointerDown={sentuh} onTouchMove={sentuh} onWheel={sentuh} className="scrollbar-hide -mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8">
              {fg.fasilitas.map((f, i) => { const Ikon = ikonFasilitas[i] ?? Check; return (
                <li key={f} className="flex w-40 shrink-0 snap-start flex-col gap-2 rounded-2xl border border-border bg-card p-3.5 text-sm leading-5 sm:w-48">
                  <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary"><Ikon className="size-5" /></span>{f}
                </li>
              ); })}
              <li className="flex w-64 shrink-0 snap-start flex-col gap-2 rounded-2xl bg-brand-navy p-3.5 text-xs leading-5 text-primary-foreground"><MapPin className="size-5 shrink-0 text-brand-sky" />{fg.jemput}</li>
            </ul>
          </div>
        </Reveal>

        <form id="susun" aria-label="Pesan Family Gathering" data-no-deer onSubmit={kirim} className="mt-8 scroll-mt-24 rounded-3xl border border-border bg-card p-5 shadow-xl sm:p-8">
          <p className="text-xs font-bold tracking-wide text-primary">SUSUN SENDIRI</p>
          <h2 className="mb-6 mt-1 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">Rancang perjalanan rombonganmu</h2>
          <fieldset id="tujuan" className="scroll-mt-24">
            <legend><Langkah n={1}>Pilih tujuan di {kota.nama}</Langkah></legend>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Ketuk tujuan yang kamu mau, boleh lebih dari satu. {fg.requestNote}</p>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {kota.kelompok.map((k) => (
                <div key={k.judul} role="group" aria-label={k.judul}>
                  <p className="mb-2 text-xs font-bold tracking-wide text-primary">{k.judul.toUpperCase()}</p>
                  <div className="grid gap-2">
                    {k.tujuan.map((t) => { const on = tujuan.includes(t.nama); return (
                      <button type="button" key={t.nama} aria-pressed={on} onClick={() => setTujuan((p) => toggle(p, t.nama))} className={chip(on)}>
                        <span className={box(on)}>{on && <Check className="size-3" strokeWidth={3} />}</span>
                        <span className="min-w-0"><span className="block font-semibold">{t.nama}</span><span className="block text-xs text-muted-foreground">{t.ket}</span></span>
                      </button>
                    ); })}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground" aria-live="polite">
              <span>{tujuan.length ? `${tujuan.length} tujuan dipilih` : "Belum ada tujuan dipilih. Boleh dikosongkan kalau mau minta rekomendasi."}</span>
              {tujuan.length > 0 && <button type="button" className="font-semibold text-primary underline-offset-2 hover:underline" onClick={() => setTujuan([])}>Hapus semua</button>}
            </p>
            <div className="mt-4"><label htmlFor="fg-lain" className={labelClass}>Tujuan lain (opsional)</label><input id="fg-lain" maxLength={200} className={inputClass} placeholder="Tulis tujuan lain yang kamu mau" value={tujuanLain} onChange={(e) => setTujuanLain(e.target.value)} /></div>
          </fieldset>

          <fieldset className="mt-7">
            <legend><Langkah n={2}>Kegiatan tambahan <span className="text-sm font-medium text-muted-foreground">(opsional)</span></Langkah></legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {kota.kegiatan.map((k) => { const on = kegiatan.includes(k); return (
                <button type="button" key={k} aria-pressed={on} onClick={() => setKegiatan((p) => toggle(p, k))} className={chip(on)}>
                  <span className={box(on)}>{on && <Check className="size-3" strokeWidth={3} />}</span><span className="min-w-0 font-semibold">{k}</span>
                </button>
              ); })}
            </div>
          </fieldset>

          <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="rounded-2xl bg-secondary p-4 sm:p-5">
              <h3 className="font-semibold">Gambaran acara · {kota.nama} {pilihan?.label}</h3>
              {pilihan?.itinerary.map((h) => (
                <div key={h.hari} className="mt-3">
                  {(pilihan.itinerary.length > 1) && <p className="text-xs font-bold tracking-wide text-primary">{h.hari.toUpperCase()}</p>}
                  <ol className="ml-1.5 mt-2 space-y-2.5 border-l-2 border-dashed border-primary/40 pl-4 text-sm text-muted-foreground">{h.acara.map((a) => <li key={a} className="relative"><span aria-hidden className="absolute -left-[22px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-secondary" />{fgTeks(a, kota)}</li>)}</ol>
                </div>
              ))}
              <p className="mt-3 text-xs leading-5 text-muted-foreground">Susunan akhirnya mengikuti tujuan yang kamu pilih.</p>
            </div>

            <div>
              <h3><Langkah n={3}>Data pemesan</Langkah></h3>
              <div className="mt-3 grid items-end gap-4 sm:grid-cols-2">
                <div className="min-w-0"><label htmlFor="fg-nama" className={labelClass}>Nama pemesan</label><input id="fg-nama" required maxLength={80} className={inputClass} placeholder="Nama kamu" value={nama} onChange={(e) => setNama(e.target.value)} /></div>
                <div className="min-w-0"><label htmlFor="fg-jemput" className={labelClass}>Titik jemput (opsional)</label><input id="fg-jemput" maxLength={120} className={inputClass} placeholder="Misal: Bandung" value={jemput} onChange={(e) => setJemput(e.target.value)} /></div>
              </div>
              <div className="mt-4"><label htmlFor="fg-catatan" className={labelClass}>Catatan (opsional)</label><textarea id="fg-catatan" rows={2} maxLength={1000} className={areaClass} placeholder="Ada lansia atau balita, menu makan, kebutuhan khusus…" value={catatan} onChange={(e) => setCatatan(e.target.value)} /></div>
              <div aria-live="polite" aria-label="Ringkasan pilihan" role="group" className="relative mt-5 overflow-hidden rounded-2xl bg-brand-navy p-4 text-primary-foreground">
                <span aria-hidden className="absolute -left-3 top-[4.25rem] size-6 rounded-full bg-card" />
                <span aria-hidden className="absolute -right-3 top-[4.25rem] size-6 rounded-full bg-card" />
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0"><p className="text-[11px] font-bold tracking-widest text-brand-sky">TIKET RENCANA</p><p className="truncate text-2xl font-extrabold leading-tight">{kota.nama}</p></div>
                  <p className="shrink-0 text-right text-sm font-semibold">{pilihan?.label}<span className="block text-xs font-normal text-primary-foreground/80">{peserta ? `${peserta} orang` : "peserta belum diisi"}</span></p>
                </div>
                <div className="mt-4 border-t-2 border-dashed border-primary-foreground/30 pt-3">
                  {tujuan.length || kegiatan.length ? (
                    <ul className="flex flex-wrap gap-1.5">{[...tujuan, ...kegiatan].map((t) => <li key={t} className="rounded-full bg-primary-foreground/15 px-2.5 py-1 text-xs">{t}</li>)}</ul>
                  ) : <p className="text-xs leading-5 text-primary-foreground/85">Belum ada tujuan dipilih. Tim Nempo akan memberi rekomendasi.</p>}
                </div>
              </div>
              <Button type="submit" size="lg" className="mt-4 w-full"><MessageCircle />Kirim pilihan ke WhatsApp<ArrowRight /></Button>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">{fg.hargaNote}</p>
            </div>
          </div>
        </form>

        <div className="mt-6 rounded-3xl border border-border bg-card px-5 py-2 sm:px-6">
          <Accordion type="single" collapsible>
            <AccordionItem value="bawaan" className="border-0">
              <AccordionTrigger className="text-left text-base font-semibold">Perlengkapan yang sebaiknya dibawa</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {fg.perlengkapan.map((p) => <div key={p.judul}><p className="text-sm font-semibold">{p.judul}</p><ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-6 text-muted-foreground">{p.isi.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
    </>
  );
}
