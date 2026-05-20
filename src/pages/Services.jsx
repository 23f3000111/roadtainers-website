import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Services"
        intro="A full-stack logistics operator — heavy haulage, container movement, tankers, cranes, local shunting, workshop support and transit facilities, all under one roof."
        breadcrumbs={[{ label: 'Services' }]}
      />
      <section className="py-24 bg-brand-ink">
        <div className="container-px max-w-8xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, idx) => (
            <motion.div key={s.slug}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.04 }}
            >
              <Link to={`/services/${s.slug}`} className="group block bg-brand-green-deep rounded-2xl overflow-hidden border border-white/10 hover:border-brand-yellow/40 transition h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={s.image} alt={s.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 to-transparent" />
                </div>
                <div className="p-5">
                  <h2 className="text-xl font-display font-bold flex items-center justify-between">
                    {s.title} <ArrowUpRight className="w-4 h-4 text-brand-yellow opacity-0 group-hover:opacity-100 transition" />
                  </h2>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">{s.short}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
