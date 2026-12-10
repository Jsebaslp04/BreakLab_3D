import { useEffect, useRef, useState } from 'react';

const TRAIL_COLORS = ['#c58c93', '#af747b', '#5a3c28'];
const TRAIL_LIFETIME_MS = 380;

export function ExtruderCursor() {
    const cursorRef = useRef(null);
    const trailRef = useRef(null);
    const [enabled, setEnabled] = useState(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return false;
        return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    });

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return;
        const mql = window.matchMedia('(hover: hover) and (pointer: fine)');
        const onChange = (e) => setEnabled(e.matches);
        setEnabled(mql.matches);
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const cursor = cursorRef.current;
        const canvas = trailRef.current;
        if (!cursor || !canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let tx = -200;
        let ty = -200;
        let cx = -200;
        let cy = -200;
        let visible = false;
        let animationFrameId = null;
        let colorIndex = 0;
        const points = [];

        const resizeCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = Math.floor(window.innerWidth * dpr);
            canvas.height = Math.floor(window.innerHeight * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const handleMouseMove = (e) => {
            tx = e.clientX;
            ty = e.clientY;
            if (!visible) {
                cx = tx;
                cy = ty;
                visible = true;
                cursor.style.opacity = '1';
            }
        };

        const handleMouseLeave = () => {
            visible = false;
            cursor.style.opacity = '0';
        };

        const handleMouseDown = () => {
            colorIndex = (colorIndex + 1) % TRAIL_COLORS.length;
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.documentElement.addEventListener('mouseleave', handleMouseLeave);
        window.addEventListener('mousedown', handleMouseDown, { passive: true });

        const loop = (now) => {
            cx += (tx - cx) * 0.22;
            cy += (ty - cy) * 0.22;
            cursor.style.transform = `translate3d(${cx - 32}px, ${cy - 66}px, 0)`;

            if (visible) {
                const last = points[points.length - 1];
                if (!last || Math.hypot(cx - last.x, cy - last.y) > 1.5) {
                    points.push({
                        x: cx,
                        y: cy,
                        t: now,
                        color: TRAIL_COLORS[colorIndex],
                    });
                }
            }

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
                    ctx.globalAlpha = alpha * 0.65;
                    ctx.lineWidth = 2.5 * alpha + 0.6;
                    ctx.shadowBlur = 4;
                    ctx.shadowColor = p1.color;
                    ctx.stroke();
                }
                ctx.globalAlpha = 1;
                ctx.shadowBlur = 0;
            }

            animationFrameId = requestAnimationFrame(loop);
        };

        animationFrameId = requestAnimationFrame(loop);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
            window.removeEventListener('mousedown', handleMouseDown);
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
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
                    width: '64px',
                    height: '76px',
                    pointerEvents: 'none',
                    zIndex: 100001,
                    opacity: 0,
                    transform: 'translate3d(-200px, -200px, 0)',
                    transition: 'opacity 0.15s ease',
                    filter: 'drop-shadow(0 3px 6px rgba(90, 60, 40, 0.28))',
                }}
            >
                <svg viewBox="0 0 64 76" width="64" height="76" fill="none">
                    <rect x="16" y="12" width="32" height="4" rx="2" fill="#3a2518" stroke="#c58c93" />
                    <rect x="14" y="20" width="36" height="18" rx="5" fill="#5a3c28" stroke="#c58c93" strokeWidth="1.5" />
                    <circle cx="32" cy="29" r="6" fill="#faf2ea" stroke="#af747b" strokeWidth="1.5" />
                    <rect x="20" y="40" width="24" height="8" rx="2.5" fill="#705445" stroke="#c58c93" />
                    <polygon points="24,49 40,49 35,64 29,64" fill="#c58c93" stroke="#5a3c28" strokeWidth="1" />
                    <circle cx="32" cy="66.5" r="2.5" fill="#5a3c28" stroke="#faf2ea" strokeWidth="0.75" />
                </svg>
            </div>
        </>
    );
}
