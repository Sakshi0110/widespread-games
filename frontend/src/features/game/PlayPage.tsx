import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ComparisonCard } from "components/ComparisonCard";
import { Button } from "components/Button";
import { createInitialRound, submitGuess, type GuessDirection, type RoundState } from "lib/game-engine";
import { getPackById } from "lib/pack-data";

export function PlayPage() {
  const { packId = "" } = useParams();
  const pack = getPackById(packId);
  const [round, setRound] = useState<RoundState | null>(() =>
    pack ? createInitialRound(pack) : null
  );
  const [phase, setPhase] = useState<"idle" | "reveal">("idle");

  useEffect(() => {
    setRound(pack ? createInitialRound(pack) : null);
    setPhase("idle");
  }, [pack]);

  useEffect(() => {
    if (!pack || !round || phase !== "idle" || round.finished) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowUp") {
        handleGuess("higher");
      }

      if (event.key === "ArrowDown") {
        handleGuess("lower");
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pack, round, phase]);

  const headline = useMemo(() => {
    if (!pack) {
      return "Pack not found";
    }

    if (!round) {
      return "Loading round";
    }

    if (round.finished) {
      return `Final streak: ${round.streak}`;
    }

    return `Current streak: ${round.streak}`;
  }, [pack, round]);

  if (!pack || !round) {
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

  function handleGuess(direction: GuessDirection) {
    if (!pack || !round || phase !== "idle") {
      return;
    }

    const nextRound = submitGuess(pack, round, direction);
    setRound(nextRound);
    setPhase("reveal");

    if (!nextRound.finished) {
      window.setTimeout(() => {
        setPhase("idle");
      }, 900);
    }
  }

  function handleRestart() {
    if (!pack) {
      return;
    }

    setRound(createInitialRound(pack));
    setPhase("idle");
  }

  return (
    <main className="play-page">
      <section className="play-topbar">
        <div>
          <p className="eyebrow">{pack.title}</p>
          <h1>{headline}</h1>
          <p className="play-subtitle">
            Choose {pack.higher_label.toLowerCase()} or {pack.lower_label.toLowerCase()}.
            The challenger value stays hidden until you lock in a guess.
          </p>
        </div>
        <Link to={`/packs/${pack.pack_id}/leaderboard`} className="text-link">
          Leaderboard
        </Link>
      </section>

      <section className={`arena phase-${phase}`}>
        <ComparisonCard
          item={round.reference}
          comparisonType={pack.comparison_type}
          valueLabel={pack.value_label}
          revealValue
          align="left"
        />

        <div className="arena-center">
          <div className={round.isCorrect === undefined ? "result-pill" : round.isCorrect ? "result-pill is-success" : "result-pill is-error"}>
            {round.isCorrect === undefined ? "Choose" : round.isCorrect ? "Correct" : "Out"}
          </div>

          {!round.finished ? (
            <div className="guess-controls">
              <Button
                tone="secondary"
                onClick={() => handleGuess("higher")}
                disabled={phase !== "idle"}
              >
                ↑ {pack.higher_label}
              </Button>
              <Button
                tone="ghost"
                onClick={() => handleGuess("lower")}
                disabled={phase !== "idle"}
              >
                ↓ {pack.lower_label}
              </Button>
            </div>
          ) : (
            <div className="guess-controls">
              <Button onClick={handleRestart}>Play again</Button>
              <Link to="/packs" className="button button-ghost">
                Change pack
              </Link>
            </div>
          )}
        </div>

        <ComparisonCard
          item={round.challenger}
          comparisonType={pack.comparison_type}
          valueLabel={pack.value_label}
          revealValue={phase === "reveal" || round.finished}
          align="right"
        />
      </section>
    </main>
  );
}
