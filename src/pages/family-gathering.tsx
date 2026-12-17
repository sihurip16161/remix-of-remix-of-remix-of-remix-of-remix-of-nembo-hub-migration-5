import { eoIconCss, hand } from "@/components/eo-style";
import { Layout } from "@/components/layout";
import { FamilyGatheringGarut } from "@/components/travel/family-gathering-garut";
import { familyGathering as fg } from "@/data/family-gathering-garut";

export default function FamilyGatheringPage() {
  return (
    <Layout>
      <main className="bg-background text-foreground">
        <style>{eoIconCss}</style>
        <section className="bg-gradient-to-b from-brand-navy via-brand to-brand px-5 py-10 text-center text-primary-foreground sm:py-14">
          <p className={`${hand} text-xl text-brand-sky sm:text-2xl`}>{fg.catatanTangan}</p>
          <h1 className="mt-1.5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">Family Gathering <span className="text-brand-sky">Garut City Tour</span></h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-primary-foreground/90">{fg.deskripsi}</p>
        </section>
        <FamilyGatheringGarut />
      </main>
    </Layout>
  );
}
