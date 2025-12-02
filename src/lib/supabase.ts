import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface RoomType {
  id: string;
  name: string;
  description: string;
  price_per_night: number;
  max_guests: number;
  amenities: string[];
  image_url: string;
  created_at: string;
}

export interface Room {
  id: string;
  room_number: string;
  room_type_id: string;
  floor: number;
  status: 'available' | 'maintenance' | 'occupied';
  created_at: string;
}

export interface Reservation {
  id: string;
  room_id: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  check_in_date: string;
  check_out_date: string;
  number_of_guests: number;
  total_price: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  special_requests: string;
  created_at: string;
  updated_at: string;
}

export interface RoomWithType extends Room {
  room_types: RoomType;
}

export interface ReservationWithRoom extends Reservation {
  rooms: RoomWithType;
}
