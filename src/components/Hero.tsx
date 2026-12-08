import { CalendarClock, Gauge, ShieldCheck, Sparkles, Wind } from 'lucide-react';
import CallButton from './CallButton';

const TICKER = [
  { icon: Wind, text: 'Autóklíma-töltés' },
  { icon: Sparkles, text: 'Autókozmetika' },
  { icon: ShieldCheck, text: '25+ év tapasztalat' },
  { icon: Gauge, text: 'Teljes körű szerviz' },
  { icon: CalendarClock, text: 'Hozom–Viszem' },
];

export default function Hero() {
  const items = [...TICKER, ...TICKER, ...TICKER];

  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(700px 340px at 50% -8%, rgba(6,182,212,0.16), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-500/50 to-transparent"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-300 sm:text-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Szombathely • Több mint 25 év tapasztalat
        </span>

        <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
          Dzsini Autó-Varázsgarázs
          <span className="mt-2 block bg-gradient-to-r from-accent-300 via-accent-400 to-accent-600 bg-clip-text text-transparent">
            Mindent egy helyen autójának
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          Több mint 25 éves szakmai tapasztalat, autóklíma-töltés, teljes körű szerviz és
          Hozom-Viszem szolgáltatás Szombathelyen.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CallButton className="w-full sm:w-auto" />
          <a
            href="#szolgaltatasok"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-8 py-4 text-base font-semibold text-zinc-200 transition-colors hover:border-accent-400/50 hover:text-accent-300 sm:w-auto sm:text-lg"
          >
            Szolgáltatások megtekintése
          </a>
        </div>
      </div>

      <div className="relative mt-14 w-full overflow-hidden border-y border-white/5 bg-night-900/60 py-4 sm:mt-20">
        <div className="animate-marquee flex w-max items-center gap-10 px-5">
          {items.map(({ icon: Icon, text }, i) => (
            <span
              key={`${text}-${i}`}
              className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-zinc-400"
            >
              <Icon className="h-5 w-5 text-accent-400" />
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-3xl px-4 sm:mt-14 sm:px-6">
        <div className="card-hover relative overflow-hidden rounded-2xl border border-accent-500/25 bg-gradient-to-br from-night-800 to-night-900 p-6 sm:p-9">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-500/15 blur-3xl"
          />
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300 ring-1 ring-accent-500/40">
              <CalendarClock className="h-7 w-7" />
            </span>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Hozom–Viszem szolgáltatás
              </h2>
              <p className="mt-2 leading-relaxed text-zinc-300">
                Nincs ideje szervizbe hordani az autót? Elhozzuk, megcsináljuk, és visszavisszük!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
