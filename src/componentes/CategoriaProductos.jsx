import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './CategoriaProductos.module.css';
import { CategorySidebar } from './CategorySidebar';
import { getCategoryProducts, isPackProduct, PACK_UNIT_PRICE } from '../data/products';
import { useSEO } from '../hooks/useSEO';

function ProductCard({ product }) {
    const isPack = isPackProduct(product);
    const [currentIdx, setCurrentIdx] = useState(0);
    const images = product.images && product.images.length > 0 ? product.images : [product.image];
    const hasMultipleImages = images.length > 1;

    const nextSlide = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentIdx(prev => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentIdx(prev => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const selectSlide = (idx, e) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentIdx(idx);
    };



    return (
        <Link to={`/producto/${product.id}`} className={`${styles.productCard} ${product.isPersonalizable ? styles.cardPersonalizable : ''}`}>
            <div className={styles.cardImageWrapper}>
                <div className={styles.sliderContainer}>
                    {images.map((img, idx) => (
                        typeof img === 'string' && img.endsWith('.mp4') ? (
                            <video
                                key={idx}
                                src={img}
                                className={`${styles.productImage} ${idx === currentIdx ? styles.imageActive : ''}`}
                                autoPlay
                                muted
                                loop
                                playsInline
                            />
                        ) : (
                            <img
                                key={idx}
                                src={img}
                                alt={`Detalle de ${product.name} - Imagen ${idx + 1}`}
                                className={`${styles.productImage} ${idx === currentIdx ? styles.imageActive : ''}`}
                                loading="lazy"
                            />
                        )
                    ))}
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
                                ? `${product.pricePrefix ? `${product.pricePrefix} ` : ''}$${product.price.toLocaleString()}`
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
                                    O Unidad a <strong className={styles.packUnitPrice}>${PACK_UNIT_PRICE.toLocaleString()}</strong>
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
                                    O Set Completo x3 a <strong className={styles.packUnitPrice}>${product.priceMap['Set Completo x3'].toLocaleString()}</strong>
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
        { id: 'rompecabezas-personalizados', label: '✨ ¡Personalízalo Tú!' },
        { id: 'rompecabezas-magneticos', label: '🧲 Rompecabezas Magnéticos' },
        { id: 'rompecabezas-carton', label: '🧩 Rompecabezas de Cartón' },
        { id: 'rompecabezas-mdf', label: '🪵 Rompecabezas de MDF' }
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
    'figuras-3d': [
        { id: 'figuras-3d-silvestre-piolin', label: '🐱 Silvestre & Piolín' },
        { id: 'figuras-3d-coyote-batman', label: '🦇 Coyote Batman' },
        { id: 'figuras-3d-pantera-rosa', label: '🌸 Pantera Rosa' },
        { id: 'figuras-3d-conde-patula', label: '🦆 Conde Pátula' },
        { id: 'figuras-3d-et-extraterrestre', label: '👽 E.T. El Extraterrestre' },
        { id: 'figuras-3d-estrella-fidget', label: '⭐ Estrella Fidget' },
        { id: 'figuras-3d-coyote-correcaminos', label: '💣 Coyote & Correcaminos' },
        { id: 'figuras-3d-anime-coleccion', label: '⚓ One Piece & Pokémon' },
        { id: 'figuras-3d-mario-bros', label: '🍄 Bomb Mario Bros' },
        { id: 'figuras-3d-bowser', label: '🐢 Bowser 3D' },
        { id: 'figuras-3d-gengar', label: '😈 Gengar 3D' },
        { id: 'figuras-3d-pokebola', label: '🔴 Pokebola Gengar' },
        { id: 'figuras-3d-mewtwo', label: '🛡️ Mewtwo Armadura' },
        { id: 'figuras-3d-mapache', label: '🦝 Mapache Fidget' },
        { id: 'figuras-3d-t-rex', label: '🦖 Portacelulares T-Rex' },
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
        { id: 'llaveros-acrilicos-personalizados', label: '✨ Llaveros Acrílicos Personalizados' },
        { id: 'llaveros-metalizados-personalizados', label: '🗝️ Llaveros Metalizados Personalizados' }
    ],
    'llaveros-sublimacion': [
        { id: 'llaveros-acrilicos-personalizados', label: '✨ Llaveros Acrílicos' },
        { id: 'llaveros-metalizados-personalizados', label: '🗝️ Llaveros Metalizados' }
    ],
    'impresiones-3d': [
        { id: 'figuras-3d', label: '🤖 Figuras 3D' },
        { id: 'llaveros-impresion-3d', label: '👾 Llaveros 3D' },
        { id: 'soportes', label: '📱 Soportes 3D' },
        { id: 'accesorios-3d', label: '🧲 Accesorios 3D' }
    ],
    'sublimacion': [
        { id: 'mugs-personalizados', label: '☕ Mugs Personalizados' },
        { id: 'mug-color-interno-corazon', label: '💖 Mug Color Interno Corazón' },
        { id: 'vasos-personalizados', label: '🥤 Vasos Personalizados' },
        { id: 'rompecabezas', label: '🧩 Rompecabezas' },
        { id: 'llaveros-sublimacion', label: '🔑 Llaveros Sublimados' },
        { id: 'variedades', label: '🎁 Detalles y Variedades' }
    ],
    'personalizamos': [
        { id: 'mugs-personalizados', label: '☕ Mugs Personalizados' },
        { id: 'mug-color-interno-corazon', label: '💖 Mug Color Interno Corazón' },
        { id: 'vasos-personalizados', label: '🥤 Vasos Personalizados' },
        { id: 'llaveros', label: '🔑 Llaveros (Todos)' },
        { id: 'llaveros-impresion-3d', label: '👾 Llaveros Impresión 3D' },
        { id: 'llaveros-acrilicos-personalizados', label: '✨ Llaveros Acrílicos Personalizados' },
        { id: 'llaveros-metalizados-personalizados', label: '🗝️ Llaveros Metalizados Personalizados' },
        { id: 'rompecabezas', label: '🧩 Rompecabezas' },
        { id: 'figuras-3d', label: '👾 Figuras 3D' },
        { id: 'soportes', label: '📱 Soportes' },
        { id: 'variedades', label: '🎁 Variedades' }
    ]
};

const CATEGORY_HERO_CONFIG = {
    // Especial de Navidad
    'especial-navidad': {
        icon: '🎄',
        badgePrimary: '🎄 Colección Exclusiva de Navidad',
        badgePulse: '❄️ Temporada 2026',
        title: 'Especial de Navidad: Adornos y Regalos Únicos con Alma',
        callout: {
            badge: '🎅 100% Personalizado Para Tu Hogar',
            title: '¡Aparta tus adornos 3D y regalos personalizados para esta Navidad!',
            text: 'Personaliza los nombres de tu familia, mascotas y seres queridos. Diseños exclusivos impresos en 3D en Bogotá con empaque navideño listo para regalar.'
        },
        description: 'Descubre nuestra colección especial de Navidad: esferas 3D con nombres flotantes, el moderno pesebre LOVE con la Sagrada Familia, colgantes para huellas de mascotas, galletas de jengibre de Mickey, esferas del Grinch y packs familiares con precio especial.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar y apartar detalles del Especial de Navidad 🎄✨ ¿Me podrían dar información de disponibilidad y tiempos de entrega?',
        btnText: 'Aparta tus Detalles Navideños por WhatsApp 📱',
        perks: ['🎁 Empaque especial navideño listo para obsequiar', '🚚 Envíos seguros a domicilio en Bogotá y alrededores', '⭐ Personalización con nombres y fechas']
    },
    'navidad': {
        icon: '🎄',
        badgePrimary: '🎄 Colección Exclusiva de Navidad',
        badgePulse: '❄️ Temporada 2026',
        title: 'Especial de Navidad: Adornos y Regalos Únicos con Alma',
        callout: {
            badge: '🎅 100% Personalizado Para Tu Hogar',
            title: '¡Aparta tus adornos 3D y regalos personalizados para esta Navidad!',
            text: 'Personaliza los nombres de tu familia, mascotas y seres queridos. Diseños exclusivos impresos en 3D en Bogotá con empaque navideño listo para regalar.'
        },
        description: 'Descubre nuestra colección especial de Navidad: esferas 3D con nombres flotantes, el moderno pesebre LOVE con la Sagrada Familia, colgantes para huellas de mascotas, galletas de jengibre de Mickey, esferas del Grinch y packs familiares con precio especial.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar y apartar detalles del Especial de Navidad 🎄✨ ¿Me podrían dar información de disponibilidad y tiempos de entrega?',
        btnText: 'Aparta tus Detalles Navideños por WhatsApp 📱',
        perks: ['🎁 Empaque especial navideño listo para obsequiar', '🚚 Envíos seguros a domicilio en Bogotá y alrededores', '⭐ Personalización con nombres y fechas']
    },
    // Los más pedidos
    'los-mas-pedidos': {
        icon: '⭐',
        badgePrimary: '⭐ Favoritos de la Comunidad',
        badgePulse: '🔥 Más Vendidos',
        title: 'Los Productos Más Pedidos en BreakLab 3D',
        description: 'La selección de impresiones 3D y productos personalizados más solicitados en Bogotá: packs de mugs coleccionables, figuras 3D, rompecabezas magnéticos y kits temáticos.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar uno de sus productos más pedidos. ¿Me podrían dar información?',
        btnText: 'Pregunta y Cotiza por WhatsApp',
        perks: ['⭐ Calificación 5 estrellas', '⚡ Entrega coordinada en Bogotá', '💝 Diseños exclusivos con alma']
    },
    // Rompecabezas
    'rompecabezas': {
        icon: '🧩',
        badgePrimary: '🧩 100% Personalizado',
        badgePulse: '✨ Pregunta y Cotiza',
        title: '¡Personalízalo Tú! Tu Foto, Recuerdo o Frase Hecho Rompecabezas',
        description: 'Creamos tu rompecabezas a tu gusto: Magnético de 126 piezas (ideal para nevera), Madera MDF rígida sin marco o Cartón satinado (corazón de 75 piezas y circular de 41 piezas). Envíanos tu frase, foto o diseño favorito y te enviamos muestra digital previa.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por un Rompecabezas Personalizado (Personalízalo Tú). ¿Qué opciones y precios tienen?',
        btnText: 'Pregunta y Cotiza por el Tuyo',
        perks: ['⚡ Atención inmediata por WhatsApp', '🎨 Previsualización digital antes de fabricar']
    },

    // Packs / Combos
    'combos': {
        icon: '☕',
        badgePrimary: '☕ Packs Coleccionables Fan',
        badgePulse: '📦 Set Completo o Por Unidad',
        title: 'Packs Coleccionables de Mugs',
        callout: {
            badge: '✨ 100% Personalizado',
            title: '¡También podemos hacer packs totalmente personalizados a tu gusto!',
            text: 'Con fotos familiares, frases, series, recuerdos... ¡Cotiza aquí el tuyo!'
        },
        description: 'Colecciones completas de tus animes, películas y series favoritas: One Piece, Dragon Ball, Batman, Friends, Los Simpson, Looney Tunes y Caballeros del Zodiaco. Llévalos en pack completo con precio especial o elige mugs individuales a solo $15.900.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por los Packs de Mugs Coleccionables (Pack completo o por unidad). ¿Me podrían dar información?',
        btnText: 'Pregunta y Cotiza tu Pack Favorito',
        perks: ['⚡ Atención inmediata por WhatsApp', '📦 Pack completo o por unidad a $15.900']
    },
    'packs': {
        icon: '☕',
        badgePrimary: '☕ Packs Coleccionables Fan',
        badgePulse: '📦 Set Completo o Por Unidad',
        title: 'Packs Coleccionables de Mugs',
        callout: {
            badge: '✨ 100% Personalizado',
            title: '¡También podemos hacer packs totalmente personalizados a tu gusto!',
            text: 'Con fotos familiares, frases, series, recuerdos... ¡Cotiza aquí el tuyo!'
        },
        description: 'Colecciones completas de tus animes, películas y series favoritas: One Piece, Dragon Ball, Batman, Friends, Los Simpson, Looney Tunes y Caballeros del Zodiaco. Llévalos en pack completo con precio especial o elige mugs individuales a solo $15.900.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por los Packs de Mugs Coleccionables (Pack completo o por unidad). ¿Me podrían dar información?',
        btnText: 'Pregunta y Cotiza tu Pack Favorito',
        perks: ['⚡ Atención inmediata por WhatsApp', '📦 Pack completo o por unidad a $15.900']
    },

    // Mugs Personalizados
    'mugs-personalizados': {
        icon: '☕',
        badgePrimary: '☕ Cerámica Premium de 11 oz',
        badgePulse: '🎨 100% Personalizable',
        title: '¡Personalízalo Tú! Mugs Clásicos, Mágicos, Neón y Fondo Color',
        description: 'Diseñamos tu mug soñado con fotografías, dedicatorias, nombres, caricaturas o tu código interactivo de Spotify. Elige entre acabados blanco clásico, fondo color, neón fluorescente, asa y borde dorado o el sorprendente mug mágico térmico.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Mugs Personalizados con mi foto/diseño. ¿Me podrían dar detalles y precios?',
        btnText: 'Pregunta y Cotiza tu Mug Personalizado',
        perks: ['⚡ Atención inmediata por WhatsApp', '☕ Cerámica de alta definición y durabilidad']
    },

    // Mug Color Interno Corazón
    'mug-color-interno-corazon': {
        icon: '💖',
        badgePrimary: '💖 Asa de Corazón e Interior Rojo',
        badgePulse: '🎁 Edición Especial Amor',
        title: 'Mug Especial con Asa de Corazón e Interior Rojo',
        description: 'El detalle más romántico de BreakLab para aniversarios, parejas y personas especiales: asa ergonómica en forma de corazón con interior en color rojo pasión. Personalízalo con tus mejores fotos, frases y canción escaneable de Spotify.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por el Mug con Asa de Corazón e interior rojo. ¿Qué diseños tienen disponibles?',
        btnText: 'Pregunta y Cotiza tu Mug Corazón',
        perks: ['⚡ Atención inmediata por WhatsApp', '💌 Ideal para parejas y aniversarios', '🎨 Muestra previa digital incluida']
    },

    // Vasos Personalizados
    'vasos-personalizados': {
        icon: '🥤',
        badgePrimary: '🥤 Vidrio Satinado, Opalizado y Termos',
        badgePulse: '✨ Pregunta y Cotiza',
        title: '¡Personalízalo Tú! Vasos Frost, Jarras Mason Jar y Termos',
        description: 'Vasos de vidrio esmerilado con tapa bambú, jarras tipo Mason Jar degradé, vasos opalizados y botellas o termos en acero inoxidable y aluminio personalizados a tu medida.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Vasos / Termos Personalizados con mi diseño. ¿Me podrían asesorar?',
        btnText: 'Pregunta y Cotiza tu Vaso o Termo',
        perks: ['⚡ Atención inmediata por WhatsApp', '🧊 Vidrio esmerilado y acero inoxidable de alta resistencia', '🎨 Diseño 100% a tu medida']
    },

    // Llaveros (General)
    'llaveros': {
        icon: '🔑',
        badgePrimary: '🔑 Impresión 3D, Acrílicos y Metalizados',
        badgePulse: '✨ Pregunta y Cotiza',
        title: 'Llaveros Personalizados: Impresión 3D, Acrílicos y Metalizados',
        description: 'Explora nuestras tres líneas de llaveros: Llaveros Impresión 3D (GTA VI, Hello Kitty, Aguacate Clicker, Mapache), Llaveros Acrílicos Personalizados (redondo, rectangular y corazón) y Llaveros Metalizados Personalizados con sublimación brillante o destapador.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Llaveros Personalizados (Impresión 3D, Acrílicos o Metalizados). ¿Qué opciones y precios tienen?',
        btnText: 'Pregunta y Cotiza tus Llaveros',
        perks: ['⚡ Atención inmediata por WhatsApp', '🗝️ Herraje metálico reforzado listo para usar', '✨ Descuentos especiales por cantidades']
    },

    // Llaveros Impresión 3D
    'llaveros-3d': {
        icon: '👾',
        badgePrimary: '👾 Llaveros Impresión 3D',
        badgePulse: '⏳ Fabricación con Tiempo Previsto',
        is3D: true,
        title: 'Llaveros Impresión 3D: Colecciones Gamer, Articulados y Clickers',
        description: 'Llaveros impresos en 3D multicolor y articulados (GTA VI Vice City, Hello Kitty 3D, Mapache Fidget, Pareja Aguacate Clicker) en PLA ecológico de alta definición.',
        notice3D: 'Las piezas en impresión 3D se realizan con tiempo previsto, ya que requieren un proceso previo de modelado, fabricación y construcción artesanal para garantizar el más alto detalle y calidad.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por Llaveros Impresión 3D. Entiendo que se realizan con tiempo previsto de fabricación y construcción. ¿Cuáles son los tiempos de entrega?',
        btnText: 'Pregunta y Cotiza tu Llavero 3D',
        perks: ['⏳ Fabricación bajo pedido con tiempo previsto', '👾 Modelos exclusivos GTA VI, Hello Kitty y fidget', '🌱 Material ecológico de alta resolución']
    },

    // Llaveros Acrílicos Personalizados
    'llaveros-acrilicos-personalizados': {
        icon: '✨',
        badgePrimary: '✨ Llaveros Acrílicos Personalizados',
        badgePulse: '✨ Pregunta y Cotiza',
        title: 'Llaveros Acrílicos Personalizados en Alta Definición',
        description: 'Llaveros en acrílico ultra cristalino y resistente en formato redondo, rectangular, cuadrado o corazón, personalizados con tus fotos, personajes o marca.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar Llaveros Acrílicos Personalizados con mi diseño/foto. ¿Qué precios manejan?',
        btnText: 'Pregunta y Cotiza Acrílicos',
        perks: ['⚡ Atención inmediata por WhatsApp', '💎 Acrílico cristalino de alta resistencia', '✨ Ventas al detal y por cantidades']
    },

    // Llaveros Metalizados Personalizados
    'llaveros-metalizados-personalizados': {
        icon: '🗝️',
        badgePrimary: '🗝️ Llaveros Metalizados Personalizados',
        badgePulse: '✨ Pregunta y Cotiza',
        title: 'Llaveros Metalizados Personalizados: Circulares, Rectangulares y Destapadores',
        description: 'Llaveros metálicos sublimados de alto brillo y durabilidad en formatos circulares, rectangulares y con destapador integrado, ideales para regalos y merchandising.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar Llaveros Metalizados Personalizados (circular, rectangular o destapador). ¿Me brindan información?',
        btnText: 'Pregunta y Cotiza Metalizados',
        perks: ['⚡ Atención inmediata por WhatsApp', '🗝️ Cuerpo metálico reforzado de alto brillo', '🎁 Ideales para regalo o marca']
    },

    // Figuras 3D
    'figuras-3d': {
        icon: '🧱',
        badgePrimary: '🧱 Esculturas e Impresiones 3D Coleccionables',
        badgePulse: '⏳ Fabricación con Tiempo Previsto',
        is3D: true,
        title: 'Figuras 3D Coleccionables, Anime, Retro y Personalizadas',
        description: 'Piezas de colección: Pantera Rosa, Conde Pátula, Mewtwo Armadura, Bowser, Gengar, Pokebolas, Coyote y Correcaminos ACME o el personaje que siempre soñaste tener en tu setup.',
        notice3D: 'Las impresiones 3D se realizan con tiempo previsto, ya que requieren un proceso previo de modelado, fabricación y construcción para garantizar calidad.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por una Figura en Impresión 3D. Entiendo que se realizan con tiempo previsto de fabricación y proceso de construcción. ¿Qué tiempos y modelos manejan?',
        btnText: 'Pregunta y Cotiza tu Figura 3D',
        perks: ['⏳ Fabricación bajo pedido con tiempo previsto', '💎 Acabado y detalle de alta definición']
    },

    // Soportes 3D
    'soportes': {
        icon: '📱',
        badgePrimary: '📱 Soportes Desk & Gaming en Impresión 3D',
        badgePulse: '⏳ Fabricación con Tiempo Previsto',
        is3D: true,
        title: 'Soportes Portacelulares y Bases de Escritorio 3D',
        description: 'Soportes ergonómicos para celular de T-Rex esqueleto, figuras geek y bases funcionales para tu setup o escritorio con estabilidad para cualquier modelo de smartphone.',
        notice3D: 'Estas piezas se realizan con tiempo previsto ya que requieren fabricación y proceso de construcción para garantizar resistencia estructural y precisión en cada soporte.',
        waMessage: 'Hola BreakLab! 👋 Quiero cotizar un Soporte Portacelular en Impresión 3D. Entiendo que se realiza con tiempo previsto de fabricación. ¿Qué modelos tienen?',
        btnText: 'Pregunta y Cotiza tu Soporte 3D',
        perks: ['⏳ Fabricación con tiempo previsto', '🦖 Estabilidad garantizada para todo tipo de celular', '💪 Filamento PLA reforzado']
    },

    // Variedades
    'variedades': {
        icon: '🎁',
        badgePrimary: '🎁 Portarretratos, Lámparas, Cojines y Accesorios',
        badgePulse: '✨ Pregunta y Cotiza',
        title: '¡Personalízalo Tú! Portarretratos, Lámparas LED, Cojines y Más',
        description: 'Sorprende con portarretratos y retablos en madera o MDF, cúpulas y lámparas LED espejo infinito, cojines mágicos de lentejuelas reversibles, mouse pads ergonómicos, placas para mascotas y relojes cubo LED.',
        waMessage: 'Hola BreakLab! 👋 Quiero preguntar y cotizar por productos de la sección Variedades (portarretratos, lámparas LED, cojín mágico, mousepads, etc.). ¿Me podrían dar información?',
        btnText: 'Pregunta y Cotiza en Variedades',
        perks: ['⚡ Atención inmediata por WhatsApp', '🎨 100% personalizado con tus imágenes o nombres', '🚚 Envíos rápidos en Bogotá']
    },

    // Boxs y Kits Personalizados
    'boxs': {
        icon: '🎁',
        badgePrimary: '🎁 Cajas de Regalo y Kits Personalizados',
        badgePulse: '✨ Pregunta y Cotiza',
        title: 'Boxs Personalizadas y Kits Temáticos',
        description: 'Regalos inolvidables en caja decorada: opciones con tazas personalizadas, puzzles interactivos Spotify, detalles impresos en 3D, flores tejidas y accesorios para cumpleaños, aniversarios o fechas especiales.',
        waMessage: 'Hola BreakLab 3D! 👋 Quiero preguntar y cotizar por un Box o Kit Personalizado para una fecha especial. ¿Me podrían brindar opciones y disponibilidad?',
        btnText: 'Pregunta y Cotiza tu Box Personalizada',
        perks: ['⚡ Entregas puntuales en Bogotá', '💌 Tarjeta dedicatoria incluida', '🎨 Impresión 3D y empaque personalizado']
    },

    // Personalizamos General
    'personalizamos': {
        icon: '✨',
        badgePrimary: '✨ Taller de Personalización BreakLab',
        badgePulse: '💬 Cuéntanos tu Idea',
        title: '¡Personalízalo Tú! Si lo Puedes Imaginar, lo Podemos Crear',
        description: 'Mugs, rompecabezas, llaveros, figuras 3D, vasos y regalos a medida. Dinos qué deseas regalar y te asesoramos por WhatsApp con cotización y previsualización previa.',
        waMessage: 'Hola BreakLab! 👋 Tengo una idea de regalo personalizado que quiero cotizar con ustedes. ¿Me podrían asesorar?',
        btnText: 'Pregunta y Cotiza tu Idea Personalizada',
        perks: ['⚡ Asesoría directa por WhatsApp', '🎨 Previsualización digital antes de fabricar', '❤️ Hecho a mano con acabados impecables']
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
        if (str === 'accesorios-3d') return '🧲 Accesorios y Decoración 3D';
        if (str === 'llaveros-sublimacion') return '🔑 Llaveros Sublimados y Personalizados';
        if (str === 'personalizamos') return 'Personalizamos Tus Ideas';
        if (str === 'mugs-personalizados') return 'Mugs Personalizados';
        if (str === 'mug-color-interno-corazon') return 'Mug Color Interno Corazón';
        if (str === 'vasos-personalizados') return 'Vasos Personalizados';
        if (str === 'llaveros') return 'Llaveros';
        if (str === 'llaveros-impresion-3d' || str === 'llaveros-3d') return 'Llaveros Impresión 3D';
        if (str === 'llaveros-acrilicos-personalizados' || str === 'llaveros-acrilicos') return 'Llaveros Acrílicos Personalizados';
        if (str === 'llaveros-metalizados-personalizados' || str === 'llaveros-metalicos') return 'Llaveros Metalizados Personalizados';
        if (str === 'rompecabezas') return 'Rompecabezas Personalizados';
        if (str === 'rompecabezas-personalizados') return 'Rompecabezas ¡Personalízalo Tú!';
        if (str === 'rompecabezas-magneticos') return 'Rompecabezas Magnéticos';
        if (str === 'rompecabezas-carton') return 'Rompecabezas de Cartón';
        if (str === 'rompecabezas-mdf') return 'Rompecabezas de MDF';
        if (str === 'figuras-3d') return 'Figuras 3D Coleccionables';
        if (str === 'variedades') return 'Variedades';
        if (str === 'soportes') return 'Soportes Portacelulares 3D';
        if (str === 'kit-pareja-dragon') return 'Kit Pareja Cómo Entrenar a Tu Dragón';
        if (str === 'box-tematicas') return 'Boxs Temáticos Anime y Series';
        if (str === 'figuras-3d-pantera-rosa') return 'Figura 3D Pantera Rosa';
        if (str === 'figuras-3d-conde-patula') return 'Figura 3D Conde Pátula';
        if (str === 'figuras-3d-et-extraterrestre') return 'Figura 3D E.T. El Extraterrestre';
        if (str === 'figuras-3d-estrella-fidget') return 'Estrella Articulada Fidget 3D';
        if (str === 'figuras-3d-silvestre-piolin') return 'Figuras 3D Silvestre y Piolín';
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

                <main className={styles.categoryMainContent}>
                    <h1 className={styles.categoryTitle}>{displayCategoryName}</h1>

            {heroBanner && (
                <div className={`${styles.customPuzzleHeroBanner} ${heroBanner.is3D ? styles.banner3DTheme : ''}`}>
                    <span className={styles.heroBannerWatermark} aria-hidden="true">{heroBanner.icon}</span>
                    <div className={styles.heroBannerContent}>
                        <div className={styles.heroBannerBadgeRow}>
                            <span className={styles.heroBannerBadge}>{heroBanner.badgePrimary}</span>
                            <span className={styles.heroBannerPulse}>{heroBanner.badgePulse}</span>
                        </div>
                        <h2 className={styles.heroBannerTitle}>
                            {heroBanner.title}
                        </h2>
                        {heroBanner.is3D && heroBanner.notice3D && (
                            <div className={styles.heroBannerNotice3D}>
                                <span className={styles.notice3DIcon}>⏳</span>
                                <div className={styles.notice3DText}>
                                    <strong>Tiempo Previsto de Fabricación y Construcción:</strong> {heroBanner.notice3D}
                                </div>
                            </div>
                        )}
                        {heroBanner.callout && (
                            <div className={styles.heroBannerCalloutBox}>
                                <div className={styles.calloutHeader}>
                                    <span className={styles.calloutBadge}>{heroBanner.callout.badge}</span>
                                </div>
                                <p className={styles.calloutTitle}>{heroBanner.callout.title}</p>
                                <p className={styles.calloutText}>{heroBanner.callout.text}</p>
                            </div>
                        )}
                        <p className={styles.heroBannerDesc}>
                            {heroBanner.description}
                        </p>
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
                            <div className={styles.heroBannerPerks}>
                                {heroBanner.perks.map((perk, pIdx) => (
                                    <span key={pIdx}>{perk}</span>
                                ))}
                            </div>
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
                    />
                ))}
            </div>
                </main>
            </div>
        </div>
    );
}
