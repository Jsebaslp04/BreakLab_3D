import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { ProductCard } from './CategoriaProductos';
import styles from './Combos.module.css';
import catStyles from './CategoriaProductos.module.css';
import { useSEO } from '../hooks/useSEO';
import { getCategoryProducts } from '../data/products';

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

    const packProducts = getCategoryProducts('combos');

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
                        <div className={styles.heroBannerContent}>
                            <div className={styles.heroBannerMain}>
                                <div className={styles.heroBannerBadgeRow}>
                                    <span className={styles.heroBannerBadge}>☕ Pack Completo o Por Unidad</span>
                                    <span className={styles.heroBannerSubBadge}>✨ 100% Personalizable</span>
                                </div>
                                <p className={styles.heroBannerDesc}>
                                    Elige tu pack temático o personalízalo con tus fotos y frases. También disponibles por unidad desde $15.900.
                                </p>
                            </div>
                            <div className={styles.heroBannerActions}>
                                <a
                                    href={`https://wa.me/573208738961?text=${encodeURIComponent('Hola BreakLab! 👋 Quiero preguntar y cotizar por los Packs de Mugs Coleccionables (Pack completo o por unidad). ¿Me podrían dar información?')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.heroBannerWaBtn}
                                >
                                    <span className={styles.waBtnIcon}>💬</span>
                                    Cotizar tu Pack
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className={catStyles.productsGrid}>
                        {packProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};
