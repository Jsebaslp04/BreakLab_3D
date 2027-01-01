import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './Inicio.module.css'
import { useSEO } from '../hooks/useSEO'
import { getProductById, PRODUCTS_DB, breakLabLogo, formatPrice } from '../data/products'
import { HeroPrinterAnimation } from './HeroPrinterAnimation'
import imgBanner3d from '../assets/Swiper/banner-promocional-impresion-3d-personalizada-breaklab.webp'
import img1 from '../assets/Swiper/impresion-3d-personajes-videojuegos.webp'
import img2 from '../assets/Swiper/rompecabezas-magnetico-one-piece-luffy.webp'
import img3 from '../assets/Swiper/vaso-frost-personalizado-mascotas.webp'
import img3d from '../assets/productos_impresiones 3d.webp'
import imgRegalos from '../assets/regalos-personalizados-hechos-a-mano-detalles-unicos.webp'

// Step icon imports
import iconOcasion from '../assets/Images_inicio/breaklab-icono-ocasion-perfecta.webp'
import iconDisena from '../assets/Images_inicio/breaklab-icono-disena-desde-cero.webp'
import iconExperiencias from '../assets/Images_inicio/breaklab-icono-experiencias-tematicas.webp'
import iconEnvios from '../assets/Images_inicio/breaklab-icono-envios-domicilios.webp'


export function HeroPromoBanner() {
    return (
        <section className={styles.hero_promo} aria-label="Banner principal BreakLab 3D">
            <div className={styles.hero_promo_grid}>
                {/* Mitad izquierda: Promocional + Emojis + Llamada a la acción */}
                <div className={styles.hero_promo_copy}>
                    <h1 className={styles.hero_promo_title}>
                        De tu imaginación a tus manos:{' '}
                        <span className={styles.hero_promo_accent}>Impresión 3D, personalización y sublimación</span>
                    </h1>

                    <p className={styles.hero_promo_desc}>
                        Convertimos tus ideas en figuras 3D, mugs sublimados y regalos únicos hechos con alma en nuestro laboratorio.
                    </p>

                    <div className={styles.hero_promo_services} aria-label="Nuestros servicios">
                        <Link to="/Impresiones3D" className={`${styles.service_chip} ${styles.chip_3d}`}>
                            <span className={styles.chip_emoji} aria-hidden="true">🖨️</span>
                            <span>Impresión 3D</span>
                        </Link>
                        <Link to="/Combos" className={`${styles.service_chip} ${styles.chip_custom}`}>
                            <span className={styles.chip_emoji} aria-hidden="true">🎨</span>
                            <span>Packs &amp; Kits</span>
                        </Link>
                        <Link to="/Sublimacion" className={`${styles.service_chip} ${styles.chip_sub}`}>
                            <span className={styles.chip_emoji} aria-hidden="true">☕</span>
                            <span>Sublimación HD</span>
                        </Link>
                    </div>

                    <div className={styles.hero_promo_actions}>
                        <a
                            href="https://wa.me/573208738961?text=Hola%20BreakLab%203D%2C%20tengo%20una%20idea%20para%20imprimir%20o%20personalizar%20y%20quiero%20cotizarla"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.hero_cta_primary}
                        >
                            <span aria-hidden="true">💬</span>
                            <span>Cotizar mi idea</span>
                            <span aria-hidden="true">✨</span>
                            <span className={styles.hero_cta_arrow} aria-hidden="true">→</span>
                        </a>

                        <Link to="/Impresiones3D" className={styles.hero_cta_secondary}>
                            <span aria-hidden="true">🚀</span>
                            <span>Explorar catálogo</span>
                        </Link>
                    </div>

                    <div className={styles.hero_trust_strip} aria-label="Ventajas BreakLab 3D">
                        <span className={styles.trust_item}>⚡ 100% a tu medida</span>
                        <span className={styles.trust_sep} aria-hidden="true">•</span>
                        <span className={styles.trust_item}>🎁 Listos para regalar</span>
                        <span className={styles.trust_sep} aria-hidden="true">•</span>
                        <span className={styles.trust_item}>🚚 Envíos en Bogotá</span>
                    </div>
                </div>

                {/* Mitad derecha: Impresora 3D interactiva con Pikachu, Goku, Sonic y Mario Bros */}
                <div className={styles.hero_promo_media}>
                    <HeroPrinterAnimation />
                </div>
            </div>
        </section>
    );
}


export function Banner() {
    const slides = [
        {
            image: imgBanner3d,
            title: "Impresión 3D Personalizada",
            description: "Damos vida a tus ideas: llaveros, nombres, figuras coleccionables y piezas 3D de alta precisión.",
            link: "/categoria/figuras-3d",
            btnText: "Explorar Impresiones 3D 👾",
            alt: "Impresión 3D personalizada, llaveros, nombres y figuras BreakLab 3D Bogotá"
        },
        {
            image: img1,
            title: "Figuras Coleccionables 3D",
            description: "Personajes icónicos impresos en 3D con acabados de colección para tu setup, escritorio o regalo especial.",
            link: "/categoria/figuras-3d",
            btnText: "Ver Figuras 3D 🤖",
            alt: "Figuras coleccionables impresas en 3D BreakLab 3D Bogotá"
        },
        {
            image: img2,
            title: "Rompecabezas a tu Medida",
            description: "Inmortaliza tus mejores fotos y series en rompecabezas magnéticos, MDF y tradicionales personalizados.",
            link: "/categoria/rompecabezas",
            btnText: "Ver Rompecabezas 🧩",
            alt: "Rompecabezas magnético personalizado de One Piece Luffy y fotos"
        },
        {
            image: img3,
            title: "Vasos Frost y Mugs Sublimados",
            description: "Lleva tu bebida favorita con estilo en vasos opalizados y mugs personalizados con tus diseños favoritos.",
            link: "/categoria/vasos-personalizados",
            btnText: "Personalizar Mi Vaso ☕",
            alt: "Vaso frost y mug térmico personalizado con ilustración de mascotas"
        }
    ];

    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (isPaused || isHovered) return;

        const timer = setInterval(() => {
            setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 4000);
        return () => clearInterval(timer);
    }, [slides.length, isPaused, isHovered]);

    const prevSlide = () => {
        setCurrent(prev => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    return (
        <div
            className={styles.swiper_container}
            role="region"
            aria-label="Carrusel de productos destacados"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <button className={`${styles.swiper_arrow} ${styles.arrow_left}`} onClick={prevSlide} aria-label="Diapositiva anterior">
                ❮
            </button>
            <button className={`${styles.swiper_arrow} ${styles.arrow_right}`} onClick={nextSlide} aria-label="Siguiente diapositiva">
                ❯
            </button>

            {slides.map((slide, idx) => (
                <div
                    key={idx}
                    className={`${styles.swiper_slide} ${idx === current ? styles.slide_active : ''}`}
                    style={{ transform: `translateX(${(idx - current) * 100}%)` }}
                >
                    <Link to={slide.link} className={styles.swiper_image_link} aria-label={slide.alt || slide.title}>
                        <img src={slide.image} alt={slide.alt} className={styles.swiper_image} width="1080" height="607" loading={idx === 0 ? "eager" : "lazy"} decoding="async" />
                    </Link>
                    {!slide.hideOverlay && (
                        <div className={styles.swiper_overlay}>
                            <div className={styles.swiper_content}>
                                <h2 className={styles.swiper_title}>{slide.title}</h2>
                                <p className={styles.swiper_desc}>{slide.description}</p>
                                <Link to={slide.link} className={styles.swiper_btn}>
                                    {slide.btnText}
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            ))}

            <div className={styles.swiper_bullets}>
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        className={`${styles.swiper_bullet} ${idx === current ? styles.bullet_active : ''}`}
                        onClick={() => setCurrent(idx)}
                        aria-label={`Ir a la diapositiva ${idx + 1}`}
                        aria-current={idx === current ? "true" : "false"}
                    />
                ))}
                <button
                    className={styles.swiper_play_pause}
                    onClick={() => setIsPaused(!isPaused)}
                    aria-label={isPaused ? "Reanudar reproducción automática" : "Pausar reproducción automática"}
                >
                    {isPaused ? "▶" : "⏸"}
                </button>
            </div>
        </div>
    );
}

export function Inicio() {
    useSEO({
        title: "BreakLab 3D Bogotá | Impresión 3D PLA Multicolor, Mugs Sublimados y Regalos Personalizados",
        description: "BreakLab 3D en Bogotá (Engativá): figuras coleccionables en impresión 3D PLA multicolor, mugs sublimados, rompecabezas magnéticos y regalos personalizados con entrega a domicilio en Colombia.",
        keywords: "impresión 3D Bogotá, figuras 3D PLA multicolor, mugs sublimados personalizados, rompecabezas magnéticos personalizados, regalos personalizados Bogotá, Engativá, BreakLab 3D",
        canonical: "/"
    });

    const [dailyProducts, setDailyProducts] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleItems, setVisibleItems] = useState(3);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const seenDailyIds = new Set();
        const allProducts = [];
        for (const [category, items] of Object.entries(PRODUCTS_DB)) {
            for (const item of items) {
                if (!item || !item.id || seenDailyIds.has(item.id)) continue;
                seenDailyIds.add(item.id);
                allProducts.push({
                    ...item,
                    category,
                    image: item.image || breakLabLogo,
                    subtitle: item.subtitle || 'Detalle único y especial'
                });
            }
        }

        function seededRandom(seed) {
            let x = Math.sin(seed++) * 10000;
            return x - Math.floor(x);
        }

        const today = new Date();
        const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();

        const shuffled = [...allProducts];
        let currentSeed = seed;
        for (let i = shuffled.length - 1; i > 0; i--) {
            const r = seededRandom(currentSeed);
            currentSeed++;
            const j = Math.floor(r * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        setDailyProducts(shuffled.slice(0, 9));
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setVisibleItems(1);
            } else if (window.innerWidth < 1024) {
                setVisibleItems(2);
            } else {
                setVisibleItems(3);
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        setCurrentIndex(0);
    }, [visibleItems]);

    const chunkProducts = (arr, size) => {
        if (!arr || arr.length === 0 || !size) return [];
        const chunks = [];
        for (let i = 0; i < arr.length; i += size) {
            chunks.push(arr.slice(i, i + size));
        }
        return chunks;
    };

    const productPages = chunkProducts(dailyProducts, visibleItems);
    const totalPages = productPages.length;

    useEffect(() => {
        if (isHovered || totalPages <= 1) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev >= totalPages - 1 ? 0 : prev + 1));
        }, 4000);
        return () => clearInterval(interval);
    }, [isHovered, totalPages]);

    const prevSlide = () => {
        if (totalPages <= 1) return;
        setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
    };

    const nextSlide = () => {
        if (totalPages <= 1) return;
        setCurrentIndex((prev) => (prev >= totalPages - 1 ? 0 : prev + 1));
    };

    const [finderRecipient, setFinderRecipient] = useState(null);
    const [finderVibe, setFinderVibe] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [searchStepText, setSearchStepText] = useState("");
    const [finderResult, setFinderResult] = useState(null);

    const handleFindGift = () => {
        if (!finderRecipient || !finderVibe) return;

        setIsSearching(true);
        const currentResultId = finderResult?.id;
        setFinderResult(null);

        const steps = [
            "Buscando en nuestro catálogo de sorpresas... 🔍",
            "Midiendo los niveles de dulzura y originalidad... 📏",
            "Añadiendo una pizca de magia BreakLab... ✨",
            "¡Envoltura virtual completada! 🎁"
        ];

        let stepIdx = 0;
        setSearchStepText(steps[0]);

        const interval = setInterval(() => {
            stepIdx++;
            if (stepIdx < steps.length) {
                setSearchStepText(steps[stepIdx]);
            } else {
                clearInterval(interval);

                const mapping = {
                    'pareja_gamer': [
                        'kit-regalo-como-entrenar-a-tu-dragon',
                        'box-tematica-one-piece',
                        'rompecabezas-one-piece',
                        'mug-interior-color',
                        'llavero-luffy-redondo'
                    ],
                    'pareja_gourmet': [
                        'kit-regalo-como-entrenar-a-tu-dragon',
                        'mug-interior-color',
                        'mug-borde-asa-dorada'
                    ],
                    'pareja_impresion_3d': [
                        'figuras-3d-mapache-product',
                        'figuras-3d-pokebola-product',
                        'figuras-3d-gengar-product',
                        'colgador-3d-huevo-frito'
                    ],
                    'pareja_chocolates': [
                        'kit-regalo-como-entrenar-a-tu-dragon',
                        'mugs-parejas',
                        'mug-borde-asa-dorada',
                        'mug-blanco'
                    ],

                    'mama_gamer': [
                        'mug-magico',
                        'figuras-3d-bowser-product',
                        'rompecabezas-sailor-moon',
                        'reloj-despertador-cubo'
                    ],
                    'mama_gourmet': ['mug-borde-asa-dorada', 'mug-interior-color'],
                    'mama_impresion_3d': [
                        'figuras-3d-pokebola-product',
                        'figuras-3d-mapache-product',
                        'figuras-3d-bowser-product',
                        'colgador-3d-huevo-frito'
                    ],
                    'mama_chocolates': [
                        'kit-regalo-como-entrenar-a-tu-dragon',
                        'mug-borde-asa-dorada',
                        'mug-blanco'
                    ],

                    'papa_gamer': [
                        'figuras-3d-t-rex-product',
                        'rompecabezas-one-piece',
                        'box-tematica-one-piece',
                        'mouse-pad-wow',
                        'rompecabezas-dragon-ball',
                        'mug-neon',
                        'llavero-one-piece-destapador'
                    ],
                    'papa_gourmet': ['mug-interior-color', 'tarro-mason-jar'],
                    'papa_impresion_3d': [
                        'figuras-3d-t-rex-product',
                        'figuras-3d-mewtwo-product',
                        'figuras-3d-bowser-product'
                    ],
                    'papa_chocolates': ['llavero-one-piece-destapador', 'mug-interior-color', 'tarro-mason-jar'],

                    'nino_gamer': [
                        'box-tematica-one-piece',
                        'figuras-3d-t-rex-product',
                        'rompecabezas-one-piece',
                        'rompecabezas-pokemon',
                        'rompecabezas-super-mario',
                        'llavero-pikachu-rectangular',
                        'llavero-mario-luigi'
                    ],
                    'nino_gourmet': [
                        'figuras-3d-bomb-mario-bross-product',
                        'rompecabezas-super-mario'
                    ],
                    'nino_impresion_3d': [
                        'figuras-3d-bomb-mario-bross-product',
                        'figuras-3d-pokebola-product',
                        'figuras-3d-mapache-product'
                    ],
                    'nino_chocolates': ['figuras-3d-bomb-mario-bross-product', 'llavero-pikachu-rectangular', 'rompecabezas-super-mario'],

                    'amigo_gamer': [
                        'rompecabezas-one-piece',
                        'mug-magico',
                        'figuras-3d-t-rex-product',
                        'rompecabezas-yugioh',
                        'mouse-pad-gel-crash',
                        'mug-interior-color',
                        'reloj-despertador-cubo'
                    ],
                    'amigo_gourmet': [
                        'mug-interior-color',
                        'tarro-mason-jar',
                        'mug-magico'
                    ],
                    'amigo_impresion_3d': [
                        'figuras-3d-gengar-product',
                        'figuras-3d-mapache-product',
                        'figuras-3d-t-rex-product',
                        'colgador-3d-huevo-frito'
                    ],
                    'pareja_navidad': [
                        'esferas-navidad-nombres-flotantes-3d',
                        'pesebre-navideno-sagrada-familia-love-3d',
                        'adornos-navidad-jengibre-mickey-minnie-3d'
                    ],
                    'pareja_personalizados': [
                        'kit-regalo-como-entrenar-a-tu-dragon',
                        'mugs-parejas',
                        'mug-borde-asa-dorada',
                        'mug-blanco'
                    ],
                    'mama_navidad': [
                        'pesebre-navideno-sagrada-familia-love-3d',
                        'esferas-navidad-nombres-flotantes-3d',
                        'colgante-navidad-huellita-mascota-3d'
                    ],
                    'mama_personalizados': [
                        'kit-regalo-como-entrenar-a-tu-dragon',
                        'mug-borde-asa-dorada',
                        'mug-blanco'
                    ],
                    'papa_navidad': [
                        'esferas-navidad-nombres-flotantes-3d',
                        'esferas-navidenas-grinch-3d',
                        'colgantes-navidad-santa-claus-frosty-3d'
                    ],
                    'papa_personalizados': [
                        'llavero-one-piece-destapador',
                        'mug-interior-color',
                        'tarro-mason-jar'
                    ],
                    'nino_navidad': [
                        'adornos-navidad-jengibre-mickey-minnie-3d',
                        'esferas-navidenas-grinch-3d',
                        'colgantes-navidad-renos-personalizados-3d'
                    ],
                    'nino_personalizados': [
                        'figuras-3d-bomb-mario-bross-product',
                        'llavero-pikachu-rectangular',
                        'rompecabezas-super-mario'
                    ],
                    'amigo_navidad': [
                        'esferas-navidenas-grinch-3d',
                        'sueteres-navidenos-ugly-sweater-3d',
                        'colgante-navidad-huellita-mascota-3d'
                    ],
                    'amigo_personalizados': [
                        'llavero-mario-luigi',
                        'llavero-one-piece-destapador',
                        'tarro-mason-jar'
                    ],
                    'amigo_chocolates': ['llavero-mario-luigi', 'llavero-one-piece-destapador', 'tarro-mason-jar']
                };

                const key = `${finderRecipient}_${finderVibe}`;
                const candidates = mapping[key] || ['kit-regalo-como-entrenar-a-tu-dragon'];

                let filtered = candidates.filter(id => id !== currentResultId);
                if (filtered.length === 0) filtered = candidates;

                const randomId = filtered[Math.floor(Math.random() * filtered.length)];
                const product = getProductById(randomId) || getProductById('kit-regalo-como-entrenar-a-tu-dragon');

                setFinderResult(product);
                setIsSearching(false);
            }
        }, 800);
    };

    const resetFinder = () => {
        setFinderRecipient(null);
        setFinderVibe(null);
        setFinderResult(null);
    };

    return (
        <div className={styles.page_container}>
            <HeroPromoBanner />

            <section className={styles.hero_section}>
                <div className={styles.hero_content}>
                    {/* Elementos decorativos animados en segundo plano */}
                    <div className={styles.blob_decorator_1}></div>
                    <div className={styles.blob_decorator_2}></div>

                    <div className={styles.hero_glass_card}>

                        <span className={styles.hero_tag}>Regalos que cuentan tu historia</span>

                        <h2 className={styles.title}>
                            Transformamos tus ideas en
                            <span className={styles.gradient_text}> experiencias únicas</span>
                            <span className={styles.heart_icon}>
                                <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="url(#heartGrad)" />
                                    <defs>
                                        <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
                                            <stop offset="0%" stopColor="var(--primary)" />
                                            <stop offset="100%" stopColor="var(--primary-hover)" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </span>
                        </h2>
                        <p className={styles.description}>
                            En Breaklab no entregamos objetos, entregamos recuerdos de un momento inolvidable.
                            Personalización, tecnología 3D, productos artesanales y pasión en cada detalle
                        </p>

                        <div className={styles.specialties_grid}>
                            <div className={styles.specialty_card}>
                                <img src={img3d} className={styles.specialty_img} alt="Figuras coleccionables en impresión 3D PLA multicolor de anime y videojuegos en BreakLab 3D Bogotá" width="538" height="720" loading="lazy" decoding="async" />
                                <p className={styles.specialty_title}>Coleccionables impresos en 3D</p>
                                <p>Damos vida a tus personajes favoritos de videojuegos y anime.</p>
                            </div>
                            <div className={styles.specialty_card}>
                                <img src={img3} className={styles.specialty_img} alt="Mugs sublimados y vasos frost personalizados en alta definición BreakLab 3D Bogotá" width="1080" height="607" loading="lazy" decoding="async" />
                                <p className={styles.specialty_title}>Mugs y vasos personalizados</p>
                                <p>Diseños a tu medida con sublimación de alta definición, acabados mágicos, neón y detalles que hacen único cada producto.</p>
                            </div>
                            <div className={styles.specialty_card}>
                                <img src={imgRegalos} className={styles.specialty_img} alt="Regalos personalizados hechos a medida en Bogotá por BreakLab 3D" width="540" height="720" loading="lazy" decoding="async" />
                                <p className={styles.specialty_title}>Regalos hechos a mano con alma</p>
                                <p>Desde piezas en 3D hasta detalles personalizados que cuentan tu historia.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Swiper oculto temporalmente
            <section className={styles.swiper_showcase_section} aria-label="Colecciones destacadas">
                <div className={styles.swiper_showcase_inner}>
                    <div className={styles.swiper_showcase_header}>
                        <h2 className={styles.section_title}>Explora Nuestras Creaciones <span className={styles.underline}></span></h2>
                    </div>
                    <div className={styles.swiper_showcase_frame}>
                        <Banner />
                    </div>
                </div>
            </section>
            */}

            <section className={styles.gift_finder_section}>
                <div className={styles.finder_glass_card}>
                    <span className={styles.finder_tag}>¿No sabes qué regalar?</span>
                    <h2 className={styles.finder_title}>Asistente Mágico de Regalos 🪄</h2>
                    <p className={styles.finder_subtitle}>
                        Responde dos preguntas rápidas y nuestro laboratorio elegirá la sorpresa perfecta que lo dejará con la boca abierta.
                    </p>

                    {!finderResult && !isSearching && (
                        <div className={styles.finder_questions}>
                            {/* Question 1 */}
                            <div className={styles.question_group}>
                                <p className={styles.question_label}>1. ¿Para quién es el regalo especial?</p>
                                <div className={styles.options_row}>
                                    {[
                                        { id: 'pareja', label: 'Mi Pareja 💖' },
                                        { id: 'mama', label: 'Mamá 🤱' },
                                        { id: 'papa', label: 'Papá 👔' },
                                        { id: 'nino', label: 'Niño 🧸' },
                                        { id: 'amigo', label: 'Amig@ ☕' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            className={`${styles.finder_option} ${finderRecipient === opt.id ? styles.option_active : ''}`}
                                            onClick={() => setFinderRecipient(opt.id)}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Question 2 */}
                            <div className={styles.question_group}>
                                <p className={styles.question_label}>2. ¿Qué estilo o vibra le gustaría más?</p>
                                <div className={styles.options_row}>
                                    {[
                                        { id: 'navidad', label: 'Navidad 🎄' },
                                        { id: 'gourmet', label: 'Mugs & Vasos ☕' },
                                        { id: 'impresion_3d', label: 'Impresión 3D 👾' },
                                        { id: 'gamer', label: 'Gamer & Anime 🎮' },
                                        { id: 'personalizados', label: 'Personalizados 🎨' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            className={`${styles.finder_option} ${finderVibe === opt.id ? styles.option_active : ''}`}
                                            onClick={() => setFinderVibe(opt.id)}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                className={`${styles.finder_btn} ${(!finderRecipient || !finderVibe) ? styles.btn_disabled : ''}`}
                                onClick={handleFindGift}
                                disabled={!finderRecipient || !finderVibe}
                            >
                                ¡Revelar Regalo Ideal ✨!
                            </button>
                        </div>
                    )}

                    {isSearching && (
                        <div className={styles.finder_loading}>
                            <div className={styles.magic_wand_spinner}>
                                🪄
                                <div className={styles.magic_sparkle_1}>✨</div>
                                <div className={styles.magic_sparkle_2}>⭐</div>
                                <div className={styles.magic_sparkle_3}>🌸</div>
                            </div>
                            <p className={styles.loading_text}>{searchStepText}</p>
                        </div>
                    )}

                    {finderResult && (
                        <div className={styles.finder_result_container}>
                            <div className={styles.result_celebration}>🎉 ¡Tenemos la coincidencia perfecta! 🎉</div>
                            <div className={styles.result_card}>
                                <div className={styles.result_image_wrapper}>
                                    <img src={finderResult.image} alt={`${finderResult.name} - Regalo personalizado recomendado por BreakLab 3D Bogotá`} className={styles.result_image} width="320" height="320" loading="lazy" decoding="async" />
                                    {finderResult.isNew && <span className={styles.new_badge}>Nuevo</span>}
                                </div>
                                <div className={styles.result_info}>
                                    <span className={styles.result_label}>RECOMENDADO PARA TI</span>
                                    <h3>{finderResult.name}</h3>
                                    <p className={styles.result_subtitle_text}>{finderResult.subtitle}</p>
                                    <p className={styles.result_description}>{finderResult.description}</p>
                                    <div className={styles.result_price}>
                                        {finderResult.price != null ? `$${formatPrice(finderResult.price)}` : 'A cotizar 💬'}
                                    </div>

                                    <div className={styles.result_actions}>
                                        <Link to={`/producto/${finderResult.id}`} className={styles.view_gift_btn}>
                                            Ver Detalles del Regalo 💝
                                        </Link>
                                        <button className={styles.retry_btn} onClick={handleFindGift}>
                                            Buscar otro 🪄
                                        </button>
                                        <button className={styles.reset_btn} onClick={resetFinder}>
                                            Cambiar opciones ↺
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section className={styles.proceso_compra}>
                <div className={styles.proceso_container}>
                    <h2 className={styles.section_title}>Proceso de Compra <span className={styles.underline}></span></h2>
                    <div className={styles.grid_steps}>
                        <div className={styles.step_card}>
                            <div className={styles.step_badge}>Paso 1</div>
                            <div className={styles.step_icon}>
                                <img src={iconOcasion} className={`${styles.step_icon_img} ${styles.icon_step1}`} alt="Paso 1: Elige tu regalo personalizado o figura 3D en BreakLab" width="196" height="240" loading="lazy" decoding="async" />
                            </div>
                            <p className={styles.step_title}>Elige tu experiencia</p>
                            <p>Selecciona la ocasión perfecta o diseña desde cero una box o detalle, que  capture exactamente lo que quieres regalar.</p>
                        </div>
                        <div className={styles.step_card}>
                            <div className={styles.step_badge}>Paso 2</div>
                            <div className={styles.step_icon}>
                                <img src={iconDisena} className={`${styles.step_icon_img} ${styles.icon_step2}`} alt="Paso 2: Personaliza tu mug sublimado, rompecabezas o figura en impresión 3D PLA" width="196" height="240" loading="lazy" decoding="async" />
                            </div>
                            <p className={styles.step_title}>Hazlo único</p>
                            <p>Añade detalles con alma: fotos, recuerdos, ideas llaveros o piezas impresas en 3D. ¡Tú diriges la personalización!</p>
                        </div>
                        <div className={styles.step_card}>
                            <div className={styles.step_badge}>Paso 3</div>
                            <div className={styles.step_icon}>
                                <img src={iconExperiencias} className={`${styles.step_icon_img} ${styles.icon_step3}`} alt="Paso 3: Confirma tu pedido de productos personalizados en BreakLab 3D" width="196" height="240" loading="lazy" decoding="async" />
                            </div>
                            <p className={styles.step_title}>Confirma tu pedido</p>
                            <p>Revisa tu selección, completa tus datos de envío en nuestro checkout seguro y despreocúpate.</p>
                        </div>
                        <div className={styles.step_card}>
                            <div className={styles.step_badge}>Paso 4</div>
                            <div className={styles.step_icon}>
                                <img src={iconEnvios} className={`${styles.step_icon_img} ${styles.icon_step4}`} alt="Paso 4: Envíos a domicilio en Bogotá y Colombia desde BreakLab 3D" width="196" height="240" loading="lazy" decoding="async" />
                            </div>
                            <p className={styles.step_title}>¡Recibe y enamora!</p>
                            <p>Coordinamos la entrega en Bogotá y te mantenemos al tanto por WhatsApp hasta que tu sorpresa llegue a su destino.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.productos_recomendados} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
                <div className={styles.recomendados_container}>
                    <h2 className={styles.section_title}>Productos Recomendados <span className={styles.underline}></span></h2>
                    <p className={styles.recomendados_subtitle}>
                        Descubre nuestra selección especial del día, recomendada para ti.
                    </p>

                    <div className={styles.swiper_wrapper}>
                        <button
                            className={`${styles.swiper_nav_btn} ${styles.nav_left}`}
                            onClick={prevSlide}
                            aria-label="Anterior"
                        >
                            ❮
                        </button>

                        <div className={styles.swiper_track_container}>
                            <div
                                className={styles.swiper_track}
                                style={{
                                    transform: `translateX(-${currentIndex * (100 / totalPages)}%)`,
                                    width: `${totalPages * 100}%`
                                }}
                            >
                                {productPages.map((page, pageIdx) => (
                                    <div
                                        key={pageIdx}
                                        className={styles.swiper_page}
                                        style={{ width: `${100 / totalPages}%` }}
                                    >
                                        {page.map((product) => (
                                            <div
                                                key={product.id}
                                                className={styles.product_slide_card}
                                                style={{ width: `${100 / visibleItems}%` }}
                                            >
                                                <Link to={`/producto/${product.id}`} className={styles.rec_product_link}>
                                                    <div className={styles.rec_image_wrapper}>
                                                        {typeof product.image === 'string' && product.image.endsWith('.mp4') ? (
                                                            <video
                                                                src={product.image}
                                                                className={styles.rec_product_image}
                                                                autoPlay
                                                                muted
                                                                loop
                                                                playsInline
                                                            />
                                                        ) : (
                                                            <img
                                                                src={product.image}
                                                                alt={`${product.name} - Producto personalizado BreakLab 3D Bogotá`}
                                                                className={styles.rec_product_image}
                                                                width="320"
                                                                height="320"
                                                                loading="lazy"
                                                                decoding="async"
                                                            />
                                                        )}
                                                        {product.isNew && <span className={styles.rec_new_badge}>Nuevo</span>}
                                                    </div>
                                                    <div className={styles.rec_card_body}>
                                                        <h3 className={styles.rec_product_name}>{product.name}</h3>
                                                        <p className={styles.rec_product_subtitle}>{product.subtitle}</p>
                                                        <div className={styles.rec_card_footer}>
                                                            <span className={styles.rec_product_price}>
                                                                {product.price != null ? `$${formatPrice(product.price)}` : 'A cotizar 💬'}
                                                            </span>
                                                            <span className={styles.rec_ver_detalle}>
                                                                Ver Regalo 💝
                                                            </span>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            className={`${styles.swiper_nav_btn} ${styles.nav_right}`}
                            onClick={nextSlide}
                            aria-label="Siguiente"
                        >
                            ❯
                        </button>
                    </div>

                    <div className={styles.swiper_dots}>
                        {Array.from({ length: totalPages }).map((_, idx) => (
                            <button
                                key={idx}
                                className={`${styles.swiper_dot} ${idx === currentIndex ? styles.dot_active : ''}`}
                                onClick={() => setCurrentIndex(idx)}
                                aria-label={`Ir a la página ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.por_que_elegirnos}>
                <h2 className={styles.section_title}>¿Por Qué Elegirnos? <span className={styles.underline}></span></h2>
                <div className={styles.grid_reasons}>
                    <div className={styles.reason_card}>
                        <div className={styles.icon_wrapper}>🎨</div>
                        <p className={styles.reason_title}>Diseño a Tu Medida</p>
                        <p>Cada detalle es pensado especialmente para ti y tus seres queridos</p>
                    </div>
                    <div className={styles.reason_card}>
                        <div className={styles.icon_wrapper}>🚚</div>
                        <p className={styles.reason_title}>Envío Seguro y Puntual</p>
                        <p>Gestionamos tu sorpresa con logística optimizada para que llegue al lugar y momento exactos.</p>
                    </div>
                    <div className={styles.reason_card}>
                        <div className={styles.icon_wrapper}>💝</div>
                        <p className={styles.reason_title}>Acabados de Precisión</p>
                        <p>Combinamos materiales de alta calidad con procesos técnicos para resultados impecables.</p>
                    </div>
                    <div className={styles.reason_card}>
                        <div className={styles.icon_wrapper}>⭐</div>
                        <p className={styles.reason_title}>Garantía Breaklab</p>
                        <p>Tu tranquilidad es nuestra meta; cientos de clientes felices avalan nuestra dedicación.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
