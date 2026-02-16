
import React, { useState, useMemo } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../constants';

const Booking: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].id);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1);
  const [isBooking, setIsBooking] = useState(false);

  // Generate slots from 9am to 5pm in 30min intervals
  const slots = useMemo(() => {
    const list = [];
    let currentHour = BUSINESS_INFO.openTime;
    let currentMin = 0;

    while (currentHour < BUSINESS_INFO.closeTime) {
      const timeStr = `${currentHour.toString().padStart(2, '0')}:${currentMin.toString().padStart(2, '0')}`;
      // Randomly mark some as unavailable for demo
      const isPast = new Date(`${selectedDate}T${timeStr}`) < new Date();
      const randomOccupied = Math.random() < 0.2;
      
      list.push({
        time: timeStr,
        available: !isPast && !randomOccupied
      });

      currentMin += 30;
      if (currentMin === 60) {
        currentMin = 0;
        currentHour += 1;
      }
    }
    return list;
  }, [selectedDate]);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) return;
    
    setIsBooking(true);
    // Simulate API call
    setTimeout(() => {
      setIsBooking(false);
      setStep(3);
    }, 1500);
  };

  const selectedServiceName = SERVICES.find(s => s.id === selectedService)?.name;

  return (
    <section id="reservar" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12">
            
            {/* Left Sidebar - Status */}
            <div className="md:col-span-4 bg-orange-500 p-8 text-black">
              <h2 className="text-3xl font-black uppercase mb-6 leading-none">Reserva Tu<br/>Cita</h2>
              <div className="space-y-6">
                <div className={`flex items-center gap-3 ${step >= 1 ? 'opacity-100' : 'opacity-40'}`}>
                  <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-bold">1</div>
                  <span className="font-bold uppercase tracking-tight text-sm">Servicio y Fecha</span>
                </div>
                <div className={`flex items-center gap-3 ${step >= 2 ? 'opacity-100' : 'opacity-40'}`}>
                  <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-bold">2</div>
                  <span className="font-bold uppercase tracking-tight text-sm">Hora y Datos</span>
                </div>
                <div className={`flex items-center gap-3 ${step >= 3 ? 'opacity-100' : 'opacity-40'}`}>
                  <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-bold">3</div>
                  <span className="font-bold uppercase tracking-tight text-sm">Confirmación</span>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-black/20">
                <p className="text-xs font-bold uppercase tracking-widest mb-2 opacity-60">Dirección</p>
                <p className="font-bold text-sm leading-tight">{BUSINESS_INFO.address}</p>
                <div className="mt-4 flex items-center gap-2">
                  <Clock size={16} />
                  <span className="font-bold text-sm">9:00 - 17:00</span>
                </div>
              </div>
            </div>

            {/* Right Panel - Interactive */}
            <div className="md:col-span-8 p-8 md:p-12 min-h-[500px] flex flex-col justify-center">
              {step === 1 && (
                <div className="animate-in fade-in duration-500">
                  <div className="mb-8">
                    <label className="block text-xs font-bold uppercase tracking-widest text-orange-500 mb-3">¿Qué corte prefieres?</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SERVICES.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setSelectedService(s.id)}
                          className={`p-4 text-left border rounded-lg transition-all ${
                            selectedService === s.id 
                            ? 'border-orange-500 bg-orange-500/10 text-white' 
                            : 'border-white/10 hover:border-white/30 text-white/60'
                          }`}
                        >
                          <p className="font-bold text-sm uppercase">{s.name}</p>
                          <p className="text-xs opacity-60">{s.price}€ • {s.duration} min</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <label className="block text-xs font-bold uppercase tracking-widest text-orange-500 mb-3">Elige un día</label>
                    <input 
                      type="date" 
                      min={new Date().toISOString().split('T')[0]}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500"
                    />
                  </div>

                  <button 
                    onClick={() => setStep(2)}
                    className="w-full bg-white text-black font-black uppercase tracking-[0.2em] py-4 hover:bg-orange-500 transition-colors"
                  >
                    Continuar al horario
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-xs font-bold uppercase tracking-widest text-orange-500">Horas Disponibles</label>
                      <button onClick={() => setStep(1)} className="text-xs underline text-neutral-500">Cambiar fecha</button>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {slots.map((slot) => (
                        <button
                          key={slot.time}
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`py-3 rounded text-sm font-bold transition-all ${
                            !slot.available 
                            ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed line-through' 
                            : selectedTime === slot.time
                              ? 'bg-orange-500 text-black'
                              : 'bg-neutral-700 text-white hover:bg-neutral-600'
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleBooking} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input 
                          required
                          placeholder="Tu Nombre"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500"
                        />
                      </div>
                      <div>
                        <input 
                          required
                          type="tel"
                          placeholder="Teléfono"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-neutral-800 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500"
                        />
                      </div>
                    </div>

                    <button 
                      disabled={!selectedTime || isBooking}
                      type="submit"
                      className="w-full bg-orange-500 text-black font-black uppercase tracking-[0.2em] py-4 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-orange-600 transition-colors"
                    >
                      {isBooking ? 'Reservando...' : 'Confirmar Cita'}
                    </button>
                  </form>
                </div>
              )}

              {step === 3 && (
                <div className="text-center animate-in zoom-in duration-500">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-500/20 text-orange-500 rounded-full mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-3xl font-black uppercase mb-4 tracking-tight text-white">¡Reserva Confirmada!</h3>
                  <p className="text-neutral-400 mb-8 max-w-sm mx-auto">
                    Perfecto, <strong>{clientName}</strong>. Te esperamos el día <strong>{selectedDate}</strong> a las <strong>{selectedTime}</strong> para tu <strong>{selectedServiceName}</strong>.
                  </p>
                  <div className="bg-neutral-800 p-6 rounded-xl text-left mb-8 max-w-sm mx-auto border border-white/5">
                    <p className="text-[10px] font-bold text-orange-500 uppercase mb-2 tracking-widest">Resumen</p>
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-sm opacity-60">Lugar</span>
                      <span className="text-sm font-bold">James Barber Studio</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm opacity-60">Servicio</span>
                      <span className="text-sm font-bold">{selectedServiceName}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setStep(1);
                      setSelectedTime('');
                      setClientName('');
                      setPhone('');
                    }}
                    className="text-orange-500 font-bold uppercase tracking-widest text-sm hover:underline"
                  >
                    Hacer otra reserva
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
