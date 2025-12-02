import { Hotel, Mail, Phone, MapPin } from 'lucide-react';
import logo from "../images/logo.jpg";
export function Footer() {
  return (
    <footer id="contact" className="text-white bg-gray-900">
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center mb-4 space-x-2">
             {/* LOGO */}
            <div className="flex items-center">
              <img
                src={logo}
                alt="Logo Grand Hôtel"
                className="object-contain w-auto h-12"
              />
            </div>
              <h3 className="text-2xl font-bold">LIMPOKO LODGE</h3>
            </div>
            <p className="text-gray-400">
              Un hôtel de luxe offrant une expérience exceptionnelle depuis 2025.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5" />
                <span>+243 99123454</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5" />
                <span>contact@LIMPOKO LODGE.fr</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>Nsele, kinshasa</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Horaires</h4>
            <div className="space-y-2 text-gray-400">
              <p>Réception: 24h/24</p>
              <p>Check-in: 15h00</p>
              <p>Check-out: 12h00</p>
              <p>Restaurant: 7h00 - 23h00</p>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 text-center text-gray-400 border-t border-gray-800">
          <p>&copy; 2025 LIMPOKO LODGE. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
