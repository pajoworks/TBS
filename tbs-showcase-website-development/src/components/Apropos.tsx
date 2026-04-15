import { CheckCircle, Leaf, Users, Clock } from 'lucide-react';

const valeurs = [
  {
    icon: <CheckCircle size={20} className="text-green-600" />,
    title: 'Qualité & rigueur',
    text: 'Chaque chantier est réalisé avec soin, dans le respect des délais et des normes en vigueur.',
  },
  {
    icon: <Leaf size={20} className="text-green-600" />,
    title: 'Respect de l\'environnement',
    text: 'Nous intervenons en minimisant notre impact écologique, favorisant les pratiques durables.',
  },
  {
    icon: <Users size={20} className="text-green-600" />,
    title: 'Proximité & écoute',
    text: 'Une équipe disponible, à l\'écoute de vos besoins pour des solutions personnalisées.',
  },
  {
    icon: <Clock size={20} className="text-green-600" />,
    title: 'Réactivité',
    text: 'Intervention rapide, devis sous 48h, et respect des engagements pris envers nos clients.',
  },
];

export default function Apropos() {
  return (
    <section id="apropos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image mosaic */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/terrassement.jpg"
                alt="Terrassement TBS"
                className="rounded-2xl h-56 w-full object-cover shadow-lg"
              />
              <img
                src="/images/bois-chauffage.jpg"
                alt="Bois de chauffage TBS"
                className="rounded-2xl h-56 w-full object-cover shadow-lg mt-8"
              />
              <img
                src="/images/travaux-forestiers.jpg"
                alt="Travaux forestiers TBS"
                className="rounded-2xl h-56 w-full object-cover shadow-lg -mt-8"
              />
              <img
                src="/images/amenagement-exterieur.jpg"
                alt="Aménagement extérieur TBS"
                className="rounded-2xl h-56 w-full object-cover shadow-lg"
              />
            </div>
            {/* Badge flottant */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-amber-500 text-white rounded-2xl px-6 py-4 shadow-xl text-center whitespace-nowrap">
              <div className="text-3xl font-black" style={{ fontFamily: 'Montserrat, sans-serif' }}>10+</div>
              <div className="text-sm font-semibold">Années d'expérience</div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="pt-8 lg:pt-0">
            <span className="inline-block bg-green-100 text-green-800 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
              Notre histoire
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              TBS – <span className="text-green-700">Terre et Bois Solutions</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Fondée avec une passion profonde pour la nature et le travail bien fait, <strong>TBS – Terre et Bois Solutions</strong> est une entreprise artisanale et professionnelle implantée localement, intervenant sur vos projets de terrassement, d'aménagement paysager, de travaux forestiers et de valorisation du bois.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Grâce à un parc matériel modern et régulièrement renouvelé, et à notre équipe de professionnels qualifiés, nous garantissons des prestations de haute qualité. En tant que <strong>revendeur agréé Boldrew</strong>, nous proposons également les meilleurs équipements de scierie et de fabrication de palettes à nos clients professionnels.
            </p>

            {/* Valeurs */}
            <div className="grid sm:grid-cols-2 gap-4">
              {valeurs.map((v) => (
                <div key={v.title} className="flex gap-3 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="mt-0.5 shrink-0">{v.icon}</div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm mb-1">{v.title}</div>
                    <div className="text-gray-500 text-xs leading-relaxed">{v.text}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Zone d'intervention */}
            <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <div className="font-semibold text-green-800 text-sm">Zone d'intervention</div>
                <div className="text-green-700 text-sm">Rayon de 80 km autour de notre siège – Interventions France entière sur demande</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
