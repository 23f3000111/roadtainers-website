import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ title, eyebrow, intro, breadcrumbs = [] }) {
  return (
    <header className="pt-32 pb-16 md:pt-40 md:pb-24 bg-brand-green-deep border-b border-white/5">
      <div className="container-px max-w-8xl mx-auto">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/50 mb-6">
            <Link to="/" className="hover:text-brand-yellow">Home</Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3" />
                {b.to ? <Link to={b.to} className="hover:text-brand-yellow">{b.label}</Link> : <span>{b.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="text-brand-yellow text-xs font-semibold tracking-[0.2em] uppercase">⬢ {eyebrow}</span>}
        <h1 className="mt-3 text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tightest text-balance">{title}</h1>
        {intro && <p className="mt-4 text-lg text-white/70 max-w-3xl leading-relaxed">{intro}</p>}
      </div>
    </header>
  );
}
