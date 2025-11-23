import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white py-4 shadow-lg border-b border-gray-700">
      <div className="container mx-auto flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-2xl font-bold text-blue-400">Mi Tienda</h1>

        {/* LINKS */}
        <div className="flex space-x-8 text-lg">
          <Link to="/" className="hover:text-blue-400 transition">
            Inicio
          </Link>

          <Link to="/productos" className="hover:text-blue-400 transition">
            Productos
          </Link>

          <Link to="/crear" className="hover:text-blue-400 transition">
            Agregar
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
  