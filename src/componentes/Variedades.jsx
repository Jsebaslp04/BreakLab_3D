import React, { useState, useEffect } from 'react';
import { CategorySidebar } from './CategorySidebar';
import { Link } from 'react-router-dom';
import styles from './Personalizamos.module.css';
import { useSEO } from '../hooks/useSEO';

import imgPadMouses from '../assets/Products/Variedades/Pad_mouses/pad-mouse-gamer/mouse-pad-gamer-dragon-ball-personalizado.webp';
import imgPortarretratos from '../assets/Products/Portaretratos/porrta_retrato_luz_decorativo_marco_madera_mandalas.webp';
import imgLamparas from '../assets/Products/Lamparas/lampara-espejo-led-forma-corazon-base-madera.webp';
import imgRelojes from '../assets/Products/Variedades/relojes/reloj_digital_cubo_led_con_posavasos_sublimados_personalizado.webp';
import imgCojines from '../assets/Products/Variedades/cojines-personalizados/cojin_lentejuelas_magico_personalizado_con_foto.webp';
import imgPlacasMascotas from '../assets/Products/Variedades/Placa-mascota/placa-identificacion-perros-personalizada-panelita-studio.webp';

export const Variedades = () => {
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

    useSEO({
        title: "Detalles y Variedades Personalizadas: Pad Mouses, Portarretratos, Lámparas y Más | BreakLab 3D",
        description: "Explora nuestras categorías de detalles y variedades personalizadas en Bogotá: pad mouses, portarretratos, lámparas LED, relojes cubo, cojines mágicos y placas para mascotas.",
        keywords: "pad mouses personalizados bogota, mouse pad gamer personalizado, portarretratos personalizados, lamparas led personalizadas, relojes cubo led, cojines lentejuelas, placas mascotas breaklab"
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = [
        {
            id: 'pad-mouses',
            name: 'Pad Mouses',
            image: imgPadMouses,
            theme: styles.themePlayful
        },
        {
            id: 'portarretratos',
            name: 'Portarretratos',
            image: imgPortarretratos,
            theme: styles.themeRomantic
        },
        {
            id: 'lamparas',
            name: 'Lámparas LED',
            image: imgLamparas,
            theme: styles.themeFestive
        },
        {
            id: 'relojes',
            name: 'Relojes Personalizados',
            image: imgRelojes,
            theme: styles.themeMasculine
        },
        {
            id: 'cojines',
            name: 'Cojines Personalizados',
            image: imgCojines,
            theme: styles.themeRomantic
        },
        {
            id: 'mascotas',
            name: 'Mascotas',
            image: imgPlacasMascotas,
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
                    <span className={styles.mobileFilterIcon}>🎁</span>
                    <span className={styles.mobileFilterText}>
                        Categorías: <strong>Detalles y Variedades</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Explorar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId="variedades"
                    sectionKey="variedades"
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <div className={styles.mainContent}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Detalles y Variedades</h1>
                        <p className={styles.subtitle}>
                            Elige el producto y el estilo para personalizarlo: pad mouses, portarretratos, lámparas LED, relojes, cojines mágicos y placas para mascotas.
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
