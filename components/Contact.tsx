
import React from 'react';
import { Phone, MapPin, Instagram, Facebook, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-24 bg-neutral-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-orange-500 font-bold uppercase tracking-[0.3em] mb-4 block">Contacto</span>
            <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase">Encuéntranos en <br/>Santurtzi</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-black flex items-center justify-center text-orange-500 group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-1 text-white/50">Dirección</h4>
                  <p className="text-xl font-bold">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-black flex items-center justify-center text-orange-500 group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-1 text-white/50">Teléfono</h4>
                  <p className="text-xl font-bold">{BUSINESS_INFO.phone}</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-black flex items-center justify-center text-orange-500 group-hover:scale-110 transition-transform">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-1 text-white/50">Horario</h4>
                  <p className="text-xl font-bold">Lunes a Viernes: {BUSINESS_INFO.schedule}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all rounded-full">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all rounded-full">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="relative h-[400px] bg-neutral-800 rounded-2xl overflow-hidden border border-white/5">
            {/* Simple Map Placeholder */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000')] bg-cover opacity-30 grayscale" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 bg-orange-500 text-black flex items-center justify-center rounded-full mb-4 shadow-xl">
                <MapPin size={32} />
              </div>
              <h3 className="text-2xl font-black uppercase mb-4">Ubicación Estratégica</h3>
              <p className="text-neutral-400 mb-6">Ubicados en Lapurdi Etxetaldea, facilitamos tu acceso con aparcamiento cercano.</p>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=Lapurdi+Etxetaldea,+48980+Santurtzi,+Bizkaia" 
                target="_blank" 
                className="bg-white text-black font-bold uppercase tracking-widest px-6 py-3 text-sm hover:bg-orange-500 transition-colors"
              >
                Abrir en Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
