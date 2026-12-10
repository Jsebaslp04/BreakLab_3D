import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Inicio } from "../Inicio";
import { Boxs } from "../Boxs";
import { Personalizamos } from "../Personalizamos";
import { Combos } from "../Combos";
import { Contacto } from "../Contacto";
import { Informacion } from "../Informacion";
import { CategoriaProductos } from "../CategoriaProductos";
import { ProductoDetalle } from "../ProductoDetalle";
import { Cart } from "../Cart";

export const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/Boxs" element={<Boxs />} />
            <Route path="/box" element={<Boxs />} />
            <Route path="/Box" element={<Boxs />} />
            <Route path="/Combos" element={<Combos />} />
            <Route path="/combos" element={<Combos />} />
            <Route path="/Packs" element={<Combos />} />
            <Route path="/packs" element={<Combos />} />
            <Route path="/Personalizamos" element={<Personalizamos />} />
            <Route path="/personalizamos" element={<Personalizamos />} />
            <Route path="/Envios" element={<Inicio />} />
            <Route path="/envios" element={<Inicio />} />
            <Route path="/Contacto" element={<Contacto />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/info/:seccion" element={<Informacion />} />
            <Route path="/Navidad" element={<Navigate to="/categoria/especial-navidad" replace />} />
            <Route path="/navidad" element={<Navigate to="/categoria/especial-navidad" replace />} />
            <Route path="/especial-navidad" element={<Navigate to="/categoria/especial-navidad" replace />} />
            <Route path="/categoria/:id" element={<CategoriaProductos />} />
            <Route path="/producto/:id" element={<ProductoDetalle />} />
            <Route path="/carrito" element={<Cart />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}