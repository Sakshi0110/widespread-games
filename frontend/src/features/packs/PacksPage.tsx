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
        body="These packs are loaded directly from the local JSON files in data/. Pick one and the game engine will generate endless pairings from the curated item set."
      />
      <section className="pack-grid">
        {packs.map((pack) => (
          <PackCard key={pack.pack_id} pack={pack} />
        ))}
      </section>
    </main>
  );
}
