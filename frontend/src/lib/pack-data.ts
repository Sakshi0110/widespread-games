import type { Pack } from "./pack-schema";
import { packSchema } from "./pack-schema";

const packModules = import.meta.glob("../../../../data/*.json", {
  eager: true,
  import: "default"
}) as Record<string, unknown>;

const packs = Object.values(packModules)
  .map((module) => packSchema.parse(module))
  .sort((left, right) => left.title.localeCompare(right.title));

export function getPacks(): Pack[] {
  return packs;
}

export function getPackById(packId: string): Pack | undefined {
  return packs.find((pack) => pack.pack_id === packId);
}
