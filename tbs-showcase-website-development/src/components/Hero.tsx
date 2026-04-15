import { Phone, ArrowDown, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(/images/hero-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-950/85 via-green-900/70 to-amber-900/60" />

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-10 w-64 h-64 rounded-full border border-amber-400/20 hidden lg:block" />
      <div className="absolute top-1/3 right-20 w-40 h-40 rounded-full border border-amber-400/10 hidden lg:block" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full border border-green-400/20 hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-40 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 text-amber-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
          Revendeur agréé Boldrew
        </div>

        {/* Main title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          <span className="block">TERRE &</span>
          <span className="block text-amber-400">BOIS</span>
          <span className="block text-3xl md:text-4xl lg:text-5xl font-bold text-white/90">SOLUTIONS</span>
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Expert en <strong className="text-amber-400">terrassement</strong>, <strong className="text-amber-400">aménagement extérieur</strong>,{' '}
          <strong className="text-amber-400">travaux forestiers</strong> et <strong className="text-amber-400">bois de chauffage</strong>.
          Votre partenaire de confiance pour tous vos projets terrain & bois.
        </p>

        {/* Services pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['Terrassement', 'Aménagement extérieur', 'Travaux forestiers', 'Bois de chauffage', 'Broyage', 'Équipements Boldrew'].map((s) => (
            <span key={s} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm px-4 py-1.5 rounded-full font-medium">
              {s}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#contact" className="btn-secondary text-base shadow-xl">
            <Phone size={18} /> Demander un devis gratuit
          </a>
          <a href="#services" className="btn-outline text-base">
            Nos services <ChevronRight size={18} />
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: '10+', label: 'Années d\'expérience' },
            { value: '500+', label: 'Chantiers réalisés' },
            { value: '6', label: 'Domaines d\'expertise' },
            { value: '100%', label: 'Satisfaction client' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-amber-400">{stat.value}</div>
              <div className="text-white/70 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-amber-400 transition-colors animate-bounce"
      >
        <ArrowDown size={28} />
      </a>
    </section>
  );
}
