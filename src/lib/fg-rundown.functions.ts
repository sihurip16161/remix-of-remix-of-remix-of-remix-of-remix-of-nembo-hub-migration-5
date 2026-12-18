import { createServerFn } from "@tanstack/react-start";
import { mintaRundownSchema, rapikanMintaRundown, validasiMintaRundown, type RundownFg } from "@/data/family-gathering-rundown";
import { susunRundownFg } from "./fg-rundown.server";

/** Menyusun rekomendasi rundown Family Gathering dari pilihan pengunjung; tidak ada yang disimpan. */
export const rundownFamilyGathering = createServerFn({ method: "POST" })
  .inputValidator((d) => {
    const v = rapikanMintaRundown(mintaRundownSchema.parse(d));
    const err = validasiMintaRundown(v);
    if (err) throw new Error(err);
    return v;
  })
  .handler(async ({ data }): Promise<{ rundown: RundownFg | null; error: string | null }> => susunRundownFg(data));
