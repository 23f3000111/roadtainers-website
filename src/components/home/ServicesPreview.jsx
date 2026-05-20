import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../../data/services';
import SectionHeading from '../ui/SectionHeading';

export default function ServicesPreview() {
  return (
    <section className="py-24 md:py-32 bg-brand-ink">
      <div className="container-px max-w-8xl mx-auto">
        <SectionHeading
          eyebrow="What we do"
          title="One"
          accent="Fleet."
          intro="From oversized project cargo to scheduled container haulage, our services are built for the corridors most carriers won't touch."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, idx) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <Link to={`/services/${s.slug}`} className="group block bg-brand-green-deep rounded-2xl overflow-hidden border border-white/10 hover:border-brand-yellow/40 transition">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={s.image} alt={s.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 to-transparent" />
                  <span className="absolute top-3 left-3 text-xs font-mono text-brand-yellow bg-brand-ink/60 backdrop-blur px-2 py-1 rounded">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-display font-bold flex items-center justify-between">
                    {s.title} <ArrowUpRight className="w-4 h-4 text-brand-yellow opacity-0 group-hover:opacity-100 transition" />
                  </h3>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">{s.short}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
