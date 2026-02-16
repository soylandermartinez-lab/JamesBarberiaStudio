
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <span className="text-2xl font-black uppercase tracking-tighter">
            JAMES<span className="text-orange-500">BARBER</span>
          </span>
          <p className="text-xs text-neutral-500 mt-2">© 2024 {BUSINESS_INFO.name}. Todos los derechos reservados.</p>
        </div>

        <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-neutral-400">
          <a href="#" className="hover:text-orange-500 transition-colors">Política de Privacidad</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Términos de Servicio</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
