import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Inicio } from "../Inicio";
import { Impresiones3D } from "../Impresiones3D";
import { Sublimacion } from "../Sublimacion";
import { Rompecabezas } from "../Rompecabezas";
import { LlaverosSublimados } from "../LlaverosSublimados";
import { Variedades } from "../Variedades";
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
            <Route path="/Boxs" element={<Navigate to="/Combos" replace />} />
            <Route path="/box" element={<Navigate to="/Combos" replace />} />
            <Route path="/Box" element={<Navigate to="/Combos" replace />} />
            <Route path="/Combos" element={<Combos />} />
            <Route path="/combos" element={<Combos />} />
            <Route path="/Packs" element={<Combos />} />
            <Route path="/packs" element={<Combos />} />
            <Route path="/Impresiones3D" element={<Impresiones3D />} />
            <Route path="/impresiones-3d" element={<Impresiones3D />} />
            <Route path="/impresiones3d" element={<Impresiones3D />} />
            <Route path="/Sublimacion" element={<Sublimacion />} />
            <Route path="/sublimacion" element={<Sublimacion />} />
            <Route path="/Rompecabezas" element={<Rompecabezas />} />
            <Route path="/rompecabezas" element={<Rompecabezas />} />
            <Route path="/categoria/rompecabezas" element={<Rompecabezas />} />
            <Route path="/categoria/llaveros-sublimacion" element={<LlaverosSublimados />} />
            <Route path="/categoria/variedades" element={<Variedades />} />
            <Route path="/Variedades" element={<Variedades />} />
            <Route path="/variedades" element={<Variedades />} />
            <Route path="/Personalizamos" element={<Navigate to="/Sublimacion" replace />} />
            <Route path="/personalizamos" element={<Navigate to="/Sublimacion" replace />} />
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