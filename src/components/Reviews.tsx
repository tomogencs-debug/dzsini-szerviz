import { useEffect, useState } from 'react';
import { BadgeCheck, PenLine, Star } from 'lucide-react';
import Stars from './Stars';

interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

const SEED_REVIEWS: Review[] = [
  {
    id: 'seed-1',
    name: 'Kovács Tamás',
    rating: 5,
    text: 'Kli­mát töltettem náluk, perceken belül intéztek és az ózonos tisztítás után teljesen új autó illata van. Messze a legjobb klímaszerviz Szombathelyen!',
    date: '2025. szeptember 12.',
  },
  {
    id: 'seed-2',
    name: 'Szabó Réka',
    rating: 5,
    text: 'Korrekt, őszinte árak, mindent elmagyaráztak, mit és miért kell cserélni. Semmilyen felesleges költséget nem rátakoltak. Csak ajánlani tudom!',
    date: '2025. október 3.',
  },
  {
    id: 'seed-3',
    name: 'Németh Gábor',
    rating: 5,
    text: 'A Hozom–Viszem szolgáltatás aranyat ér: munkából kiszálltak, elhozták az autót, és este vissza is hozták készre szerelve. Így kell ezt csinálni!',
    date: '2025. november 8.',
  },
];

const STORAGE_KEY = 'dzsini-garazs-ertekelesek';

function loadReviews(): Review[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Review[];
      if (Array.isArray(parsed)) {
        return [...parsed, ...SEED_REVIEWS];
      }
    }
  } catch {
    // ignore malformed data
  }
  return SEED_REVIEWS;
}

function saveReviews(reviews: Review[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews.filter((r) => r.id.startsWith('u-'))));
  } catch {
    // storage unavailable – skip persisting
  }
}

function formatDate(d: Date): string {
  const months = [
    'január',
    'február',
    'március',
    'április',
    'május',
    'június',
    'július',
    'augusztus',
    'szeptember',
    'október',
    'november',
    'december',
  ];
  return `${d.getFullYear()}. ${months[d.getMonth()]} ${d.getDate()}.`;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hovered, setHovered] = useState(0);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setReviews(loadReviews());
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedText = text.trim();

    if (!trimmedName) {
      setError('Kérjük, adja meg a nevét.');
      return;
    }
    if (trimmedText.length < 10) {
      setError('Kérjük, írjon legalább 10 karaktert a véleményéről.');
      return;
    }

    const newReview: Review = {
      id: `u-${Date.now()}`,
      name: trimmedName,
      rating,
      text: trimmedText,
      date: formatDate(new Date()),
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    saveReviews(updated);
    setName('');
    setRating(5);
    setText('');
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="velemenyek" className="scroll-mt-20 border-y border-white/5 bg-night-900/50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-400 sm:text-sm">
            Visszajelzések
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ügyfeleink véleménye
          </h2>

          <div className="mt-6 inline-flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-night-800 px-8 py-5">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">5.0</span>
              <div className="flex flex-col items-start gap-1">
                <Stars value={5} starClassName="h-5 w-5" />
                <span className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                  <BadgeCheck className="h-4 w-4 text-accent-400" />
                  Google értékelés
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.id} className="card-hover flex flex-col rounded-2xl border border-white/10 bg-night-800/80 p-6">
              <Stars value={r.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-zinc-300">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-white/5 pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-500/15 text-base font-bold text-accent-300 ring-1 ring-accent-500/30">
                  {r.name.charAt(0).toUpperCase()}
                </span>
                <span>
                  <span className="block text-sm font-bold">{r.name}</span>
                  <span className="block text-xs text-zinc-500">{r.date}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <div className="card-hover rounded-2xl border border-white/10 bg-night-800/80 p-6 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
              <PenLine className="h-5 w-5 text-accent-400" />
              Írj értékelést!
            </h3>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
                <p className="font-bold text-emerald-400">Köszönjük a visszajelzését!</p>
                <p className="mt-1 text-sm text-zinc-300">
                  Az értékelése megjelent a többi vélemény között.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm font-semibold text-accent-300 underline-offset-4 hover:underline"
                >
                  Új értékelés írása
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 space-y-5" noValidate>
                <div>
                  <label htmlFor="review-name" className="mb-1.5 block text-sm font-semibold text-zinc-200">
                    Név
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Az Ön neve"
                    className="w-full rounded-xl border border-white/10 bg-night-950/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/30"
                  />
                </div>

                <div>
                  <span className="mb-1.5 block text-sm font-semibold text-zinc-200">Értékelés</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <button
                        key={i}
                        type="button"
                        aria-label={`${i} csillag`}
                        onClick={() => setRating(i)}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(0)}
                        className="rounded-md p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-7 w-7 transition-colors ${
                            i <= (hovered || rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-night-950 text-zinc-600'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm font-semibold text-zinc-400">{rating}/5</span>
                  </div>
                </div>

                <div>
                  <label htmlFor="review-text" className="mb-1.5 block text-sm font-semibold text-zinc-200">
                    Vélemény
                  </label>
                  <textarea
                    id="review-text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Ossza meg tapasztalatát a garázsról..."
                    rows={4}
                    className="w-full resize-none rounded-xl border border-white/10 bg-night-950/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/30"
                  />
                </div>

                {error && (
                  <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-glow w-full rounded-xl bg-accent-500 px-6 py-3.5 text-base font-bold text-night-950"
                >
                  Értékelés közzététele
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
