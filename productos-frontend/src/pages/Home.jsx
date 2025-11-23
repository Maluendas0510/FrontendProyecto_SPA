import { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";

function Home() {
    const [productos, setProductos] = useState([]);
    const [search, setSearch] = useState("");
    const [tipo, setTipo] = useState("");
    const [precioMin, setPrecioMin] = useState("");
    const [precioMax, setPrecioMax] = useState("");

    //ELIMINAR PRODUCTO
    const eliminarProducto = (id) => {
        if (!confirm("¿Seguro que quieres eliminar este producto?")) return;

        api.delete(`productos/${id}/`)
            .then(() => setProductos(productos.filter((p) => p.id !== id)))
            .catch((err) => console.log(err));
    };

    //CARGAR PRODUCTOS CON FILTROS
    useEffect(() => {
        let url = `productos/?search=${search}`;

        if (tipo !== "") url += `&tipo=${tipo}`;
        if (precioMin !== "") url += `&precio_min=${precioMin}`;
        if (precioMax !== "") url += `&precio_max=${precioMax}`;

        api.get(url)
            .then((res) => {
                setProductos(res.data.results || []);
            })
            .catch((err) => console.log(err));
    }, [search, tipo, precioMin, precioMax]);

    return (
        <div className="container mx-auto mt-10">

            <h1 className="text-4xl font-bold text-blue-500 text-center mb-8">
                Lista de Productos
            </h1>
            <div className="bg-gray-900 p-5 rounded-xl border border-gray-700 mb-10">

                {/* BUSCADOR */}
                <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 rounded-xl mb-5"
                />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

                    {/* FILTRO TIPO */}
                    <select
                        value={tipo}
                        onChange={(e) => setTipo(e.target.value)}
                        className="bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 rounded-xl"
                    >
                        <option value="">Todos los tipos</option>
                        <option value="gafas">Gafas</option>
                        <option value="relojes">Relojes</option>
                        <option value="celulares">Celulares</option>
                        <option value="radios">Radios</option>
                    </select>

                    {/* PRECIO MIN */}
                    <input
                        type="number"
                        placeholder="Precio mínimo"
                        value={precioMin}
                        onChange={(e) => setPrecioMin(e.target.value)}
                        className="bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 rounded-xl"
                    />

                    {/* PRECIO MAX */}
                    <input
                        type="number"
                        placeholder="Precio máximo"
                        value={precioMax}
                        onChange={(e) => setPrecioMax(e.target.value)}
                        className="bg-gray-800 border border-gray-700 text-gray-200 px-4 py-2 rounded-xl"
                    />

                    {/* BOTÓN LIMPIAR */}
                    <button
                        onClick={() => {
                            setSearch("");
                            setTipo("");
                            setPrecioMin("");
                            setPrecioMax("");
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
                    >
                        Limpiar filtros
                    </button>

                </div>
            </div>

            {/* GRID DE PRODUCTOS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {productos.map((p) => (
                    <div
                        key={p.id}
                        className="bg-gray-900 p-5 rounded-xl border border-gray-700 shadow-lg hover:scale-105 transition"
                    >
                        {/* IMAGEN */}
                        {p.imagen ? (
                            <img
                                src={p.imagen}
                                alt={p.nombre}
                                className="w-full h-48 object-cover rounded-lg mb-4"
                            />
                        ) : (
                            <div className="w-full h-48 bg-gray-700 rounded-lg mb-4 flex items-center justify-center text-gray-300">
                                Sin imagen
                            </div>
                        )}

                        {/* INFORMACIÓN */}
                        <h2 className="text-2xl font-bold text-white">{p.nombre}</h2>
                        <p className="text-gray-400 mt-1">{p.descripcion}</p>

                        <p className="text-blue-400 font-bold text-xl mt-3">
                            ${p.precio}
                        </p>

                        <p className="text-gray-300 mt-1">Tipo: {p.tipo}</p>
                        <p className="text-gray-300">Stock: {p.stock}</p>

                        {/* BOTÓN EDITAR */}
                        <Link
                            to={`/editar/${p.id}`}
                            className="block mt-4 text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
                        >
                            Editar
                        </Link>

                        {/* BOTÓN ELIMINAR */}
                        <button
                            onClick={() => eliminarProducto(p.id)}
                            className="block mt-3 w-full text-center bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                        >
                            Eliminar
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
