"use client";

import { restaurantData as data } from "@/data/restaurant";
import { useState } from "react";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Regroupement des catégories pour la navigation
  const navCategories = [
    { name: "Entrées", id: "Entrées" },
    { name: "Planches", id: "Les Planches" },
    { name: "Plats", id: "Salades" }, // Regroupe Salades, Bagels, Plats, Burgers, Plats Enfants, Brunch
    { name: "Fromages", id: "Fromages" },
    {
      name: "Desserts",
      id: "Gourmandises (Tous nos desserts sont faits maison)",
    }, // Regroupe Gourmandises, Glaces, Cafés
    { name: "Boissons", id: "Apéritifs" }, // Regroupe Apéritifs, Champagnes, Vins, Eaux
  ];

  const scrollToCategory = (categoryId: string) => {
    const element = document.getElementById(categoryId);
    if (element) {
      const offset = 160; // Header (80px) + Navbar (80px)
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setActiveCategory(categoryId);
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-gradient-to-br from-amber-50 to-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-4">
            Notre Carte
          </h1>
          <p className="text-xl text-gray-600">{data.hero.sub}</p>
        </div>
      </section>

      {/* Navigation Menu - Fixed */}
      <nav className="fixed top-20 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 py-3 overflow-x-auto">
            {navCategories.map((category, idx) => (
              <button
                key={idx}
                onClick={() => scrollToCategory(category.id)}
                className={`px-6 py-2.5 text-sm font-medium rounded-full transition-all whitespace-nowrap ${
                  activeCategory === category.id
                    ? "bg-amber-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-amber-100 hover:text-amber-700"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Menu complet */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="space-y-16">
            {data.menu.map((category: any, idx: number) => {
              // Définir si la catégorie fait partie du groupe "Plats"
              const isPlatsGroup = [
                "Plats",
                "Burgers Maison (Pain Artisanal)",
                "Plats Enfants",
                "Le Brunch du Dimanche",
              ].includes(category.category);

              // Définir si la catégorie fait partie du groupe "Vins"
              const isVinsGroup = [
                "Vins - Rouges",
                "Vins - Blancs",
                "Vins - Rosés",
                "Cuvée du Patron",
              ].includes(category.category);

              return (
                <div
                  key={idx}
                  id={category.category}
                  className="animate-fade-in scroll-mt-40"
                >
                  <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 text-center border-b-2 border-amber-600 pb-4">
                    {category.category}
                  </h2>
                  <div className="grid md:grid-cols-2 gap-8">
                    {category.items.map((item: any, i: number) => (
                      <div
                        key={i}
                        className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 flex-1">
                            {item.name}
                          </h3>
                          {item.price !== undefined && (
                            <span className="text-xl font-bold text-amber-600 ml-4">
                              {item.price.toFixed(2)}€
                            </span>
                          )}
                        </div>
                        {item.desc && (
                          <p className="text-gray-600">{item.desc}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold mb-6">
            Prêt à déguster ?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Réservez votre table dès maintenant et venez découvrir nos créations
            culinaires
          </p>
          <a
            href="/reservation"
            className="inline-block px-8 py-4 bg-amber-600 text-white font-semibold rounded-full hover:bg-amber-700 transition-all hover:shadow-2xl"
          >
            Réserver une table
          </a>
        </div>
      </section>
    </div>
  );
}
