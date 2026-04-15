import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const services = [
  'Terrassement',
  'Aménagement extérieur',
  'Travaux forestiers',
  'Bois de chauffage',
  'Broyage',
  'Matériel Boldrew (scierie)',
  'Équipements palette Boldrew',
  'Autre',
];

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', telephone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-amber-100 text-amber-800 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
            Contactez-nous
          </span>
          <h2 className="section-title">
            Demandez votre <span className="text-green-700">devis gratuit</span>
          </h2>
          <p className="section-subtitle">
            Réponse garantie sous 24h. Nous vous rappelons pour étudier votre projet ensemble.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Infos Contact */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card infos */}
            <div className="bg-gradient-to-br from-green-800 to-green-950 rounded-3xl p-8 text-white">
              <h3 className="font-bold text-xl mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Nos coordonnées
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-500/20 border border-amber-400/30 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-0.5">Téléphone</div>
                    <a href="tel:+33XXXXXXXXX" className="text-white font-semibold hover:text-amber-400 transition-colors">
                      +33 X XX XX XX XX
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-500/20 border border-amber-400/30 rounded-full flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-0.5">Email</div>
                    <a href="mailto:contact@tbs-terrebois.fr" className="text-white font-semibold hover:text-amber-400 transition-colors text-sm">
                      contact@tbs-terrebois.fr
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-500/20 border border-amber-400/30 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-0.5">Adresse</div>
                    <div className="text-white font-semibold text-sm">
                      Zone d'activité, <br />
                      Code postal – Ville
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-500/20 border border-amber-400/30 rounded-full flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-0.5">Horaires</div>
                    <div className="text-white font-semibold text-sm">
                      Lun–Ven : 7h30 – 18h00<br />
                      Sam : 8h00 – 12h00
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Zone d'intervention */}
            <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100">
              <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                <MapPin size={18} className="text-green-700" /> Zone d'intervention
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Nous intervenons dans un <strong>rayon de 80 km</strong> autour de notre siège pour toutes nos prestations. Des déplacements plus lointains sont possibles pour les projets importants et les équipements Boldrew.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Terrassement', 'Forestier', 'Bois de chauffage', 'Broyage', 'Boldrew – France entière'].map(z => (
                  <span key={z} className="bg-green-50 border border-green-200 text-green-700 text-xs px-2 py-1 rounded-full">{z}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-gray-100">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} className="text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Message envoyé !
                  </h3>
                  <p className="text-gray-500 max-w-sm">
                    Merci pour votre demande. Nous vous recontacterons dans les plus brefs délais, sous 24h maximum.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-green-700 font-semibold hover:underline"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Votre demande de devis
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nom complet *</label>
                      <input
                        type="text"
                        name="nom"
                        required
                        value={form.nom}
                        onChange={handleChange}
                        placeholder="Jean Dupont"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Téléphone *</label>
                      <input
                        type="tel"
                        name="telephone"
                        required
                        value={form.telephone}
                        onChange={handleChange}
                        placeholder="06 XX XX XX XX"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jean@exemple.fr"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Service souhaité *</label>
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white"
                    >
                      <option value="">-- Sélectionnez un service --</option>
                      {services.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description de votre projet *</label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Décrivez votre projet, la superficie, la localisation, vos besoins spécifiques..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center text-base py-4">
                    <Send size={18} /> Envoyer ma demande de devis
                  </button>

                  <p className="text-center text-xs text-gray-400">
                    Devis gratuit et sans engagement – Réponse sous 24h
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
