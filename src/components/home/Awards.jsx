import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { awards } from '../../data/awards';
import SectionHeading from '../ui/SectionHeading';

export default function Awards() {
  return (
    <section className="py-24 md:py-32 bg-brand-ink">
      <div className="container-px max-w-8xl mx-auto">
        <SectionHeading eyebrow="Recognition" title="Award-Winning" accent="Operations." />
        <div className="grid md:grid-cols-2 gap-5">
          {awards.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex gap-5 bg-brand-green-deep/40 border border-white/10 rounded-2xl p-6"
            >
              <div className="flex-none">
                <Award className="w-10 h-10 text-brand-yellow" />
                <span className="block mt-2 text-2xl font-display font-bold text-brand-yellow">{a.year}</span>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold mb-1">{a.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{a.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
