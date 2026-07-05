import { MatchResult } from "@/lib/quiz";
import BreedCard from "./BreedCard";

type Props = {
  results: MatchResult[];
  onRestart: () => void;
};

export default function ResultsScreen({ results, onRestart }: Props) {
  const top = results.slice(0, 6);

  return (
    <div className="flex flex-1 flex-col items-center px-6 py-16">
      <div className="w-full max-w-5xl">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-wide text-secondary">
            Your Results Are In
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-text sm:text-4xl">
            Your Best Dog Breed Matches
          </h2>
          <p className="mt-3 text-text/70">
            Based on your answers, here are the breeds most likely to fit your
            lifestyle.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((result, i) => (
            <BreedCard
              key={result.breed.id}
              breed={result.breed}
              score={result.score}
              rank={i + 1}
            />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-8 py-4 text-lg font-bold text-primary transition-all duration-200 hover:bg-primary hover:text-white hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-4"
          >
            Retake the Quiz
            <span aria-hidden="true">🔄</span>
          </button>
        </div>
      </div>
    </div>
  );
}
