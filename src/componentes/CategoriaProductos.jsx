import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './CategoriaProductos.module.css';
import { CategorySidebar } from './CategorySidebar';
import { getCategoryProducts, isPackProduct, PACK_UNIT_PRICE, formatPrice } from '../data/products';
import { useSEO } from '../hooks/useSEO';

export function ProductCard({ product, categoryId = '' }) {
    const isPack = isPackProduct(product);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [hasManualNav, setHasManualNav] = useState(false);
    const images = product.images && product.images.length > 0 ? product.images : [product.image];
    const hasMultipleImages = images.length > 1;

    const lowerName = (product.name || '').toLowerCase();
    const lowerId = (product.id || '').toLowerCase();
    const lowerCat = (categoryId || '').toLowerCase();

    const is3dItem =
        lowerId !== 'box-soporte-fotografico-geometrico' &&
        (lowerId.includes('3d') ||
            lowerId.startsWith('figura-') ||
            lowerId.includes('soporte') ||
            lowerId.includes('portavasos') ||
            lowerId.includes('imanes-') ||
            lowerId.includes('colgador-') ||
            lowerId.includes('lagartija') ||
            lowerCat.includes('3d') ||
            lowerCat === 'soportes' ||
            lowerCat.includes('navidad'));

    const isSublimacionHoverEligible =
        !is3dItem &&
        (lowerCat.includes('mug') ||
            lowerCat.includes('termo') ||
            lowerCat.includes('vaso') ||
            lowerCat.includes('sublimacion') ||
            lowerCat.includes('rompecabezas') ||
            lowerCat.includes('llavero') ||
            ['variedades', 'pad-mouses', 'portarretratos', 'lamparas', 'relojes', 'cojines', 'mascotas', 'personalizamos'].includes(lowerCat) ||
            /\b(mug|mugs|taza|tazas|pocillo|pocillos|termo|termos|caramañola|botella|vaso|vasos|tarro)\b/.test(lowerName));

    const secondPhotoIdx = images.findIndex(
        (img, idx) => idx > 0 && typeof img === 'string' && !img.endsWith('.mp4')
    );
    const canHoverSwap = isSublimacionHoverEligible && secondPhotoIdx !== -1;

    const handleMouseEnter = () => {
        if (!canHoverSwap || hasManualNav) return;
        setCurrentIdx(secondPhotoIdx);
    };

    const handleMouseLeave = () => {
        if (!canHoverSwap) return;
        setHasManualNav(false);
        setCurrentIdx(0);
    };

    const nextSlide = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setHasManualNav(true);
        setCurrentIdx(prev => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setHasManualNav(true);
        setCurrentIdx(prev => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const selectSlide = (idx, e) => {
        e.preventDefault();
        e.stopPropagation();
        setHasManualNav(true);
        setCurrentIdx(idx);
    };

    return (
        <Link
            to={`/producto/${product.id}`}
            className={`${styles.productCard} ${product.isPersonalizable ? styles.cardPersonalizable : ''}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className={styles.cardImageWrapper}>
                <div className={styles.sliderContainer}>
                    {(() => {
                        const activeImg = images[currentIdx] || images[0];
                        if (typeof activeImg === 'string' && activeImg.endsWith('.mp4')) {
                            return (
                                <video
                                    key={currentIdx}
                                    src={activeImg}
                                    className={`${styles.productImage} ${styles.imageActive}`}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                />
                            );
                        }
                        const lowerName = (product.name || '').toLowerCase();
                        const lowerId = (product.id || '').toLowerCase();
                        const altContext = (lowerId.includes('3d') || lowerId.startsWith('figura-') || lowerName.includes('3d'))
                            ? 'figura en impresión 3D PLA multicolor'
                            : lowerName.includes('mug') || lowerName.includes('taza') || lowerName.includes('pocillo')
                                ? 'mug sublimado personalizado'
                                : lowerName.includes('rompecabezas') || lowerName.includes('puzzle')
                                    ? 'rompecabezas personalizado'
                                    : 'regalo personalizado BreakLab 3D Bogotá';
                        return (
                            <img
                                key={currentIdx}
                                src={activeImg}
                                alt={`${product.name} - ${altContext} (vista ${currentIdx + 1})`}
                                className={`${styles.productImage} ${styles.imageActive} ${canHoverSwap && currentIdx > 0 ? styles.imageHoverReveal : ''}`}
                                width="400"
                                height="400"
                                loading="lazy"
                                decoding="async"
                            />
                        );
                    })()}
                </div>

                {hasMultipleImages && (
                    <>
                        <button className={`${styles.sliderArrow} ${styles.arrowLeft}`} onClick={prevSlide} aria-label="Imagen anterior">
                            ❮
                        </button>
                        <button className={`${styles.sliderArrow} ${styles.arrowRight}`} onClick={nextSlide} aria-label="Siguiente imagen">
                            ❯
                        </button>
                        <div className={styles.sliderBullets}>
                            {images.map((_, idx) => (
                                <button
                                    key={idx}
                                    className={`${styles.sliderBullet} ${idx === currentIdx ? styles.bulletActive : ''}`}
                                    onClick={(e) => selectSlide(idx, e)}
                                    aria-label={`Ir a imagen ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </>
                )}
                {product.highlightBadge ? (
                    <span className={styles.personalizableBadge}>
                        <span className={styles.sparkleIcon}>✨</span> {product.highlightBadge}
                    </span>
                ) : (
                    product.isNew && <span className={styles.newBadge}>Nuevo</span>
                )}
            </div>

            <div className={styles.cardBody}>
                <h2 className={styles.productName}>{product.name}</h2>

                <p className={styles.productSubtitle}>{product.subtitle}</p>

                <hr className={styles.cardDivider} />

                <div className={styles.cardFooter}>
                    <div className={styles.priceRow}>
                        <span className={styles.productPrice}>
                            {product.price != null
                                ? `${product.pricePrefix ? `${product.pricePrefix} ` : ''}$${formatPrice(product.price)}`
                                : 'A cotizar 💬'}
                        </span>
                        <span className={styles.verDetalleBtn}>
                            Ver Detalles
                        </span>
                    </div>

                    {isPack && (
                        <div className={styles.packUnitNoticeRow}>
                            <span className={styles.packUnitNotice}>
                                <span className={styles.packUnitBracket}>[</span>
                                <span className={styles.packUnitText}>
                                    O Unidad a <strong className={styles.packUnitPrice}>${formatPrice(PACK_UNIT_PRICE)}</strong>
                                </span>
                                <span className={styles.packUnitBracket}>]</span>
                            </span>
                        </div>
                    )}

                    {product.priceMap && product.priceMap['Set Completo x3'] && (
                        <div className={styles.packUnitNoticeRow}>
                            <span className={styles.packUnitNotice}>
                                <span className={styles.packUnitBracket}>[</span>
                                <span className={styles.packUnitText}>
                                    O Set Completo x3 a <strong className={styles.packUnitPrice}>${formatPrice(product.priceMap['Set Completo x3'])}</strong>
                                </span>
                                <span className={styles.packUnitBracket}>]</span>
                            </span>
                        </div>
                    )}

                    {product.priceMap && product.priceMap['10 Porciones'] && (
                        <div className={styles.packUnitNoticeRow}>
                            <span className={styles.packUnitNotice}>
                                <span className={styles.packUnitBracket}>[</span>
                                <span className={styles.packUnitText}>
                                    Opciones en <strong>10, 20 y 30 Porciones</strong>
                                </span>
                                <span className={styles.packUnitBracket}>]</span>
                            </span>
                        </div>
                    )}

                    {product.cardNotice && (
                        <div className={styles.packUnitNoticeRow}>
                            <span className={styles.packUnitNotice}>
                                <span className={styles.packUnitBracket}>[</span>
                                <span className={styles.packUnitText}>
                                    {product.cardNotice}
                                </span>
                                <span className={styles.packUnitBracket}>]</span>
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}

const SUBCATEGORIES_CONFIG = {
    'rompecabezas': [
        { id: 'rompecabezas-magneticos', label: '🧲 Rompecabezas Magnéticos' },
        { id: 'rompecabezas-carton', label: '🧩 Rompecabezas de Cartón' },
        { id: 'rompecabezas-mdf', label: '🪵 Rompecabezas de MDF' },
        { id: 'rompecabezas-personalizados', label: '✨ Personalizados' }
    ],
    'rompecabezas-magneticos': [
        { id: 'rompecabezas-one-piece', label: '🏴‍☠️ One Piece' },
        { id: 'rompecabezas-dragon-ball-z', label: '☄️ Dragon Ball Z' },
        { id: 'rompecabezas-mario-bros', label: '🍄 Super Mario' },
        { id: 'rompecabezas-caballeros-del-zodiaco', label: '🌌 Caballeros del Zodíaco' },
        { id: 'rompecabezas-pokemon', label: '⚡ Pokémon' },
        { id: 'rompecabezas-sailor-moon', label: '🌙 Sailor Moon' },
        { id: 'rompecabezas-yugi-oh', label: '🃏 Yu-Gi-Oh!' }
    ],
    'soportes': [
        { id: 'soporte-porta-control-gta-vi', label: '🎮 Porta Control GTA VI' },
        { id: 'figuras-3d-t-rex', label: '🦖 Portacelular T-Rex' }
    ],
    'combos': [
        { id: 'kit-pareja-dragon', label: '🐉 Kit Pareja Dragón' },
        { id: 'box-tematicas', label: '⚓ Box Temática' },
        { id: 'combo-avengers', label: '🦸 Pack Avengers' },
        { id: 'combo-batman', label: '🦇 Pack Batman' },
        { id: 'combo-bob-esponja', label: '🧽 Pack Bob Esponja' },
        { id: 'combo-caballeros-del-zodiaco', label: '🌌 Pack Caballeros' },
        { id: 'combo-friends', label: '☕ Pack Friends' },
        { id: 'combo-looney-tunes', label: '🐰 Pack Looney Tunes' },
        { id: 'combo-los-simpson', label: '🍩 Pack Simpson' },
        { id: 'combo-mugs-one-piece', label: '🏴‍☠️ Pack One Piece' }
    ],
    'packs': [
        { id: 'kit-pareja-dragon', label: '🐉 Kit Pareja Dragón' },
        { id: 'box-tematicas', label: '⚓ Box Temática' },
        { id: 'combo-avengers', label: '🦸 Pack Avengers' },
        { id: 'combo-batman', label: '🦇 Pack Batman' },
        { id: 'combo-bob-esponja', label: '🧽 Pack Bob Esponja' },
        { id: 'combo-caballeros-del-zodiaco', label: '🌌 Pack Caballeros' },
        { id: 'combo-friends', label: '☕ Pack Friends' },
        { id: 'combo-looney-tunes', label: '🐰 Pack Looney Tunes' },
        { id: 'combo-los-simpson', label: '🍩 Pack Simpson' },
        { id: 'combo-mugs-one-piece', label: '🏴‍☠️ Pack One Piece' }
    ],
    'boxs': [
        { id: 'kit-pareja-dragon', label: '🐉 Kit Pareja Dragón' },
        { id: 'box-tematicas', label: '⚓ Box Temática' }
    ],
    'box': [
        { id: 'kit-pareja-dragon', label: '🐉 Kit Pareja Dragón' },
        { id: 'box-tematicas', label: '⚓ Box Temática' }
    ],
    'llaveros': [
        { id: 'llaveros-impresion-3d', label: '👾 Llaveros Impresión 3D' },
        { id: 'llaveros-metalizados-personalizados', label: '🗝️ Llaveros Metalizados Personalizados' },
        { id: 'llaveros-acrilicos-personalizados', label: '✨ Llaveros Acrílicos Personalizados' },
        { id: 'llaveros-mdf', label: '🪵 Llaveros de MDF' }
    ],
    'llaveros-sublimacion': [
        { id: 'llaveros-metalizados-personalizados', label: '🗝️ Llaveros Metalizados' },
        { id: 'llaveros-acrilicos-personalizados', label: '✨ Llaveros Acrílicos' },
        { id: 'llaveros-mdf', label: '🪵 Llaveros de MDF' }
    ],
    'impresiones-3d': [
        { id: 'figuras-3d', label: '🤖 Figuras 3D' },
        { id: 'llaveros-impresion-3d', label: '👾 Llaveros 3D' },
        { id: 'soportes', label: '📱 Soportes de Controles y Celulares' },
        { id: 'accesorios-3d', label: '🏠 Hogar y Decoración 3D' },
        { id: 'especial-navidad', label: '🎄 Especial Navidad' }
    ],
    'sublimacion': [
        { id: 'mugs-personalizados', label: '☕ Mugs Personalizados' },
        { id: 'vasos-personalizados', label: '🥤 Vasos Personalizados' },
        { id: 'termos-personalizados', label: '🧊 Termos Personalizados' },
        { id: 'rompecabezas', label: '🧩 Rompecabezas' },
        { id: 'llaveros-sublimacion', label: '🔑 Llaveros Sublimados' },
        { id: 'variedades', label: '🎁 Detalles y Variedades' }
    ],
    'personalizamos': [
        { id: 'mugs-personalizados', label: '☕ Mugs Personalizados' },
        { id: 'vasos-personalizados', label: '🥤 Vasos Personalizados' },
        { id: 'termos-personalizados', label: '🧊 Termos Personalizados' },
        { id: 'llaveros', label: '🔑 Llaveros (Todos)' },
        { id: 'llaveros-impresion-3d', label: '👾 Llaveros Impresión 3D' },
        { id: 'llaveros-acrilicos-personalizados', label: '✨ Llaveros Acrílicos Personalizados' },
        { id: 'llaveros-metalizados-personalizados', label: '🗝️ Llaveros Metalizados Personalizados' },
        { id: 'rompecabezas', label: '🧩 Rompecabezas' },
        { id: 'figuras-3d', label: '👾 Figuras 3D' },
        { id: 'soportes', label: '📱 Soportes de Controles y Celulares' },
        { id: 'variedades', label: '🎁 Variedades' }
    ]
};

const CATEGORY_HERO_CONFIG = {
    // Especial de Navidad
    'especial-navidad': {
        icon: '🎄',
        badge: '🎄 Temporada 2026 · 100% Personalizado',
        description: 'Esferas 3D con nombres, pesebre LOVE, huellas de mascotas y adornos navideños hechos a tu medida.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar y apartar detalles del Especial de Navidad 🎄✨ ¿Me podrían dar información de disponibilidad y tiempos de entrega?',
        btnText: 'Apartar por WhatsApp',
        perks: ['✨ Nombres personalizados', '🚚 Envíos en Bogotá']
    },
    'navidad': {
        icon: '🎄',
        badge: '🎄 Temporada 2026 · 100% Personalizado',
        description: 'Esferas 3D con nombres, pesebre LOVE, huellas de mascotas y adornos navideños hechos a tu medida.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar y apartar detalles del Especial de Navidad 🎄✨ ¿Me podrían dar información de disponibilidad y tiempos de entrega?',
        btnText: 'Apartar por WhatsApp',
        perks: ['✨ Nombres personalizados', '🚚 Envíos en Bogotá']
    },
    // Los más pedidos
    'los-mas-pedidos': {
        icon: '⭐',
        badge: '⭐ Más Vendidos',
        description: 'Los favoritos de BreakLab 3D: packs de mugs, figuras 3D, rompecabezas magnéticos y kits temáticos.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar uno de sus productos más pedidos. ¿Me podrían dar información?',
        btnText: 'Cotizar por WhatsApp',
        perks: ['⭐ Favoritos', '🚚 Envíos en Bogotá']
    },
    // Rompecabezas
    'rompecabezas': {
        icon: '🧩',
        badge: '🧩 100% Personalizado',
        lead: 'Elige el modelo de rompecabezas y el estilo para personalizarlo',
        description: 'Tu foto o diseño en rompecabezas magnético, madera MDF o cartón satinado, con muestra digital previa.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por un Rompecabezas Personalizado (Personalízalo Tú). ¿Qué opciones y precios tienen?',
        btnText: 'Cotizar el tuyo',
        perks: ['🎨 Muestra previa digital', '⚡ Atención inmediata']
    },
    // Packs / Combos
    'combos': {
        icon: '☕',
        badge: '☕ Pack Completo o Por Unidad',
        description: 'Packs temáticos o 100% personalizados con tus fotos y series. Llévalos en set o por unidad a $15.900.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por los Packs de Mugs Coleccionables (Pack completo o por unidad). ¿Me podrían dar información?',
        btnText: 'Cotizar tu Pack',
        perks: ['📦 Unidad desde $15.900', '✨ 100% personalizable']
    },
    'packs': {
        icon: '☕',
        badge: '☕ Pack Completo o Por Unidad',
        description: 'Packs temáticos o 100% personalizados con tus fotos y series. Llévalos en set o por unidad a $15.900.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por los Packs de Mugs Coleccionables (Pack completo o por unidad). ¿Me podrían dar información?',
        btnText: 'Cotizar tu Pack',
        perks: ['📦 Unidad desde $15.900', '✨ 100% personalizable']
    },
    // Mugs Personalizados
    'mugs-personalizados': {
        icon: '☕',
        badge: '☕ Cerámica 11 oz · Sublimación HD',
        lead: 'Elige el modelo de mug y el estilo para personalizarlo',
        description: 'Mugs clásicos, mágicos, neón, fondo color o borde dorado personalizados con tus fotos, frases o Spotify.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Mugs Personalizados con mi foto/diseño. ¿Me podrían dar detalles y precios?',
        btnText: 'Cotizar tu Mug',
        perks: ['🎨 Diseño a medida', '⚡ Atención inmediata']
    },
    // Mug Color Interno Corazón
    'mug-color-interno-corazon': {
        icon: '💖',
        badge: '💖 Edición Especial Parejas',
        lead: 'Elige el modelo de mug y el estilo para personalizarlo',
        description: 'Asa en forma de corazón e interior de color, personalizado con tus fotos, frases o canción Spotify.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por el Mug con Asa de Corazón. ¿Qué diseños tienen disponibles?',
        btnText: 'Cotizar Mug Corazón',
        perks: ['💌 Ideal para parejas', '🎨 Muestra digital previa']
    },
    // Vasos Personalizados
    'vasos-personalizados': {
        icon: '🥤',
        badge: '🥤 Vidrio Frost y Mason Jar',
        lead: 'Elige el modelo de vaso y el estilo para personalizarlo',
        description: 'Vasos esmerilados con tapa bambú, jarras degradé y opalizados personalizados a tu gusto.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Vasos Personalizados con mi diseño. ¿Me podrían asesorar?',
        btnText: 'Cotizar Vaso',
        perks: ['🎨 100% a tu medida', '🧊 Alta resistencia']
    },
    // Termos Personalizados
    'termos-personalizados': {
        icon: '🧊',
        badge: '🧊 Termos en Acero Inoxidable',
        lead: 'Elige el modelo de termo y el estilo para personalizarlo',
        description: 'Termos doble capa en acero inoxidable con tapa de animalitos o estilo deportivo, personalizados con tu nombre o diseño.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Termos Personalizados en acero inoxidable. ¿Me podrían asesorar?',
        btnText: 'Cotizar Termo',
        perks: ['❄️ Frío y caliente', '🎨 Estampado full color']
    },
    // Llaveros (General)
    'llaveros': {
        icon: '🔑',
        badge: '🔑 Sublimados, Acrílicos, MDF y Metalizados',
        lead: 'Elige el modelo de llavero y el estilo para personalizarlo',
        description: 'Llaveros personalizados con tus fotos, personajes o marca en acrílico cristalino, metal brillante, MDF o destapador.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Llaveros Personalizados. ¿Qué opciones y precios tienen?',
        btnText: 'Cotizar Llaveros',
        perks: ['🗝️ Herraje reforzado', '✨ Precio por cantidad']
    },
    // Llaveros Impresión 3D
    'llaveros-3d': {
        icon: '👾',
        badge: '👾 Impresión 3D Multicolor',
        is3D: true,
        notice3D: 'Fabricación 3D bajo pedido con tiempo previsto.',
        description: 'Llaveros gamer, articulados y clickers impresos en 3D en PLA de alta definición.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Llaveros Impresión 3D. Entiendo que se realizan con tiempo previsto de fabricación y construcción. ¿Cuáles son los tiempos de entrega?',
        btnText: 'Cotizar Llavero 3D',
        perks: ['👾 Modelos exclusivos', '💎 Alta definición']
    },
    // Llaveros Acrílicos Personalizados
    'llaveros-acrilicos-personalizados': {
        icon: '✨',
        badge: '✨ Acrílico Cristalino HD',
        lead: 'Elige el modelo de llavero acrílico y el estilo para personalizarlo',
        description: 'Llaveros en acrílico resistente (redondo, rectangular o corazón) personalizados con tu foto o marca.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar Llaveros Acrílicos Personalizados con mi diseño/foto. ¿Qué precios manejan?',
        btnText: 'Cotizar Acrílicos',
        perks: ['💎 Alta resistencia', '✨ Detal y por mayor']
    },
    // Llaveros Metalizados Personalizados
    'llaveros-metalizados-personalizados': {
        icon: '🗝️',
        badge: '🗝️ Metal Sublimado de Alto Brillo',
        lead: 'Elige el modelo de llavero metalizado y el estilo para personalizarlo',
        description: 'Llaveros metálicos circulares, rectangulares y destapadores personalizados para regalo o marca.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar Llaveros Metalizados Personalizados (circular, rectangular o destapador). ¿Me brindan información?',
        btnText: 'Cotizar Metalizados',
        perks: ['🗝️ Cuerpo metálico', '🎁 Ideales para regalo']
    },
    // Llaveros de MDF
    'llaveros-mdf': {
        icon: '🪵',
        badge: '🪵 Madera MDF · Sublimación HD',
        lead: 'Elige el modelo de llavero en MDF y el estilo para personalizarlo',
        description: 'Llaveros en madera MDF de alta resistencia en forma de corazón, cuadrado, redondo o rectangular con tus fotos o personajes.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar Llaveros de MDF Personalizados con mi foto o diseño. ¿Me brindan información?',
        btnText: 'Cotizar Llaveros MDF',
        perks: ['🪵 Acabado brillante', '✨ Detal y por mayor']
    },
    // Figuras 3D
    'figuras-3d': {
        icon: '🧱',
        badge: '🧱 Figuras 3D Coleccionables',
        is3D: true,
        notice3D: 'Fabricación 3D bajo pedido con tiempo previsto.',
        description: 'Personajes de anime, retro y videojuegos impresos en 3D o creados a pedido para tu colección.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por una Figura en Impresión 3D. Entiendo que se realizan con tiempo previsto de fabricación y proceso de construcción. ¿Qué tiempos y modelos manejan?',
        btnText: 'Cotizar Figura 3D',
        perks: ['💎 Detalle de colección', '🎨 También a pedido']
    },
    // Soportes 3D
    'soportes': {
        icon: '📱',
        badge: '📱 Soportes de Controles y Celulares',
        is3D: true,
        notice3D: 'Fabricación 3D bajo pedido con tiempo previsto.',
        description: 'Portacelulares y porta controles 3D estables y resistentes para tu escritorio o setup gamer.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar un Soporte Portacelular en Impresión 3D. Entiendo que se realiza con tiempo previsto de fabricación. ¿Qué modelos tienen?',
        btnText: 'Cotizar Soporte 3D',
        perks: ['🎮 Compatible con tu setup', '💪 PLA reforzado']
    },
    // Variedades
    'variedades': {
        icon: '🎁',
        badge: '🎁 Detalles y Regalos Personalizados',
        lead: 'Elige el producto y el estilo para personalizarlo',
        description: 'Portarretratos, lámparas LED, cojines mágicos, pad mouses, placas para mascotas y relojes personalizados.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por productos de la sección Variedades (portarretratos, lámparas LED, cojín mágico, mousepads, etc.). ¿Me podrían dar información?',
        btnText: 'Cotizar por WhatsApp',
        perks: ['🎨 100% personalizado', '🚚 Envíos en Bogotá']
    },
    // Pad Mouses
    'pad-mouses': {
        icon: '🖱️',
        badge: '🖱️ Pad Mouses · Sublimación HD',
        lead: 'Elige el modelo de pad mouse y el estilo para personalizarlo',
        description: 'Pad mouses gamer, ergonómicos y clásicos sublimados con tus juegos, anime, fotos o marca.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar un Pad Mouse Personalizado con mi diseño. ¿Me podrían asesorar?',
        btnText: 'Cotizar Pad Mouse',
        perks: ['🎨 Diseño a medida', '⚡ Atención inmediata']
    },
    // Portarretratos
    'portarretratos': {
        icon: '🖼️',
        badge: '🖼️ Portarretratos Personalizados',
        lead: 'Elige el modelo de portarretratos y el estilo para personalizarlo',
        description: 'Portarretratos iluminados LED y soportes en madera y acrílico personalizados con tus mejores recuerdos.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar un Portarretratos Personalizado con mi foto. ¿Me podrían asesorar?',
        btnText: 'Cotizar Portarretratos',
        perks: ['🎨 Diseño a medida', '🚚 Envíos en Bogotá']
    },
    // Lámparas LED
    'lamparas': {
        icon: '💡',
        badge: '💡 Lámparas LED Personalizadas',
        lead: 'Elige el modelo de lámpara y el estilo para personalizarlo',
        description: 'Lámparas espejo infinito LED y cúpulas con rosa eterna personalizadas para regalar y sorprender.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar una Lámpara LED Personalizada. ¿Qué opciones tienen disponibles?',
        btnText: 'Cotizar Lámpara',
        perks: ['✨ Luz LED decorativa', '🎨 100% personalizado']
    },
    // Relojes
    'relojes': {
        icon: '⏰',
        badge: '⏰ Relojes Personalizados',
        lead: 'Elige el modelo de reloj y el estilo para personalizarlo',
        description: 'Relojes despertador cubo LED con láminas sublimables y relojes de pared en vidrio personalizados con tus fotos.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar un Reloj Personalizado con mis fotos o diseño. ¿Me podrían informar?',
        btnText: 'Cotizar Reloj',
        perks: ['🎨 Diseño a medida', '⚡ Atención inmediata']
    },
    // Cojines
    'cojines': {
        icon: '✨',
        badge: '✨ Cojines Mágicos · Sublimación HD',
        lead: 'Elige el modelo de cojín y el estilo para personalizarlo',
        description: 'Cojines de lentejuelas reversibles personalizados que revelan tu foto o mensaje especial al frotarlos.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar un Cojín de Lentejuelas Personalizado con mi foto. ¿Me podrían asesorar?',
        btnText: 'Cotizar Cojín',
        perks: ['✨ Efecto mágico', '🎨 Diseño a medida']
    },
    // Mascotas
    'mascotas': {
        icon: '🐾',
        badge: '🐾 Placas para Mascotas',
        lead: 'Elige el modelo de placa y el estilo para personalizarlo',
        description: 'Placas de identificación en acero personalizadas con el nombre, foto y datos de contacto de tu peludito.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar una Placa Personalizada para mi mascota. ¿Me podrían asesorar?',
        btnText: 'Cotizar Placa',
        perks: ['🐾 Acero resistente', '🎨 100% personalizada']
    },
    // Boxs y Kits Personalizados
    'boxs': {
        icon: '🎁',
        badge: '🎁 Kits y Cajas Personalizadas',
        description: 'Kits temáticos con tazas, puzzles Spotify y detalles 3D listos para sorprender en cualquier ocasión.',
        waMessage: 'Hola BreakLab 3D! 👋 Quiero preguntar y cotizar por un Box o Kit Personalizado para una fecha especial. ¿Me podrían brindar opciones y disponibilidad?',
        btnText: 'Cotizar tu Kit',
        perks: ['💌 Tarjeta incluida', '🚚 Entregas en Bogotá']
    },
    // Personalizamos General
    'personalizamos': {
        icon: '✨',
        badge: '✨ 100% a tu Medida',
        lead: 'Elige el producto y el estilo para personalizarlo',
        description: 'Mugs, rompecabezas, llaveros, figuras 3D y regalos personalizados con muestra digital antes de fabricar.',
        waMessage: 'Hola BreakLab! 👋 Tengo una idea de regalo personalizado que quiero cotizar con ustedes. ¿Me podrían asesorar?',
        btnText: 'Cotizar tu Idea',
        perks: ['🎨 Muestra digital previa', '⚡ Atención por WhatsApp']
    }
};

const getCategoryHeroBanner = (catId) => {
    // No mostrar el banner de packs en cada uno de los packs individuales (combo-avengers, combo-batman, etc.)
    if (catId.startsWith('combo-')) {
        return null;
    }
    if (CATEGORY_HERO_CONFIG[catId]) {
        return CATEGORY_HERO_CONFIG[catId];
    }
    if (catId.startsWith('rompecabezas')) {
        return CATEGORY_HERO_CONFIG['rompecabezas'];
    }
    if (catId === 'combos' || catId === 'packs') {
        return CATEGORY_HERO_CONFIG['combos'];
    }
    if (catId === 'llaveros-impresion-3d' || catId === 'llaveros-3d') {
        return CATEGORY_HERO_CONFIG['llaveros-3d'];
    }
    if (catId === 'llaveros-acrilicos-personalizados' || catId === 'llaveros-acrilicos') {
        return CATEGORY_HERO_CONFIG['llaveros-acrilicos-personalizados'];
    }
    if (catId === 'llaveros-metalizados-personalizados' || catId === 'llaveros-metalicos') {
        return CATEGORY_HERO_CONFIG['llaveros-metalizados-personalizados'];
    }
    if (catId === 'llaveros-mdf' || catId === 'llaveros-mdf-personalizados') {
        return CATEGORY_HERO_CONFIG['llaveros-mdf'];
    }
    if (catId === 'placas-mascotas') {
        return CATEGORY_HERO_CONFIG['mascotas'];
    }
    if (catId === 'llaveros-sublimacion') {
        return CATEGORY_HERO_CONFIG['llaveros'];
    }
    if (catId === 'accesorios-3d' || catId === 'impresiones-3d') {
        return CATEGORY_HERO_CONFIG['figuras-3d'];
    }
    if (catId === 'sublimacion') {
        return CATEGORY_HERO_CONFIG['personalizamos'];
    }
    if (catId.startsWith('figuras-3d') || catId.includes('3d')) {
        if (catId.includes('llavero')) return CATEGORY_HERO_CONFIG['llaveros-3d'];
        if (catId.includes('soporte')) return CATEGORY_HERO_CONFIG['soportes'];
        return CATEGORY_HERO_CONFIG['figuras-3d'];
    }
    if (catId.startsWith('llavero')) {
        return CATEGORY_HERO_CONFIG['llaveros'];
    }
    if (catId.startsWith('box') || catId === 'kit-pareja-dragon') {
        return CATEGORY_HERO_CONFIG['boxs'];
    }
    if (catId.includes('mug') || catId.includes('pocillo')) {
        if (catId.includes('corazon')) return CATEGORY_HERO_CONFIG['mug-color-interno-corazon'];
        return CATEGORY_HERO_CONFIG['mugs-personalizados'];
    }
    if (catId.includes('vaso')) {
        return CATEGORY_HERO_CONFIG['vasos-personalizados'];
    }
    if (catId.includes('termo')) {
        return CATEGORY_HERO_CONFIG['termos-personalizados'];
    }
    if (catId === 'soportes') {
        return CATEGORY_HERO_CONFIG['soportes'];
    }
    if (catId === 'variedades') {
        return CATEGORY_HERO_CONFIG['variedades'];
    }
    return CATEGORY_HERO_CONFIG['personalizamos'];
};

export function CategoriaProductos() {
    const { id } = useParams();
    const categoriaId = id || 'figuras-3d';
    const [selectedSubcategory, setSelectedSubcategory] = useState('all');
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

    // Determine if the current category is a parent category
    const isParentCategory = !!SUBCATEGORIES_CONFIG[categoriaId];
    const subcategories = useMemo(() => (isParentCategory ? SUBCATEGORIES_CONFIG[categoriaId] : []), [isParentCategory, categoriaId]);

    const formatCategoryName = (str) => {
        if (str === 'especial-navidad' || str === 'navidad' || str === 'merry-christmas') return '🎄 Especial de Navidad';
        if (str === 'los-mas-pedidos') return '⭐ Los Más Pedidos';
        if (str === 'boxs' || str === 'box') return 'Boxs y Kits Personalizados';
        if (str === 'impresiones-3d') return '🖨️ Impresiones 3D';
        if (str === 'sublimacion') return '🎨 Sublimación y Personalizados';
        if (str === 'accesorios-3d') return '🏠 Hogar y Decoración 3D';
        if (str === 'llaveros-sublimacion') return '🔑 Llaveros Sublimados y Personalizados';
        if (str === 'personalizamos') return 'Personalizamos Tus Ideas';
        if (str === 'mugs-personalizados') return 'Mugs Personalizados';
        if (str === 'mug-color-interno-corazon') return 'Mug Color Interno Corazón';
        if (str === 'vasos-personalizados') return 'Vasos Personalizados';
        if (str === 'termos-personalizados') return 'Termos Personalizados';
        if (str === 'llaveros') return 'Llaveros';
        if (str === 'llaveros-impresion-3d' || str === 'llaveros-3d') return 'Llaveros Impresión 3D';
        if (str === 'llaveros-acrilicos-personalizados' || str === 'llaveros-acrilicos') return 'Llaveros Acrílicos Personalizados';
        if (str === 'llaveros-metalizados-personalizados' || str === 'llaveros-metalicos') return 'Llaveros Metalizados Personalizados';
        if (str === 'llaveros-mdf' || str === 'llaveros-mdf-personalizados') return 'Llaveros de MDF Personalizados';
        if (str === 'rompecabezas') return 'Rompecabezas Personalizados';
        if (str === 'rompecabezas-personalizados') return 'Rompecabezas Personalizados';
        if (str === 'rompecabezas-magneticos') return 'Rompecabezas Magnéticos';
        if (str === 'rompecabezas-carton') return 'Rompecabezas de Cartón';
        if (str === 'rompecabezas-mdf') return 'Rompecabezas de MDF';
        if (str === 'figuras-3d') return 'Figuras 3D Coleccionables';
        if (str === 'variedades') return 'Detalles y Variedades';
        if (str === 'pad-mouses') return 'Pad Mouses Personalizados';
        if (str === 'portarretratos') return 'Portarretratos Personalizados';
        if (str === 'lamparas') return 'Lámparas LED Personalizadas';
        if (str === 'relojes') return 'Relojes Personalizados';
        if (str === 'cojines') return 'Cojines Personalizados';
        if (str === 'mascotas' || str === 'placas-mascotas') return 'Mascotas';
        if (str === 'soportes') return 'Soportes de Controles y Celulares';
        if (str === 'kit-pareja-dragon') return 'Kit Pareja Cómo Entrenar a Tu Dragón';
        if (str === 'box-tematicas') return 'Boxs Temáticos Anime y Series';
        if (str === 'figuras-3d-pantera-rosa') return 'Figura 3D Pantera Rosa';
        if (str === 'figuras-3d-conde-patula-clasico') return 'Figura 3D Conde Pátula';
        if (str === 'figuras-3d-et-extraterrestre') return 'Figura 3D E.T. El Extraterrestre';
        if (str === 'figuras-3d-estrella-fidget') return 'Estrella Articulada Fidget 3D';
        if (str === 'figuras-3d-silvestre-piolin') return 'Figuras 3D Silvestre y Piolín';
        if (str === 'figuras-3d-tom-y-jerry') return 'Figuras 3D Tom y Jerry';
        if (str === 'figuras-3d-inspector-gadget') return 'Figura 3D Inspector Gadget';
        if (str === 'figuras-3d-bugs-bunny-superman') return 'Figura 3D Bugs Bunny Superman';
        if (str === 'figuras-3d-oliver-atom') return 'Figura 3D Oliver Atom (Supercampeones)';
        if (str === 'figuras-3d-pato-lucas-batman') return 'Figura 3D Pato Lucas Batman';
        if (str === 'figuras-3d-coyote-batman') return 'Figura 3D Wile E. Coyote Batman';
        if (str === 'soporte-porta-control-gta-vi') return 'Soporte Porta Control Gaming GTA VI 3D';
        if (str === 'figuras-3d-t-rex') return 'Soporte Celular T-Rex 3D';
        if (str === 'figuras-3d-coyote-correcaminos') return 'Figuras 3D Wile E. Coyote & Correcaminos ACME';
        if (str === 'figuras-3d-anime-coleccion') return 'Colección 3D One Piece & Pokémon';
        if (str === 'combos' || str === 'packs') return 'Packs de Mugs Coleccionables';
        if (str === 'combo-avengers') return 'Pack Avengers';
        if (str === 'combo-batman') return 'Pack Batman';
        if (str === 'combo-bob-esponja') return 'Pack Bob Esponja';
        if (str === 'combo-caballeros-del-zodiaco') return 'Pack Caballeros del Zodíaco';
        if (str === 'combo-friends') return 'Pack Friends';
        if (str === 'combo-looney-tunes') return 'Pack Looney Tunes';
        if (str === 'combo-los-simpson') return 'Pack Los Simpson';
        if (str === 'combo-mugs-one-piece') return 'Pack One Piece';
        return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    const displayCategoryName = formatCategoryName(categoriaId);

    const allProductsCombined = useMemo(() => {
        const raw = isParentCategory
            ? [
                ...subcategories.flatMap(sub => getCategoryProducts(sub.id)),
                ...(categoriaId === 'llaveros' ? getCategoryProducts('llaveros') : [])
              ]
            : getCategoryProducts(categoriaId);

        const seenIds = new Set();
        return raw.filter(prod => {
            if (!prod || !prod.id) return false;
            if (seenIds.has(prod.id)) return false;
            seenIds.add(prod.id);
            return true;
        });
    }, [isParentCategory, subcategories, categoriaId]);

    const displayedProducts = useMemo(() => {
        if (!isParentCategory || selectedSubcategory === 'all') {
            return allProductsCombined;
        }
        return getCategoryProducts(selectedSubcategory);
    }, [isParentCategory, selectedSubcategory, allProductsCombined]);

    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": `${displayCategoryName} - BreakLab`,
        "description": `Colección de impresiones 3D y productos personalizados en la categoría ${displayCategoryName}.`,
        "url": window.location.href,
        "numberOfItems": allProductsCombined.length,
        "itemListElement": allProductsCombined.map((prod, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "url": `${window.location.origin}/producto/${prod.id}`,
            "name": prod.name,
            "image": (prod.image || '').startsWith('http') ? prod.image : `${window.location.origin}${(prod.image || '').startsWith('/') ? prod.image : '/' + (prod.image || '')}`
        }))
    };

    useSEO({
        title: `${displayCategoryName} | Cajas de Regalo y Detalles | BreakLab`,
        description: `Descubre nuestra colección de ${displayCategoryName}. Cajas de regalo sorpresa y detalles personalizados de alta calidad para celebrar cualquier ocasión especial.`,
        keywords: `${categoriaId.replace(/-/g, ' ')}, regalos ${categoriaId.replace(/-/g, ' ')}, breaklab ${categoriaId.replace(/-/g, ' ')}, detalles personalizados bogota`,
        ogImage: allProductsCombined[0]?.image,
        schema: itemListSchema
    });

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setSelectedSubcategory('all');
        setIsMobileDrawerOpen(false);
    }, [id, categoriaId]);

    const activeSubcategory = selectedSubcategory !== 'all' ? selectedSubcategory : categoriaId;
    const heroBanner = getCategoryHeroBanner(activeSubcategory);

    return (
        <div className={styles.categoryContainer}>
            {/* Barra rápida móvil para abrir el menú de categorías */}
            <div className={styles.mobileCategoryBar}>
                <button
                    type="button"
                    className={styles.mobileFilterBtn}
                    onClick={() => setIsMobileDrawerOpen(true)}
                    aria-label="Abrir menú de categorías"
                >
                    <span className={styles.mobileFilterIcon}>🏷️</span>
                    <span className={styles.mobileFilterText}>
                        Categoría: <strong>{displayCategoryName}</strong>
                    </span>
                    <span className={styles.mobileFilterAction}>Cambiar ▾</span>
                </button>
            </div>

            <div className={styles.categoryLayout}>
                <CategorySidebar
                    activeCategoryId={categoriaId}
                    isOpen={isMobileDrawerOpen}
                    onClose={() => setIsMobileDrawerOpen(false)}
                />

                <div className={styles.categoryMainContent}>
                    <h1 className={styles.categoryTitle}>{displayCategoryName}</h1>

            {heroBanner && (
                <div className={`${styles.customPuzzleHeroBanner} ${heroBanner.is3D ? styles.banner3DTheme : ''}`}>
                    <div className={styles.heroBannerContent}>
                        <div className={styles.heroBannerMain}>
                            <div className={styles.heroBannerBadgeRow}>
                                <span className={styles.heroBannerBadge}>{heroBanner.badge}</span>
                                {heroBanner.is3D && heroBanner.notice3D && (
                                    <span className={styles.heroBannerNotice3D}>⏳ {heroBanner.notice3D}</span>
                                )}
                            </div>
                            {heroBanner.lead && (
                                <p className={styles.heroBannerLead}>
                                    <span className={styles.heroBannerLeadIcon} aria-hidden="true">✨</span>
                                    <span>{heroBanner.lead}</span>
                                    <span className={styles.heroBannerLeadArrow} aria-hidden="true">👇</span>
                                </p>
                            )}
                            <p className={styles.heroBannerDesc}>
                                {heroBanner.description}
                            </p>
                            {heroBanner.perks && heroBanner.perks.length > 0 && (
                                <div className={styles.heroBannerPerks}>
                                    {heroBanner.perks.map((perk, pIdx) => (
                                        <span key={pIdx}>{perk}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className={styles.heroBannerActions}>
                            <a
                                href={`https://wa.me/573208738961?text=${encodeURIComponent(heroBanner.waMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.heroBannerWaBtn}
                            >
                                <span className={styles.waBtnIcon}>💬</span>
                                {heroBanner.btnText}
                            </a>
                        </div>
                    </div>
                </div>
            )}

            {isParentCategory && subcategories.length > 1 && (
                <div className={styles.tabContainer}>
                    <button
                        type="button"
                        className={`${styles.tabBtn} ${selectedSubcategory === 'all' ? styles.tabActive : ''}`}
                        onClick={() => setSelectedSubcategory('all')}
                    >
                        🌟 Todos ({allProductsCombined.length})
                    </button>
                    {subcategories.map(sub => {
                        const count = getCategoryProducts(sub.id).length;
                        if (count === 0) return null;
                        return (
                            <button
                                key={sub.id}
                                type="button"
                                className={`${styles.tabBtn} ${selectedSubcategory === sub.id ? styles.tabActive : ''}`}
                                onClick={() => setSelectedSubcategory(sub.id)}
                            >
                                {sub.label} ({count})
                            </button>
                        );
                    })}
                </div>
            )}

            <div className={styles.productsGrid}>
                {displayedProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        categoryId={activeSubcategory}
                    />
                ))}
            </div>
                </div>
            </div>
        </div>
    );
}
