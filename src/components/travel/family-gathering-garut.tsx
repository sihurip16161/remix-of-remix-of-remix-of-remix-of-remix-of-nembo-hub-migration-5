import { useState, type FormEvent } from "react";
import { ArrowRight, Check, MapPin, MessageCircle } from "lucide-react";
import coverUrl from "@/assets/family-gathering-garut.webp";
import { Reveal } from "@/components/eo-style";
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
    <section id="family-gathering" className="bg-brand-sky/40 px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Reveal delay={80}>
          <div className="grid overflow-hidden rounded-3xl border-2 border-dashed border-border bg-card md:grid-cols-2">
            <img src={coverUrl} alt="Rombongan keluarga berfoto di atas jeep dengan latar pegunungan" className="aspect-[4/3] h-full w-full object-cover" fetchPriority="high" width={1280} height={960} />
            <div className="p-5 sm:p-6">
              <h3 className="font-semibold">Fasilitas paket</h3>
              <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {fg.fasilitas.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{f}</li>)}
              </ul>
              <p className="mt-4 flex gap-2 text-xs leading-5 text-muted-foreground"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />{fg.jemput}</p>
            </div>
          </div>
        </Reveal>

        <form aria-label="Pesan Family Gathering" data-no-deer onSubmit={kirim} className="mt-6 rounded-3xl border-2 border-dashed border-primary/40 bg-card p-5 sm:p-6">
          <fieldset>
            <legend className="text-xl font-bold text-brand-navy">1. Mau ke kota mana?</legend>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {fg.kota.map((k) => (
                <button key={k.id} type="button" aria-pressed={kotaId === k.id} onClick={() => gantiKota(k.id)} className={`flex min-h-14 min-w-0 flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition ${kotaId === k.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-brand/40"}`}>
                  <span className="text-sm font-bold sm:text-base">{k.nama}</span>
                  <span className={`hidden text-xs sm:block ${kotaId === k.id ? "text-primary-foreground/85" : "text-muted-foreground"}`}>{k.ket}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-7">
            <legend className="text-xl font-bold text-brand-navy">2. Mau berapa lama?</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:max-w-md">
              {fg.durasi.map((d) => (
                <button key={d.id} type="button" aria-pressed={durasi === d.id} onClick={() => setDurasi(d.id)} className={`min-h-12 rounded-xl border px-3 text-sm font-semibold transition ${durasi === d.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-brand/40"}`}>{d.label}</button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{pilihan?.saran}</p>
          </fieldset>

          <fieldset className="mt-7">
            <legend className="text-xl font-bold text-brand-navy">3. Pilih tujuan di {kota.nama}</legend>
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
            <legend className="text-xl font-bold text-brand-navy">4. Kegiatan tambahan <span className="text-sm font-medium text-muted-foreground">(opsional)</span></legend>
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
                  <ol className="mt-2 space-y-1.5 text-sm text-muted-foreground">{h.acara.map((a, i) => <li key={a} className="flex gap-2"><span className="w-4 shrink-0 font-semibold text-brand">{i + 1}</span>{fgTeks(a, kota)}</li>)}</ol>
                </div>
              ))}
              <p className="mt-3 text-xs leading-5 text-muted-foreground">Susunan akhirnya mengikuti tujuan yang kamu pilih.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-brand-navy">5. Data rombongan</h3>
              <div className="mt-3 grid items-end gap-4 sm:grid-cols-2">
                <div className="min-w-0"><label htmlFor="fg-nama" className={labelClass}>Nama pemesan</label><input id="fg-nama" required maxLength={80} className={inputClass} placeholder="Nama kamu" value={nama} onChange={(e) => setNama(e.target.value)} /></div>
                <div className="min-w-0"><label htmlFor="fg-peserta" className={labelClass}>Jumlah peserta</label><input id="fg-peserta" type="number" inputMode="numeric" min={2} max={1000} required className={inputClass} placeholder="Misal: 30" value={peserta} onChange={(e) => setPeserta(e.target.value)} /></div>
                <div className="min-w-0"><label htmlFor="fg-tanggal" className={labelClass}>Rencana tanggal (opsional)</label><input id="fg-tanggal" type="date" className={dateClass} value={tanggal} onChange={(e) => setTanggal(e.target.value)} /></div>
                <div className="min-w-0"><label htmlFor="fg-jemput" className={labelClass}>Titik jemput (opsional)</label><input id="fg-jemput" maxLength={120} className={inputClass} placeholder="Misal: Bandung" value={jemput} onChange={(e) => setJemput(e.target.value)} /></div>
              </div>
              <div className="mt-4"><label htmlFor="fg-catatan" className={labelClass}>Catatan (opsional)</label><textarea id="fg-catatan" rows={2} maxLength={1000} className={areaClass} placeholder="Ada lansia atau balita, menu makan, kebutuhan khusus…" value={catatan} onChange={(e) => setCatatan(e.target.value)} /></div>
              <Button type="submit" size="lg" className="mt-5 w-full"><MessageCircle />Kirim pilihan ke WhatsApp<ArrowRight /></Button>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">{fg.hargaNote}</p>
            </div>
          </div>
        </form>

        <div className="mt-6 rounded-3xl border-2 border-dashed border-border bg-card px-5 py-2 sm:px-6">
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
  );
}
