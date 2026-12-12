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
import imgAccesorios3D from '../assets/Products/Variedades/colgador-3d-huevo-frito/colgador-pared-huevo-frito-impresion-3d.jpeg';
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
    combos: {
        key: 'combos',
        title: 'PACKS & KITS',
        icon: '☕',
        allLabel: 'Todos los Packs & Kits',
        allLink: '/Combos',
        items: [
            { id: "kit-pareja-dragon", label: "Kit Pareja Dragón", image: imgDragonSet },
            { id: "box-tematicas", label: "Boxs Temáticas", image: imgBoxTematica },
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
    impresiones3d: {
        key: 'impresiones3d',
        title: 'IMPRESIONES 3D',
        icon: '🖨️',
        allLabel: 'Todo en Impresión 3D',
        allLink: '/Impresiones3D',
        items: [
            { id: "figuras-3d", label: "Figuras 3D", image: imgCatFiguras3D },
            { id: "llaveros-impresion-3d", label: "Llaveros Impresión 3D", image: imgLlaveros3D },
            { id: "soportes", label: "Soportes 3D", image: imgSoportes },
            { id: "accesorios-3d", label: "Accesorios y Decoración 3D", image: imgAccesorios3D }
        ]
    },
    sublimacion: {
        key: 'sublimacion',
        title: 'SUBLIMACIÓN',
        icon: '🎨',
        allLabel: 'Todo en Sublimación',
        allLink: '/Sublimacion',
        items: [
            { id: "mugs-personalizados", label: "Mugs Personalizados", image: imgCatMugs },
            { id: "mug-color-interno-corazon", label: "Mug Color Interno", image: imgMugCorazon },
            { id: "vasos-personalizados", label: "Vasos Personalizados", image: imgCatVasos },
            { id: "rompecabezas", label: "Rompecabezas", image: imgCatRompecabezas },
            { id: "llaveros-sublimacion", label: "Llaveros Sublimados", image: imgCatLlaveros },
            { id: "llaveros-acrilicos-personalizados", label: "Llaveros Acrílicos", image: imgLlaverosAcrilicos },
            { id: "llaveros-metalizados-personalizados", label: "Llaveros Metalizados", image: imgLlaverosMetalizados },
            { id: "variedades", label: "Detalles y Variedades", image: imgCatVariedades }
        ]
    }
};

export const getActiveSectionKey = (activeCategoryId, explicitSection) => {
    if (explicitSection && SECTION_CONFIG[explicitSection]) {
        return explicitSection;
    }
    if (!activeCategoryId) return 'impresiones3d';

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

    // Comprobación de Combos / Packs & Kits
    if (
        normalized === 'combos' ||
        normalized === 'packs' ||
        normalized === 'boxs' ||
        normalized === 'box' ||
        normalized.startsWith('combo-') ||
        SECTION_CONFIG.combos.items.some(it => it.id === normalized)
    ) {
        return 'combos';
    }

    // Comprobación de Impresiones 3D
    if (
        normalized === 'impresiones-3d' ||
        normalized === 'impresiones3d' ||
        normalized === 'llaveros-3d' ||
        normalized === 'llaveros-impresion-3d' ||
        normalized === 'accesorios-3d' ||
        normalized.startsWith('figuras-3d') ||
        normalized.startsWith('soporte') ||
        SECTION_CONFIG.impresiones3d.items.some(it => it.id === normalized)
    ) {
        return 'impresiones3d';
    }

    // Comprobación de Sublimación
    if (
        normalized === 'sublimacion' ||
        normalized === 'personalizamos' ||
        normalized === 'personalizados' ||
        normalized === 'llaveros' ||
        normalized.startsWith('rompecabezas') ||
        SECTION_CONFIG.sublimacion.items.some(it => it.id === normalized || normalized.startsWith(it.id))
    ) {
        return 'sublimacion';
    }

    // Heurísticas de rescate
    if (normalized.includes('3d') || normalized.includes('soporte')) {
        return 'impresiones3d';
    }
    if (normalized.includes('box') || normalized.includes('dragon') || normalized.includes('pack') || normalized.includes('combo')) {
        return 'combos';
    }
    return 'sublimacion';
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
    combos: [
        { key: 'navidad', label: 'Especial Navidad', icon: '🎄', link: '/categoria/especial-navidad' },
        { key: 'impresiones3d', label: 'Impresiones 3D', icon: '🖨️', link: '/Impresiones3D' },
        { key: 'sublimacion', label: 'Sublimación', icon: '🎨', link: '/Sublimacion' }
    ],
    impresiones3d: [
        { key: 'navidad', label: 'Especial Navidad', icon: '🎄', link: '/categoria/especial-navidad' },
        { key: 'sublimacion', label: 'Sublimación', icon: '🎨', link: '/Sublimacion' },
        { key: 'combos', label: 'Packs & Kits', icon: '☕', link: '/Combos' }
    ],
    sublimacion: [
        { key: 'navidad', label: 'Especial Navidad', icon: '🎄', link: '/categoria/especial-navidad' },
        { key: 'impresiones3d', label: 'Impresiones 3D', icon: '🖨️', link: '/Impresiones3D' },
        { key: 'combos', label: 'Packs & Kits', icon: '☕', link: '/Combos' }
    ],
    navidad: [
        { key: 'impresiones3d', label: 'Impresiones 3D', icon: '🖨️', link: '/Impresiones3D' },
        { key: 'sublimacion', label: 'Sublimación', icon: '🎨', link: '/Sublimacion' },
        { key: 'combos', label: 'Packs & Kits', icon: '☕', link: '/Combos' }
    ]
};

export function CategorySidebar({ activeCategoryId, sectionKey, isOpen, onClose }) {
    const currentSectionKey = getActiveSectionKey(activeCategoryId, sectionKey);
    const currentSection = SECTION_CONFIG[currentSectionKey] || SECTION_CONFIG.combos;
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
