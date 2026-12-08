import { AirVent, Award, Droplets, Lightbulb, Wrench } from 'lucide-react';

const SERVICES = [
  {
    icon: AirVent,
    title: 'Autóklíma-töltés és ózonos tisztítás',
    desc: 'Klímatöltés, tömöttségvizsgálat és ózonos belső tisztítás a tiszta, friss levegőért.',
  },
  {
    icon: Wrench,
    title: 'Teljes körű autószerviz (Olaj-, fék-, vezérléscsere)',
    desc: 'Gyors és megbízható karbantartás minden márkánál, szakszerű alkatrész-biztosítással.',
  },
  {
    icon: Droplets,
    title: 'Profi autókozmetika és polírozás',
    desc: 'Részletes kíméletes tisztítás és polírozás, hogy autója újra csillogjon.',
  },
  {
    icon: Award,
    title: 'Műszaki vizsgára felkészítés',
    desc: 'Átvizsgáljuk és előkészítjük autóját, hogy zökkenőmentesen menjen a műszaki vizsga.',
  },
  {
    icon: Lightbulb,
    title: 'Horpadás- és fényszóró-felújítás',
    desc: 'Kíméletes horpadásjavítás és sárgult fényszórók csiszolása, lakkozása.',
  },
];

export default function Services() {
  return (
    <section id="szolgaltatasok" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-400 sm:text-sm">
            Amiben segíthetünk
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Szolgáltatások</h2>
          <p className="mt-4 leading-relaxed text-zinc-400">
            Egy garázs, minden megoldás – a klímától a féken át a fényezésig.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, desc }, i) => (
            <article
              key={title}
              className={`card-hover rounded-2xl border border-white/10 bg-night-800/80 p-6 sm:p-7 ${
                i === SERVICES.length - 1 ? 'sm:col-span-2 sm:mx-auto sm:max-w-sm lg:col-span-1 lg:max-w-none' : ''
              }`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/12 text-accent-300 ring-1 ring-accent-500/30">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold leading-snug">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{desc}</p>
            </article>
          ))}

          <article className="card-hover flex flex-col items-start justify-center rounded-2xl border border-accent-500/30 bg-gradient-to-br from-accent-500/10 to-night-800 p-6 sm:p-7">
            <h3 className="text-lg font-bold leading-snug">Nem találja, amit keres?</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
              Hívjon bizalommal – rugalmas időpont-egyeztetés telefonon.
            </p>
            <a
              href="tel:+36709059939"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-accent-300 transition-colors hover:text-accent-400"
            >
              +36 70 905 9939
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
