
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-black">
      <Header />
      <main>
        <Hero />
        
        {/* Statistics Bar */}
        <div className="bg-orange-500 py-10 overflow-hidden whitespace-nowrap border-y border-black">
          <div className="flex animate-marquee gap-20">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-8">
                <span className="text-black text-4xl font-black uppercase italic tracking-tighter">James Barber Studio</span>
                <span className="text-black/30 text-4xl font-black">•</span>
                <span className="text-black text-4xl font-black uppercase italic tracking-tighter">Santurtzi Premium</span>
                <span className="text-black/30 text-4xl font-black">•</span>
              </div>
            ))}
          </div>
        </div>

        <Services />
        <Booking />
        
        {/* Quality Section */}
        <section className="py-24 container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="border border-white/10 p-10 flex flex-col items-center text-center">
              <img src="https://picsum.photos/seed/barber1/200/200" alt="Icon" className="w-24 h-24 object-cover grayscale mb-6 rounded-full" />
              <h3 className="text-xl font-bold uppercase mb-4">Precisión Extrema</h3>
              <p className="text-neutral-400 text-sm">Utilizamos las mejores herramientas del mercado para garantizar un acabado perfecto.</p>
            </div>
            <div className="border border-orange-500 p-10 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-orange-500 text-black text-[10px] font-black px-2 py-1 uppercase">Best</div>
              <img src="https://picsum.photos/seed/barber2/200/200" alt="Icon" className="w-24 h-24 object-cover grayscale mb-6 rounded-full" />
              <h3 className="text-xl font-bold uppercase mb-4">Experiencia Real</h3>
              <p className="text-neutral-400 text-sm">Más de 10 años perfeccionando el arte de la barbería clásica y moderna.</p>
            </div>
            <div className="border border-white/10 p-10 flex flex-col items-center text-center">
              <img src="https://picsum.photos/seed/barber3/200/200" alt="Icon" className="w-24 h-24 object-cover grayscale mb-6 rounded-full" />
              <h3 className="text-xl font-bold uppercase mb-4">Ambiente Único</h3>
              <p className="text-neutral-400 text-sm">Un espacio diseñado para tu comodidad mientras transformamos tu imagen.</p>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default App;
