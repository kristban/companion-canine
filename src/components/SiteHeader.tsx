type Props = {
  onLogoClick: () => void;
};

export default function SiteHeader({ onLogoClick }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b border-orange-100/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          onClick={onLogoClick}
          className="flex items-center gap-2 font-display text-xl font-bold text-text transition-transform hover:scale-[1.02] focus-visible:outline-4"
        >
          <span aria-hidden="true">🐾</span>
          Companion Canine
        </button>
      </div>
    </header>
  );
}
