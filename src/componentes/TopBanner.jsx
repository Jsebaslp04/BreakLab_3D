import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./TopBanner.module.css";

const ANNOUNCEMENTS = [
    {
        id: "cotizar-3d",
        badge: "3D a medida",
        text: "¿Tienes una idea en mente? La hacemos realidad en impresión 3D y regalos únicos",
        shortText: "Impresión 3D y regalos a tu medida",
        ctaLabel: "Cotizar idea",
        href: "https://wa.me/573208738961?text=Hola%20BreakLab%203D%2C%20quiero%20cotizar%20un%20dise%C3%B1o%20personalizado",
        external: true,
    },
    {
        id: "personalizados",
        badge: "Sublimación HD",
        text: "Mugs, vasos, rompecabezas y regalos 100% personalizados con envíos en Bogotá",
        shortText: "Sublimación y regalos personalizados",
        ctaLabel: "Ver sublimación",
        to: "/Sublimacion",
        external: false,
    },
    {
        id: "nuevos-3d",
        badge: "¡Nuevo!",
        text: "🔥 Nuevas figuras 3D, lámparas y portavasos articulados — ¡haz que tu espacio destaque!",
        shortText: "🔥 Nuevas figuras y decoración 3D",
        ctaLabel: "Explorar 3D",
        to: "/Impresiones3D",
        external: false,
    },
];

export function TopBanner() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        if (isPaused || isDismissed) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
        }, 5500);
        return () => clearInterval(timer);
    }, [isPaused, isDismissed]);

    if (isDismissed) return null;

    const current = ANNOUNCEMENTS[activeIndex];

    return (
        <div
            className={styles.banner}
            role="region"
            aria-label="Promoción y llamada a la acción"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className={styles.inner}>
                <div key={current.id} className={styles.content}>
                    <span className={styles.badge}>
                        <span className={styles.dot} aria-hidden="true" />
                        {current.badge}
                    </span>

                    <p className={styles.text}>
                        <span className={styles.textFull}>{current.text}</span>
                        <span className={styles.textShort}>{current.shortText}</span>
                    </p>

                    {current.external ? (
                        <a
                            href={current.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.cta}
                        >
                            <span>{current.ctaLabel}</span>
                            <span className={styles.arrow} aria-hidden="true">→</span>
                        </a>
                    ) : (
                        <Link to={current.to} className={styles.cta}>
                            <span>{current.ctaLabel}</span>
                            <span className={styles.arrow} aria-hidden="true">→</span>
                        </Link>
                    )}
                </div>

                <button
                    type="button"
                    className={styles.closeBtn}
                    onClick={() => setIsDismissed(true)}
                    aria-label="Cerrar anuncio superior"
                    title="Cerrar"
                >
                    ×
                </button>
            </div>
        </div>
    );
}
