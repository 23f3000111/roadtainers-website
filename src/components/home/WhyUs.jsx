import { motion } from 'framer-motion';
import { ShieldCheck, Clock, MapPinned, Headphones } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const reasons = [
  { icon: Clock,       title: '24/7 Operations',         body: 'Round-the-clock dispatch and corridor monitoring — your cargo never sleeps.' },
  { icon: MapPinned,   title: 'GPS-Tracked Network',     body: 'Every unit is on a live tracking platform with corridor-level visibility.' },
  { icon: ShieldCheck, title: 'Safety & Compliance',     body: 'ISO 9001, OSHA-compliant operations, and a documented safety record.' },
  { icon: Headphones,  title: 'Single Point of Contact', body: 'One dedicated account manager from quote to proof-of-delivery.' },
];

export default function WhyUs() {
  return (
    <section className="py-24 md:py-32 bg-brand-green-deep">
      <div className="container-px max-w-8xl mx-auto">
        <SectionHeading eyebrow="Why Roadtainers" title="Reliability" accent="As A Service." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-brand-ink/40 border border-white/10 rounded-2xl p-6"
            >
              <r.icon className="w-10 h-10 text-brand-yellow mb-4" />
              <h3 className="text-xl font-display font-bold mb-2">{r.title}</h3>
              <p className="text-white/65 text-sm leading-relaxed">{r.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
