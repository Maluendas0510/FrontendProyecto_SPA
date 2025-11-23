import { Link } from "react-router-dom";

function Inicio() {
    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center px-6">
        
        <div className="max-w-3xl text-center">

        {/* TITULO CON DEGRADADO */}
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Bienvenido a la Tienda
        </h1>

        {/* SUBTITULO */}
        <p className="text-gray-300 mt-6 text-lg md:text-xl">
            Administra y visualiza tus productos fácilmente con nuestro sistema.
            Agrega, edita y elimina artículos en un solo lugar.
        </p>

        {/* BOTONES */}
        <div className="mt-10 flex justify-center space-x-6">

            <Link
            to="/productos"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl text-lg font-medium shadow-lg transition"
            >
            Ver Productos
            </Link>

            <Link
            to="/crear"
            className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-xl text-lg font-medium border border-gray-700 transition"
            >
            Agregar Producto
            </Link>

        </div>

        {/* IMAGEN O ILUSTRACIÓN */}
        <div className="mt-14 flex justify-center">
            <img 
            src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
            alt="Tienda"
            className="w-48 opacity-80 hover:opacity-100 transition"
            />
        </div>

        </div>

    </div>
    ) ;
}

export default Inicio;
