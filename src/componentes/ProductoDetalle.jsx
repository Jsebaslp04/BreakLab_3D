import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Navigate, Link } from 'react-router-dom';
import { useCart } from './context/CartContext';
import { getProductById, PRODUCTS_DB, getIncludedItems, getProductOptions, isPackProduct, PACK_UNIT_PRICE, formatPrice, getRandomCatalogSuggestions, getRelatedAndRandomProducts } from '../data/products';
import styles from './ProductoDetalle.module.css';
import { useSEO } from '../hooks/useSEO';

export function ProductoDetalle() {
    const { id } = useParams();
    const product = getProductById(id || 'figuras-3d-t-rex-product');
    if (!product) {
        return <Navigate to={id && id.toLowerCase().includes('3d') ? '/categoria/figuras-3d' : '/'} replace />;
    }
    return <ProductoDetalleContent id={id} product={product} />;
}

function ProductoDetalleContent({ id, product }) {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [selectedSug, setSelectedSug] = useState({});
    const [suggestedItems, setSuggestedItems] = useState([]);
    const [bottomSuggestions, setBottomSuggestions] = useState([]);
    const [activeImageIdx, setActiveImageIdx] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [lightboxImageIdx, setLightboxImageIdx] = useState(0);
    const { addToCart, cartItems } = useCart();

    const productImages = Array.isArray(product.images) && product.images.length > 0 ? product.images : [product.image].filter(Boolean);
    const safeImageIdx = activeImageIdx < productImages.length ? activeImageIdx : 0;
    const safeLightboxIdx = lightboxImageIdx < productImages.length ? lightboxImageIdx : 0;
    const options = getProductOptions(product);

    const [selectedOptions, setSelectedOptions] = useState(() => {
        const initial = {};
        options.forEach(opt => {
            initial[opt.name] = opt.default;
        });
        return initial;
    });

    const isPack = isPackProduct(product);
    const isUnitOption = isPack && selectedOptions.presentacion === 'Por Unidad';
    const is3dProduct = 
        (product.id && product.id !== 'box-soporte-fotografico-geometrico' && (product.id.includes('3d') || product.id.startsWith('figura-') || product.id.includes('soporte') || product.id.includes('aguacate') || product.id.includes('coyote') || product.id.includes('correcaminos') || product.id.includes('lagartija') || product.id.includes('t-rex') || product.id.includes('mapache') || product.id.includes('estrella') || product.id.includes('bowser') || product.id.includes('gengar') || product.id.includes('mewtwo') || product.id.includes('pokebola'))) ||
        (product.name && (product.name.toLowerCase().includes('3d') || product.name.toLowerCase().includes('impresión 3d') || product.name.toLowerCase().includes('impreso 3d')));
    let currentPrice = isUnitOption ? PACK_UNIT_PRICE : product.price;
    if (product.priceMap) {
        for (const optVal of Object.values(selectedOptions)) {
            if (product.priceMap[optVal] !== undefined) {
                currentPrice = product.priceMap[optVal];
                break;
            }
        }
    }

    const SITE_ORIGIN = 'https://breaklab3d.com';
    const isVideoAsset = (src) => typeof src === 'string' && /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(src);
    const toAbsoluteAssetUrl = (src) => {
        if (!src || typeof src !== 'string') return `${SITE_ORIGIN}/break_lab_logo.png`;
        if (/^https?:\/\//i.test(src)) return src;
        return `${SITE_ORIGIN}${src.startsWith('/') ? src : '/' + src}`;
    };
    const sanitizeSchemaText = (text) => {
        if (!text || typeof text !== 'string') return '';
        return text
            .replace(/[\uFFFD\u200D\uFE0F]/g, '')
            .replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '')
            .replace(/\p{Extended_Pictographic}/gu, '')
            .replace(/\s+/g, ' ')
            .trim();
    };

    const primaryImageSrc =
        (typeof product.image === 'string' && !isVideoAsset(product.image) ? product.image : null) ||
        productImages.find((img) => typeof img === 'string' && !isVideoAsset(img)) ||
        '/break_lab_logo.png';
    const primaryImageAbsUrl = toAbsoluteAssetUrl(primaryImageSrc);
    const canonicalProductPath = `/producto/${product.id}`;
    const canonicalProductUrl = `${SITE_ORIGIN}${canonicalProductPath}`;
    const cleanDescription = sanitizeSchemaText(product.description || product.subtitle || product.name);

    const nextYear = new Date().getFullYear() + 1;
    const priceValidUntil = `${nextYear}-12-31`;

    const numericPrice = typeof currentPrice === 'number' && Number.isFinite(currentPrice) && currentPrice > 0
        ? currentPrice
        : null;
    const mapNumericPrices = product.priceMap
        ? Object.values(product.priceMap).filter((v) => typeof v === 'number' && Number.isFinite(v) && v > 0)
        : [];

    let productOffers;
    if (numericPrice !== null) {
        productOffers = {
            "@type": "Offer",
            "url": canonicalProductUrl,
            "priceCurrency": "COP",
            "price": numericPrice,
            "priceValidUntil": priceValidUntil,
            "availability": "https://schema.org/InStock",
            "itemCondition": "https://schema.org/NewCondition",
            "seller": {
                "@type": "Organization",
                "name": "BreakLab 3D"
            }
        };
    } else if (mapNumericPrices.length > 0) {
        productOffers = {
            "@type": "AggregateOffer",
            "url": canonicalProductUrl,
            "priceCurrency": "COP",
            "lowPrice": Math.min(...mapNumericPrices),
            "highPrice": Math.max(...mapNumericPrices),
            "offerCount": mapNumericPrices.length,
            "availability": "https://schema.org/InStock",
            "itemCondition": "https://schema.org/NewCondition",
            "seller": {
                "@type": "Organization",
                "name": "BreakLab 3D"
            }
        };
    } else {
        productOffers = {
            "@type": "Offer",
            "url": canonicalProductUrl,
            "priceCurrency": "COP",
            "availability": "https://schema.org/InStock",
            "itemCondition": "https://schema.org/NewCondition",
            "seller": {
                "@type": "Organization",
                "name": "BreakLab 3D"
            }
        };
    }

    const productSchema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": product.name,
        "description": cleanDescription,
        "image": primaryImageAbsUrl,
        "sku": product.id,
        "mpn": product.id,
        "brand": {
            "@type": "Brand",
            "name": "BreakLab 3D"
        },
        "offers": productOffers
    };

    const metaDescription = cleanDescription
        ? `${cleanDescription} Disponible en BreakLab 3D Bogotá con entrega a domicilio en Colombia.`
        : `${product.name}. Personalización e impresión 3D de alta calidad en BreakLab 3D Bogotá.`;

    useSEO({
        title: `${product.name} | BreakLab 3D Bogotá`,
        description: metaDescription,
        keywords: `${product.name.toLowerCase()}, comprar ${product.name.toLowerCase()}, impresión 3D Bogotá, productos personalizados BreakLab 3D`,
        ogImage: primaryImageAbsUrl,
        ogUrl: canonicalProductUrl,
        ogType: 'product',
        canonical: canonicalProductPath,
        schema: productSchema,
        schemaId: 'jsonld-product-schema'
    });

    useEffect(() => {
        window.scrollTo(0, 0);
        setActiveImageIdx(0);
        const newOptions = getProductOptions(product);
        const initial = {};
        newOptions.forEach(opt => {
            initial[opt.name] = opt.default;
        });
        setSelectedOptions(initial);

        let catForSuggestions = null;
        for (const cat in PRODUCTS_DB) {
            if (PRODUCTS_DB[cat].some(p => p.id === product.id)) {
                catForSuggestions = cat;
                break;
            }
        }
        setBottomSuggestions(getRelatedAndRandomProducts(product.id, catForSuggestions, 4));
    }, [id, product.id]);

    const getReturnCategoryPath = () => {
        let catId = 'mugs-personalizados';
        for (const cat in PRODUCTS_DB) {
            if (PRODUCTS_DB[cat].some(p => p.id === product.id)) {
                catId = cat;
                break;
            }
        }
        if (catId.startsWith('combo-') || catId === 'kit-pareja-dragon' || catId === 'box-tematicas') {
            return '/Combos';
        }
        if (catId.startsWith('figuras-3d')) {
            return '/categoria/figuras-3d';
        }
        if (catId.includes('rompecabezas')) {
            return '/categoria/rompecabezas';
        }
        if (catId === 'llaveros-3d') {
            return '/categoria/llaveros-impresion-3d';
        }
        if (catId === 'llaveros-acrilicos') {
            return '/categoria/llaveros-acrilicos-personalizados';
        }
        if (catId === 'llaveros-metalicos') {
            return '/categoria/llaveros-sublimacion';
        }
        if (catId.includes('llavero')) {
            return '/categoria/llaveros';
        }
        if (catId === 'variedades' && is3dProduct) {
            return '/categoria/accesorios-3d';
        }
        return `/categoria/${catId}`;
    };

    const handleClose = () => {
        if (window.history.state && window.history.state.idx > 0) {
            navigate(-1);
        } else {
            navigate(getReturnCategoryPath());
        }
    };

    const refreshSuggestions = (extraExcluded = []) => {
        const inCartIds = (cartItems || []).map(item => item.productId).filter(Boolean);
        const excludeList = [product.id, ...inCartIds, ...extraExcluded];
        setSuggestedItems(getRandomCatalogSuggestions(excludeList, 3));
        setSelectedSug({});
    };

    const toggleSuggestion = (id) => {
        setSelectedSug(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleSelectOption = (optionName, choice) => {
        setSelectedOptions(prev => ({
            ...prev,
            [optionName]: choice
        }));

        const imgIdx = product.imageMap?.[choice] ?? product.colorImageMap?.[choice];
        if (imgIdx !== undefined && productImages[imgIdx]) {
            setActiveImageIdx(imgIdx);
        }
    };

    const handleAddToCartClick = () => {
        const optValues = Object.values(selectedOptions).filter(Boolean);
        const optString = optValues.join(', ');
        const optId = optValues.join('-');

        const activeMedia = product.images?.[activeImageIdx];
        let selectedImage = (typeof activeMedia === 'string' && !activeMedia.endsWith('.mp4'))
            ? activeMedia
            : product.image;
        const imgMap = product.imageMap || (selectedOptions.color ? product.colorImageMap : null);
        if (imgMap && product.images) {
            for (const optVal of Object.values(selectedOptions)) {
                const imgIdx = imgMap[optVal];
                if (imgIdx !== undefined && product.images[imgIdx] && !product.images[imgIdx].endsWith('.mp4')) {
                    selectedImage = product.images[imgIdx];
                    break;
                }
            }
        }

        addToCart([{
            id: optId ? `${product.id}-${optId}` : product.id,
            productId: product.id,
            name: optString ? `${product.name} (${optString})` : product.name,
            price: currentPrice,
            quantity: 1,
            image: selectedImage,
            selectedOptions: { ...selectedOptions }
        }]);

        refreshSuggestions();
        setShowModal(true);
    };

    const buildSelectedSuggestionsPayload = () => {
        const sugToAdd = [];
        suggestedItems.forEach(sug => {
            if (selectedSug[sug.id]) {
                const defaultOpts = {};
                const sugOpts = getProductOptions(sug.product);
                sugOpts.forEach(o => {
                    if (o.default) defaultOpts[o.name] = o.default;
                });
                const optValues = Object.values(defaultOpts).filter(Boolean);
                const optString = optValues.join(', ');
                const optId = optValues.join('-');
                sugToAdd.push({
                    id: optId ? `${sug.id}-${optId}` : sug.id,
                    productId: sug.id,
                    name: optString ? `${sug.name} (${optString})` : sug.name,
                    image: sug.image,
                    price: sug.price,
                    quantity: 1,
                    selectedOptions: defaultOpts
                });
            }
        });
        return sugToAdd;
    };

    const handleAddSuggestionsAndGoToCart = () => {
        const sugToAdd = buildSelectedSuggestionsPayload();
        if (sugToAdd.length > 0) {
            addToCart(sugToAdd);
        }
        setShowModal(false);
        setSelectedSug({});
        navigate('/carrito');
    };

    const handleAddSuggestionsAndKeepShopping = () => {
        const sugToAdd = buildSelectedSuggestionsPayload();
        if (sugToAdd.length > 0) {
            addToCart(sugToAdd);
        }
        setShowModal(false);
        setSelectedSug({});
        navigate(getReturnCategoryPath());
    };

    const handleGoToCart = () => {
        setShowModal(false);
        setSelectedSug({});
        navigate('/carrito');
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedSug({});
    };

    const handleAddMore = () => {
        setShowModal(false);
        setSelectedSug({});
        navigate(getReturnCategoryPath());
    };

    const hasSelection = Object.values(selectedSug).some(Boolean);

    const getTheme = (productId) => {
        const idLower = productId?.toLowerCase() || '';
        if (idLower.includes('kitty') || idLower.includes('mujer') || idLower.includes('madre') || idLower.includes('amor')) {
            return styles.themeRomantic;
        }
        if (idLower.includes('escolar') || idLower.includes('nino') || idLower.includes('figura')) {
            return styles.themePlayful;
        }
        if (idLower.includes('hombre') || idLower.includes('padre')) {
            return styles.themeMasculine;
        }
        if (idLower.includes('reyes') || idLower.includes('santa')) {
            return styles.themeFestive;
        }
        return styles.themeDefault;
    };

    let categoryId = 'mugs-personalizados';
    for (const cat in PRODUCTS_DB) {
        if (PRODUCTS_DB[cat].some(p => p.id === product.id)) {
            categoryId = cat;
            break;
        }
    }
    const formatCategoryName = (str) => {
        if (str === 'llaveros-3d') return 'Llaveros 3D';
        if (str === 'llaveros') return 'Llaveros';
        if (str === 'llaveros-acrilicos') return 'Llaveros en Acrílico';
        if (str === 'llaveros-metalicos') return 'Llaveros Metálicos';
        if (str === 'soportes') return 'Soportes de Controles y Celulares';
        if (str === 'variedades' && is3dProduct) return 'Hogar y Decoración 3D';
        if (str === 'variedades' && (product.id === 'box-portarretrato-luz-led' || product.id === 'box-soporte-fotografico-geometrico')) return 'Portarretratos Personalizados';
        if (str === 'variedades' && (product.id === 'box-cupula-rosa-galactica' || product.id === 'box-lampara-espejo-corazon')) return 'Lámparas LED Personalizadas';
        if (str === 'variedades' && (product.id === 'mouse-pad-wow' || product.id === 'mouse-pad-gel-crash' || product.id === 'box-mouse-pad-ergonomico')) return 'Pad Mouses Personalizados';
        if (str === 'variedades' && (product.id === 'reloj-despertador-cubo' || product.id === 'box-reloj-digital-led-cubo' || product.id === 'reloj-pared-redondo-vidrio')) return 'Relojes Personalizados';
        if (str === 'variedades' && product.id === 'box-cojin-lentejuelas-magico') return 'Cojines Personalizados';
        if (str === 'variedades' && product.id === 'placa-identificacion-perros') return 'Mascotas';
        if (str.startsWith('combo-')) {
            return 'Pack ' + str.replace('combo-', '').split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        }
        return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };
    const categoryName = formatCategoryName(categoryId);
    const included = getIncludedItems(product);

    const refreshBottomSuggestions = () => {
        const currentIds = bottomSuggestions.map(item => item.id);
        setBottomSuggestions(getRelatedAndRandomProducts(product.id, categoryId, 4, currentIds));
    };

    return (
        <div className={`${styles.pageWrapper} ${getTheme(id)}`}>
            <div className={styles.detailContainer}>
                {/* Botón de cerrar rosa */}
                <button className={styles.closeCircleBtn} onClick={handleClose} aria-label="Volver a la categoría">
                    &times;
                </button>

                <div className={styles.splitView}>
                    <div className={styles.imageSection}>
                        {product.images && product.images.length > 1 && (
                            <div className={styles.thumbnailList}>
                                {product.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        className={`${styles.thumbnailBtn} ${idx === activeImageIdx ? styles.thumbnailActive : ''}`}
                                        onClick={() => setActiveImageIdx(idx)}
                                        aria-label={`Ver imagen ${idx + 1}`}
                                    >
                                        {img.endsWith('.mp4') ? (
                                            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                                <video
                                                    src={`${img}#t=0.5`}
                                                    className={styles.thumbnailImg}
                                                    muted
                                                    playsInline
                                                    preload="metadata"
                                                />
                                                <span style={{
                                                    position: 'absolute',
                                                    top: '50%',
                                                    left: '50%',
                                                    transform: 'translate(-50%, -50%)',
                                                    color: 'white',
                                                    fontSize: '1rem',
                                                    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                                                }}>▶</span>
                                            </div>
                                        ) : (
                                            <img
                                                src={img}
                                                alt={`${product.name} - ${is3dProduct ? 'figura en impresión 3D PLA' : 'producto personalizado BreakLab 3D'} vista ${idx + 1}`}
                                                className={styles.thumbnailImg}
                                                width="76"
                                                height="76"
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className={styles.mainImage} onClick={() => {
                            setLightboxImageIdx(safeImageIdx);
                            setIsLightboxOpen(true);
                        }}>
                            {(() => {
                                const colorOpt = options.find(o => o.name === 'color' && o.choices?.length > 1);
                                const activeColor = colorOpt ? selectedOptions.color : null;
                                const activeSwatch = activeColor ? colorOpt?.colorSwatches?.[activeColor] : null;
                                if (!activeColor) return null;
                                const refreshBottomSuggestions = () => {
        const currentIds = bottomSuggestions.map(item => item.id);
        setBottomSuggestions(getRelatedAndRandomProducts(product.id, categoryId, 4, currentIds));
    };

    return (
                                    <span className={styles.selectedColorOverlayBadge}>
                                        {activeSwatch && (
                                            <span
                                                className={styles.selectedColorDot}
                                                style={{ backgroundColor: activeSwatch }}
                                                aria-hidden="true"
                                            />
                                        )}
                                        {activeColor}
                                    </span>
                                );
                            })()}
                            {typeof productImages[safeImageIdx] === 'string' && productImages[safeImageIdx].endsWith('.mp4') ? (
                                <video
                                    src={productImages[safeImageIdx]}
                                    className={styles.detailImage}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    controls
                                    onClick={(e) => {
                                        // Permite controlar video sin disparar lightbox necesariamente
                                        e.stopPropagation();
                                    }}
                                />
                            ) : (
                                <img
                                    src={productImages[safeImageIdx] || product.image}
                                    alt={`${product.name} - ${is3dProduct ? 'figura en impresión 3D PLA multicolor' : 'sublimación y regalo personalizado'} en BreakLab 3D Bogotá`}
                                    className={styles.detailImage}
                                    width="600"
                                    height="600"
                                    loading="eager"
                                    decoding="async"
                                    fetchPriority="high"
                                />
                            )}
                            {product.isNew && <span className={styles.newBadge}>NUEVO</span>}
                            <div className={styles.zoomHoverOverlay}>
                                <span>🔍 Ampliar</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.infoSection}>
                        <span className={styles.categoryLabel}>{categoryName.toUpperCase()}</span>
                        <h1 className={styles.title}>{product.name}</h1>
                        <p className={styles.description}>{product.description}</p>

                        {included && included.length > 0 && (
                            <div className={styles.includedSection}>
                                {!product.hideIncludedTitle && product.id !== 'lagartija-moto-bici-3d' && (
                                    <p className={styles.includedTitle}>{product.includedTitle || 'Este detalle incluye:'}</p>
                                )}
                                <ul className={styles.includedList}>
                                    {included.map((item, idx) => (
                                        <li key={idx} className={styles.includedItem}>
                                            <span className={styles.includedIcon}>✨</span> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {product.subtitle && (
                            <p className={styles.tagline}>💝 {product.subtitle}</p>
                        )}

                        <div className={styles.priceContainer}>
                            <div className={styles.priceTag}>
                                {currentPrice != null ? `$${formatPrice(currentPrice)}` : 'A cotizar según diseño 💬'}
                            </div>
                            {isPack && (
                                <button
                                    type="button"
                                    className={`${styles.unitPriceOptionBadge} ${isUnitOption ? styles.unitPriceOptionBadgeActive : ''}`}
                                    onClick={() => handleSelectOption('presentacion', isUnitOption ? 'Pack Completo' : 'Por Unidad')}
                                    title={isUnitOption ? 'Clic para seleccionar el Pack Completo' : 'Clic para comprar por unidad a $15.900'}
                                >
                                    <span className={styles.unitPriceOptionBracket}>[</span>
                                    <span className={styles.unitPriceOptionIcon}>{isUnitOption ? '📦' : '🏷️'}</span>
                                    <span className={styles.unitPriceOptionText}>
                                        {isUnitOption
                                            ? `O Pack Completo a $${formatPrice(product.price ?? 0)}`
                                            : `O Unidad a $${formatPrice(PACK_UNIT_PRICE)}`}
                                    </span>
                                    <span className={styles.unitPriceOptionBracket}>]</span>
                                    <span className={styles.unitPriceOptionPill}>
                                        {isUnitOption ? 'Ver Pack' : 'Elegir unidad'}
                                    </span>
                                </button>
                            )}
                            {!isPack && product.priceMap && (product.priceMap['Set Completo x3'] || product.priceMap['Set Completo x3 Piezas']) && (
                                <button
                                    type="button"
                                    className={`${styles.unitPriceOptionBadge} ${(selectedOptions.personaje === 'Set Completo x3' || selectedOptions.pieza === 'Set Completo x3 Piezas') ? styles.unitPriceOptionBadgeActive : ''}`}
                                    onClick={() => {
                                        if (product.priceMap['Set Completo x3 Piezas']) {
                                            handleSelectOption('pieza', selectedOptions.pieza === 'Set Completo x3 Piezas' ? 'Fruta del Diablo Gomu Gomu' : 'Set Completo x3 Piezas');
                                        } else {
                                            handleSelectOption('personaje', selectedOptions.personaje === 'Set Completo x3' ? 'Wile E. Coyote (HELP)' : 'Set Completo x3');
                                        }
                                    }}
                                    title="Clic para alternar entre unidad y Set Completo"
                                >
                                    <span className={styles.unitPriceOptionBracket}>[</span>
                                    <span className={styles.unitPriceOptionIcon}>📦</span>
                                    <span className={styles.unitPriceOptionText}>
                                        {product.priceMap['Set Completo x3 Piezas']
                                            ? (selectedOptions.pieza === 'Set Completo x3 Piezas'
                                                ? `O 1 unidad por $34.900`
                                                : `¡Las 3 piezas por solo $89.900!`)
                                            : (selectedOptions.personaje === 'Set Completo x3'
                                                ? `O Por Unidad a $${formatPrice(product.price ?? 0)}`
                                                : `O Set Completo x3 a $${formatPrice(product.priceMap['Set Completo x3'] ?? 0)}`)}
                                    </span>
                                    <span className={styles.unitPriceOptionBracket}>]</span>
                                    <span className={styles.unitPriceOptionPill}>
                                        {(selectedOptions.personaje === 'Set Completo x3' || selectedOptions.pieza === 'Set Completo x3 Piezas') ? 'Elegir unidad' : 'Elegir Set Completo'}
                                    </span>
                                </button>
                            )}
                        </div>

                        {!is3dProduct && !(product.name || '').toLowerCase().includes('portavasos') && (product.name || '').toLowerCase().match(/\b(mug|mugs|taza|tazas|vaso|vasos|pocillo|pocillos|pack|combo)\b/) && (
                            <div className={styles.careNoticeBox}>
                                <span className={styles.careNoticeIcon}>🧼</span>
                                <div className={styles.careNoticeText}>
                                    <strong>Cuidados:</strong> No calentar en tiempo prolongado en el microondas, ni usar lavavajillas. Lavar con esponja suave.
                                </div>
                            </div>
                        )}

                        {options.map(opt => (
                            <div key={opt.name} className={styles.optionsSection}>
                                <p className={styles.optionsTitle}>{opt.label}</p>
                                <div className={styles.pillsRow}>
                                    {opt.choices.map(choice => {
                                        const isSelected = selectedOptions[opt.name] === choice;
                                        let choiceLabel = choice;
                                        if (opt.name === 'presentacion') {
                                            if (choice === 'Pack Completo' && product.price != null) {
                                                choiceLabel = `📦 Pack Completo ($${formatPrice(product.price)})`;
                                            } else if (choice === 'Por Unidad') {
                                                choiceLabel = `☕ Por Unidad ($${formatPrice(PACK_UNIT_PRICE)})`;
                                            }
                                        } else if (product.priceMap && product.priceMap[choice] != null) {
                                            choiceLabel = `${choice} ($${formatPrice(product.priceMap[choice])})`;
                                        }
                                        const swatchHex = opt.colorSwatches?.[choice];
                                        const refreshBottomSuggestions = () => {
        const currentIds = bottomSuggestions.map(item => item.id);
        setBottomSuggestions(getRelatedAndRandomProducts(product.id, categoryId, 4, currentIds));
    };

    return (
                                            <button
                                                key={choice}
                                                className={`${styles.optionPill} ${isSelected ? styles.activePill : ''}`}
                                                onClick={() => handleSelectOption(opt.name, choice)}
                                            >
                                                {swatchHex && (
                                                    <span
                                                        style={{
                                                            display: 'inline-block',
                                                            width: '14px',
                                                            height: '14px',
                                                            borderRadius: '50%',
                                                            backgroundColor: swatchHex,
                                                            border: '1px solid rgba(0,0,0,0.2)',
                                                            marginRight: '7px',
                                                            verticalAlign: 'middle',
                                                            flexShrink: 0
                                                        }}
                                                        aria-hidden="true"
                                                    />
                                                )}
                                                {choiceLabel}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}

                        {isUnitOption && (
                            <div className={styles.unitSelectionHint}>
                                <span className={styles.unitSelectionHintIcon}>💡</span>
                                <div className={styles.unitSelectionHintContent}>
                                    <strong>¿Deseas una taza específica?</strong>
                                    <p>Al coordinar tu pedido por WhatsApp, indícanos cuál de los personajes o modelos de la colección deseas recibir.</p>
                                </div>
                            </div>
                        )}

                        {is3dProduct && (
                            <div className={styles.manufacturingNoticeBox}>
                                <span className={styles.manufacturingNoticeIcon}>⏳</span>
                                <div className={styles.manufacturingNoticeContent}>
                                    <strong>Fabricación y Construcción 3D con Tiempo Previsto</strong>
                                    <p>Este producto se realiza bajo pedido con tiempo previsto de anticipación, ya que requiere un proceso técnico de modelado, impresión 3D de alta precisión y acabado artesanal para garantizar el más alto detalle y calidad.</p>
                                </div>
                            </div>
                        )}

                        {product.isPersonalizable && (
                            <div className={styles.personalizeTipBox}>
                                <span className={styles.personalizeTipIcon}>🎨</span>
                                <div className={styles.personalizeTipContent}>
                                    <strong>¡Personalízalo Tú a tu Gusto!</strong>
                                    <p>Envíanos tu foto, diseño o dedicatoria directamente por WhatsApp al hacer tu pedido o después de agregar al carrito. Te enviaremos una muestra digital previa antes de fabricarlo.</p>
                                </div>
                            </div>
                        )}

                        {Object.values(selectedOptions).some(val => typeof val === 'string' && val.toLowerCase().includes('cotiza por whatsapp')) && (
                            <div className={styles.unitSelectionHint}>
                                <span className={styles.unitSelectionHintIcon}>💬</span>
                                <div className={styles.unitSelectionHintContent}>
                                    <strong>Personalización a tu medida:</strong>
                                    <p>Escríbenos por WhatsApp con los personajes y colores que deseas para tu kit. Te asesoramos y cotizamos directamente.</p>
                                </div>
                            </div>
                        )}

                        <div className={styles.detailActionButtons}>
                            {currentPrice != null && (
                                <button className={styles.addToCartBtn} onClick={handleAddToCartClick}>
                                    Añadir al Carrito
                                </button>
                            )}
                            <a
                                href={`https://wa.me/573208738961?text=${encodeURIComponent(
                                    currentPrice == null || Object.values(selectedOptions).some(val => typeof val === 'string' && val.toLowerCase().includes('cotiza por whatsapp'))
                                        ? `Hola BreakLab! 👋 Me interesa cotizar "${product.name}" personalizado. ¿Me podrían dar información y precio?`
                                        : `Hola BreakLab! 👋 Me interesa "${product.name}" ($${formatPrice(currentPrice)}). ¿Tienen disponibilidad y tiempos de entrega?`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.cotizarWaDetailBtn}
                            >
                                <span className={styles.waDetailIcon}>💬</span>
                                {Object.values(selectedOptions).some(val => typeof val === 'string' && val.toLowerCase().includes('cotiza por whatsapp')) ? 'Cotizar por WhatsApp' : 'Pedir por WhatsApp'}
                            </a>
                        </div>
                    </div>
                </div>

                {showModal && (
                    <div className={styles.modalOverlay} onClick={handleCloseModal}>
                        <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                            <button type="button" className={styles.modalCloseBtn} onClick={handleCloseModal} aria-label="Cerrar modal">
                                &times;
                            </button>
                            <h2>✨ ¡Producto añadido al carrito! 🎉</h2>
                            <p>¿Deseas añadir algo más? Te sugerimos otros productos de nuestro catálogo:</p>
                            <div className={styles.suggestedHeaderRow}>
                                <button
                                    type="button"
                                    className={styles.refreshSugBtn}
                                    onClick={() => refreshSuggestions(suggestedItems.map(s => s.id))}
                                >
                                    🔄 Ver otras sugerencias
                                </button>
                            </div>
                            <div className={styles.suggestedItems}>
                                {suggestedItems.map(sug => (
                                    <div
                                        key={sug.id}
                                        className={`${styles.suggestedBox} ${selectedSug[sug.id] ? styles.selected : ''}`}
                                        onClick={() => toggleSuggestion(sug.id)}
                                        role="button"
                                        tabIndex={0}
                                        aria-pressed={Boolean(selectedSug[sug.id])}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                toggleSuggestion(sug.id);
                                            }
                                        }}
                                    >
                                        <img
                                            src={sug.image}
                                            alt={`${sug.name} - Regalo personalizado sugerido en BreakLab 3D`}
                                            className={styles.sugThumb}
                                            width="82"
                                            height="82"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                        <div className={styles.sugInfo}>
                                            <strong className={styles.sugName}>{sug.name}</strong>
                                            <span className={styles.sugPrice}>+${formatPrice(sug.price)}</span>
                                        </div>
                                        {selectedSug[sug.id] && <div className={styles.checkIcon}>✓</div>}
                                    </div>
                                ))}
                            </div>
                            <div className={styles.modalActions}>
                                {hasSelection ? (
                                    <>
                                        <button
                                            type="button"
                                            className={styles.btnPrimary}
                                            onClick={handleAddSuggestionsAndGoToCart}
                                        >
                                            ✓ Agregar seleccionados e ir al Carrito
                                        </button>
                                        <button
                                            type="button"
                                            className={styles.btnContinue}
                                            onClick={handleAddSuggestionsAndKeepShopping}
                                        >
                                            ➕ Añadir y seguir explorando
                                        </button>
                                        <button type="button" className={styles.btnSecondary} onClick={handleGoToCart}>
                                            🛒 Ir al Carrito sin extras
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button type="button" className={styles.btnPrimary} onClick={handleGoToCart}>
                                            🛒 Ir al Carrito
                                        </button>
                                        <button
                                            type="button"
                                            className={styles.btnContinue}
                                            onClick={handleAddMore}
                                        >
                                            ➕ Añadir algo más
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {bottomSuggestions.length > 0 && (
                <section className={styles.relatedSection} aria-label="Otros productos sugeridos">
                    <div className={styles.relatedHeader}>
                        <div className={styles.relatedHeaderText}>
                            <span className={styles.relatedEyebrow}>✨ EXPLORA MÁS EN BREAKLAB</span>
                            <h2 className={styles.relatedTitle}>También te puede gustar</h2>
                        </div>
                        <button
                            type="button"
                            className={styles.relatedRefreshBtn}
                            onClick={refreshBottomSuggestions}
                        >
                            🔄 Ver otras sugerencias
                        </button>
                    </div>

                    <div className={styles.relatedGrid}>
                        {bottomSuggestions.map(item => (
                            <Link
                                key={item.id}
                                to={`/producto/${item.id}`}
                                className={styles.relatedCard}
                            >
                                <div className={styles.relatedImageWrap}>
                                    <img
                                        src={item.image}
                                        alt={`${item.name} - Catálogo BreakLab 3D Bogotá`}
                                        className={styles.relatedImage}
                                        width="280"
                                        height="280"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    {item.isNew && <span className={styles.relatedNewBadge}>NUEVO</span>}
                                </div>
                                <div className={styles.relatedCardBody}>
                                    <h3 className={styles.relatedCardName}>{item.name}</h3>
                                    {item.subtitle && (
                                        <p className={styles.relatedCardSubtitle}>{item.subtitle}</p>
                                    )}
                                    <div className={styles.relatedCardFooter}>
                                        <span className={styles.relatedCardPrice}>
                                            {item.price != null ? `$${formatPrice(item.price)}` : 'A cotizar 💬'}
                                        </span>
                                        <span className={styles.relatedCardCta}>Ver detalles →</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {isLightboxOpen && (
                <div className={styles.lightboxOverlay} onClick={() => setIsLightboxOpen(false)}>
                    <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                        <button
                            className={styles.lightboxClose}
                            onClick={() => setIsLightboxOpen(false)}
                            aria-label="Cerrar ampliación"
                        >
                            &times;
                        </button>

                        {product.images.length > 1 && (
                            <button
                                className={`${styles.lightboxArrow} ${styles.lightboxArrowLeft}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLightboxImageIdx(prev => (prev === 0 ? product.images.length - 1 : prev - 1));
                                }}
                                aria-label="Imagen anterior"
                            >
                                &#10094;
                            </button>
                        )}

                        {typeof productImages[safeLightboxIdx] === 'string' && productImages[safeLightboxIdx].endsWith('.mp4') ? (
                            <video
                                src={productImages[safeLightboxIdx]}
                                className={styles.lightboxImage}
                                controls
                                autoPlay
                            />
                        ) : (
                            <img
                                src={productImages[safeLightboxIdx] || product.image}
                                alt={`${product.name} - Vista ampliada ${safeLightboxIdx + 1} en BreakLab 3D Bogotá`}
                                className={styles.lightboxImage}
                                width="900"
                                height="900"
                                decoding="async"
                            />
                        )}

                        {product.images.length > 1 && (
                            <button
                                className={`${styles.lightboxArrow} ${styles.lightboxArrowRight}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLightboxImageIdx(prev => (prev === product.images.length - 1 ? 0 : prev + 1));
                                }}
                                aria-label="Siguiente imagen"
                            >
                                &#10095;
                            </button>
                        )}

                        {product.images.length > 1 && (
                            <div className={styles.lightboxBullets}>
                                {product.images.map((_, idx) => (
                                    <button
                                        key={idx}
                                        className={`${styles.lightboxBullet} ${idx === lightboxImageIdx ? styles.lightboxBulletActive : ''}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setLightboxImageIdx(idx);
                                        }}
                                        aria-label={`Ir a imagen ${idx + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
