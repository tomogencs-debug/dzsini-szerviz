import { Clock, MapPin, Phone } from 'lucide-react';
import CallButton from './CallButton';

export default function Contact() {
  return (
    <section id="kapcsolat" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-accent-500/25 bg-gradient-to-br from-night-800 to-night-900 p-7 text-center sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'radial-gradient(420px 200px at 50% 0%, rgba(6,182,212,0.14), transparent 70%)',
            }}
          />

          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-400 sm:text-sm">
              Vegye fel velünk a kapcsolatot
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Kapcsolat</h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-zinc-300">
              Hívjon minket most, és egyeztessen kényelmes időpontot – akár még ma!
            </p>

            <div className="mt-8 flex justify-center">
              <CallButton className="w-full sm:w-auto" label="Hívás most: +36 70 905 9939" />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
              <a
                href="https://www.google.com/maps/search/?api=1&query=9700+Szombathely%2C+Lovas+utca+23."
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover flex items-start gap-3.5 rounded-xl border border-white/10 bg-night-950/60 p-5"
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Cím
                  </span>
                  <span className="mt-1 block font-semibold">9700 Szombathely, Lovas utca 23.</span>
                </span>
              </a>

              <div className="card-hover flex items-start gap-3.5 rounded-xl border border-white/10 bg-night-950/60 p-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Nyitvatartás
                  </span>
                  <span className="mt-1 block font-semibold">
                    Rugalmas időpont-egyeztetés telefonon
                  </span>
                </span>
              </div>
            </div>

            <a
              href="tel:+36709059939"
              className="mt-6 inline-block text-2xl font-extrabold tracking-tight text-accent-300 transition-colors hover:text-accent-400 sm:text-3xl"
            >
              +36 70 905 9939
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
