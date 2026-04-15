import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-green-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white font-black text-lg">
                TBS
              </div>
              <div>
                <div className="font-black text-white text-lg leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>TERRE & BOIS</div>
                <div className="text-amber-400 text-xs font-semibold tracking-widest">SOLUTIONS</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Votre expert en terrassement, aménagement extérieur, travaux forestiers, bois de chauffage, broyage et équipements Boldrew.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: 'f', href: '#', label: 'Facebook' },
                { icon: '📷', href: '#', label: 'Instagram' },
                { icon: 'in', href: '#', label: 'LinkedIn' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/10 hover:bg-amber-500 rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Nos services
            </h4>
            <ul className="space-y-3">
              {[
                'Terrassement',
                'Aménagement extérieur',
                'Travaux forestiers',
                'Bois de chauffage',
                'Broyage',
                'Matériel Boldrew',
              ].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-white/60 hover:text-amber-400 text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="text-amber-500 text-xs">→</span> {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Boldrew */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Boldrew – Équipements
            </h4>
            <ul className="space-y-3">
              {[
                'Scieries à ruban',
                'Machines à palettes',
                'Équipements complets',
                'Pièces détachées',
                'SAV & maintenance',
              ].map((s) => (
                <li key={s}>
                  <a href="#boldrew" className="text-white/60 hover:text-amber-400 text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="text-amber-500 text-xs">→</span> {s}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 inline-block bg-amber-500/20 border border-amber-400/30 text-amber-400 text-xs px-3 py-1.5 rounded-full font-semibold">
              ✓ Revendeur agréé Boldrew
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Téléphone</div>
                  <a href="tel:+33XXXXXXXXX" className="text-white/80 hover:text-amber-400 text-sm transition-colors">
                    +33 X XX XX XX XX
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Email</div>
                  <a href="mailto:contact@tbs-terrebois.fr" className="text-white/80 hover:text-amber-400 text-sm transition-colors">
                    contact@tbs-terrebois.fr
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Adresse</div>
                  <span className="text-white/80 text-sm">Zone d'activité<br />Code postal – Ville</span>
                </div>
              </li>
            </ul>

            {/* Horaires */}
            <div className="mt-5 bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="text-amber-400 text-xs font-semibold mb-2">🕐 Horaires d'ouverture</div>
              <div className="text-white/70 text-xs space-y-1">
                <div className="flex justify-between"><span>Lun – Ven</span><span>7h30 – 18h00</span></div>
                <div className="flex justify-between"><span>Samedi</span><span>8h00 – 12h00</span></div>
                <div className="flex justify-between text-white/40"><span>Dimanche</span><span>Fermé</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-white/40 text-xs">
          <span>© {currentYear} TBS – Terre et Bois Solutions. Tous droits réservés.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white/70 transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white/70 transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white/70 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
