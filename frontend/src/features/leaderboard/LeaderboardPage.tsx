import { Link, useParams } from "react-router-dom";
import { PageIntro } from "components/PageIntro";
import { getPackById } from "lib/pack-data";

function createMockLeaderboard(packTitle: string) {
  return [
    { rank: 1, player: "Aisha", streak: 21, packTitle },
    { rank: 2, player: "Nikhil", streak: 18, packTitle },
    { rank: 3, player: "Sana", streak: 16, packTitle },
    { rank: 4, player: "Rahul", streak: 13, packTitle },
    { rank: 5, player: "You", streak: 8, packTitle }
  ];
}

export function LeaderboardPage() {
  const { packId = "" } = useParams();
  const pack = getPackById(packId);

  if (!pack) {
    return (
      <main className="page">
        <div className="empty-state">
          <h1>Pack not found</h1>
          <Link to="/packs" className="text-link">
            Back to packs
          </Link>
        </div>
      </main>
    );
  }

  const rows = createMockLeaderboard(pack.title);

  return (
    <main className="page">
      <PageIntro
        eyebrow="Leaderboard"
        title={`${pack.title} rankings`}
        body="This page is currently wired to local placeholder scores. Firebase leaderboard reads can replace this table without changing the layout."
        aside={
          <Link to={`/packs/${pack.pack_id}/play`} className="button button-primary">
            Play this pack
          </Link>
        }
      />
      <section className="leaderboard-table">
        {rows.map((row) => (
          <article key={row.rank} className="leaderboard-row">
            <span className="rank-pill">#{row.rank}</span>
            <strong>{row.player}</strong>
            <span>{row.packTitle}</span>
            <strong>{row.streak}</strong>
          </article>
        ))}
      </section>
    </main>
  );
}
