import React from "react";
import { restaurantData as data } from "@/data/restaurant";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="/" className="group">
            <h1 className="text-xl font-serif font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
              {data.name}
            </h1>
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors uppercase tracking-wider"
            >
              Accueil
            </a>
            <a
              href="/menu"
              className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors uppercase tracking-wider"
            >
              Menu
            </a>
            <a
              href="/reservation"
              className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors uppercase tracking-wider"
            >
              Réservation
            </a>
            <a
              href="/contact"
              className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors uppercase tracking-wider"
            >
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <a
            href={`tel:${data.phone}`}
            className="px-6 py-2.5 bg-amber-600 text-white font-medium rounded-full hover:bg-amber-700 transition-all hover:shadow-lg"
          >
            Appeler
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
