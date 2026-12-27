import { useEffect, useRef, useState } from 'react';

const TRAIL_COLORS = ['#6f1a30', '#5a3c28', '#8c5a3c'];
const TRAIL_LIFETIME_MS = 240;
const MAX_TRAIL_POINTS = 22;

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], label, summary, [data-clickable]';
const FORM_CONTROL_SELECTOR = 'input, textarea, select';

export function ExtruderCursor() {
    const cursorRef = useRef(null);
    const trailRef = useRef(null);
    const [enabled, setEnabled] = useState(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return false;
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        return finePointer && !reducedMotion;
    });

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return;
        const mqlPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        const mqlMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setEnabled(mqlPointer.matches && !mqlMotion.matches);
        update();
        mqlPointer.addEventListener('change', update);
        mqlMotion.addEventListener('change', update);
        return () => {
            mqlPointer.removeEventListener('change', update);
            mqlMotion.removeEventListener('change', update);
        };
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const cursor = cursorRef.current;
        const canvas = trailRef.current;
        if (!cursor || !canvas) return;
        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let visible = false;
        let isHoverInteractive = false;
        let isPressed = false;
        let isOverFormControl = false;
        let rafId = null;
        let colorIndex = 0;
        let lastX = -200;
        let lastY = -200;
        const points = [];

        const resizeCanvas = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = Math.floor(window.innerWidth * dpr);
            canvas.height = Math.floor(window.innerHeight * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas, { passive: true });

        // Hotspot exacto: punta de la boquilla en (20, 44) dentro del SVG 40x48
        const applyCursorTransform = (x, y) => {
            const scale = isPressed ? 0.9 : isHoverInteractive ? 1.08 : 1;
            const rotate = isHoverInteractive ? -8 : 0;
            cursor.style.transform = `translate3d(${x - 20}px, ${y - 44}px, 0) scale(${scale}) rotate(${rotate}deg)`;
        };

        const renderTrail = (now) => {
            while (points.length > 0 && now - points[0].t > TRAIL_LIFETIME_MS) {
                points.shift();
            }

            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            if (points.length > 1) {
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                for (let i = 1; i < points.length; i++) {
                    const p0 = points[i - 1];
                    const p1 = points[i];
                    const age = (now - p1.t) / TRAIL_LIFETIME_MS;
                    const alpha = Math.max(0, 1 - age);
                    ctx.beginPath();
                    ctx.moveTo(p0.x, p0.y);
                    ctx.lineTo(p1.x, p1.y);
                    ctx.strokeStyle = p1.color;
                    ctx.globalAlpha = alpha * 0.55;
                    ctx.lineWidth = 2.2 * alpha + 0.5;
                    ctx.stroke();
                }
                ctx.globalAlpha = 1;
                rafId = requestAnimationFrame(renderTrail);
            } else {
                // Auto-pausa: 0% CPU cuando el mouse se detiene
                rafId = null;
            }
        };

        const ensureTrailLoop = () => {
            if (rafId === null) {
                rafId = requestAnimationFrame(renderTrail);
            }
        };

        const handlePointerMove = (e) => {
            const x = e.clientX;
            const y = e.clientY;
            lastX = x;
            lastY = y;

            const target = e.target;
            const overForm = target instanceof Element && Boolean(target.closest(FORM_CONTROL_SELECTOR));
            const overInteractive = !overForm && target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));

            if (overForm !== isOverFormControl) {
                isOverFormControl = overForm;
                cursor.style.opacity = overForm ? '0' : '1';
            }

            if (overInteractive !== isHoverInteractive) {
                isHoverInteractive = overInteractive;
                cursor.dataset.interactive = overInteractive ? 'true' : 'false';
            }

            if (!visible && !overForm) {
                visible = true;
                cursor.style.opacity = '1';
            }

            // Posicionamiento 1:1 instantáneo sin retraso (cero lag al hacer clic)
            applyCursorTransform(x, y);

            if (!overForm) {
                const now = performance.now();
                const lastPt = points[points.length - 1];
                if (!lastPt || Math.hypot(x - lastPt.x, y - lastPt.y) > 4) {
                    points.push({ x, y, t: now, color: TRAIL_COLORS[colorIndex] });
                    if (points.length > MAX_TRAIL_POINTS) points.shift();
                    ensureTrailLoop();
                }
            }
        };

        const handleMouseLeave = () => {
            visible = false;
            isPressed = false;
            cursor.style.opacity = '0';
        };

        const handlePointerDown = () => {
            isPressed = true;
            colorIndex = (colorIndex + 1) % TRAIL_COLORS.length;
            if (visible && !isOverFormControl) {
                applyCursorTransform(lastX, lastY);
            }
        };

        const handlePointerUp = () => {
            if (!isPressed) return;
            isPressed = false;
            if (visible && !isOverFormControl) {
                applyCursorTransform(lastX, lastY);
            }
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        document.documentElement.addEventListener('mouseleave', handleMouseLeave);
        window.addEventListener('pointerdown', handlePointerDown, { passive: true });
        window.addEventListener('pointerup', handlePointerUp, { passive: true });

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('pointermove', handlePointerMove);
            document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
            window.removeEventListener('pointerdown', handlePointerDown);
            window.removeEventListener('pointerup', handlePointerUp);
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <>
            <canvas
                id="breaklab-trail"
                ref={trailRef}
                style={{
                    position: 'fixed',
                    inset: 0,
                    width: '100vw',
                    height: '100vh',
                    pointerEvents: 'none',
                    zIndex: 100000,
                }}
            />
            <div
                id="breaklab-cursor"
                ref={cursorRef}
                aria-hidden="true"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '40px',
                    height: '48px',
                    pointerEvents: 'none',
                    zIndex: 100001,
                    opacity: 0,
                    transform: 'translate3d(-200px, -200px, 0)',
                    transformOrigin: '20px 44px',
                    willChange: 'transform',
                    transition: 'opacity 0.12s ease',
                }}
            >
                <svg viewBox="0 0 40 48" width="40" height="48" fill="none">
                    <rect x="10" y="6" width="20" height="3" rx="1.5" fill="#3a2518" stroke="#6f1a30" strokeWidth="0.9" />
                    <rect x="8.5" y="11" width="23" height="12" rx="3.5" fill="#5a3c28" stroke="#8c5a3c" strokeWidth="1.2" />
                    <circle cx="20" cy="17" r="3.8" fill="#faf2ea" stroke="#6f1a30" strokeWidth="1.2" />
                    <rect x="12.5" y="24.5" width="15" height="5" rx="2" fill="#4e1220" stroke="#8c5a3c" strokeWidth="0.9" />
                    <polygon points="15,30.5 25,30.5 22,41.5 18,41.5" fill="#6f1a30" stroke="#3a2518" strokeWidth="0.9" />
                    {/* Punto exacto donde ocurre el clic */}
                    <circle cx="20" cy="44" r="2.2" fill="#6f1a30" stroke="#ffffff" strokeWidth="1" />
                </svg>
            </div>
        </>
    );
}
