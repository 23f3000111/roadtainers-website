import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Clock, Facebook } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import ContactForm from '../components/forms/ContactForm';

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Talk to our team."
        intro="Quotes, partnerships, careers, or supplier enquiries — drop us a line. We respond within one business day."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="relative py-20 bg-brand-ink overflow-hidden">
        <div className="absolute inset-0 bg-grid-fade opacity-40 pointer-events-none" />
        <div className="relative container-px max-w-8xl mx-auto grid lg:grid-cols-5 gap-8 lg:gap-12">
          <motion.aside
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <div className="relative bg-brand-slate/60 border border-white/10 rounded-2xl p-7 backdrop-blur-sm">
              <span className="text-brand-yellow text-xs font-semibold tracking-[0.2em] uppercase">⬢ Reach us</span>
              <h3 className="mt-2 text-2xl font-display font-bold mb-6">Mombasa HQ</h3>
              <ul className="space-y-4 text-white/85">
                <li className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/15 flex-none"><MapPin className="w-4 h-4 text-brand-yellow" /></span>
                  <span className="mt-1">Mombasa, Kenya</span>
                </li>
                <li className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/15 flex-none"><Phone className="w-4 h-4 text-brand-yellow" /></span>
                  <a className="mt-1 hover:text-brand-yellow transition" href="tel:+254000000000">+254 000 000 000</a>
                </li>
                <li className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/15 flex-none"><Mail className="w-4 h-4 text-brand-yellow" /></span>
                  <a className="mt-1 hover:text-brand-yellow transition break-all" href="mailto:info@roadtainers.co.ke">info@roadtainers.co.ke</a>
                </li>
                <li className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/15 flex-none"><MessageCircle className="w-4 h-4 text-brand-yellow" /></span>
                  <a className="mt-1 hover:text-brand-yellow transition" href="https://wa.me/254000000000" rel="noopener noreferrer" target="_blank">WhatsApp</a>
                </li>
                <li className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/15 flex-none"><Facebook className="w-4 h-4 text-brand-yellow" /></span>
                  <a className="mt-1 hover:text-brand-yellow transition" href="https://www.facebook.com/roadtainersltd/" rel="noopener noreferrer" target="_blank">facebook.com/roadtainersltd</a>
                </li>
                <li className="flex gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/15 flex-none"><Clock className="w-4 h-4 text-brand-yellow" /></span>
                  <span className="mt-1">24/7 dispatch · Office: Mon–Fri 08:00–17:00</span>
                </li>
              </ul>
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-brand-slate/60">
              <iframe
                title="Roadtainers Mombasa location"
                src="https://www.google.com/maps?q=Mombasa,Kenya&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.aside>

          <motion.div
            className="lg:col-span-3 relative bg-brand-slate/60 border border-white/10 rounded-2xl p-6 md:p-9 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-brand-yellow text-xs font-semibold tracking-[0.2em] uppercase">⬢ Enquiry</span>
            <h3 className="mt-2 text-2xl md:text-3xl font-display font-bold mb-6">Send us a message</h3>
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </>
  );
}
