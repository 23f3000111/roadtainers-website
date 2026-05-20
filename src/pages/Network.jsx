import { motion } from 'framer-motion';
import PageHeader from '../components/layout/PageHeader';
import NetworkMap from '../components/network/NetworkMap';
import { corridors, COUNTRY_NAMES } from '../data/corridors';

export default function Network() {
  return (
    <>
      <PageHeader
        eyebrow="Our network"
        title="Your Cargo, Every Corridor."
        intro="From Mombasa to Goma, Kigali to Juba — our logistics network spans East Africa's most critical trade corridors with 24/7 fleet visibility."
        breadcrumbs={[{ label: 'Network' }]}
      />

      <section className="py-20 bg-brand-ink">
        <div className="container-px max-w-8xl mx-auto">
          <NetworkMap />
        </div>
      </section>

      <section className="py-20 bg-brand-green-deep border-t border-white/5">
        <div className="container-px max-w-8xl mx-auto grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-4">Countries Served</h2>
            <ul className="grid grid-cols-2 gap-3">
              {COUNTRY_NAMES.map(c => (
                <li key={c} className="px-4 py-3 bg-brand-ink/40 border border-white/10 rounded-lg font-semibold">{c}</li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-4">Active Corridors</h2>
            <ul className="space-y-3">
              {corridors.map(c => (
                <li key={c.id} className="px-4 py-3 bg-brand-ink/40 border border-white/10 rounded-lg">
                  <span className="block text-brand-yellow text-xs uppercase tracking-widest mb-1">Corridor</span>
                  <span className="font-semibold">{c.label}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </>
  );
}
