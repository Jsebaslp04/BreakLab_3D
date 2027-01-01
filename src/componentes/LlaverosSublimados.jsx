import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { Link } from 'react-router-dom';
import styles from './Personalizamos.module.css';
import { useSEO } from '../hooks/useSEO';

import imgLlaverosMetalizados from '../assets/Products/Llaveros/Llaveros_metalizados_personalizados/llavero-rectangular-personalizado/llavero_rectangular_metalico_sublimacion_portafolio.webp';
import imgLlaverosAcrilicos from '../assets/Products/Llaveros/Llaveros_acrilicos_personalizados/coleccion-llaveros-acrilicos-personalizados-breaklab/breaklab-llavero-acrilico-redondo-personalizable-marmol.webp';
import imgLlaverosMdf from '../assets/Products/Llaveros/llaveros-mdf/llavero-mdf-personalizado-corazon.webp';

export const LlaverosSublimados = () => {
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

    useSEO({
        title: "Llaveros Sublimados y Personalizados: Metalizados, Acrílicos y MDF | BreakLab 3D",
        description: "Explora nuestras categorías de llaveros personalizados en Bogotá: llaveros metalizados, acrílicos transparentes y madera MDF sublimados con tus fotos o diseños.",
        keywords: "llaveros sublimados bogota, llaveros metalizados personalizados, llaveros acrilicos personalizados, llaveros mdf personalizados, breaklab"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = [
        {
            id: 'llaveros-metalizados-personalizados',
            name: 'Llaveros Metalizados',
            image: imgLlaverosMetalizados,
            theme: styles.themePlayful
        },
        {
            id: 'llaveros-acrilicos-personalizados',
            name: 'Llaveros Acrílicos',
            image: imgLlaverosAcrilicos,
            theme: styles.themeMasculine
        },
        {
            id: 'llaveros-mdf',
            name: 'Llaveros de MDF',
            image: imgLlaverosMdf,
            theme: styles.themeRomantic
        }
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
                    <span className={styles.mobileFilterIcon}>🔑</span>
                    <span className={styles.mobileFilterText}>
                        Categorías: <strong>Llaveros Sublimados</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Explorar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId="llaveros-sublimacion"
                    sectionKey="llaverosSublimacion"
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <div className={styles.mainContent}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Llaveros Sublimados y Personalizados</h1>
                        <p className={styles.subtitle}>
                            Elige el modelo de llavero y el estilo para personalizarlo: metalizados brillantes, acrílicos transparentes doble faz o madera MDF con colores vivos.
                        </p>
                    </div>

                    <div className={styles.grid}>
                        {categories.map((cat) => (
                            <Link to={`/categoria/${cat.id}`} key={cat.id} className={`${styles.card} ${cat.theme}`}>
                                <div className={styles.imageWrapper}>
                                    <img
                                        src={cat.image}
                                        alt={`${cat.name} sublimados personalizados en Bogotá - BreakLab 3D`}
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
