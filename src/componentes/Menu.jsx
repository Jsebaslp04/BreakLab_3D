import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Menu.module.css";
import break_lab_logo from "../assets/break_lab.webp";
import search from "../assets/search.webp";
import facebook from "../assets/facebook.webp";
import instagram from "../assets/instagram.webp";
import tiktok from "../assets/tiktok.webp";
import whatsapp from "../assets/whatsapp.webp";
import qr from "../assets/qr_scan.webp";
import carrito from "../assets/shopping_cart.webp";
import home from "../assets/home.webp";
import personalizacion from "../assets/personalizacion.webp";
import contacto from "../assets/contacto.webp";
import imgComboAvengers from "../assets/banner-combos-mugs-coleccionables-breaklab/taza-heroes-comic-marvel-dc-vengadores-breaklab.webp";
import imgComboBatman from "../assets/banner-combos-mugs-coleccionables-breaklab/mug-batman-logo-rojo-negro-the-batman-breaklab.webp";
import imgComboBobEsponja from "../assets/Products/Combos_mugs/Combo_bob_esponja/taza-bob-esponja-patricio-pirata-grupo.webp";
import imgComboCaballeros from "../assets/banner-combos-mugs-coleccionables-breaklab/mug-caballeros-zodiaco-saint-seiya-coleccion-breaklab.webp";
import imgComboFriends from "../assets/banner-combos-mugs-coleccionables-breaklab/taza-friends-central-perk-logo-coleccionable-breaklab.webp";
import imgComboLooneyTunes from "../assets/banner-combos-mugs-coleccionables-breaklab/tazas-looney-tunes-piolin-taz-coleccion-breaklab.webp";
import imgComboLosSimpson from "../assets/banner-combos-mugs-coleccionables-breaklab/tazas-los-simpson-familia-edicion-especial-breaklab.webp";
import imgComboOnePiece from "../assets/banner-combos-mugs-coleccionables-breaklab/mug-one-piece-luffy-zoro-chopper-coleccionable-breaklab.webp";
import { useCart } from "./context/CartContext";
import { PRODUCTS_DB, imgDragonSet, imgBoxTematica, formatPrice } from "../data/products";

export const Menu = () => {
    const location = useLocation();
    const { setIsCartOpen, cartItems } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [drawerSections, setDrawerSections] = useState({
        combos: false,
        impresiones3d: false,
        sublimacion: false
    });

    const toggleDrawerSection = (section) => {
        setDrawerSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        // Clear focus on page change to close any focused menus or dropdowns
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
    }, [location]);

    const isActive = (path) => location.pathname === path;

    // Catálogo completo y deduplicado de todos los productos disponibles
    const allCatalogProducts = React.useMemo(() => {
        const seen = new Set();
        const list = [];
        for (const [category, items] of Object.entries(PRODUCTS_DB)) {
            for (const item of items) {
                if (!item || !item.id || seen.has(item.id)) continue;
                seen.add(item.id);
                list.push({
                    ...item,
                    category,
                    categoryLabel: category.replace(/-/g, " ")
                });
            }
        }
        return list;
    }, []);

    const normalizeSearchText = (str) =>
        (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    const tokenMatchesTarget = (target, token) => {
        if (!target || !token) return false;
        if (target.includes(token)) return true;
        // Tolerancia de singular y plural en español
        if (token.length >= 3) {
            if (token.endsWith('s') && target.includes(token.slice(0, -1))) return true;
            if (token.endsWith('es') && target.includes(token.slice(0, -2))) return true;
            if (!token.endsWith('s') && target.includes(token + 's')) return true;
            if (token.startsWith('navid') && target.includes('navid')) return true;
            if (token.startsWith('regal') && target.includes('regal')) return true;
            if (token.startsWith('personaliz') && target.includes('personaliz')) return true;
        }
        // Sinónimos y equivalencias comunes
        if ((token === 'taza' || token === 'tazas') && (target.includes('mug') || target.includes('vaso') || target.includes('pocillo'))) return true;
        if ((token === 'mug' || token === 'mugs') && (target.includes('taza') || target.includes('vaso') || target.includes('pocillo'))) return true;
        if (token === 'box' && (target.includes('caja') || target.includes('kit'))) return true;
        if ((token === 'caja' || token === 'cajas') && target.includes('box')) return true;
        if ((token === 'impresion' || token === 'impresiones' || token === 'personalizado' || token === 'personalizados') && (target.includes('3d') || target.includes('personaliz') || target.includes('mug'))) return true;
        if (token === '3d' && (target.includes('figura') || target.includes('impresion') || target.includes('fidget') || target.includes('articulado'))) return true;
        if ((token === 'figura' || token === 'figuras') && target.includes('3d')) return true;
        if ((token === 'navidad' || token === 'navideno' || token === 'navidena') && (target.includes('pesebre') || target.includes('esfera') || target.includes('jengibre') || target.includes('reno') || target.includes('santa') || target.includes('sueter'))) return true;
        if ((token === 'perro' || token === 'gato' || token === 'mascota' || token === 'mascotas') && (target.includes('huella') || target.includes('mascota') || target.includes('perro') || target.includes('gato') || target.includes('placa'))) return true;
        if ((token === 'pareja' || token === 'parejas' || token === 'novios' || token === 'amor') && (target.includes('corazon') || target.includes('dragon') || target.includes('pareja'))) return true;
        if ((token === 'puzzle' || token === 'puzzles') && target.includes('rompecabezas')) return true;
        if ((token === 'rompecabezas' || token === 'rompecabeza') && (target.includes('puzzle') || target.includes('magnetico'))) return true;
        return false;
    };

    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        const trimmed = query.trim();
        if (trimmed === "") {
            setSearchResults([]);
            return;
        }

        const normalizedQuery = normalizeSearchText(trimmed);
        const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

        const scored = [];
        for (const product of allCatalogProducts) {
            const nameNorm = normalizeSearchText(product.name);
            const subNorm = normalizeSearchText(product.subtitle);
            const descNorm = normalizeSearchText(product.description);
            const catNorm = normalizeSearchText(product.categoryLabel);
            const fullNorm = `${nameNorm} ${subNorm} ${descNorm} ${catNorm} ${product.id}`;

            const matchesAll = tokens.every(token => tokenMatchesTarget(fullNorm, token));
            if (matchesAll) {
                let score = 0;
                if (nameNorm === normalizedQuery) score += 100;
                else if (nameNorm.startsWith(normalizedQuery)) score += 60;
                else if (nameNorm.includes(normalizedQuery)) score += 40;
                else if (tokens.every(t => nameNorm.includes(t))) score += 30;

                if (catNorm.includes(normalizedQuery)) score += 20;
                if (subNorm.includes(normalizedQuery)) score += 10;
                if (product.isNew) score += 5;

                scored.push({ product, score });
            }
        }

        scored.sort((a, b) => b.score - a.score);
        setSearchResults(scored.map(s => s.product).slice(0, 24));
    };

    const handleSuggestionClick = () => {
        setSearchQuery("");
        setSearchResults([]);
    };

    // Detect active category either from category page or product details page
    let activeCategory = null;
    if (location.pathname.startsWith("/categoria/")) {
        activeCategory = location.pathname.split("/")[2];
    } else if (location.pathname.startsWith("/producto/")) {
        const productId = location.pathname.split("/")[2];
        for (const cat in PRODUCTS_DB) {
            if (PRODUCTS_DB[cat].some(p => p.id === productId)) {
                activeCategory = cat;
                break;
            }
        }
    }

    const combosCategories = [
        'kit-pareja-dragon', 'box-tematicas',
        'combo-avengers', 'combo-batman', 'combo-bob-esponja', 'combo-caballeros-del-zodiaco',
        'combo-friends', 'combo-looney-tunes', 'combo-los-simpson', 'combo-mugs-one-piece'
    ];

    const impresiones3dCategories = [
        'impresiones-3d', 'figuras-3d', 'soportes', 'accesorios-3d',
        'especial-navidad', 'navidad',
        'llaveros-3d', 'llaveros-impresion-3d',
        'figuras-3d-bowser', 'figuras-3d-gengar', 'figuras-3d-pokebola',
        'figuras-3d-mewtwo', 'figuras-3d-t-rex',
        'figuras-3d-silvestre-piolin', 'figuras-3d-tom-y-jerry', 'figuras-3d-inspector-gadget', 'figuras-3d-bugs-bunny-superman', 'figuras-3d-oliver-atom', 'figuras-3d-pato-lucas-batman', 'figuras-3d-coyote-batman', 'figuras-3d-coyote-correcaminos',
        'figuras-3d-anime-coleccion', 'figuras-3d-et-extraterrestre', 'figuras-3d-pantera-rosa',
        'figuras-3d-conde-patula-clasico', 'figuras-3d-estrella-fidget',
        'soporte-porta-control-gta-vi'
    ];

    const sublimacionCategories = [
        'sublimacion', 'personalizamos',
        'mugs-personalizados', 'mug-color-interno-corazon', 'vasos-personalizados', 'termos-personalizados',
        'llaveros', 'llaveros-sublimacion',
        'llaveros-acrilicos', 'llaveros-acrilicos-personalizados',
        'llaveros-metalicos', 'llaveros-metalizados-personalizados',
        'llaveros-mdf', 'llaveros-mdf-personalizados',
        'rompecabezas', 'rompecabezas-personalizados', 'rompecabezas-magneticos',
        'rompecabezas-carton', 'rompecabezas-mdf', 'variedades',
        'pad-mouses', 'portarretratos', 'lamparas', 'relojes', 'cojines', 'mascotas', 'placas-mascotas'
    ];

    const isCombosActive = isActive("/Combos") || isActive("/Packs") || isActive("/packs") || isActive("/combos") ||
        isActive("/Boxs") || isActive("/box") || isActive("/Box") ||
        (activeCategory && (activeCategory === "combos" || activeCategory === "packs" || activeCategory === "boxs" || activeCategory === "box" || combosCategories.includes(activeCategory)));

    const isImpresiones3dActive = isActive("/Impresiones3D") || isActive("/impresiones-3d") || isActive("/impresiones3d") ||
        isActive("/categoria/especial-navidad") || isActive("/Navidad") || isActive("/navidad") ||
        (activeCategory && (impresiones3dCategories.includes(activeCategory) || activeCategory.startsWith("figuras-3d") || activeCategory.includes("navidad")));

    const isSublimacionActive = isActive("/Sublimacion") || isActive("/sublimacion") || isActive("/Personalizamos") ||
        isActive("/Rompecabezas") || isActive("/rompecabezas") || isActive("/Variedades") || isActive("/variedades") ||
        (activeCategory && (sublimacionCategories.includes(activeCategory) || activeCategory.startsWith("rompecabezas")));

    return (
        <header className={styles.header}>
            <div className={styles.headerLogo}>
                <button
                    className={`${styles.hamburgerBtn} ${isMenuOpen ? styles.hamburgerActive : ''}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Abrir menú"
                    aria-expanded={isMenuOpen}
                >
                    <span className={styles.hamburgerLine}></span>
                    <span className={styles.hamburgerLine}></span>
                    <span className={styles.hamburgerLine}></span>
                </button>

                <Link to="/" className={styles.logoSection}>
                    <span className={styles.logoIcon}>
                        <img src={break_lab_logo} alt="Logo de BreakLab 3D - Impresión 3D en PLA multicolor, sublimación y regalos personalizados en Bogotá" width="128" height="128" decoding="async" fetchPriority="high" />
                    </span>
                    <div className={styles.logoText}>
                        <strong className={styles.title}>BreakLab 3D</strong>
                        <p className={styles.subtitle}>Impresiones y Personalizados</p>
                    </div>
                </Link>

                <div className={styles.searchBar}>
                    <input
                        type="text"
                        placeholder="Buscar productos (Navidad, Mugs, 3D, Personalizados...)"
                        aria-label="Buscar productos en BreakLab 3D"
                        className={styles.searchInput}
                        value={searchQuery}
                        onChange={handleSearchChange}
                        onFocus={() => {
                            if (searchQuery.trim() && searchResults.length === 0) {
                                handleSearchChange({ target: { value: searchQuery } });
                            }
                        }}
                    />
                    <button type="button" className={styles.searchButton} aria-label="Buscar productos">
                        <img src={search} alt="Buscar" width="20" height="20" decoding="async" />
                    </button>

                    {searchQuery.trim().length > 0 && (
                        <div className={styles.searchDropdown}>
                            {searchResults.length > 0 ? (
                                <>
                                    <div className={styles.searchDropdownHeader}>
                                        <span>Productos disponibles: <strong>{searchResults.length}</strong></span>
                                        <button type="button" className={styles.searchCloseBtn} onClick={handleSuggestionClick} aria-label="Cerrar búsqueda">✕</button>
                                    </div>
                                    <div className={styles.searchResultsList}>
                                        {searchResults.map(product => (
                                            <Link
                                                key={product.id}
                                                to={`/producto/${product.id}`}
                                                className={styles.searchResultItem}
                                                onClick={handleSuggestionClick}
                                            >
                                                <img src={product.image} alt={`${product.name} - Producto personalizado BreakLab 3D`} className={styles.searchResultImage} width="40" height="40" loading="lazy" decoding="async" />
                                                <div className={styles.searchResultInfo}>
                                                    <span className={styles.searchResultName}>{product.name}</span>
                                                    <span className={styles.searchResultSubtitle}>{product.subtitle}</span>
                                                    <span className={styles.searchResultPrice}>
                                                        {product.price != null ? `$${formatPrice(product.price)}` : 'A cotizar'}
                                                    </span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className={styles.searchEmpty}>
                                    <p className={styles.searchEmptyTitle}>No encontramos resultados para <strong>"{searchQuery}"</strong></p>
                                    <p className={styles.searchEmptyHint}>Prueba buscando: <em>Navidad, Mugs, Rompecabezas, Figuras 3D, Boxs...</em></p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className={styles.headerActions}>
                    <Link to="/carrito" className={`${styles.iconBtn} ${styles.cartBtn}`} aria-label={`Carrito de compras, ${cartCount} productos`}>
                        <img src={carrito} alt="Carrito de compras BreakLab" width="24" height="24" decoding="async" />
                        {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
                    </Link>
                </div>
            </div>

            <nav className={styles.navContainer} aria-label="Navegación principal">
                <div className={styles.navInner}>
                    <Link to="/" className={`${styles.navLink} ${isActive("/") ? styles.active : ""}`}>
                        <span className={styles.navEmoji}><img src={home} alt="Inicio" width="24" height="24" decoding="async" /></span> Inicio
                    </Link>

                    <div className={styles.dropdownContainer}>
                        <Link to="/Combos" className={`${styles.navLink} ${isCombosActive ? styles.active : ""}`}>
                            <span className={styles.navEmoji} style={{ fontSize: '1.4rem', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>☕</span> Packs <span className={styles.arrowIcon}>▼</span>
                        </Link>
                        <div className={`${styles.dropdownMenu} ${styles.megaMenuCombos}`}>
                            <div className={styles.megaContainer}>
                                <div className={styles.megaGridCombos}>
                                    <Link to="/producto/kit-regalo-como-entrenar-a-tu-dragon" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgDragonSet} alt="Kit Pareja Dragón" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Kit Dragón <span className={styles.badgeNew}>Nuevo</span></span>
                                            <span className={styles.megaDesc}>Chimuelo y Furia Luminosa con puzzle musical Spotify.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/box-tematica-one-piece" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgBoxTematica} alt="Boxs Temáticas" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Boxs Temáticas</span>
                                            <span className={styles.megaDesc}>Anime, series y superhéroes personalizados al 100%.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/combo-avengers-completo" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgComboAvengers} alt="Pack Avengers" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Pack Avengers</span>
                                            <span className={styles.megaDesc}>Poder y sabor para fanáticos de Marvel.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/combo-batman-the-batman-rojo-grupo" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgComboBatman} alt="Pack Batman" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Pack Batman</span>
                                            <span className={styles.megaDesc}>Un estilo oscuro directo de Gótica.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/combo-bob-esponja-bob-esponja-patricio-pirata-grupo" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgComboBobEsponja} alt="Pack Bob Esponja" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Pack Bob Esponja</span>
                                            <span className={styles.megaDesc}>Diversión marina sublimada en cerámica de alta calidad.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/combo-caballeros-del-zodiaco-completo" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgComboCaballeros} alt="Pack Caballeros" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Pack Caballeros</span>
                                            <span className={styles.megaDesc}>Lleva tu nostalgia al nivel del cosmos.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/combo-friends-completo" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgComboFriends} alt="Pack Friends" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Pack Friends</span>
                                            <span className={styles.megaDesc}>Ideal para compartir con tus mejores amigos.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/combo-looney-tunes-completo" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgComboLooneyTunes} alt="Pack Looney Tunes" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Mugs Looney Tunes</span>
                                            <span className={styles.megaDesc}>Sabor clásico y divertido con Bugs Bunny.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/combo-los-simpson-completo" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgComboLosSimpson} alt="Pack Los Simpson" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Pack Los Simpson</span>
                                            <span className={styles.megaDesc}>¡D'oh! El pack para fans de Springfield.</span>
                                        </div>
                                    </Link>
                                    <Link to="/producto/combo-mugs-one-piece-completo" className={styles.megaItem}>
                                        <span className={styles.megaIconImage}>
                                            <img src={imgComboOnePiece} alt="Pack One Piece" className={styles.megaThumb} width="48" height="48" loading="lazy" decoding="async" />
                                        </span>
                                        <div className={styles.megaInfo}>
                                            <span className={styles.megaTitle}>Pack One Piece</span>
                                            <span className={styles.megaDesc}>Embárcate en una aventura pirata de sabor.</span>
                                        </div>
                                    </Link>
                                </div>
                                <div className={styles.megaFeaturedCombos}>
                                    <div className={styles.featuredContent}>
                                        <span className={styles.featuredEmoji}>⚡</span>
                                        <p className={styles.featuredTitle}>Packs Fan</p>
                                        <p className={styles.featuredText}>Tus personajes y series favoritos en tazas y cajas sorpresa especiales.</p>
                                        <Link to="/Combos" className={styles.featuredBtn}>Ver Todos →</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.dropdownContainer}>
                        <Link to="/Impresiones3D" className={`${styles.navLink} ${isImpresiones3dActive ? styles.active : ""}`}>
                            <span className={styles.navEmoji} style={{ fontSize: '1.35rem', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🖨️</span> Impresiones 3D <span className={styles.arrowIcon}>▼</span>
                        </Link>
                        <div className={`${styles.dropdownMenu} ${styles.megaMenuBoxs}`}>
                            <div className={styles.megaContainer}>
                                <div className={styles.megaColumn} style={{ flex: 1 }}>
                                    <span className={styles.megaColumnHeader}>🖨️ Catálogo 3D</span>
                                    <Link to="/categoria/figuras-3d" className={styles.megaSubItem}>🤖 Figuras 3D Coleccionables</Link>
                                    <Link to="/categoria/llaveros-impresion-3d" className={styles.megaSubItem}>👾 Llaveros Impresión 3D</Link>
                                    <Link to="/categoria/soportes" className={styles.megaSubItem}>📱 Soportes de Controles y Celulares</Link>
                                    <Link to="/categoria/accesorios-3d" className={styles.megaSubItem}>🏠 Hogar y Decoración 3D</Link>
                                    <Link to="/categoria/especial-navidad" className={styles.megaSubItem}>🎄 Especial Navidad <span className={styles.badgeNavidad}>Nuevo</span></Link>
                                </div>
                                <div className={styles.megaFeaturedPersonalizamos}>
                                    <div className={styles.featuredContent}>
                                        <span className={styles.featuredEmoji}>🖨️</span>
                                        <p className={styles.featuredTitle}>Taller 3D</p>
                                        <p className={styles.featuredText}>Piezas coleccionables y funcionales impresas en 3D con acabado de precisión.</p>
                                        <Link to="/Impresiones3D" className={styles.featuredBtn}>Ver Todo 3D →</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.dropdownContainer}>
                        <Link to="/Sublimacion" className={`${styles.navLink} ${isSublimacionActive ? styles.active : ""}`}>
                            <span className={styles.navEmoji}><img src={personalizacion} alt="Sublimación y personalizados" width="24" height="24" decoding="async" /></span> Sublimación <span className={styles.arrowIcon}>▼</span>
                        </Link>
                        <div className={`${styles.dropdownMenu} ${styles.megaMenuPersonalizamos}`}>
                            <div className={styles.megaContainer}>
                                <div className={styles.megaColumnsPersonalizamos} style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                                    <div className={styles.megaColumn}>
                                        <span className={styles.megaColumnHeader}>☕ Mugs, Vasos y Puzzles</span>
                                        <Link to="/categoria/mugs-personalizados" className={styles.megaSubItem}>Mugs Personalizados</Link>
                                        <Link to="/categoria/vasos-personalizados" className={styles.megaSubItem}>Vasos Personalizados</Link>
                                        <Link to="/categoria/termos-personalizados" className={styles.megaSubItem}>Termos Personalizados</Link>
                                        <Link to="/categoria/rompecabezas" className={styles.megaSubItem}>Rompecabezas</Link>
                                    </div>
                                    <div className={styles.megaColumn}>
                                        <span className={styles.megaColumnHeader}>🔑 Llaveros y Detalles</span>
                                        <Link to="/categoria/llaveros-sublimacion" className={styles.megaSubItem}>Llaveros Sublimados</Link>
                                        <Link to="/categoria/variedades" className={styles.megaSubItem}>Detalles y Variedades</Link>
                                    </div>
                                </div>
                                <div className={styles.megaFeaturedPersonalizamos}>
                                    <div className={styles.featuredContent}>
                                        <span className={styles.featuredEmoji}>✨</span>
                                        <p className={styles.featuredTitle}>Sublimación HD</p>
                                        <p className={styles.featuredText}>Estampamos tus fotos, diseños y frases con colores vivos y duraderos.</p>
                                        <Link to="/Sublimacion" className={styles.featuredBtn}>Explorar Sublimación →</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Link to="/Contacto" className={`${styles.navLink} ${isActive("/Contacto") ? styles.active : ""}`}>
                        <span className={styles.navEmoji}><img src={contacto} alt="Formulario de contacto" width="24" height="24" decoding="async" /></span> Contacto
                    </Link>
                </div>
            </nav>

            {/* Drawer de Navegación Móvil */}
            <div className={`${styles.drawerOverlay} ${isMenuOpen ? styles.drawerOpen : ""}`} onClick={() => setIsMenuOpen(false)}>
                <div className={styles.drawerContent} onClick={(e) => e.stopPropagation()}>
                    <div className={styles.drawerHeader}>
                        <strong className={styles.drawerTitle}>Menú</strong>
                        <button className={styles.drawerClose} onClick={() => setIsMenuOpen(false)} aria-label="Cerrar menú">
                            ✕
                        </button>
                    </div>
                    <nav className={styles.drawerNav} aria-label="Menú móvil">
                        <Link to="/" className={`${styles.drawerLink} ${isActive("/") ? styles.drawerLinkActive : ""}`} onClick={() => setIsMenuOpen(false)}>
                            🏠 Inicio
                        </Link>

                        <div className={styles.drawerSection}>
                            <button type="button" className={styles.drawerSectionHeader} onClick={() => toggleDrawerSection('combos')} aria-expanded={drawerSections.combos}>
                                <span className={styles.drawerSectionTitle}>☕ Packs</span>
                                <span className={`${styles.drawerChevron} ${drawerSections.combos ? styles.chevronOpen : ""}`} aria-hidden="true">▼</span>
                            </button>
                            <div className={`${styles.drawerSubLinks} ${drawerSections.combos ? styles.subLinksOpen : ""}`}>
                                <Link to="/Combos" className={styles.drawerSubLinkViewAll} onClick={() => setIsMenuOpen(false)}>Ver Todos los Packs →</Link>
                                <Link to="/producto/kit-regalo-como-entrenar-a-tu-dragon" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgDragonSet} alt="Kit Pareja Dragón con mugs sublimados y rompecabezas magnético" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Kit Pareja Dragón
                                </Link>
                                <Link to="/producto/box-tematica-one-piece" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgBoxTematica} alt="Boxs Temáticas personalizadas BreakLab 3D Bogotá" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Boxs Temáticas
                                </Link>
                                <Link to="/producto/combo-avengers-completo" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgComboAvengers} alt="Pack de mugs sublimados Avengers Marvel BreakLab 3D" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Pack Avengers
                                </Link>
                                <Link to="/producto/combo-batman-the-batman-rojo-grupo" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgComboBatman} alt="Pack de mugs sublimados Batman coleccionable" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Pack Batman
                                </Link>
                                <Link to="/producto/combo-bob-esponja-bob-esponja-patricio-pirata-grupo" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgComboBobEsponja} alt="Pack de mugs sublimados Bob Esponja en cerámica" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Pack Bob Esponja
                                </Link>
                                <Link to="/producto/combo-caballeros-del-zodiaco-completo" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgComboCaballeros} alt="Pack de mugs sublimados Caballeros del Zodíaco" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Pack Caballeros
                                </Link>
                                <Link to="/producto/combo-friends-completo" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgComboFriends} alt="Pack de mugs sublimados serie Friends" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Pack Friends
                                </Link>
                                <Link to="/producto/combo-looney-tunes-completo" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgComboLooneyTunes} alt="Mugs sublimados coleccionables Looney Tunes" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Mugs Looney Tunes
                                </Link>
                                <Link to="/producto/combo-los-simpson-completo" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgComboLosSimpson} alt="Pack de mugs sublimados Los Simpson" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Pack Los Simpson
                                </Link>
                                <Link to="/producto/combo-mugs-one-piece-completo" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>
                                    <img src={imgComboOnePiece} alt="Pack de mugs sublimados One Piece coleccionable" className={styles.drawerThumb} width="28" height="28" loading="lazy" decoding="async" /> Pack One Piece
                                </Link>
                            </div>
                        </div>

                        <div className={styles.drawerSection}>
                            <button type="button" className={styles.drawerSectionHeader} onClick={() => toggleDrawerSection('impresiones3d')} aria-expanded={drawerSections.impresiones3d}>
                                <span className={styles.drawerSectionTitle}>🖨️ Impresiones 3D</span>
                                <span className={`${styles.drawerChevron} ${drawerSections.impresiones3d ? styles.chevronOpen : ""}`} aria-hidden="true">▼</span>
                            </button>
                            <div className={`${styles.drawerSubLinks} ${drawerSections.impresiones3d ? styles.subLinksOpen : ""}`}>
                                <Link to="/Impresiones3D" className={styles.drawerSubLinkViewAll} onClick={() => setIsMenuOpen(false)}>Ver Todo Impresión 3D →</Link>
                                <Link to="/categoria/figuras-3d" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>🤖 Figuras 3D</Link>
                                <Link to="/categoria/llaveros-impresion-3d" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>👾 Llaveros Impresión 3D</Link>
                                <Link to="/categoria/soportes" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>📱 Soportes de Controles y Celulares</Link>
                                <Link to="/categoria/accesorios-3d" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>🏠 Hogar y Decoración 3D</Link>
                                <Link to="/categoria/especial-navidad" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>🎄 Especial Navidad <span className={styles.badgeNavidad}>Nuevo</span></Link>
                            </div>
                        </div>

                        <div className={styles.drawerSection}>
                            <button type="button" className={styles.drawerSectionHeader} onClick={() => toggleDrawerSection('sublimacion')} aria-expanded={drawerSections.sublimacion}>
                                <span className={styles.drawerSectionTitle}>🎨 Sublimación</span>
                                <span className={`${styles.drawerChevron} ${drawerSections.sublimacion ? styles.chevronOpen : ""}`} aria-hidden="true">▼</span>
                            </button>
                            <div className={`${styles.drawerSubLinks} ${drawerSections.sublimacion ? styles.subLinksOpen : ""}`}>
                                <Link to="/Sublimacion" className={styles.drawerSubLinkViewAll} onClick={() => setIsMenuOpen(false)}>Ver Todo Sublimación →</Link>
                                <Link to="/categoria/mugs-personalizados" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>☕ Mugs Personalizados</Link>
                                <Link to="/categoria/vasos-personalizados" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>🥤 Vasos Personalizados</Link>
                                <Link to="/categoria/termos-personalizados" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>🧊 Termos Personalizados</Link>
                                <Link to="/categoria/rompecabezas" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>🧩 Rompecabezas</Link>
                                <Link to="/categoria/llaveros-sublimacion" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>🔑 Llaveros Sublimados</Link>
                                <Link to="/categoria/variedades" className={styles.drawerSubLink} onClick={() => setIsMenuOpen(false)}>🎁 Detalles y Variedades</Link>
                            </div>
                        </div>

                        <Link to="/Contacto" className={`${styles.drawerLink} ${isActive("/Contacto") ? styles.drawerLinkActive : ""}`} onClick={() => setIsMenuOpen(false)}>
                            ✉️ Contacto
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
};
