import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function CrearProducto() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        tipo: "",
        stock: "",
        imagen: null,
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleImage = (e) => {
        setForm({
            ...form,
            imagen: e.target.files[0],
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("nombre", form.nombre);
        data.append("descripcion", form.descripcion);
        data.append("precio", form.precio);
        data.append("tipo", form.tipo);
        data.append("stock", form.stock);
        if (form.imagen) data.append("imagen", form.imagen);

        api
            .post("productos/", data)
            .then(() => navigate("/"))
            .catch((err) => {
                console.log("ERROR:", err);
            });
    };

    return (
        <div className="max-w-xl mx-auto mt-10 bg-gray-900 shadow-xl rounded-xl p-8 border border-gray-800">
            <h2 className="text-3xl font-bold mb-6 text-gray-200">Crear Producto</h2>

            <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                    <label className="font-medium text-gray-300">Nombre</label>
                    <input
                        type="text"
                        name="nombre"
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2 mt-1"
                        required
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-300">Descripción</label>
                    <textarea
                        name="descripcion"
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2 mt-1"
                        rows="3"
                        required
                    ></textarea>
                </div>

                <div>
                    <label className="font-medium text-gray-300">Precio</label>
                    <input
                        type="number"
                        name="precio"
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2 mt-1"
                        required
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-300">Tipo</label>
                    <input
                        type="text"
                        name="tipo"
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2 mt-1"
                        required
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-300">Stock</label>
                    <input
                        type="number"
                        name="stock"
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2 mt-1"
                        required
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-300">Imagen</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImage}
                        className="w-full mt-2 text-gray-300"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition"
                >
                    Crear
                </button>
            </form>
        </div>
    );
}

export default CrearProducto;

