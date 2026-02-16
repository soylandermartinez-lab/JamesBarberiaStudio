
import React from 'react';
import { SERVICES } from '../constants';
import { Scissors } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-24 bg-neutral-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-orange-500 font-bold uppercase tracking-[0.3em] mb-4 block">Nuestros Servicios</span>
            <h2 className="text-4xl md:text-6xl font-black">EXPERIENCIA <br/><span className="text-neutral-500 uppercase">Premium</span></h2>
          </div>
          <p className="max-w-md text-neutral-400">
            Cada servicio incluye asesoramiento personalizado para encontrar el estilo que mejor se adapte a tu fisonomía y personalidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group border-b border-white/10 pb-8 flex justify-between items-start hover:border-orange-500 transition-colors cursor-default"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold uppercase group-hover:text-orange-500 transition-colors">{service.name}</h3>
                  <span className="text-xs bg-neutral-800 px-2 py-1 rounded text-neutral-400">{service.duration} MIN</span>
                </div>
                <p className="text-neutral-400 line-clamp-2 pr-4">{service.description}</p>
              </div>
              <div className="text-3xl font-black text-white group-hover:scale-110 transition-transform">
                {service.price}€
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
