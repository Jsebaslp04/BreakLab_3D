import React, { useEffect, useRef } from 'react';

const COLORS = ['#6f1a30', '#4e1020', '#5a3c28', '#8c5a3c', '#d8c2b2'];
const MAX_PARTICLES = 28;
const MOVE_SPAWN_INTERVAL_MS = 50;

export function MagicParticles() {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let rafId = null;
        let lastSpawnTime = 0;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resizeCanvas, { passive: true });
        resizeCanvas();

        class Particle {
            constructor(x, y, isClick = false) {
                this.x = x;
                this.y = y;
                this.size = Math.random() * 3.2 + 1.1;
                const angle = Math.random() * Math.PI * 2;
                const speed = isClick ? Math.random() * 3.5 + 0.9 : Math.random() * 1.2 + 0.25;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed - (isClick ? 0.45 : 0.15);
                this.alpha = 0.95;
                this.fadeSpeed = isClick ? Math.random() * 0.022 + 0.018 : Math.random() * 0.03 + 0.02;
                this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
                this.type = Math.floor(Math.random() * 3);
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.alpha -= this.fadeSpeed;
                if (this.size > 0.2) this.size -= 0.05;
            }

            draw(c) {
                c.globalAlpha = Math.max(0, this.alpha);
                c.fillStyle = this.color;

                if (this.type === 0) {
                    c.beginPath();
                    c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    c.fill();
                } else if (this.type === 1) {
                    const cx = this.x;
                    const cy = this.y;
                    const spikes = 4;
                    const outerRadius = this.size * 1.9;
                    const innerRadius = this.size * 0.55;
                    let rot = (Math.PI / 2) * 3;
                    const step = Math.PI / spikes;

                    c.beginPath();
                    c.moveTo(cx, cy - outerRadius);
                    for (let i = 0; i < spikes; i++) {
                        c.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
                        rot += step;
                        c.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
                        rot += step;
                    }
                    c.closePath();
                    c.fill();
                } else {
                    const s = this.size * 2;
                    c.beginPath();
                    c.moveTo(this.x, this.y + s / 4);
                    c.bezierCurveTo(this.x + s / 2, this.y - s / 2, this.x + s, this.y + s / 3, this.x, this.y + s);
                    c.bezierCurveTo(this.x - s, this.y + s / 3, this.x - s / 2, this.y - s / 2, this.x, this.y + s / 4);
                    c.closePath();
                    c.fill();
                }
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const active = [];
            for (let i = 0; i < particlesRef.current.length; i++) {
                const p = particlesRef.current[i];
                p.update();
                if (p.alpha > 0.02 && p.size > 0.25) {
                    p.draw(ctx);
                    active.push(p);
                }
            }
            ctx.globalAlpha = 1;
            particlesRef.current = active;

            if (active.length > 0) {
                rafId = requestAnimationFrame(animate);
            } else {
                // Auto-pausa: 0% CPU cuando no hay partículas activas
                rafId = null;
            }
        };

        const ensureLoop = () => {
            if (rafId === null) {
                rafId = requestAnimationFrame(animate);
            }
        };

        const handlePointerMove = (e) => {
            const now = performance.now();
            if (now - lastSpawnTime < MOVE_SPAWN_INTERVAL_MS) return;
            lastSpawnTime = now;
            if (particlesRef.current.length >= MAX_PARTICLES) return;
            particlesRef.current.push(new Particle(e.clientX, e.clientY, false));
            ensureLoop();
        };

        const handleClick = (e) => {
            const toAdd = Math.min(8, MAX_PARTICLES - particlesRef.current.length + 8);
            for (let i = 0; i < toAdd; i++) {
                particlesRef.current.push(new Particle(e.clientX, e.clientY, true));
            }
            if (particlesRef.current.length > MAX_PARTICLES + 8) {
                particlesRef.current.splice(0, particlesRef.current.length - (MAX_PARTICLES + 8));
            }
            ensureLoop();
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        window.addEventListener('click', handleClick, { passive: true });

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('click', handleClick);
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                pointerEvents: 'none',
                zIndex: 99999,
            }}
        />
    );
}
