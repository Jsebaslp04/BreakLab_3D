import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { Link } from 'react-router-dom';
import styles from './Boxs.module.css';
import { useSEO } from '../hooks/useSEO';

// Imágenes reales de alta calidad para cada categoría
import { imgDragonSet, imgBoxTematica } from '../data/products';

export const Boxs = () => {
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
    useSEO({
        title: "Boxs y Cajas Personalizadas | BreakLab 3D",
        description: "Descubre nuestra selección exclusiva de Boxs y Kits Personalizados en Bogotá: Kit Pareja Dragón y Boxs Temáticas Anime.",
        keywords: "boxs personalizadas bogota, kit pareja dragon, box tematica anime, breaklab 3d"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = [
        {
            id: 'kit-pareja-dragon',
            name: 'Kit Pareja Dragón',
            image: imgDragonSet,
            alt: 'Kit Regalo Pareja Cómo Entrenar a Tu Dragón Chimuelo y Furia Luminosa BreakLab',
            badge: 'Nuevo Romántico ❤️',
            desc: 'Set de tazas personalizadas con nombres y código Spotify, puzzle corazón interactivo y 2 llaveros personalizados.',
            theme: styles.themeDragon
        },
        {
            id: 'box-tematicas',
            name: 'Box Temática Anime',
            image: imgBoxTematica,
            alt: 'Box Sorpresa Temática One Piece Anime BreakLab',
            badge: 'Geek / Anime ⚓',
            desc: 'Increíble caja sorpresa temática de One Piece con mug personalizado, detalles y empaque exclusivo.',
            theme: styles.themeAnime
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
                    <span className={styles.mobileFilterIcon}>🎁</span>
                    <span className={styles.mobileFilterText}>
                        Categorías: <strong>Boxs y Kits</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Explorar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId="boxs"
                    sectionKey="boxs"
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <div className={styles.mainContent}>
                    <div className={styles.header}>
                <h1 className={styles.title}>Boxs y Kits Personalizados</h1>
                <p className={styles.subtitle}>
                    Elige entre nuestras exclusivas opciones de cajas personalizadas e impresiones 3D con acabados únicos.
                </p>
            </div>

            <div className={styles.grid}>
                {categories.map((cat) => (
                    <Link to={`/categoria/${cat.id}`} key={cat.id} className={`${styles.card} ${cat.theme}`}>
                        {cat.badge && <span className={styles.badge}>{cat.badge}</span>}
                        <div className={styles.imageWrapper}>
                            <img src={cat.image} alt={cat.alt} className={styles.categoryImg} width="400" height="400" loading="lazy" decoding="async" />
                        </div>
                        <div className={styles.cardContent}>
                            <h2 className={styles.cardTitle}>{cat.name}</h2>
                            <p className={styles.cardDesc}>{cat.desc}</p>
                        </div>
                        <span className={styles.exploreBtn}>Ver Opciones →</span>
                    </Link>
                ))}
            </div>
        </div>
            </div>
        </div>
    );
};
