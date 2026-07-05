import { Breed } from "@/lib/breeds";

type Props = {
  breed: Breed;
  score: number;
  rank: number;
};

const traitLabels: { key: keyof Breed; label: string }[] = [
  { key: "energy", label: "Energy" },
  { key: "grooming", label: "Grooming" },
  { key: "goodWithKids", label: "Kid-friendly" },
  { key: "apartmentFriendly", label: "Apt-friendly" },
];

function TraitBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-24 shrink-0 text-xs font-semibold text-text/60">
        {label}
      </span>
      <div className="h-2 flex-1 rounded-full bg-orange-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-secondary"
          style={{ width: `${(Number(value) / 5) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function BreedCard({ breed, score, rank }: Props) {
  return (
    <article className="group relative flex flex-col rounded-3xl bg-surface border border-orange-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {rank === 1 && (
        <span className="absolute top-4 right-4 z-10 rounded-full bg-accent text-white text-xs font-bold px-3 py-1 shadow-sm">
          Top Match
        </span>
      )}
      <div className="flex items-center gap-4 p-6 pb-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 text-3xl">
          <span aria-hidden="true">{breed.emoji}</span>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-primary">
            #{rank} · {score}% match
          </p>
          <h3
            className="font-display text-xl font-bold text-text truncate"
            title={breed.name}
          >
            {breed.name}
          </h3>
          <p className="text-sm text-text/60">{breed.tagline}</p>
        </div>
      </div>

      <div className="px-6">
        <div className="h-2 w-full rounded-full bg-orange-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      <p className="px-6 pt-4 text-sm leading-relaxed text-text/80">
        {breed.description}
      </p>

      <div className="mt-4 flex flex-col gap-2 px-6 pb-6">
        {traitLabels.map((t) => (
          <TraitBar key={t.key} label={t.label} value={breed[t.key] as number} />
        ))}
      </div>
    </article>
  );
}
