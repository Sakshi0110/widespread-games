import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getPacks } from "lib/pack-data";
import { PackCard } from "components/PackCard";

const packs = getPacks();

export function HomePage() {
  const featured = packs.slice(0, 3);
  const primaryPack = featured[0];

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Rapid comparison play</p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Build streaks across visual higher-or-lower worlds.
          </motion.h1>
          <motion.p
            className="page-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            Each pack turns one clean comparison rule into a fast full-screen
            challenge. Pick earlier or later. More or less. Stay alive.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            {primaryPack ? (
              <Link
                to={`/packs/${primaryPack.pack_id}/play`}
                className="button button-primary"
              >
                Start {primaryPack.title}
              </Link>
            ) : null}
            <Link to="/profile" className="button button-secondary">
              View profile
            </Link>
          </motion.div>
        </div>
        <div className="hero-stage" aria-hidden="true">
          <div className="stage-card stage-card-left">
            <span>Reference</span>
            <strong>Storming of the Bastille</strong>
          </div>
          <div className="stage-center">vs</div>
          <div className="stage-card stage-card-right">
            <span>Challenger</span>
            <strong>Gutenberg develops the press</strong>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="eyebrow">Featured packs</p>
          <h2>Curated packs ready for replay</h2>
        </div>
        <div className="pack-grid">
          {featured.map((pack) => (
            <PackCard key={pack.pack_id} pack={pack} />
          ))}
        </div>
      </section>
    </main>
  );
}
