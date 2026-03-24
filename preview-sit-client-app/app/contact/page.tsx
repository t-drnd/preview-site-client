"use client";

import { restaurantData as data } from "@/data/restaurant";

const CONTACT_FORM_ENDPOINT = ""; // e.g., https://formspree.io/f/xxxxxx

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero Section avec image de fond */}
      <section
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/image-page-contact.jpg')",
        }}
      >
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Contenu */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Informations de contact */}
              <div className="text-white">
                <h1 className="text-5xl md:text-6xl font-serif font-bold mb-8">
                  Contactez-nous
                </h1>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-amber-400">
                      Adresse
                    </h3>
                    <p className="text-lg">{data.address}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-amber-400">
                      Téléphone
                    </h3>
                    <a
                      className="text-lg hover:text-amber-400 transition-colors"
                      href={`tel:${data.phone}`}
                    >
                      {data.phone}
                    </a>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-amber-400">
                      Email
                    </h3>
                    <a
                      className="text-lg hover:text-amber-400 transition-colors"
                      href={`mailto:${data.email}`}
                    >
                      {data.email}
                    </a>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-amber-400">
                      Horaires
                    </h3>
                    <div className="space-y-1">
                      {data.hours.map((h: any, i: number) => (
                        <p key={i} className="text-lg">
                          {h.day} : {h.open} - {h.close}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Formulaire de contact */}
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                  Envoyez-nous un message
                </h2>
                <form
                  className="space-y-4"
                  method="post"
                  action={CONTACT_FORM_ENDPOINT || undefined}
                  onSubmit={(e) => {
                    if (!CONTACT_FORM_ENDPOINT) {
                      e.preventDefault();
                      alert(
                        "Configurez CONTACT_FORM_ENDPOINT (Formspree/Getform) ou utilisez mailto:"
                      );
                    }
                  }}
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Votre nom
                    </label>
                    <input
                      id="name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      name="name"
                      placeholder="Jean Dupont"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Votre email
                    </label>
                    <input
                      id="email"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      type="email"
                      name="email"
                      placeholder="jean.dupont@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Votre message
                    </label>
                    <textarea
                      id="message"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 min-h-[140px] focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      name="message"
                      placeholder="Votre message..."
                      required
                    />
                  </div>
                  <button className="w-full px-6 py-3 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-all shadow-md hover:shadow-lg">
                    Envoyer
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
