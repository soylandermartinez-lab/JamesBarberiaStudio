
export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // in minutes
  description: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  phone: string;
  date: string; // ISO string
  time: string; // HH:mm
  serviceId: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}
