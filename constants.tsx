
import { Scissors, Clock, MapPin, Phone, Star } from 'lucide-react';
import React from 'react';
import { Service } from './types';

export const BUSINESS_INFO = {
  name: "JAMES BARBER STUDIO",
  tagline: "DONDE EL ESTILO SE ENCUENTRA CON LA PERFECCIÓN",
  rating: 5.0,
  reviews: 3,
  address: "Lapurdi Etxetaldea, 48980 Santurtzi, Bizkaia",
  phone: "643 82 16 63",
  schedule: "9:00 AM - 5:00 PM",
  slotDuration: 30, // minutes
  openTime: 9,
  closeTime: 17,
};

export const SERVICES: Service[] = [
  {
    id: 'classic-cut',
    name: 'Corte Clásico',
    price: 15,
    duration: 30,
    description: 'Corte tradicional a tijera o máquina con acabado profesional.'
  },
  {
    id: 'fade',
    name: 'Degradado / Fade',
    price: 18,
    duration: 30,
    description: 'Degradado técnico impecable con terminación a navaja.'
  },
  {
    id: 'beard-trim',
    name: 'Arreglo de Barba',
    price: 10,
    duration: 30,
    description: 'Perfilado y rebajado de barba con ritual de toalla caliente.'
  },
  {
    id: 'full-service',
    name: 'Corte + Barba',
    price: 25,
    duration: 60,
    description: 'El pack completo para renovar tu imagen al 100%.'
  }
];

export const NAV_LINKS = [
  { name: 'Inicio', href: '#' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Reservar', href: '#reservar' },
  { name: 'Ubicación', href: '#contacto' },
];
