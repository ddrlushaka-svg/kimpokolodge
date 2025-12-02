import { useState, useEffect } from 'react';
import { Calendar, User, Mail, Phone, MapPin, CheckCircle, Clock, XCircle } from 'lucide-react';
import { supabase, ReservationWithRoom } from '../lib/supabase';

export function ReservationsList() {
  const [reservations, setReservations] = useState<ReservationWithRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchEmail, setSearchEmail] = useState('');

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('reservations')
        .select(`
          *,
          rooms (
            *,
            room_types (*)
          )
        `)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setReservations(data || []);
    } catch (error) {
      console.error('Error loading reservations:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredReservations = reservations.filter(reservation =>
    searchEmail === '' || reservation.guest_email.toLowerCase().includes(searchEmail.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-blue-600" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmée';
      case 'pending':
        return 'En attente';
      case 'cancelled':
        return 'Annulée';
      case 'completed':
        return 'Terminée';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <section id="reservations" className="py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto border-b-2 border-blue-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Chargement des réservations...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservations" className="py-16 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">Réservations récentes</h2>
          <p className="text-xl text-gray-600">Consultez vos réservations</p>
        </div>

        <div className="mb-8">
          <div className="max-w-md mx-auto">
            <input
              type="email"
              placeholder="Rechercher par email..."
              value={searchEmail}
              onChange={(e) => setSearchEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {filteredReservations.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-gray-600">
              {searchEmail ? 'Aucune réservation trouvée pour cet email.' : 'Aucune réservation pour le moment.'}
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredReservations.map((reservation) => (
              <div
                key={reservation.id}
                className="p-6 transition-shadow bg-white shadow-md rounded-xl hover:shadow-lg"
              >
                <div className="flex flex-col mb-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center mb-4 space-x-3 md:mb-0">
                    <div className="flex-shrink-0">
                      {getStatusIcon(reservation.status)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {reservation.rooms.room_types.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Chambre {reservation.rooms.room_number} - Étage {reservation.rooms.floor}
                      </p>
                    </div>
                  </div>
                  <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                    {getStatusText(reservation.status)}
                  </div>
                </div>

                <div className="grid gap-4 mb-4 md:grid-cols-2">
                  <div className="flex items-center text-gray-700">
                    <User className="w-5 h-5 mr-3 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Client</p>
                      <p className="font-medium">{reservation.guest_name}</p>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-700">
                    <Mail className="w-5 h-5 mr-3 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{reservation.guest_email}</p>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-700">
                    <Phone className="w-5 h-5 mr-3 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Téléphone</p>
                      <p className="font-medium">{reservation.guest_phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-700">
                    <MapPin className="w-5 h-5 mr-3 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Personnes</p>
                      <p className="font-medium">{reservation.number_of_guests} {reservation.number_of_guests === 1 ? 'personne' : 'personnes'}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center text-gray-700">
                    <Calendar className="w-5 h-5 mr-2 text-gray-400" />
                    <span className="font-medium">
                      {new Date(reservation.check_in_date).toLocaleDateString('fr-FR')} - {new Date(reservation.check_out_date).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600">{reservation.total_price}€</p>
                  </div>
                </div>

                {reservation.special_requests && (
                  <div className="pt-4 mt-4 border-t border-gray-200">
                    <p className="mb-1 text-sm text-gray-500">Demandes spéciales:</p>
                    <p className="text-gray-700">{reservation.special_requests}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
