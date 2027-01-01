import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { Link } from 'react-router-dom';
import styles from './Personalizamos.module.css';
import { useSEO } from '../hooks/useSEO';

// Imágenes de categorías personalizadas
import imgCatMugs from '../assets/Categorias_menu/mugs-personalizados-con-disenos-de-personajes-y-frases.webp';
import imgCatVasos from '../assets/Categorias_menu/vasos-de-vidrio-esmerilado-personalizados-con-disenos.webp';
import imgCatLlaveros from '../assets/Categorias_menu/llaveros-personalizados-impresion-3d-coleccion-sublimado.webp';
import imgCatRompecabezas from '../assets/Categorias_menu/rompecabezas-personalizados-anime-y-geek-coleccion.webp';
import imgCatFiguras3D from '../assets/Categorias_menu/catalogo-impresiones-3d-figuras-coleccionables-geek.webp';
import imgCatVariedades from '../assets/Categorias_menu/catalogo-variedades-regalos-geek-y-originales.webp';

export const Personalizamos = () => {
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
    useSEO({
        title: "Regalos y Detalles Personalizados a Medida | BreakLab",
        description: "Personalizamos tus ideas en regalos únicos y especiales. Mugs personalizados, vasos, llaveros, rompecabezas y figuras 3D.",
        keywords: "regalos personalizados bogota, mugs personalizados, vasos personalizados, llaveros personalizados, figuras 3d personalizadas"
    });
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = [
        { id: 'mugs-personalizados', name: 'Mugs Personalizados', image: imgCatMugs, theme: styles.themePlayful },
        { id: 'vasos-personalizados', name: 'Vasos Personalizados', image: imgCatVasos, theme: styles.themeMasculine },
        { id: 'llaveros', name: 'Llaveros', image: imgCatLlaveros, theme: styles.themePlayful },
        { id: 'rompecabezas', name: 'Rompecabezas', image: imgCatRompecabezas, theme: styles.themeFestive },
        { id: 'figuras-3d', name: 'Figuras 3D', image: imgCatFiguras3D, theme: styles.themeMasculine },
        { id: 'variedades', name: 'Variedades', image: imgCatVariedades, theme: styles.themeFestive }
    ];

    return (
        <div className={styles.container}>
            <div className={styles.mobileCategoryBar}>
                <button
                    type="button"
                    className={styles.mobileFilterBtn}
                    onClick={() => setIsMobileDrawerOpen(true)}
                    aria-label="Abrir menú de categorías"
                >
                    <span className={styles.mobileFilterIcon}>✨</span>
                    <span className={styles.mobileFilterText}>
                        Categorías: <strong>Personalizamos</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Explorar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId="personalizamos"
                    sectionKey="personalizamos"
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <div className={styles.mainContent}>
                    <div className={styles.header}>
                <h1 className={styles.title}>Personalizamos Tus Ideas</h1>
                <p className={styles.subtitle}>Detalles únicos creados a tu medida. Elige la categoría y dale un toque especial y único a tus regalos.</p>
            </div>
            
            <div className={styles.grid}>
                {categories.map((cat) => (
                    <Link to={`/categoria/${cat.id}`} key={cat.id} className={`${styles.card} ${cat.theme}`}>
                        <div className={styles.imageWrapper}>
                            <img 
                                src={cat.image} 
                                alt={`${cat.name} personalizados en Bogotá - BreakLab 3D`} 
                                className={styles.categoryImg} 
                                width="400"
                                height="400"
                                loading="lazy" 
                                decoding="async"
                            />
                        </div>
                        <h2 className={styles.cardTitle}>{cat.name}</h2>
                        <span className={styles.exploreBtn}>Ver Opciones →</span>
                    </Link>
                ))}
            </div>
        </div>
            </div>
        </div>
    );
};