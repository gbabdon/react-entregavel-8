import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Buscar from "./pages/Buscar";
import Sobre from "./pages/Sobre";
import Usuario from "./pages/Usuario";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="buscar" element={<Buscar />} />
        <Route path="usuario/:login" element={<Usuario />} />
        <Route path="sobre" element={<Sobre />} />
      </Route>
    </Routes>
  );
}
