import { Phone, Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night-900/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-10 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500 text-night-950">
            <Wrench className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <div>
            <p className="text-sm font-extrabold">Dzsini Autó-Varázsgarázs</p>
            <p className="text-xs text-zinc-500">9700 Szombathely, Lovas utca 23.</p>
          </div>
        </div>

        <a
          href="tel:+36709059939"
          className="inline-flex items-center gap-2 text-sm font-bold text-accent-300 transition-colors hover:text-accent-400"
        >
          <Phone className="h-4 w-4" />
          +36 70 905 9939
        </a>
      </div>
    </footer>
  );
}
