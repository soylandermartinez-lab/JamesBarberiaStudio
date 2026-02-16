
import React from 'react';
import { Star, MapPin, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2000" 
          alt="Barber Shop Interior" 
          className="w-full h-full object-cover grayscale opacity-50"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6 animate-bounce">
            <div className="flex text-orange-500">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={16} />)}
            </div>
            <span className="text-sm font-bold tracking-widest uppercase opacity-80">
              {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviews} Reseñas en Google)
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none">
            {BUSINESS_INFO.name.split(' ')[0]} <br />
            <span className="text-orange-500">BARBER</span> STUDIO
          </h1>

          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-xl border-l-4 border-orange-500 pl-6">
            {BUSINESS_INFO.tagline}. Calidad insuperable en el corazón de Santurtzi.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#reservar" 
              className="bg-orange-500 hover:bg-orange-600 text-black font-black uppercase tracking-widest px-8 py-5 flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              Reservar Ahora <ChevronRight />
            </a>
            <a 
              href="#contacto" 
              className="border-2 border-white/20 hover:border-orange-500 px-8 py-5 flex items-center justify-center gap-2 font-bold uppercase tracking-widest transition-colors"
            >
              Ver Ubicación <MapPin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Vertical Badge */}
      <div className="hidden lg:block absolute right-10 bottom-10 rotate-90 origin-right">
        <span className="text-xs font-bold uppercase tracking-[0.5em] text-white/30 whitespace-nowrap">
          SANTURTZI • BIZKAIA • EST. 2023
        </span>
      </div>
    </section>
  );
};

export default Hero;
