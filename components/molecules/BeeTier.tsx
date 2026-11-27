import { cn } from "@/lib/utils";

type BeeTier = {
  name: string;
  /** Lowest score (inclusive) that earns this tier. */
  minScore: number;
  message: string;
};

/** Ordered from lowest to highest. Each tier runs from its minScore up to the next tier's. */
export const BEE_TIERS: readonly BeeTier[] = [
  { name: "Larva", minScore: 0, message: "Just hatched. Review what you missed and go again." },
  { name: "Worker", minScore: 50, message: "A solid foundation, with a few gaps left to close." },
  { name: "Drone", minScore: 80, message: "Strong command of the topic. Queen Bee is within reach." },
  { name: "Queen Bee", minScore: 95, message: "Mastered. Retake any time to keep it sharp." },
];

/** Index of the highest tier whose threshold the score meets. */
export function getBeeTierIndex(score: number) {
  return BEE_TIERS.findLastIndex((tier) => score >= tier.minScore);
}

export default function BeeTier({ score }: { score: number }) {
  // Scores below 0 can't match any tier, so fall back to the first one.
  const tierIndex = Math.max(0, getBeeTierIndex(score));
  const tier = BEE_TIERS[tierIndex];

  return (
    <>
      <p className="text-4xl">{tier.name}</p>
      <p>{tier.message}</p>

      <ol className="grid grid-cols-4 gap-1" aria-label="Bee tiers">
        {BEE_TIERS.map((step, i) => (
          <li key={step.name} aria-current={i === tierIndex ? "step" : undefined}>
            <div
              aria-hidden="true"
              className={cn("h-1 rounded-xl", i <= tierIndex ? "bg-purple-700" : "bg-muted-foreground/30")}
            />
            <p>{step.name}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
