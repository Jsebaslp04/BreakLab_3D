import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { Link } from 'react-router-dom';
import styles from './Personalizamos.module.css';
import { useSEO } from '../hooks/useSEO';

import imgRompecabezasMagneticos from '../assets/Products/Rompecabezas/Rompecabezas_magneticos/Rompecabezas-one-piece-magneticos/rompecabezas-one-piece-tripulacion-piratas.webp';
import imgRompecabezasCarton from '../assets/Products/Rompecabezas/Rompecabezas de carton/rompecabezas-circular-rick-y-morty-carton-studio.webp';
import imgRompecabezasMdf from '../assets/Products/Rompecabezas/Rompecabezas MDF/rompecabezas-madera-mdf-personalizado-studio.webp';
import imgRompecabezasPersonalizados from '../assets/Products/Rompecabezas/Rompecabezas de carton/rompecabezas-corazon/rompecabezas_sublimacion_forma_corazon.webp';

export const Rompecabezas = () => {
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

    useSEO({
        title: "Rompecabezas Personalizados: Magnéticos, Cartón y MDF | BreakLab 3D",
        description: "Explora nuestras categorías de rompecabezas personalizados en Bogotá: rompecabezas magnéticos de anime y videojuegos, rompecabezas de cartón y rompecabezas de madera MDF.",
        keywords: "rompecabezas personalizados bogota, rompecabezas magneticos, rompecabezas de carton, rompecabezas de mdf, puzzles personalizados breaklab"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = [
        {
            id: 'rompecabezas-magneticos',
            name: 'Rompecabezas Magnéticos',
            image: imgRompecabezasMagneticos,
            theme: styles.themePlayful
        },
        {
            id: 'rompecabezas-carton',
            name: 'Rompecabezas de Cartón',
            image: imgRompecabezasCarton,
            theme: styles.themeRomantic
        },
        {
            id: 'rompecabezas-mdf',
            name: 'Rompecabezas de MDF',
            image: imgRompecabezasMdf,
            theme: styles.themeMasculine
        },
        {
            id: 'rompecabezas-personalizados',
            name: 'Personalizados',
            image: imgRompecabezasPersonalizados,
            theme: styles.themeFestive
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
                    <span className={styles.mobileFilterIcon}>🧩</span>
                    <span className={styles.mobileFilterText}>
                        Categorías: <strong>Rompecabezas</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Explorar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId="rompecabezas"
                    sectionKey="rompecabezas"
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <div className={styles.mainContent}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Rompecabezas Personalizados</h1>
                        <p className={styles.subtitle}>
                            Elige el modelo de rompecabezas y el estilo para personalizarlo: magnéticos para nevera, cartón con brillo fotográfico, madera MDF resistente o personalizados con tu foto.
                        </p>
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
