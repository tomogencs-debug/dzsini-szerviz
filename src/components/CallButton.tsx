import { Phone } from 'lucide-react';

interface CallButtonProps {
  variant?: 'primary' | 'outline';
  size?: 'md' | 'lg';
  label?: string;
  className?: string;
}

export default function CallButton({
  variant = 'primary',
  size = 'lg',
  label = 'Azonnali hívás',
  className = '',
}: CallButtonProps) {
  const sizeCls = size === 'lg' ? 'px-8 py-4 text-base sm:text-lg' : 'px-5 py-2.5 text-sm sm:text-base';
  const variantCls =
    variant === 'primary'
      ? 'bg-accent-500 text-night-950 hover:bg-accent-400'
      : 'border border-accent-500/40 text-accent-300 bg-accent-500/5 hover:bg-accent-500/15 hover:border-accent-400';

  return (
    <a
      href="tel:+36709059939"
      className={`btn-glow inline-flex items-center justify-center gap-2.5 rounded-xl font-bold ${sizeCls} ${variantCls} ${className}`}
    >
      <Phone className="h-5 w-5" />
      {label}
    </a>
  );
}
