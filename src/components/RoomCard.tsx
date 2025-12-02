import { Users } from 'lucide-react';

// Import des images locales
import chambre1 from "../images/chambre.jpg";
import chambre2 from "../images/chambre.jpg";
import chambre3 from "../images/chambre.jpg";

import { RoomType } from '../lib/supabase';

interface RoomCardProps {
  roomType: RoomType;
  onBook: (roomType: RoomType) => void;
}

// Fonction pour associer une image selon le nom de la chambre
function getLocalImage(name: string) {
  if (name.toLowerCase().includes("standard")) return chambre1;
  if (name.toLowerCase().includes("deluxe")) return chambre2;
  if (name.toLowerCase().includes("suite")) return chambre3;
  return chambre1; // fallback si aucun match
}

export function RoomCard({ roomType, onBook }: RoomCardProps) {
  const localImage = getLocalImage(roomType.name);

  return (
    <div className="overflow-hidden transition-shadow duration-300 bg-white shadow-md rounded-xl hover:shadow-xl">
      <div className="relative h-64 overflow-hidden">
        <img
          src={localImage}
          alt={roomType.name}
          className="object-cover w-full h-full transition-transform duration-300 hover:scale-110"
        />

        <div className="absolute px-4 py-2 font-semibold text-white bg-blue-600 rounded-full top-4 right-4">
          {roomType.price_per_night}$ / nuit
        </div>
      </div>

      <div className="p-6">
        <h3 className="mb-2 text-2xl font-bold text-gray-900">{roomType.name}</h3>
        <p className="mb-4 text-gray-600 line-clamp-2">{roomType.description}</p>

        <div className="flex items-center mb-4 text-gray-700">
          <Users className="w-5 h-5 mr-2" />
          <span>Jusqu'à {roomType.max_guests} personnes</span>
        </div>

        <div className="mb-6">
          <h4 className="mb-2 text-sm font-semibold text-gray-900">Équipements :</h4>
          <div className="flex flex-wrap gap-2">
            {roomType.amenities.slice(0, 4).map((amenity, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 text-xs font-medium text-blue-700 rounded-full bg-blue-50"
              >
                {amenity}
              </span>
            ))}
            {roomType.amenities.length > 4 && (
              <span className="inline-flex items-center px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded-full">
                +{roomType.amenities.length - 4} plus
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => onBook(roomType)}
          className="w-full px-6 py-3 font-semibold text-white transition-colors duration-200 bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Réserver maintenant
        </button>
      </div>
    </div>
  );
}
