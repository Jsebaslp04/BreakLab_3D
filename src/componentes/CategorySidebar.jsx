import React from 'react';
import { Link } from 'react-router-dom';
import styles from './CategorySidebar.module.css';
import { getCategoryProducts } from '../data/products';

// Miniaturas reales para cada categoría de los menús
import imgDragonSet from '../assets/Products/Boxs/kit-regalo-personalizado-como-entrenar-a-tu-dragon-tazas-puzzle/set-regalo-pareja-toothless-light-fury-tazas-puzzle-corazon-spotify-chimuelo.jpeg';
import imgBoxTematica from '../assets/Products/Boxs/Box temática/gelatorta-tematica-one-piece-set-regalo.png';

import imgComboAvengers from '../assets/banner-combos-mugs-coleccionables-breaklab/taza-heroes-comic-marvel-dc-vengadores-breaklab.png';
import imgComboBatman from '../assets/banner-combos-mugs-coleccionables-breaklab/mug-batman-logo-rojo-negro-the-batman-breaklab.png';
import imgComboBobEsponja from '../assets/Products/Combos_mugs/Combo_bob_esponja/taza-bob-esponja-patricio-pirata-grupo.jpeg';
import imgComboCaballeros from '../assets/banner-combos-mugs-coleccionables-breaklab/mug-caballeros-zodiaco-saint-seiya-coleccion-breaklab.png';
import imgComboFriends from '../assets/banner-combos-mugs-coleccionables-breaklab/taza-friends-central-perk-logo-coleccionable-breaklab.png';
import imgComboLooneyTunes from '../assets/banner-combos-mugs-coleccionables-breaklab/tazas-looney-tunes-piolin-taz-coleccion-breaklab.jpeg';
import imgComboLosSimpson from '../assets/banner-combos-mugs-coleccionables-breaklab/tazas-los-simpson-familia-edicion-especial-breaklab.jpeg';
import imgComboOnePiece from '../assets/banner-combos-mugs-coleccionables-breaklab/mug-one-piece-luffy-zoro-chopper-coleccionable-breaklab.jpeg';

import imgCatMugs from '../assets/Categorias_menu/mugs-personalizados-con-disenos-de-personajes-y-frases.jpeg';
import imgMugCorazon from '../assets/Products/Mugs/taza-blanca-ceramica-asa-corazon-regalo.png';
import imgCatVasos from '../assets/Categorias_menu/vasos-de-vidrio-esmerilado-personalizados-con-disenos.jpeg';
import imgCatLlaveros from '../assets/Categorias_menu/llaveros-personalizados-impresion-3d-coleccion-sublimado.png';
import imgLlaveros3D from '../assets/Products/Llaveros/Llaveros_impresion_3d/Llavero_3D_Promocionales_Hello_Kitty/llavero_coleccionable_hello_kitty_rosa.jpeg';
import imgLlaverosAcrilicos from '../assets/Products/Llaveros/Llaveros_acrilicos_personalizados/coleccion-llaveros-acrilicos-personalizados-breaklab/breaklab-llavero-acrilico-redondo-personalizable-marmol.jpeg';
import imgLlaverosMetalizados from '../assets/Products/Llaveros/Llaveros_metalizados_personalizados/llavero-destapador-personalizado/llavero_abridor_metalico_personalizable_sublimacion.jpeg';
import imgCatRompecabezas from '../assets/Categorias_menu/rompecabezas-personalizados-anime-y-geek-coleccion.png';
import imgCatFiguras3D from '../assets/Categorias_menu/catalogo-impresiones-3d-figuras-coleccionables-geek.jpeg';
import imgSoportes from '../assets/Products/Soportes_celulares_controles_play_xbox/Portacelulares_T_Rex/soporte-celular-esqueleto-dinosaurio-pla-15cm.jpeg';
import imgCatVariedades from '../assets/Categorias_menu/catalogo-variedades-regalos-geek-y-originales.jpeg';

import imgNavidadBolasNombres from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/bolas_navidad_nombres_flotantes_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadPesebreLove from '../assets/Seasons/Merry_christmas/recursos_pesebre_navideno_impresion_3d_regalo_breaklab/pesebre_navideno_love_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadHuellasMascotas from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/colgantes_navidenos_huellas_mascotas_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadJengibreMickey from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/adornos_navidad_jengibre_mickey_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadEsferasGrinch from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/esferas_navidenas_grinch_personalizadas_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadRenos from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/figuras_navidad_renos_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadSantaClaus from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/colgantes_navidad_santa_claus_personalizados_impresion_3d_regalo_breaklab.jpeg';
import imgNavidadSueteres from '../assets/Seasons/Merry_christmas/recursos_colgantes_navidenos_personalizados_impresion_3d_regalo_breaklab/sueteres_navidenos_colgantes_personalizados_impresion_3d_regalo_breaklab.jpeg';


export const SECTION_CONFIG = {
    navidad: {
        key: 'navidad',
        title: 'ESPECIAL NAVIDAD 🎄',
        icon: '🎄',
        allLabel: 'Especial de Navidad',
        allLink: '/categoria/especial-navidad',
        items: [
            { id: "esferas-navidad-nombres-flotantes-3d", label: "Esferas Nombres 3D", image: imgNavidadBolasNombres },
            { id: "pesebre-navideno-sagrada-familia-love-3d", label: "Pesebre LOVE 3D", image: imgNavidadPesebreLove },
            { id: "colgante-navidad-huellita-mascota-3d", label: "Huellas Mascotas 3D", image: imgNavidadHuellasMascotas },
            { id: "adornos-navidad-jengibre-mickey-minnie-3d", label: "Jengibre Mickey 3D", image: imgNavidadJengibreMickey },
            { id: "esferas-navidenas-grinch-3d", label: "Esferas Grinch 3D", image: imgNavidadEsferasGrinch },
            { id: "colgantes-navidad-renos-personalizados-3d", label: "Renos Navideños 3D", image: imgNavidadRenos },
            { id: "colgantes-navidad-santa-claus-frosty-3d", label: "Santa y Frosty 3D", image: imgNavidadSantaClaus },
            { id: "sueteres-navidenos-ugly-sweater-3d", label: "Mini Suéteres 3D", image: imgNavidadSueteres }
        ]
    },
    boxs: {
        key: 'boxs',
        title: 'BOXS Y KITS',
        icon: '🎁',
        allLabel: 'Todos los Boxs & Kits',
        allLink: '/Boxs',
        items: [
            { id: "kit-pareja-dragon", label: "Kit Pareja Dragón", image: imgDragonSet },
            { id: "box-tematicas", label: "Boxs Temáticas", image: imgBoxTematica }
        ]
    },
    combos: {
        key: 'combos',
        title: 'PACKS FAN',
        icon: '☕',
        allLabel: 'Todos los Packs Fan',
        allLink: '/Combos',
        items: [
            { id: "combo-avengers", label: "Pack Avengers", image: imgComboAvengers },
            { id: "combo-batman", label: "Pack Batman", image: imgComboBatman },
            { id: "combo-bob-esponja", label: "Pack Bob Esponja", image: imgComboBobEsponja },
            { id: "combo-caballeros-del-zodiaco", label: "Pack Caballeros", image: imgComboCaballeros },
            { id: "combo-friends", label: "Pack Friends", image: imgComboFriends },
            { id: "combo-looney-tunes", label: "Pack Looney Tunes", image: imgComboLooneyTunes },
            { id: "combo-los-simpson", label: "Pack Los Simpson", image: imgComboLosSimpson },
            { id: "combo-mugs-one-piece", label: "Pack One Piece", image: imgComboOnePiece }
        ]
    },
    personalizamos: {
        key: 'personalizamos',
        title: 'PERSONALIZAMOS',
        icon: '🎨',
        allLabel: 'Todos los Personalizados',
        allLink: '/Personalizamos',
        items: [
            { id: "mugs-personalizados", label: "Mugs Personalizados", image: imgCatMugs },
            { id: "mug-color-interno-corazon", label: "Mug Color Interno", image: imgMugCorazon },
            { id: "vasos-personalizados", label: "Vasos Personalizados", image: imgCatVasos },
            { id: "llaveros", label: "Llaveros (Todos)", image: imgCatLlaveros },
            { id: "llaveros-impresion-3d", label: "Llaveros Impresión 3D", image: imgLlaveros3D },
            { id: "llaveros-acrilicos-personalizados", label: "Llaveros Acrílicos Personalizados", image: imgLlaverosAcrilicos },
            { id: "llaveros-metalizados-personalizados", label: "Llaveros Metalizados Personalizados", image: imgLlaverosMetalizados },
            { id: "rompecabezas", label: "Rompecabezas", image: imgCatRompecabezas },
            { id: "figuras-3d", label: "Figuras 3D", image: imgCatFiguras3D },
            { id: "soportes", label: "Soportes Celular", image: imgSoportes },
            { id: "variedades", label: "Variedades", image: imgCatVariedades }
        ]
    }
};

export const getActiveSectionKey = (activeCategoryId, explicitSection) => {
    if (explicitSection && SECTION_CONFIG[explicitSection]) {
        return explicitSection;
    }
    if (!activeCategoryId) return 'boxs';

    const normalized = String(activeCategoryId).toLowerCase();
    // Comprobación de Especial Navidad
    if (
        normalized === 'navidad' ||
        normalized === 'especial-navidad' ||
        normalized.includes('navidad') ||
        normalized.includes('christmas')
    ) {
        return 'navidad';
    }


    // Comprobación de Boxs y Kits
    if (
        normalized === 'boxs' ||
        normalized === 'box' ||
        SECTION_CONFIG.boxs.items.some(it => it.id === normalized)
    ) {
        return 'boxs';
    }

    // Comprobación de Combos / Packs Fan
    if (
        normalized === 'combos' ||
        normalized === 'packs' ||
        normalized.startsWith('combo-') ||
        SECTION_CONFIG.combos.items.some(it => it.id === normalized)
    ) {
        return 'combos';
    }

    // Comprobación de Personalizamos
    if (
        normalized === 'personalizamos' ||
        normalized === 'personalizados' ||
        SECTION_CONFIG.personalizamos.items.some(it => it.id === normalized || normalized.startsWith(it.id))
    ) {
        return 'personalizamos';
    }

    // Heurísticas de rescate
    if (normalized.includes('box') || normalized.includes('dragon')) {
        return 'boxs';
    }
    if (normalized.includes('pack') || normalized.includes('combo')) {
        return 'combos';
    }
    return 'personalizamos';
};

export const isCategoryActive = (currentId, itemId) => {
    if (!currentId) return false;
    if (currentId === itemId) return true;
    if (itemId === 'rompecabezas' && currentId.startsWith('rompecabezas')) return true;
    if (itemId === 'figuras-3d' && (currentId.startsWith('figuras-3d') || (currentId.includes('3d') && !currentId.includes('llavero')))) return true;
    if (itemId === 'llaveros-impresion-3d' && (currentId === 'llaveros-impresion-3d' || currentId === 'llaveros-3d')) return true;
    if (itemId === 'llaveros-acrilicos-personalizados' && (currentId === 'llaveros-acrilicos-personalizados' || currentId === 'llaveros-acrilicos')) return true;
    if (itemId === 'llaveros-metalizados-personalizados' && (currentId === 'llaveros-metalizados-personalizados' || currentId === 'llaveros-metalicos')) return true;
    if (itemId === 'llaveros' && currentId === 'llaveros') return true;
    return false;
};

// Accesos alternativos entre departamentos principales
const OTHER_SECTIONS_INFO = {
    boxs: [
        { key: 'navidad', label: 'Especial Navidad', icon: '🎄', link: '/categoria/especial-navidad' },
        { key: 'combos', label: 'Packs Fan', icon: '☕', link: '/Combos' },
        { key: 'personalizamos', label: 'Personalizados', icon: '🎨', link: '/Personalizamos' }
    ],
    combos: [
        { key: 'navidad', label: 'Especial Navidad', icon: '🎄', link: '/categoria/especial-navidad' },
        { key: 'boxs', label: 'Boxs y Kits', icon: '🎁', link: '/Boxs' },
        { key: 'personalizamos', label: 'Personalizados', icon: '🎨', link: '/Personalizamos' }
    ],
    personalizamos: [
        { key: 'navidad', label: 'Especial Navidad', icon: '🎄', link: '/categoria/especial-navidad' },
        { key: 'boxs', label: 'Boxs y Kits', icon: '🎁', link: '/Boxs' },
        { key: 'combos', label: 'Packs Fan', icon: '☕', link: '/Combos' }
    ],
    navidad: [
        { key: 'boxs', label: 'Boxs y Kits', icon: '🎁', link: '/Boxs' },
        { key: 'personalizamos', label: 'Personalizados', icon: '🎨', link: '/Personalizamos' },
        { key: 'combos', label: 'Packs Fan', icon: '☕', link: '/Combos' }
    ]
};

export function CategorySidebar({ activeCategoryId, sectionKey, isOpen, onClose }) {
    const currentSectionKey = getActiveSectionKey(activeCategoryId, sectionKey);
    const currentSection = SECTION_CONFIG[currentSectionKey] || SECTION_CONFIG.boxs;
    const otherSections = OTHER_SECTIONS_INFO[currentSectionKey] || [];
    const isAllActive = activeCategoryId === currentSection.key;

    return (
        <>
            <aside className={`${styles.sidebar} ${isOpen ? styles.drawerOpen : ''}`} aria-label="Menú de categorías">
                <div className={styles.drawerHeader}>
                    <span className={styles.drawerTitle}>{currentSection.title}</span>
                    {onClose && (
                        <button
                            type="button"
                            className={styles.drawerCloseBtn}
                            onClick={onClose}
                            aria-label="Cerrar menú de categorías"
                        >
                            ✕
                        </button>
                    )}
                </div>

                <div className={styles.sidebarInner}>
                    {/* Botón superior contextual para ver toda la sección principal (reemplaza 'Los más pedidos') */}
                    <Link
                        to={currentSection.allLink}
                        className={`${styles.topActionBtn} ${isAllActive ? styles.topActionBtnActive : ''}`}
                        onClick={onClose}
                    >
                        <span className={styles.topActionIcon}>{currentSection.icon}</span>
                        <span className={styles.topActionLabel}>{currentSection.allLabel}</span>
                    </Link>

                    {/* Cabecera de la sección activa */}
                    <div className={styles.sectionHeader}>
                        <h3 className={styles.sectionTitle}>
                            <span className={styles.sectionDot} aria-hidden="true" />
                            {currentSection.title}
                        </h3>
                    </div>

                    {/* Lista exclusiva de categorías de ESTA sección (no saturada) */}
                    <ul className={styles.categoryList}>
                        {currentSection.items.map((item) => {
                            const count = getCategoryProducts(item.id).length;
                            const active = isCategoryActive(activeCategoryId, item.id);
                            return (
                                <li key={item.id} className={styles.categoryItem}>
                                    <Link
                                        to={`/categoria/${item.id}`}
                                        className={`${styles.categoryLink} ${active ? styles.categoryLinkActive : ''}`}
                                        onClick={onClose}
                                    >
                                        <div className={styles.categoryLeft}>
                                            <span className={styles.categoryThumbWrapper}>
                                                <img
                                                    src={item.image}
                                                    alt=""
                                                    className={styles.categoryThumb}
                                                    loading="lazy"
                                                />
                                            </span>
                                            <span className={styles.categoryName}>{item.label}</span>
                                        </div>
                                        <span className={styles.categoryCount}>{count}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Accesos rápidos discretos a otras secciones para navegar sin saturar */}
                    {otherSections.length > 0 && (
                        <div className={styles.otherSectionsContainer}>
                            <div className={styles.otherSectionsDivider} />
                            <div className={styles.otherSectionsTitle}>Otras secciones</div>
                            <div className={styles.otherSectionsList}>
                                {otherSections.map((sec) => (
                                    <Link
                                        key={sec.key}
                                        to={sec.link}
                                        className={styles.otherSectionLink}
                                        onClick={onClose}
                                    >
                                        <span className={styles.otherSectionLeft}>
                                            <span className={styles.otherSectionIcon}>{sec.icon}</span>
                                            <span>{sec.label}</span>
                                        </span>
                                        <span className={styles.otherSectionArrow}>➔</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </aside>

            {isOpen && (
                <div
                    className={styles.drawerBackdrop}
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}
        </>
    );
}
