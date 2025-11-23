import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import Home from "./pages/Home";
import CrearProducto from "./pages/CrearProducto";
import EditarProducto from "./pages/EditarProducto";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Home />} />
        <Route path="/crear" element={<CrearProducto />} />
        <Route path="/editar/:id" element={<EditarProducto />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
