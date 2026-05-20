import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { services } from '../../data/services';
import SectionHeading from '../ui/SectionHeading';

const CARD_W = 320;
const GAP    = 20;
const STEP   = CARD_W + GAP;
const SPEED  = 0.035; // px per millisecond ≈ 35 px/sec

export default function ServicesPreview() {
  const trackRef  = useRef(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let raf;
    let last = performance.now();
    const halfWidth = STEP * services.length;

    const tick = (now) => {
      const dt = now - last;
      last = now;
      if (!pausedRef.current) offsetRef.current -= dt * SPEED;
      while (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
      while (offsetRef.current > 0)           offsetRef.current -= halfWidth;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const nudge = (dir) => { offsetRef.current -= dir * STEP; };

  const loop = [...services, ...services];

  return (
    <section className="py-24 md:py-32 bg-brand-ink overflow-hidden">
      <div className="container-px max-w-8xl mx-auto">
        <SectionHeading
          eyebrow="What we do"
          title="One"
          accent="Fleet."
          intro="From oversized project cargo to scheduled container haulage, our services are built for the corridors most carriers won't touch."
        />
      </div>

      <div
        className="relative group"
        onMouseEnter={() => { pausedRef.current = true;  setHovered(true);  }}
        onMouseLeave={() => { pausedRef.current = false; setHovered(false); }}
        onTouchStart={() => { pausedRef.current = true;  }}
        onTouchEnd={()   => { pausedRef.current = false; }}
      >
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-5 will-change-transform"
            style={{ width: 'max-content', paddingLeft: 'max(1rem, calc((100vw - 88rem) / 2 + 3rem))' }}
          >
            {loop.map((s, idx) => (
              <Link
                key={`${s.slug}-${idx}`}
                to={`/services/${s.slug}`}
                className="group/card flex-none bg-brand-green-deep rounded-2xl overflow-hidden border border-white/10 hover:border-brand-yellow/40 transition"
                style={{ width: CARD_W }}
                aria-label={s.title}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 to-transparent" />
                  <span className="absolute top-3 left-3 text-xs font-mono text-brand-yellow bg-brand-ink/60 backdrop-blur px-2 py-1 rounded">
                    {String((idx % services.length) + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-display font-bold flex items-center justify-between">
                    {s.title}
                    <ArrowUpRight className="w-4 h-4 text-brand-yellow opacity-0 group-hover/card:opacity-100 transition" />
                  </h3>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">{s.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Previous service"
          aria-hidden={!hovered}
          tabIndex={hovered ? 0 : -1}
          onClick={() => nudge(-1)}
          className={`hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-brand-green-deep/95 border border-white/15 text-brand-cream hover:bg-brand-yellow hover:text-brand-ink hover:border-brand-yellow transition-all duration-300 ${hovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          aria-label="Next service"
          aria-hidden={!hovered}
          tabIndex={hovered ? 0 : -1}
          onClick={() => nudge(1)}
          className={`hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-brand-green-deep/95 border border-white/15 text-brand-cream hover:bg-brand-yellow hover:text-brand-ink hover:border-brand-yellow transition-all duration-300 ${hovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-brand-ink to-transparent pointer-events-none z-[5]" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-brand-ink to-transparent pointer-events-none z-[5]" />
      </div>
    </section>
  );
}
