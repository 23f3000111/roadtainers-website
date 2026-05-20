import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import SectionHeading from '../ui/SectionHeading';

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-brand-green-deep">
      <div className="container-px max-w-8xl mx-auto">
        <SectionHeading eyebrow="Clients" title="What Our" accent="Partners Say." align="center" />
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-brand-ink/50 border border-white/10 rounded-2xl p-6"
            >
              <Quote className="w-8 h-8 text-brand-yellow mb-4" />
              <blockquote className="text-white/85 leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-4 text-sm text-white/60">
                <span className="block font-semibold text-white/90">{t.author}</span>
                {t.company}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
