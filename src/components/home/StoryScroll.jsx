import { motion } from 'framer-motion';
import { Truck, Container, Globe2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const stats = [
  { label: 'Fleet units',      value: '140+' },
  { label: 'Years experience', value: '25+'  },
  { label: 'Countries served', value: '6'    },
];

const beats = [
  { icon: Truck,     title: 'Built for the long haul', body: 'A purpose-built fleet of prime movers and specialised trailers, maintained in our own workshop.' },
  { icon: Container, title: 'Cargo of every kind',     body: 'Heavy haulage, containers, tankers, project cargo — one operator, one contact, one promise.' },
  { icon: Globe2,    title: 'East Africa, every day',  body: 'Mombasa to Kampala, Kigali, Juba, and Lubumbashi. We know the corridors because we run them.' },
];

export default function StoryScroll() {
  return (
    <section className="py-24 md:py-32 bg-brand-ink border-t border-white/5">
      <div className="container-px max-w-8xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {stats.map(s => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="bg-brand-green-deep border border-white/10 rounded-2xl p-8 flex items-baseline gap-4"
            >
              <span className="text-5xl md:text-6xl font-display font-extrabold text-brand-yellow">{s.value}</span>
              <span className="text-white/70 uppercase tracking-widest text-sm">{s.label}</span>
            </motion.div>
          ))}
        </div>

        <SectionHeading eyebrow="The Roadtainers way" title="Heavy Cargo." accent="Quiet Confidence." />
        <div className="grid md:grid-cols-3 gap-5">
          {beats.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-brand-green-deep/40 border border-white/10 rounded-2xl p-6"
            >
              <b.icon className="w-10 h-10 text-brand-yellow mb-4" />
              <h3 className="text-xl font-display font-bold mb-2">{b.title}</h3>
              <p className="text-white/65 text-sm leading-relaxed">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
