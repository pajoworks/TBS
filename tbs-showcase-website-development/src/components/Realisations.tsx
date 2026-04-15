const realisations = [
  {
    title: 'Terrassement voirie communale',
    category: 'Terrassement',
    desc: 'Préparation et nivellement de 2 km de voirie, drainage et pose de sous-couche.',
    img: '/images/terrassement.jpg',
    tag: 'Collectivité',
    color: 'bg-orange-500',
  },
  {
    title: 'Aménagement parc résidentiel',
    category: 'Aménagement extérieur',
    desc: 'Création d\'allées, espaces verts, clôtures et murets pour une résidence privée.',
    img: '/images/amenagement-exterieur.jpg',
    tag: 'Particulier',
    color: 'bg-green-600',
  },
  {
    title: 'Exploitation forestière 40 ha',
    category: 'Travaux forestiers',
    desc: 'Abattage sélectif, débardage et valorisation d\'un massif de 40 hectares.',
    img: '/images/travaux-forestiers.jpg',
    tag: 'Professionnel',
    color: 'bg-emerald-700',
  },
  {
    title: 'Livraison bois de chauffage',
    category: 'Bois de chauffage',
    desc: 'Approvisionnement en bois de chauffage pour communes et particuliers.',
    img: '/images/bois-chauffage.jpg',
    tag: 'Récurrent',
    color: 'bg-amber-600',
  },
  {
    title: 'Broyage de haies et végétaux',
    category: 'Broyage',
    desc: 'Broyage sur site de plusieurs tonnes de végétaux pour valorisation en paillage.',
    img: '/images/broyage.jpg',
    tag: 'Agriculteur',
    color: 'bg-lime-700',
  },
  {
    title: 'Installation scierie Boldrew',
    category: 'Boldrew',
    desc: 'Fourniture et mise en service d\'une scierie à ruban Boldrew pour un professionnel du bois.',
    img: '/images/scierie-boldrew.jpg',
    tag: 'Professionnel',
    color: 'bg-blue-700',
  },
];

export default function Realisations() {
  return (
    <section id="realisations" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-green-100 text-green-800 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
            Nos chantiers
          </span>
          <h2 className="section-title">
            Quelques-unes de nos <span className="text-green-700">réalisations</span>
          </h2>
          <p className="section-subtitle">
            Découvrez un aperçu de nos interventions pour particuliers, professionnels et collectivités.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {realisations.map((r) => (
            <div
              key={r.title}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 cursor-pointer"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={r.img}
                  alt={r.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`${r.color} text-white text-xs font-semibold px-3 py-1 rounded-full`}>{r.category}</span>
                <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full border border-white/30">{r.tag}</span>
              </div>
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>{r.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-16 bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ce que nos clients disent
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: '"TBS a réalisé notre terrassement en un temps record, avec un travail impeccable. Nous recommandons vivement !"',
                author: 'M. Dupont',
                role: 'Particulier – Construction maison',
                stars: 5,
              },
              {
                text: '"Livraison de bois de chauffage dans les délais, bois sec et de qualité. Commande reconduite chaque année."',
                author: 'M. Leclerc',
                role: 'Client fidèle',
                stars: 5,
              },
              {
                text: '"L\'équipe de TBS a su nous conseiller et installer notre scierie Boldrew parfaitement. Super professionnel !"',
                author: 'Scierie Martin & Fils',
                role: 'Professionnel du bois',
                stars: 5,
              },
            ].map((t) => (
              <div key={t.author} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="text-amber-500 text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-600 italic text-sm leading-relaxed mb-4">{t.text}</p>
                <div>
                  <div className="font-semibold text-gray-800">{t.author}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
