import { useEffect, useState } from 'react';
import { Menu, Phone, X, Wrench } from 'lucide-react';

const LINKS = [
  { href: '#szolgaltatasok', label: 'Szolgáltatások' },
  { href: '#velemenyek', label: 'Vélemények' },
  { href: '#kapcsolat', label: 'Kapcsolat' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-night-950/95 backdrop-blur-md'
          : 'border-b border-transparent bg-night-950/60 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500 text-night-950">
            <Wrench className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="text-sm font-extrabold tracking-tight sm:text-base">
            Dzsini <span className="text-accent-400">Autó-Varázsgarázs</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-accent-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+36709059939"
            className="btn-glow inline-flex items-center gap-2 rounded-lg bg-accent-500 px-4 py-2 text-sm font-bold text-night-950"
          >
            <Phone className="h-4 w-4" />
            +36 70 905 9939
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Menü bezárása' : 'Menü megnyitása'}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-night-950/98 px-4 pb-5 pt-2 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-accent-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+36709059939"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-3.5 text-base font-bold text-night-950"
          >
            <Phone className="h-5 w-5" />
            +36 70 905 9939
          </a>
        </div>
      )}
    </header>
  );
}
