import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { Link } from 'react-router-dom';
import styles from './Personalizamos.module.css';
import { useSEO } from '../hooks/useSEO';

import imgCatFiguras3D from '../assets/Categorias_menu/catalogo-impresiones-3d-figuras-coleccionables-geek.webp';
import imgLlaveros3D from '../assets/Products/Llaveros/Llaveros_impresion_3d/Llavero_3D_Promocionales_Hello_Kitty/llavero_coleccionable_hello_kitty_rosa.webp';
import imgSoportes from '../assets/Products/Soportes_celulares_controles_play_xbox/Portacelulares_T_Rex/soporte-celular-esqueleto-dinosaurio-pla-15cm.webp';
import imgAccesorios3D from '../assets/Products/Hogar_Break_lab/colgador-3d-huevo-frito/colgador-pared-huevo-frito-impresion-3d.webp';
import imgEspecialNavidad from '../assets/Seasons/Merry_christmas/recursos_pesebre_navideno_impresion_3d_regalo_breaklab/pesebre_navideno_love_impresion_3d_regalo_breaklab.webp';

export const Impresiones3D = () => {
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

    useSEO({
        title: "Impresiones 3D Personalizadas y Coleccionables | BreakLab 3D",
        description: "Descubre nuestro catálogo de impresiones 3D en Bogotá: figuras coleccionables, llaveros 3D, soportes gamer y accesorios decorativos impresos con alta precisión.",
        keywords: "impresiones 3d bogota, figuras 3d coleccionables, llaveros impresion 3d, soportes 3d celular control, accesorios 3d breaklab"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = [
        { id: 'figuras-3d', name: 'Figuras 3D', image: imgCatFiguras3D, theme: styles.themeMasculine },
        { id: 'llaveros-impresion-3d', name: 'Llaveros Impresión 3D', image: imgLlaveros3D, theme: styles.themePlayful },
        { id: 'soportes', name: 'Soportes de Controles y Celulares', image: imgSoportes, theme: styles.themeMasculine },
        { id: 'accesorios-3d', name: 'Hogar y Decoración 3D', image: imgAccesorios3D, theme: styles.themeFestive },
        { id: 'especial-navidad', name: 'Especial Navidad', image: imgEspecialNavidad, theme: styles.themeRomantic }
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
                    <span className={styles.mobileFilterIcon}>👾</span>
                    <span className={styles.mobileFilterText}>
                        Categorías: <strong>Impresiones 3D</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Explorar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId="impresiones-3d"
                    sectionKey="impresiones3d"
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <div className={styles.mainContent}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Impresiones 3D</h1>
                        <p className={styles.subtitle}>
                            Figuras coleccionables, llaveros multicolor, soportes para tu setup y piezas decorativas impresas en 3D de alta definición.
                        </p>
                    </div>

                    <div className={styles.grid}>
                        {categories.map((cat) => (
                            <Link to={`/categoria/${cat.id}`} key={cat.id} className={`${styles.card} ${cat.theme}`}>
                                <div className={styles.imageWrapper}>
                                    <img
                                        src={cat.image}
                                        alt={`${cat.name} en impresión 3D PLA multicolor - BreakLab 3D Bogotá`}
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
