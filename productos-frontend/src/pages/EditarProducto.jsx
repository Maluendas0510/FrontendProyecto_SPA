import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

function EditarProducto() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        tipo: "",
        stock: "",
        imagen: null,
    });

    const [previewImage, setPreviewImage] = useState(null);

    useEffect(() => {
        api.get(`productos/${id}/`)
            .then((res) => {
                const p = res.data;
                setForm({
                    nombre: p.nombre,
                    descripcion: p.descripcion,
                    precio: p.precio,
                    tipo: p.tipo,
                    stock: p.stock,
                    imagen: null,
                });
                setPreviewImage(p.imagen);
            })
            .catch((err) => console.log(err));
    }, [id]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        setForm({
            ...form,
            imagen: file,
        });
        setPreviewImage(URL.createObjectURL(file));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("nombre", form.nombre);
        data.append("descripcion", form.descripcion);
        data.append("precio", form.precio);
        data.append("tipo", form.tipo);
        data.append("stock", form.stock);

        if (form.imagen) {
            data.append("imagen", form.imagen);
        }

        api
            .put(`productos/${id}/`, data)
            .then(() => navigate("/"))
            .catch((err) => console.log("ERROR EDITAR:", err));
    };

    return (
        <div className="max-w-xl mx-auto mt-10 bg-gray-900 shadow-xl rounded-xl p-8 border border-gray-800">
            <h2 className="text-3xl font-bold mb-6 text-gray-200">
                Editar Producto
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                    <label className="font-medium text-gray-300">Nombre</label>
                    <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2 mt-1"
                        required
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-300">Descripción</label>
                    <textarea
                        name="descripcion"
                        value={form.descripcion}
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
                        value={form.precio}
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
                        value={form.tipo}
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
                        value={form.stock}
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2 mt-1"
                        required
                    />
                </div>

                <div>
                    <label className="font-medium text-gray-300">Imagen</label>

                    {previewImage && (
                        <img
                            src={previewImage}
                            className="w-32 mt-2 rounded-lg"
                        />
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImage}
                        className="w-full mt-2 text-gray-300"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-3 rounded-xl text-lg font-medium hover:bg-green-700 transition"
                >
                    Guardar Cambios
                </button>
            </form>
        </div>
    );
}

export default EditarProducto;
