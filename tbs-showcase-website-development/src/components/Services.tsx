import { ChevronRight } from 'lucide-react';

const services = [
  {
    id: 'terrassement',
    title: 'Terrassement',
    description:
      'Nivellement, déblaiement, remblaiement, préparation de terrain pour construction ou aménagement. Nous intervenons sur tous types de chantiers avec notre parc matériel moderne.',
    image: '/images/terrassement.jpg',
    color: 'from-orange-600 to-orange-800',
    icon: '🚜',
    prestations: ['Nivellement de terrain', 'Déblaiement & remblaiement', 'Préparation de fondations', 'Drainage', 'Voiries & chemins'],
  },
  {
    id: 'amenagement',
    title: 'Aménagement Extérieur',
    description:
      'Créez l\'espace extérieur de vos rêves : allées, clôtures, murets, engazonnement, plantations, terrasses et espaces verts. Conception et réalisation sur mesure.',
    image: '/images/amenagement-exterieur.jpg',
    color: 'from-green-600 to-green-800',
    icon: '🌿',
    prestations: ['Allées & chemins', 'Clôtures & portails', 'Murets de soutènement', 'Engazonnement', 'Espaces verts'],
  },
  {
    id: 'forestier',
    title: 'Travaux Forestiers',
    description:
      'Débardage, élagage, abattage et entretien de forêts. Nous gérons l\'exploitation de vos massifs boisés dans le respect de l\'environnement.',
    image: '/images/travaux-forestiers.jpg',
    color: 'from-emerald-700 to-emerald-900',
    icon: '🌲',
    prestations: ['Abattage sélectif', 'Débardage', 'Élagage & taille', 'Exploitation forestière', 'Entretien de massifs'],
  },
  {
    id: 'bois',
    title: 'Bois de Chauffage',
    description:
      'Livraison de bois de chauffage de qualité, bûches découpées et fendues, sèches et prêtes à l\'emploi. Commande au stère ou au camion selon vos besoins.',
    image: '/images/bois-chauffage.jpg',
    color: 'from-amber-600 to-amber-800',
    icon: '🪵',
    prestations: ['Bois feuillus (chêne, hêtre)', 'Bois résineux', 'Livraison à domicile', 'Vente en stères', 'Bois en sacs'],
  },
  {
    id: 'broyage',
    title: 'Broyage',
    description:
      'Broyage de végétaux, souches, branches et déchets verts. Nos broyeurs professionnels transforment vos déchets en matière organique valorisable (paillage, compost).',
    image: '/images/broyage.jpg',
    color: 'from-lime-700 to-lime-900',
    icon: '⚙️',
    prestations: ['Broyage de branches', 'Broyage de souches', 'Broyage de haies', 'Production de paillage', 'Déchets verts'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-green-100 text-green-800 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
            Nos prestations
          </span>
          <h2 className="section-title">Des expertises <span className="text-green-700">multiples</span> à votre service</h2>
          <p className="section-subtitle">
            TBS intervient sur l'ensemble de vos projets liés à la terre et au bois, du terrassement à l'entretien forestier.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="card-service group">
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-50`} />
                <div className="absolute top-4 left-4 text-4xl">{service.icon}</div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
                <ul className="space-y-1.5">
                  {service.prestations.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-gray-700">
                      <ChevronRight size={14} className="text-green-600 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA bottom */}
        <div className="text-center mt-14">
          <p className="text-gray-500 mb-4">Vous avez un projet ? Contactez-nous pour un devis gratuit !</p>
          <a href="#contact" className="btn-primary">
            <ChevronRight size={18} /> Obtenir un devis gratuit
          </a>
        </div>
      </div>
    </section>
  );
}
