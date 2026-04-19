import type { Pack, PackItem } from "./pack-schema";
import { comparePackItems } from "./pack-schema";

export type GuessDirection = "higher" | "lower";

export type RoundState = {
  streak: number;
  reference: PackItem;
  challenger: PackItem;
  isCorrect?: boolean;
  finished: boolean;
  recentPairKeys: string[];
};

export function createInitialRound(pack: Pack): RoundState {
  const [reference, challenger] = pickPair(pack, []);

  return {
    streak: 0,
    reference,
    challenger,
    finished: false,
    recentPairKeys: [pairKey(reference.id, challenger.id)]
  };
}

export function submitGuess(
  pack: Pack,
  current: RoundState,
  guess: GuessDirection
): RoundState {
  const comparison = comparePackItems(
    current.reference,
    current.challenger,
    pack.comparison_type
  );

  const isCorrect = guess === "higher" ? comparison < 0 : comparison > 0;

  if (!isCorrect) {
    return {
      ...current,
      isCorrect,
      finished: true
    };
  }

  const nextReference = current.challenger;
  const nextChallenger = pickNextChallenger(
    pack,
    nextReference.id,
    current.recentPairKeys
  );
  const nextPair = pairKey(nextReference.id, nextChallenger.id);

  return {
    streak: current.streak + 1,
    reference: nextReference,
    challenger: nextChallenger,
    isCorrect,
    finished: false,
    recentPairKeys: [...current.recentPairKeys.slice(-4), nextPair]
  };
}

function pickPair(pack: Pack, recentPairKeys: string[]) {
  const reference = randomItem(pack.items);
  const challenger = pickNextChallenger(pack, reference.id, recentPairKeys);

  return [reference, challenger] as const;
}

function pickNextChallenger(
  pack: Pack,
  referenceId: string,
  recentPairKeys: string[]
) {
  const reference = pack.items.find((item) => item.id === referenceId);

  if (!reference) {
    throw new Error(`Reference item ${referenceId} not found in pack ${pack.pack_id}`);
  }

  const candidates = pack.items.filter(
    (item) =>
      item.id !== referenceId &&
      comparePackItems(reference, item, pack.comparison_type) !== 0
  );
  const safeCandidates = candidates.filter((candidate) => {
    const nextPairKey = pairKey(referenceId, candidate.id);
    const reversePairKey = pairKey(candidate.id, referenceId);

    return !recentPairKeys.includes(nextPairKey) && !recentPairKeys.includes(reversePairKey);
  });

  return randomItem(safeCandidates.length > 0 ? safeCandidates : candidates);
}

function randomItem(items: PackItem[]) {
  if (items.length === 0) {
    throw new Error("Cannot select a random item from an empty collection");
  }

  return items[Math.floor(Math.random() * items.length)];
}

function pairKey(leftId: string, rightId: string) {
  return `${leftId}::${rightId}`;
}
