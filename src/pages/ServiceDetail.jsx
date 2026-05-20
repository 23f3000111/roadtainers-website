import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import { findService, services } from '../data/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = findService(slug);
  if (!s) return <Navigate to="/services" replace />;

  const related = services.filter(x => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow="Service"
        title={s.title}
        intro={s.short}
        breadcrumbs={[{ label: 'Services', to: '/services' }, { label: s.title }]}
      />

      <section className="py-20 bg-brand-ink">
        <div className="container-px max-w-8xl mx-auto grid lg:grid-cols-5 gap-12">
          <motion.div className="lg:col-span-3 space-y-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <img src={s.image} alt={s.title} className="w-full aspect-[16/10] object-cover rounded-2xl border border-white/10" />
            {s.body.map((p, i) => (
              <p key={i} className="text-lg text-white/80 leading-relaxed">{p}</p>
            ))}
          </motion.div>

          <aside className="lg:col-span-2 space-y-6">
            <div className="bg-brand-green-deep border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-display font-bold mb-4">Capabilities</h3>
              <ul className="space-y-3">
                {s.bullets.map(b => (
                  <li key={b} className="flex gap-2 text-sm text-white/85">
                    <Check className="w-4 h-4 text-brand-yellow flex-none mt-0.5" /> {b}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/quote" className="inline-flex items-center gap-2 bg-brand-yellow text-brand-ink font-semibold px-6 py-3.5 rounded-full hover:brightness-110 transition w-full justify-center">
              Get a Quote <ArrowUpRight className="w-4 h-4" />
            </Link>
          </aside>
        </div>
      </section>

      <section className="py-20 bg-brand-green-deep border-t border-white/5">
        <div className="container-px max-w-8xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-8">Other services</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {related.map(r => (
              <Link key={r.slug} to={`/services/${r.slug}`} className="group block bg-brand-ink/50 rounded-2xl overflow-hidden border border-white/10 hover:border-brand-yellow/40 transition">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={r.image} alt={r.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-display font-bold">{r.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{r.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
