import logo from "../images/logo.jpg";

export function Header() {
  return (
    <>
      {/* Barre de navigation */}
      <header className="fixed top-0 left-0 z-50 w-full bg-blue-600 shadow-md">
        <div className="px-4 py-3 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">

            {/* LOGO */}
            <div className="flex items-center">
              <img
                src={logo}
                alt="Logo Grand Hôtel"
                className="object-contain w-auto h-12"
              />
            </div>

            {/* NAVIGATION */}
            <nav className="hidden space-x-8 md:flex">
              <a href="#rooms" className="text-white transition-colors hover:text-blue-200">
                Chambres
              </a>
              <a href="#reservations" className="text-white transition-colors hover:text-blue-200">
                Réservations
              </a>
              <a href="#contact" className="text-white transition-colors hover:text-blue-200">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Compense la hauteur du header pour éviter qu'il couvre le contenu */}
      <div className="h-20"></div>
    </>
  );
}
