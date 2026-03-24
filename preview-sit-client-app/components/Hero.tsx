import { restaurantData as data } from "@/data/restaurant";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Image de fond - vous pourrez remplacer l'URL par votre image */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/40 via-slate-900/60 to-slate-900/80 z-10" />
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/bar-la-piscine-devanture.png')",
        }}
      />

      {/* Contenu */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-2xl animate-fade-in">
          {data.name}
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 font-light tracking-wide">
          {data.hero.headline}
        </p>
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          {data.hero.sub}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="/reservation"
            className="px-8 py-4 bg-amber-600 text-white font-semibold rounded-full hover:bg-amber-700 transition-all hover:shadow-2xl hover:scale-105 transform"
          >
            {data.hero.cta}
          </a>
          <a
            href="/menu"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border-2 border-white/30 hover:bg-white/20 transition-all"
          >
            Découvrir le menu
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <svg
          className="w-6 h-6 text-white/70"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}
