import { Link } from "react-router-dom";
import type { Pack } from "lib/pack-schema";

type PackCardProps = {
  pack: Pack;
  compact?: boolean;
};

export function PackCard({ pack, compact = false }: PackCardProps) {
  return (
    <article className={compact ? "pack-card is-compact" : "pack-card"}>
      <div className="pack-card-media">
        <div className="pack-card-orbit" />
        <div className="pack-card-badge">{pack.comparison_type}</div>
        <h3>{pack.title}</h3>
      </div>
      <div className="pack-card-body">
        <p>{pack.subtitle}</p>
        <dl className="pack-metadata">
          <div>
            <dt>Items</dt>
            <dd>{pack.items.length}</dd>
          </div>
          <div>
            <dt>Compare</dt>
            <dd>{pack.value_label}</dd>
          </div>
          <div>
            <dt>Source</dt>
            <dd>{pack.source?.publisher ?? "Curated"}</dd>
          </div>
          <div>
            <dt>Class</dt>
            <dd>{pack.source?.class ?? "General"}</dd>
          </div>
        </dl>
        <div className="pack-card-actions">
          <Link to={`/packs/${pack.pack_id}/play`} className="text-link">
            Play pack
          </Link>
          <Link
            to={`/packs/${pack.pack_id}/leaderboard`}
            className="text-link muted"
          >
            Leaderboard
          </Link>
        </div>
      </div>
    </article>
  );
}
