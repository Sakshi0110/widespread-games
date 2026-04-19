import { Link } from "react-router-dom";
import { PageIntro } from "components/PageIntro";
import { getPacks } from "lib/pack-data";

const packs = getPacks();

export function ProfilePage() {
  return (
    <main className="page">
      <PageIntro
        eyebrow="Profile"
        title="Track your strongest runs across packs."
        body="This local-first version uses static placeholder profile data. The component structure is ready for Firebase Auth and per-pack best streak reads."
      />
      <section className="profile-grid">
        <article className="profile-panel">
          <p className="eyebrow">Current player</p>
          <h2>Guest preview</h2>
          <p className="page-copy">
            Sign-in and persistent best scores will attach here once Firebase
            auth and Firestore are wired in.
          </p>
        </article>
        <article className="profile-panel">
          <p className="eyebrow">Pack progress</p>
          <div className="profile-list">
            {packs.map((pack, index) => (
              <Link
                key={pack.pack_id}
                to={`/packs/${pack.pack_id}/play`}
                className="profile-list-row"
              >
                <span>{pack.title}</span>
                <strong>{Math.max(3, 12 - index)}</strong>
              </Link>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
