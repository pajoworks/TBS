import { ExternalLink, ShieldCheck, Award, Wrench, Package } from 'lucide-react';

const products = [
  {
    icon: '🪚',
    name: 'Scieries à ruban',
    description: 'Scieries mobiles et stationnaires Boldrew, idéales pour le débit de bois sur site ou en atelier.',
    models: ['TS-1200 H (mobile)', 'A-1200 Z (stationnaire)', 'A-1200 BI (horizontal)'],
  },
  {
    icon: '🔧',
    name: 'Machines à palettes',
    description: 'Équipements de fabrication et de découpe de palettes en bois pour les professionnels de la logistique.',
    models: ['R-1200 Palettenschneider', '4-Kopf-Horizontalbandscheige C-1200 C4'],
  },
  {
    icon: '🏭',
    name: 'Équipements de scierie complets',
    description: 'Lignes complètes de scierie pour professionnels : débit, délignage, tronçonnage.',
    models: ['Lignes complètes sur mesure', 'Équipements semi-industriels'],
  },
  {
    icon: '📦',
    name: 'Accessoires & pièces',
    description: 'Pièces détachées, lames, guides et consommables pour vos équipements Boldrew.',
    models: ['Lames de scierie', 'Pièces de rechange', 'Maintenance & SAV'],
  },
];

const avantages = [
  { icon: <ShieldCheck size={22} />, title: 'Revendeur agréé', text: 'TBS est revendeur officiel agréé Boldrew pour votre région.' },
  { icon: <Award size={22} />, title: 'Matériel de qualité', text: 'Boldrew est reconnu pour la robustesse et la fiabilité de ses machines.' },
  { icon: <Wrench size={22} />, title: 'SAV & assistance', text: 'Accompagnement technique, mise en route et formation sur site.' },
  { icon: <Package size={22} />, title: 'Stock disponible', text: 'Large stock de machines et pièces détachées disponibles rapidement.' },
];

export default function Boldrew() {
  return (
    <section id="boldrew" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-amber-100 text-amber-800 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
            Partenaire officiel
          </span>
          <h2 className="section-title">
            Revendeur agréé <span className="text-amber-600">Boldrew</span>
          </h2>
          <p className="section-subtitle">
            TBS est votre interlocuteur local pour l'acquisition de matériel de scierie et d'équipements pour la fabrication de palettes de la marque <strong>Boldrew</strong>.
          </p>
        </div>

        {/* Boldrew banner */}
        <div className="relative rounded-3xl overflow-hidden mb-16 shadow-2xl">
          <div
            className="h-64 md:h-80"
            style={{
              backgroundImage: 'url(/images/scierie-boldrew.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-900/70 to-transparent flex items-center">
            <div className="p-10 md:p-16 max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-amber-500 text-white px-4 py-1 rounded-full font-bold text-sm">BOLDREW</div>
                <span className="text-white/70 text-sm">Matériel professionnel</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Scieries, déligneuses & équipements palette
              </h3>
              <p className="text-white/80 mb-6 text-sm leading-relaxed">
                Machines de haute précision, robustes et performantes pour tous vos projets de sciage et de fabrication de palettes en bois.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold py-2.5 px-6 rounded-lg transition-all duration-200 text-sm"
              >
                <ExternalLink size={16} /> Demander une démonstration
              </a>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-amber-300 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4">{product.icon}</div>
              <h4 className="font-bold text-gray-800 mb-2 text-lg group-hover:text-green-700 transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {product.name}
              </h4>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">{product.description}</p>
              <ul className="space-y-1">
                {product.models.map((m) => (
                  <li key={m} className="text-xs text-amber-700 bg-amber-50 rounded px-2 py-1 border border-amber-100">
                    → {m}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Avantages */}
        <div className="bg-gradient-to-br from-green-800 to-green-950 rounded-3xl p-8 md:p-12">
          <h3 className="text-white font-bold text-2xl text-center mb-10" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Pourquoi choisir TBS comme revendeur Boldrew ?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {avantages.map((av) => (
              <div key={av.title} className="flex flex-col items-center text-center gap-3 p-4">
                <div className="w-12 h-12 bg-amber-500/20 border border-amber-400/40 rounded-full flex items-center justify-center text-amber-400">
                  {av.icon}
                </div>
                <h4 className="text-white font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>{av.title}</h4>
                <p className="text-white/70 text-sm">{av.text}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="#contact" className="btn-secondary">
              Nous contacter pour un devis Boldrew
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
