import { X, Calendar, Users, Phone, Mail, User, MessageSquare } from 'lucide-react';
import { useState, useEffect } from 'react';
import { RoomType, supabase } from '../lib/supabase';

interface BookingModalProps {
  roomType: RoomType | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function BookingModal({ roomType, onClose, onSuccess }: BookingModalProps) {
  const [formData, setFormData] = useState({
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1,
    specialRequests: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [availableRooms, setAvailableRooms] = useState<any[]>([]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setFormData(prev => ({
      ...prev,
      checkInDate: today,
      checkOutDate: today,
    }));
  }, []);

  useEffect(() => {
    if (roomType && formData.checkInDate && formData.checkOutDate) {
      checkAvailability();
    }
  }, [roomType, formData.checkInDate, formData.checkOutDate]);

  const checkAvailability = async () => {
    if (!roomType) return;

    const { data: rooms, error } = await supabase
      .from('rooms')
      .select('id, room_number')
      .eq('room_type_id', roomType.id)
      .eq('status', 'available');

    if (error) {
      console.error('Error fetching rooms:', error);
      return;
    }

    const { data: reservations, error: resError } = await supabase
      .from('reservations')
      .select('room_id')
      .eq('status', 'confirmed')
      .or(`and(check_in_date.lte.${formData.checkOutDate},check_out_date.gte.${formData.checkInDate})`);

    if (resError) {
      console.error('Error fetching reservations:', resError);
      return;
    }

    const bookedRoomIds = new Set(reservations?.map(r => r.room_id) || []);
    const available = rooms?.filter(room => !bookedRoomIds.has(room.id)) || [];

    setAvailableRooms(available);
  };

  const calculateTotalPrice = () => {
    if (!roomType || !formData.checkInDate || !formData.checkOutDate) return 0;

    const checkIn = new Date(formData.checkInDate);
    const checkOut = new Date(formData.checkOutDate);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

    return nights > 0 ? nights * roomType.price_per_night : 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (availableRooms.length === 0) {
      setError('Aucune chambre disponible pour ces dates. Veuillez choisir d\'autres dates.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const totalPrice = calculateTotalPrice();
      const selectedRoom = availableRooms[0];

      const { error: insertError } = await supabase
        .from('reservations')
        .insert({
          room_id: selectedRoom.id,
          guest_name: formData.guestName,
          guest_email: formData.guestEmail,
          guest_phone: formData.guestPhone,
          check_in_date: formData.checkInDate,
          check_out_date: formData.checkOutDate,
          number_of_guests: formData.numberOfGuests,
          total_price: totalPrice,
          status: 'confirmed',
          special_requests: formData.specialRequests,
        });

      if (insertError) throw insertError;

      onSuccess();
      onClose();
    } catch (err) {
      console.error('Error creating reservation:', err);
      setError('Une erreur est survenue lors de la réservation. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  if (!roomType) return null;

  const totalPrice = calculateTotalPrice();
  const nights = formData.checkInDate && formData.checkOutDate
    ? Math.ceil((new Date(formData.checkOutDate).getTime() - new Date(formData.checkInDate).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Réserver {roomType.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 transition-colors hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="flex items-center mb-2 text-sm font-medium text-gray-700">
                <User className="w-4 h-4 mr-2" />
                Nom complet
              </label>
              <input
                type="text"
                required
                value={formData.guestName}
                onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="didier lushaka"
              />
            </div>

            <div>
              <label className="flex items-center mb-2 text-sm font-medium text-gray-700">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </label>
              <input
                type="email"
                required
                value={formData.guestEmail}
                onChange={(e) => setFormData({ ...formData, guestEmail: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="didier@email.com"
              />
            </div>

            <div>
              <label className="flex items-center mb-2 text-sm font-medium text-gray-700">
                <Phone className="w-4 h-4 mr-2" />
                Téléphone
              </label>
              <input
                type="tel"
                required
                value={formData.guestPhone}
                onChange={(e) => setFormData({ ...formData, guestPhone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="+243 99658932"
              />
            </div>

            <div>
              <label className="flex items-center mb-2 text-sm font-medium text-gray-700">
                <Users className="w-4 h-4 mr-2" />
                Nombre de personnes
              </label>
              <input
                type="number"
                required
                min="1"
                max={roomType.max_guests}
                value={formData.numberOfGuests}
                onChange={(e) => setFormData({ ...formData, numberOfGuests: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="flex items-center mb-2 text-sm font-medium text-gray-700">
                <Calendar className="w-4 h-4 mr-2" />
                Date d'arrivée
              </label>
              <input
                type="date"
                required
                value={formData.checkInDate}
                onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="flex items-center mb-2 text-sm font-medium text-gray-700">
                <Calendar className="w-4 h-4 mr-2" />
                Date de départ
              </label>
              <input
                type="date"
                required
                value={formData.checkOutDate}
                onChange={(e) => setFormData({ ...formData, checkOutDate: e.target.value })}
                min={formData.checkInDate || new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center mb-2 text-sm font-medium text-gray-700">
              <MessageSquare className="w-4 h-4 mr-2" />
              Demandes spéciales (optionnel)
            </label>
            <textarea
              value={formData.specialRequests}
              onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ex: Lit bébé, étage supérieur, chambre calme..."
            />
          </div>

          {availableRooms.length > 0 && nights > 0 && (
            <div className="p-4 rounded-lg bg-blue-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700">
                  {nights} {nights === 1 ? 'nuit' : 'nuits'} × {roomType.price_per_night}€
                </span>
                <span className="font-semibold text-gray-900">{totalPrice}€</span>
              </div>
              <div className="text-sm font-medium text-green-700">
                ✓ {availableRooms.length} {availableRooms.length === 1 ? 'chambre disponible' : 'chambres disponibles'}
              </div>
            </div>
          )}

          {nights > 0 && availableRooms.length === 0 && (
            <div className="p-4 border border-red-200 rounded-lg bg-red-50">
              <p className="text-sm font-medium text-red-800">
                Aucune chambre disponible pour ces dates. Veuillez sélectionner d'autres dates.
              </p>
            </div>
          )}

          {error && (
            <div className="p-4 border border-red-200 rounded-lg bg-red-50">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 font-semibold text-gray-700 transition-colors border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading || availableRooms.length === 0 || nights <= 0}
              className="flex-1 px-6 py-3 font-semibold text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {loading ? 'Réservation...' : 'Confirmer la réservation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
