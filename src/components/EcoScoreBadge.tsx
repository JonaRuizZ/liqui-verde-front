interface Props {
  score: string | null;
}

const BADGE_STYLES: Record<string, string> = {
  A: "bg-green-600 text-white",
  B: "bg-lime-600 text-white",
  C: "bg-yellow-500 text-zinc-950",
  D: "bg-orange-500 text-white",
  E: "bg-red-600 text-white",
};

export function EcoScoreBadge({ score }: Props) {
  const label = score?.toUpperCase() ?? "N/A";
  const style = BADGE_STYLES[label] ?? "bg-zinc-600 text-white";

  return (
    <span
      className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${style}`}
    >
      EcoScore: {label}
    </span>
  );
}
