/*
  # Hotel Reservation System Database Schema

  ## Overview
  Complete database schema for a professional hotel reservation system with rooms and bookings management.

  ## New Tables

  ### 1. `room_types`
    - `id` (uuid, primary key) - Unique identifier for room type
    - `name` (text) - Type name (Suite, Deluxe, Standard, etc.)
    - `description` (text) - Detailed description of room type
    - `price_per_night` (numeric) - Base price per night
    - `max_guests` (integer) - Maximum number of guests
    - `amenities` (text array) - List of amenities
    - `image_url` (text) - Room image URL
    - `created_at` (timestamptz) - Creation timestamp

  ### 2. `rooms`
    - `id` (uuid, primary key) - Unique identifier for room
    - `room_number` (text, unique) - Room number (e.g., "101", "202")
    - `room_type_id` (uuid, foreign key) - Reference to room_types
    - `floor` (integer) - Floor number
    - `status` (text) - Room status (available, maintenance, occupied)
    - `created_at` (timestamptz) - Creation timestamp

  ### 3. `reservations`
    - `id` (uuid, primary key) - Unique identifier for reservation
    - `room_id` (uuid, foreign key) - Reference to rooms
    - `guest_name` (text) - Guest full name
    - `guest_email` (text) - Guest email
    - `guest_phone` (text) - Guest phone number
    - `check_in_date` (date) - Check-in date
    - `check_out_date` (date) - Check-out date
    - `number_of_guests` (integer) - Number of guests
    - `total_price` (numeric) - Total reservation price
    - `status` (text) - Reservation status (pending, confirmed, cancelled, completed)
    - `special_requests` (text) - Special requests from guest
    - `created_at` (timestamptz) - Creation timestamp
    - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for room_types and rooms (for browsing)
  - Public insert access for reservations (for booking)
  - Authenticated admin users can manage all data

  ## Important Notes
  1. Room types define the categories of rooms available
  2. Rooms are individual units that belong to a room type
  3. Reservations link guests to specific rooms for specific dates
  4. All prices are stored as numeric for precise calculations
  5. Status fields use text for flexibility in future updates
*/

-- Create room_types table
CREATE TABLE IF NOT EXISTS room_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price_per_night numeric NOT NULL CHECK (price_per_night >= 0),
  max_guests integer NOT NULL DEFAULT 2 CHECK (max_guests > 0),
  amenities text[] DEFAULT '{}',
  image_url text,
  created_at timestamptz DEFAULT now()
);

-- Create rooms table
CREATE TABLE IF NOT EXISTS rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_number text UNIQUE NOT NULL,
  room_type_id uuid NOT NULL REFERENCES room_types(id) ON DELETE CASCADE,
  floor integer NOT NULL CHECK (floor > 0),
  status text NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'maintenance', 'occupied')),
  created_at timestamptz DEFAULT now()
);

-- Create reservations table
CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  guest_name text NOT NULL,
  guest_email text NOT NULL,
  guest_phone text NOT NULL,
  check_in_date date NOT NULL,
  check_out_date date NOT NULL,
  number_of_guests integer NOT NULL CHECK (number_of_guests > 0),
  total_price numeric NOT NULL CHECK (total_price >= 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  special_requests text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CHECK (check_out_date > check_in_date)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_rooms_room_type ON rooms(room_type_id);
CREATE INDEX IF NOT EXISTS idx_rooms_status ON rooms(status);
CREATE INDEX IF NOT EXISTS idx_reservations_room ON reservations(room_id);
CREATE INDEX IF NOT EXISTS idx_reservations_dates ON reservations(check_in_date, check_out_date);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations(status);
CREATE INDEX IF NOT EXISTS idx_reservations_email ON reservations(guest_email);

-- Enable Row Level Security
ALTER TABLE room_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for room_types (public read)
CREATE POLICY "Anyone can view room types"
  ON room_types FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert room types"
  ON room_types FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update room types"
  ON room_types FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete room types"
  ON room_types FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for rooms (public read)
CREATE POLICY "Anyone can view rooms"
  ON rooms FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert rooms"
  ON rooms FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update rooms"
  ON rooms FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete rooms"
  ON rooms FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for reservations
CREATE POLICY "Anyone can view reservations"
  ON reservations FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create reservations"
  ON reservations FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update reservations"
  ON reservations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete reservations"
  ON reservations FOR DELETE
  TO authenticated
  USING (true);

-- Insert sample room types
INSERT INTO room_types (name, description, price_per_night, max_guests, amenities, image_url)
VALUES 
  (
    'Suite Présidentielle',
    'Notre suite la plus luxueuse avec vue panoramique, salon séparé, jacuzzi et service de conciergerie dédié.',
    450,
    4,
    ARRAY['Wi-Fi Gratuit', 'TV 4K', 'Jacuzzi', 'Minibar', 'Balcon', 'Service en Chambre', 'Vue Panoramique', 'Salon Séparé'],
    'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ),
  (
    'Chambre Deluxe',
    'Chambre spacieuse et élégante avec vue sur la ville, lit king-size et salle de bain moderne.',
    220,
    3,
    ARRAY['Wi-Fi Gratuit', 'TV HD', 'Minibar', 'Balcon', 'Service en Chambre', 'Coffre-fort'],
    'https://images.pexels.com/photos/271643/pexels-photo-271643.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ),
  (
    'Chambre Standard',
    'Chambre confortable et moderne avec toutes les commodités essentielles pour un séjour agréable.',
    150,
    2,
    ARRAY['Wi-Fi Gratuit', 'TV HD', 'Bureau', 'Coffre-fort', 'Climatisation'],
    'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ),
  (
    'Chambre Économique',
    'Option parfaite pour les voyageurs à budget limité, propre et fonctionnelle.',
    90,
    2,
    ARRAY['Wi-Fi Gratuit', 'TV', 'Bureau', 'Climatisation'],
    'https://images.pexels.com/photos/6527036/pexels-photo-6527036.jpeg?auto=compress&cs=tinysrgb&w=1200'
  )
ON CONFLICT DO NOTHING;

-- Insert sample rooms
DO $$
DECLARE
  suite_id uuid;
  deluxe_id uuid;
  standard_id uuid;
  economic_id uuid;
BEGIN
  SELECT id INTO suite_id FROM room_types WHERE name = 'Suite Présidentielle' LIMIT 1;
  SELECT id INTO deluxe_id FROM room_types WHERE name = 'Chambre Deluxe' LIMIT 1;
  SELECT id INTO standard_id FROM room_types WHERE name = 'Chambre Standard' LIMIT 1;
  SELECT id INTO economic_id FROM room_types WHERE name = 'Chambre Économique' LIMIT 1;

  INSERT INTO rooms (room_number, room_type_id, floor, status)
  VALUES 
    ('501', suite_id, 5, 'available'),
    ('502', suite_id, 5, 'available'),
    ('401', deluxe_id, 4, 'available'),
    ('402', deluxe_id, 4, 'available'),
    ('403', deluxe_id, 4, 'available'),
    ('404', deluxe_id, 4, 'available'),
    ('301', standard_id, 3, 'available'),
    ('302', standard_id, 3, 'available'),
    ('303', standard_id, 3, 'available'),
    ('304', standard_id, 3, 'available'),
    ('305', standard_id, 3, 'available'),
    ('306', standard_id, 3, 'available'),
    ('201', economic_id, 2, 'available'),
    ('202', economic_id, 2, 'available'),
    ('203', economic_id, 2, 'available'),
    ('204', economic_id, 2, 'available')
  ON CONFLICT DO NOTHING;
END $$;