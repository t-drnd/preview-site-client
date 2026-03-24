import Hero from "@/components/Hero";
import { restaurantData as data } from "@/data/restaurant";

export default function Page() {
  return (
    <>
      <Hero />

      {/* Section À Propos */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-serif font-bold text-gray-900">
                {data.sections.about.title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {data.sections.about.text}
              </p>
              <a
                href="/menu"
                className="inline-block px-6 py-3 bg-amber-600 text-white font-medium rounded-full hover:bg-amber-700 transition-all"
              >
                Découvrir notre carte
              </a>
            </div>
            <div className="aspect-square overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070"
                alt="Restaurant interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section Aperçu Menu */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Nos Spécialités
            </h2>
            <p className="text-gray-600 text-lg">
              Une sélection de nos plats signatures
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.menu.slice(0, 4).map((category: any, idx: number) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-4 border-b-2 border-amber-600 pb-2">
                  {category.category}
                </h3>
                <div className="space-y-3">
                  {category.items.slice(0, 2).map((item: any, i: number) => (
                    <div key={i}>
                      <div className="flex justify-between items-start">
                        <p className="font-medium text-gray-800">{item.name}</p>
                        {item.price !== undefined && (
                          <span className="text-amber-600 font-semibold ml-2">
                            {item.price.toFixed(2)}€
                          </span>
                        )}
                      </div>
                      {item.desc && (
                        <p className="text-sm text-gray-500 mt-1">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/menu"
              className="inline-block px-8 py-3 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-all"
            >
              Voir le menu complet
            </a>
          </div>
        </div>
      </section>

      {/* Section Horaires */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-6">
                Nos Horaires
              </h2>
              <div className="space-y-3">
                {data.hours.map((h: any, i: number) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-2 border-b border-gray-700"
                  >
                    <span className="text-gray-300">{h.day}</span>
                    <span className="font-medium">
                      {h.open} – {h.close}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-serif font-bold mb-6">
                Nous Contacter
              </h2>
              <div className="space-y-4 text-gray-300">
                <p className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-amber-600 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{data.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <a
                    href={`tel:${data.phone}`}
                    className="hover:text-amber-600 transition-colors"
                  >
                    {data.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <a
                    href={`mailto:${data.email}`}
                    className="hover:text-amber-600 transition-colors"
                  >
                    {data.email}
                  </a>
                </p>
              </div>
              <div className="mt-8">
                <a
                  href="/reservation"
                  className="inline-block px-8 py-3 bg-amber-600 text-white font-medium rounded-full hover:bg-amber-700 transition-all"
                >
                  Réserver une table
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
