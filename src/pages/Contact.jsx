import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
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

      <section className="py-20 bg-brand-ink">
        <div className="container-px max-w-8xl mx-auto grid lg:grid-cols-5 gap-12">
          <motion.aside className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <div className="bg-brand-green-deep border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-display font-bold mb-4">Mombasa HQ</h3>
              <ul className="space-y-4 text-white/85">
                <li className="flex gap-3"><MapPin className="w-5 h-5 text-brand-yellow flex-none mt-0.5" /> Mombasa, Kenya</li>
                <li className="flex gap-3"><Phone  className="w-5 h-5 text-brand-yellow flex-none mt-0.5" /> <a className="hover:text-brand-yellow" href="tel:+254000000000">+254 000 000 000</a></li>
                <li className="flex gap-3"><Mail   className="w-5 h-5 text-brand-yellow flex-none mt-0.5" /> <a className="hover:text-brand-yellow" href="mailto:info@roadtainers.co.ke">info@roadtainers.co.ke</a></li>
                <li className="flex gap-3"><MessageCircle className="w-5 h-5 text-brand-yellow flex-none mt-0.5" /> <a className="hover:text-brand-yellow" href="https://wa.me/254000000000" rel="noopener noreferrer" target="_blank">WhatsApp</a></li>
                <li className="flex gap-3"><Clock  className="w-5 h-5 text-brand-yellow flex-none mt-0.5" /> 24/7 dispatch · Office: Mon–Fri 08:00–17:00</li>
              </ul>
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
              <iframe
                title="Roadtainers Mombasa location"
                src="https://www.google.com/maps?q=Mombasa,Kenya&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.aside>

          <motion.div className="lg:col-span-3 bg-brand-green-deep border border-white/10 rounded-2xl p-6 md:p-8"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-display font-bold mb-6">Send us a message</h3>
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </>
  );
}
