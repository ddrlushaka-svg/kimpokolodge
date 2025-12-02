import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RoomCard } from './components/RoomCard';
import { BookingModal } from './components/BookingModal';
import APropos from "./components/contact";
import { Footer } from './components/Footer';
import { supabase, RoomType } from './lib/supabase';

function App() {
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    loadRoomTypes();
  }, []);

  const loadRoomTypes = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('room_types')
        .select('*')
        .order('price_per_night', { ascending: true });

      if (error) throw error;
      setRoomTypes(data || []);
    } catch (error) {
      console.error('Error loading room types:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />

      {showSuccess && (
        <div className="fixed z-50 px-6 py-4 text-white bg-green-500 rounded-lg shadow-lg top-4 right-4 animate-slide-in">
          <p className="font-semibold">✓ Réservation confirmée avec succès!</p>
          <p className="text-sm">Vous recevrez un email de confirmation.</p>
        </div>
      )}

      <section id="rooms" className="py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">Nos Chambres</h2>
            <p className="text-xl text-gray-600">
              Choisissez parmi notre sélection de chambres élégantes et confortables
            </p>
          </div>

          {loading ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 mx-auto border-b-2 border-blue-600 rounded-full animate-spin"></div>
              <p className="mt-4 text-gray-600">Chargement des chambres...</p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {roomTypes.map((roomType) => (
                <RoomCard
                  key={roomType.id}
                  roomType={roomType}
                  onBook={setSelectedRoom}
                />
              ))}
            </div>
          )}
        </div>
      </section>

     <APropos />
      <Footer />

      {selectedRoom && (
        <BookingModal
          roomType={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onSuccess={handleBookingSuccess}
        />
      )}
    </div>
  );
}

export default App;
