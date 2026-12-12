import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { Link } from 'react-router-dom';
import styles from './Combos.module.css';
import { useSEO } from '../hooks/useSEO';

// Imágenes reales de alta calidad de la carpeta banner-combos-mugs-coleccionables-breaklab
import { imgDragonSet, imgBoxTematica } from '../data/products';
import imgComboAvengers from '../assets/banner-combos-mugs-coleccionables-breaklab/taza-heroes-comic-marvel-dc-vengadores-breaklab.png';
import imgComboBatman from '../assets/banner-combos-mugs-coleccionables-breaklab/mug-batman-logo-rojo-negro-the-batman-breaklab.png';
import imgComboBobEsponja from '../assets/Products/Combos_mugs/Combo_bob_esponja/taza-bob-esponja-patricio-pirata-grupo.jpeg';
import imgComboCaballeros from '../assets/banner-combos-mugs-coleccionables-breaklab/mug-caballeros-zodiaco-saint-seiya-coleccion-breaklab.png';
import imgComboFriends from '../assets/banner-combos-mugs-coleccionables-breaklab/taza-friends-central-perk-logo-coleccionable-breaklab.png';
import imgComboLooneyTunes from '../assets/banner-combos-mugs-coleccionables-breaklab/tazas-looney-tunes-piolin-taz-coleccion-breaklab.jpeg';
import imgComboLosSimpson from '../assets/banner-combos-mugs-coleccionables-breaklab/tazas-los-simpson-familia-edicion-especial-breaklab.jpeg';
import imgComboOnePiece from '../assets/banner-combos-mugs-coleccionables-breaklab/mug-one-piece-luffy-zoro-chopper-coleccionable-breaklab.jpeg';

export const Combos = () => {
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
    useSEO({
        title: "Packs y Kits Coleccionables Personalizados | BreakLab 3D",
        description: "Encuentra packs exclusivos de mugs coleccionables, Kit Pareja Dragón y Boxs Temáticas en Bogotá: Los Simpson, Friends, One Piece, Avengers, Batman, Bob Esponja, Looney Tunes y más.",
        keywords: "packs de mugs, kit pareja dragon, box tematica anime, tazas coleccionables, mugs personalizados bogota, breaklab packs"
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
            theme: styles.themeRomantic
        },
        {
            id: 'box-tematicas',
            name: 'Box Temática Anime',
            image: imgBoxTematica,
            alt: 'Box Sorpresa Temática One Piece Anime BreakLab',
            theme: styles.themePlayful
        },
        {
            id: 'combo-avengers',
            name: 'Pack Avengers',
            image: imgComboAvengers,
            alt: 'Pack Mugs Avengers Marvel BreakLab',
            theme: styles.themePlayful
        },
        {
            id: 'combo-batman',
            name: 'Pack Batman',
            image: imgComboBatman,
            alt: 'Pack Mugs Batman DC Comics BreakLab',
            theme: styles.themeMasculine
        },
        {
            id: 'combo-bob-esponja',
            name: 'Pack Bob Esponja',
            image: imgComboBobEsponja,
            alt: 'Pack Mugs Bob Esponja y Patricio BreakLab',
            theme: styles.themePlayful
        },
        {
            id: 'combo-caballeros-del-zodiaco',
            name: 'Pack Caballeros del Zodíaco',
            image: imgComboCaballeros,
            alt: 'Pack Mugs Caballeros del Zodíaco Saint Seiya BreakLab',
            theme: styles.themePlayful
        },
        {
            id: 'combo-friends',
            name: 'Pack Friends',
            image: imgComboFriends,
            alt: 'Pack Mugs Friends Central Perk BreakLab',
            theme: styles.themeRomantic
        },
        {
            id: 'combo-looney-tunes',
            name: 'Pack Looney Tunes',
            image: imgComboLooneyTunes,
            alt: 'Pack Mugs Looney Tunes Piolín Taz BreakLab',
            theme: styles.themePlayful
        },
        {
            id: 'combo-los-simpson',
            name: 'Pack Los Simpson',
            image: imgComboLosSimpson,
            alt: 'Pack Mugs Los Simpson Familia BreakLab',
            theme: styles.themePlayful
        },
        {
            id: 'combo-mugs-one-piece',
            name: 'Pack One Piece',
            image: imgComboOnePiece,
            alt: 'Pack Mugs One Piece Luffy Zoro Chopper BreakLab',
            theme: styles.themePlayful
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
                    <span className={styles.mobileFilterIcon}>☕</span>
                    <span className={styles.mobileFilterText}>
                        Categorías: <strong>Packs Fan</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Explorar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId="combos"
                    sectionKey="combos"
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <main className={styles.mainContent}>
                    <div className={styles.header}>
                <h1 className={styles.title}>Packs y Kits Coleccionables</h1>
                <p className={styles.subtitle}>Descubre nuestros espectaculares packs temáticos de tazas, kits para pareja y cajas sorpresa. Llévate la colección completa de tus personajes favoritos o regala un detalle inolvidable.</p>
            </div>

            <div className={styles.heroBanner}>
                <span className={styles.heroBannerWatermark} aria-hidden="true">☕</span>
                <div className={styles.heroBannerContent}>
                    <div className={styles.heroBannerBadgeRow}>
                        <span className={styles.heroBannerBadge}>☕ Packs Coleccionables Fan</span>
                        <span className={styles.heroBannerPulse}>📦 SET COMPLETO O POR UNIDAD</span>
                    </div>
                    <h2 className={styles.heroBannerTitle}>
                        Packs Coleccionables de Mugs
                    </h2>

                    <div className={styles.heroBannerCalloutBox}>
                        <div className={styles.calloutHeader}>
                            <span className={styles.calloutBadge}>✨ 100% Personalizado a tu Medida</span>
                        </div>
                        <p className={styles.calloutTitle}>
                            ¡También podemos hacer packs totalmente personalizados a tu gusto!
                        </p>
                        <p className={styles.calloutText}>
                            Con fotos familiares, frases, series, recuerdos... ¡Cotiza aquí el tuyo!
                        </p>
                    </div>

                    <p className={styles.heroBannerDesc}>
                        Colecciones completas de tus animes, películas y series favoritas: One Piece, Dragon Ball, Batman, Friends, Los Simpson, Looney Tunes y Caballeros del Zodiaco. Llévalos en pack completo con precio especial o elige mugs individuales a solo $15.900.
                    </p>
                    <div className={styles.heroBannerActions}>
                        <a
                            href={`https://wa.me/573208738961?text=${encodeURIComponent('Hola BreakLab! 👋 Quiero preguntar y cotizar por los Packs de Mugs Coleccionables (Pack completo o por unidad). ¿Me podrían dar información?')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.heroBannerWaBtn}
                        >
                            <span className={styles.waBtnIcon}>💬</span>
                            Pregunta y Cotiza tu Pack Favorito
                        </a>
                        <div className={styles.heroBannerPerks}>
                            <span>⚡ Atención inmediata por WhatsApp</span>
                            <span>📦 Pack completo o por unidad a $15.900</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.grid}>
                {categories.map((cat) => (
                    <Link to={`/categoria/${cat.id}`} key={cat.id} className={`${styles.card} ${cat.theme}`}>
                        <div className={styles.imageWrapper}>
                            <img src={cat.image} alt={cat.alt} className={styles.categoryImg} loading="lazy" />
                        </div>
                        <h2 className={styles.cardTitle}>{cat.name}</h2>
                        <span className={styles.exploreBtn}>Ver Opciones →</span>
                    </Link>
                ))}
            </div>
        </main>
            </div>
        </div>
    );
};
