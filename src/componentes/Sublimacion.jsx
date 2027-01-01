import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { Link } from 'react-router-dom';
import styles from './Personalizamos.module.css';
import { useSEO } from '../hooks/useSEO';

import imgCatMugs from '../assets/Categorias_menu/mugs-personalizados-con-disenos-de-personajes-y-frases.webp';
import imgCatVasos from '../assets/Categorias_menu/vasos-de-vidrio-esmerilado-personalizados-con-disenos.webp';
import imgCatTermos from '../assets/Products/Termos_caramanolas/botella-aluminio-infantil-tapa-silicona-animales-termo-caramanola.webp';
import imgCatRompecabezas from '../assets/Categorias_menu/rompecabezas-personalizados-anime-y-geek-coleccion.webp';
import imgCatLlaveros from '../assets/Categorias_menu/llaveros-personalizados-impresion-3d-coleccion-sublimado.webp';
import imgCatVariedades from '../assets/Categorias_menu/catalogo-variedades-regalos-geek-y-originales.webp';

export const Sublimacion = () => {
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

    useSEO({
        title: "Sublimación y Regalos Personalizados en Bogotá | BreakLab 3D",
        description: "Sublimación de alta definición en mugs, vasos frost, rompecabezas, llaveros acrílicos y metálicos, mouse pads, cojines y detalles personalizados.",
        keywords: "sublimacion bogota, mugs personalizados, vasos personalizados, rompecabezas personalizados, llaveros sublimados, regalos personalizados breaklab"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = [
        { id: 'mugs-personalizados', name: 'Mugs Personalizados', image: imgCatMugs, theme: styles.themePlayful },
        { id: 'vasos-personalizados', name: 'Vasos Personalizados', image: imgCatVasos, theme: styles.themeMasculine },
        { id: 'termos-personalizados', name: 'Termos Personalizados', image: imgCatTermos, theme: styles.themeRomantic },
        { id: 'rompecabezas', name: 'Rompecabezas', image: imgCatRompecabezas, theme: styles.themeFestive },
        { id: 'llaveros-sublimacion', name: 'Llaveros Sublimados', image: imgCatLlaveros, theme: styles.themePlayful },
        { id: 'variedades', name: 'Detalles y Variedades', image: imgCatVariedades, theme: styles.themeFestive }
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
                    <span className={styles.mobileFilterIcon}>🎨</span>
                    <span className={styles.mobileFilterText}>
                        Categorías: <strong>Sublimación</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Explorar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId="sublimacion"
                    sectionKey="sublimacion"
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <div className={styles.mainContent}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Sublimación y Personalizados</h1>
                        <p className={styles.subtitle}>
                            Elige el producto y el estilo para personalizarlo: estampamos tus fotos, personajes y frases en alta definición sobre mugs, vasos, termos, rompecabezas, llaveros y regalos hechos a tu medida.
                        </p>
                    </div>

                    <div className={styles.grid}>
                        {categories.map((cat) => (
                            <Link to={`/categoria/${cat.id}`} key={cat.id} className={`${styles.card} ${cat.theme}`}>
                                <div className={styles.imageWrapper}>
                                    <img
                                        src={cat.image}
                                        alt={`${cat.name} con sublimación HD en Bogotá - BreakLab 3D`}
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
