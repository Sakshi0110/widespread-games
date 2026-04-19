import { PageIntro } from "components/PageIntro";
import { PackCard } from "components/PackCard";
import { getPacks } from "lib/pack-data";

const packs = getPacks();

export function PacksPage() {
  return (
    <main className="page">
      <PageIntro
        eyebrow="Game packs"
        title="Choose a pack and start a new streak."
        body="Each pack is built around a single comparison rule and a static set of curated items. The combinations change, so the runs stay fresh."
      />
      <section className="pack-grid">
        {packs.map((pack) => (
          <PackCard key={pack.pack_id} pack={pack} />
        ))}
      </section>
    </main>
  );
}
