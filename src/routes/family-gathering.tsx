import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/family-gathering")({
  head: () => ({
    meta: [
      { title: "Family Gathering Garut City Tour | Nempo.id" },
      { name: "description", content: "Paket family gathering keliling Garut untuk keluarga besar, kantor, dan komunitas. Pilih sendiri tujuannya, lalu kirim ke WhatsApp Nempo.id." },
      { property: "og:title", content: "Family Gathering Garut City Tour | Nempo.id" },
      { property: "og:description", content: "Pilih lama perjalanan dan tujuan wisata Garut yang kamu mau, tim Nempo.id menyusun rute dan penawarannya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});
