import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-green-deep text-white/90 pt-16 pb-8 border-t border-white/5">
      <div className="container-px max-w-8xl mx-auto grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/images/rt-logo-(2).png" alt="Roadtainers" className="h-12 mb-4 w-auto" />
          <p className="text-sm text-white/70 leading-relaxed">
            Heavy transport and cross-border logistics built for East Africa's most demanding corridors. Trusted since 1998.
          </p>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-brand-yellow mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/?service=transport"          className="hover:text-brand-yellow">Transport</Link></li>
            <li><Link to="/?service=tractor-trailers"   className="hover:text-brand-yellow">Tractor Trailers</Link></li>
            <li><Link to="/?service=lifting-facilities" className="hover:text-brand-yellow">Lifting Facilities</Link></li>
            <li><Link to="/?service=transit-facilities" className="hover:text-brand-yellow">Transit Facilities</Link></li>
            <li><Link to="/?service=general-cargo"      className="hover:text-brand-yellow">General Cargo</Link></li>
            <li><Link to="/?service=workshop"           className="hover:text-brand-yellow">Workshop</Link></li>
            <li><Link to="/?service=local-shunting"     className="hover:text-brand-yellow">Local Shunting</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-brand-yellow mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about"   className="hover:text-brand-yellow">About</Link></li>
            <li><Link to="/network" className="hover:text-brand-yellow">Network</Link></li>
            <li><Link to="/contact" className="hover:text-brand-yellow">Contact</Link></li>
            <li><Link to="/quote"   className="hover:text-brand-yellow">Get a Quote</Link></li>
            <li><Link to="/terms"   className="hover:text-brand-yellow">Terms & Privacy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-brand-yellow mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 flex-none" /> Mombasa, Kenya</li>
            <li className="flex gap-2"><Phone  className="w-4 h-4 mt-0.5 flex-none" /> <a href="tel:+254000000000" className="hover:text-brand-yellow">+254 000 000 000</a></li>
            <li className="flex gap-2"><Mail   className="w-4 h-4 mt-0.5 flex-none" /> <a href="mailto:info@roadtainers.co.ke" className="hover:text-brand-yellow">info@roadtainers.co.ke</a></li>
            <li className="flex gap-2"><MessageCircle className="w-4 h-4 mt-0.5 flex-none" /> <a href="https://wa.me/254000000000" className="hover:text-brand-yellow" rel="noopener noreferrer" target="_blank">WhatsApp</a></li>
          </ul>
        </div>
      </div>

      <div className="container-px max-w-8xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between text-xs text-white/50">
        <p>© {new Date().getFullYear()} Roadtainers Mombasa Ltd. All rights reserved.</p>
        <p><Link to="/terms" className="hover:text-brand-yellow">Terms & Privacy</Link></p>
      </div>
    </footer>
  );
}
