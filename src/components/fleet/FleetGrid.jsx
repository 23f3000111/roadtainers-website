import { motion } from 'framer-motion';
import { fleet } from '../../data/fleet';

export default function FleetGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {fleet.map((f, idx) => (
        <motion.article
          key={f.id}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay: idx * 0.05 }}
          className="group bg-brand-green-deep rounded-2xl overflow-hidden border border-white/10"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-brand-ink">
            <img src={f.image} alt={f.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/20 to-transparent" />
            <span className="absolute top-3 left-3 text-xs font-mono text-brand-yellow bg-brand-ink/60 backdrop-blur px-2 py-1 rounded">{f.id}</span>
          </div>
          <div className="p-5">
            <h3 className="text-xl font-display font-bold mb-2">{f.title}</h3>
            <p className="text-sm text-white/65 leading-relaxed">{f.desc}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
