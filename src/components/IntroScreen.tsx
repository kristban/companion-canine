type Props = {
  onStart: () => void;
};

export default function IntroScreen({ onStart }: Props) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-5xl shadow-lg">
        <span aria-hidden="true">🐾</span>
      </div>

      <h1 className="font-display max-w-2xl text-4xl font-bold leading-tight text-text sm:text-5xl">
        Find Your Perfect{" "}
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Companion Canine
        </span>
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-text/70">
        Answer a few friendly questions about your home, activity level, and
        lifestyle. We&apos;ll match you with the dog breeds best suited to be
        your new best friend.
      </p>

      <button
        onClick={onStart}
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-4"
      >
        Start the Quiz
        <span aria-hidden="true">🐶</span>
      </button>

      <p className="mt-4 text-sm text-text/50">Takes about 2 minutes</p>
    </div>
  );
}
