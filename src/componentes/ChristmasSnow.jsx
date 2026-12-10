import React, { useEffect, useRef, useState } from 'react';
import styles from './ChristmasSnow.module.css';

export function ChristmasSnow() {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: -1000, y: -1000, prevX: -1000, prevY: -1000 });
    const animationFrameRef = useRef(null);
    const [isSnowing, setIsSnowing] = useState(() => {
        try {
            const saved = localStorage.getItem('breaklab_snow_enabled');
            return saved !== null ? JSON.parse(saved) : true;
        } catch {
            return true;
        }
    });

    const toggleSnow = () => {
        setIsSnowing(prev => {
            const next = !prev;
            try {
                localStorage.setItem('breaklab_snow_enabled', JSON.stringify(next));
            } catch {}
            return next;
        });
    };

    useEffect(() => {
        if (!isSnowing) {
            const canvas = canvasRef.current;
            if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);

        // Flake count adapts to screen size for optimal 60fps performance
        const flakeCount = width < 768 ? 45 : 90;

        // Paleta de visos azul hielo / escarcha para alto contraste sobre fondos blancos
        const ICE_BLUES = [
            { main: '#38bdf8', glow: 'rgba(56, 189, 248, 0.9)', rim: 'rgba(14, 165, 233, 0.8)' }, // Sky blue
            { main: '#67e8f9', glow: 'rgba(103, 232, 249, 0.9)', rim: 'rgba(6, 182, 212, 0.8)' },  // Ice cyan
            { main: '#60a5fa', glow: 'rgba(96, 165, 250, 0.9)', rim: 'rgba(37, 99, 235, 0.8)' },  // Celestial blue
            { main: '#7dd3fc', glow: 'rgba(125, 211, 252, 0.9)', rim: 'rgba(2, 132, 199, 0.8)' }   // Light frost
        ];

        class Snowflake {
            constructor() {
                this.reset(true);
            }

            reset(initial = false) {
                this.x = Math.random() * width;
                this.y = initial ? Math.random() * height : -20;
                
                // Variedad de tamaños con visos azul hielo
                const layer = Math.random();
                if (layer < 0.45) {
                    // Copo pequeño pero definido
                    this.radius = Math.random() * 1.5 + 1.6;
                    this.speed = Math.random() * 0.9 + 0.8;
                    this.opacity = Math.random() * 0.3 + 0.65;
                    this.isCrystal = false;
                } else if (layer < 0.82) {
                    // Copo mediano / estrella de escarcha
                    this.radius = Math.random() * 1.8 + 2.5;
                    this.speed = Math.random() * 1.2 + 1.2;
                    this.opacity = Math.random() * 0.25 + 0.75;
                    this.isCrystal = Math.random() < 0.45; // 45% cristales
                } else {
                    // Copo grande en primer plano
                    this.radius = Math.random() * 2.2 + 3.6;
                    this.speed = Math.random() * 1.4 + 1.6;
                    this.opacity = Math.random() * 0.2 + 0.8;
                    this.isCrystal = Math.random() < 0.55; // 55% cristales
                }

                this.palette = ICE_BLUES[Math.floor(Math.random() * ICE_BLUES.length)];
                this.swayAngle = Math.random() * Math.PI * 2;
                this.swaySpeed = Math.random() * 0.02 + 0.015;
                this.swayDistance = Math.random() * 1.5 + 0.8;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotSpeed = (Math.random() - 0.5) * 0.025;
            }

            update(mouseX, mouseY) {
                this.swayAngle += this.swaySpeed;
                this.y += this.speed;
                this.x += Math.sin(this.swayAngle) * this.swayDistance;
                this.rotation += this.rotSpeed;

                // Brisa sutil generada por el cursor
                const dx = this.x - mouseX;
                const dy = this.y - mouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 110 && dist > 0) {
                    const push = (110 - dist) / 110;
                    this.x += (dx / dist) * push * 2.8;
                    this.y += (dy / dist) * push * 1.6;
                }

                // Reinicio continuo al salir de pantalla
                if (this.y > height + 20) {
                    this.reset(false);
                }
                if (this.x > width + 25) {
                    this.x = -25;
                } else if (this.x < -25) {
                    this.x = width + 25;
                }
            }

            draw(c) {
                c.save();
                c.translate(this.x, this.y);

                if (this.isCrystal) {
                    // Copo de nieve cristalino de 6 ramas con visos azul claro visibles sobre blanco
                    c.rotate(this.rotation);
                    const r = this.radius * 2.5;

                    // Sombra / halo azul celeste brillante para alto contraste sobre blanco
                    c.shadowColor = this.palette.glow;
                    c.shadowBlur = 8;

                    // 1. Delineado exterior azul escarcha
                    c.strokeStyle = this.palette.main;
                    c.lineWidth = 1.6;
                    c.lineCap = 'round';
                    c.beginPath();
                    for (let i = 0; i < 6; i++) {
                        const angle = (i * Math.PI) / 3;
                        const cos = Math.cos(angle);
                        const sin = Math.sin(angle);
                        c.moveTo(0, 0);
                        c.lineTo(cos * r, sin * r);

                        // Ramitas del copo
                        const bLen = r * 0.5;
                        const bx = cos * bLen;
                        const by = sin * bLen;
                        const branchAngle = Math.PI / 4;
                        const branchLen = r * 0.35;
                        c.moveTo(bx, by);
                        c.lineTo(bx + Math.cos(angle + branchAngle) * branchLen, by + Math.sin(angle + branchAngle) * branchLen);
                        c.moveTo(bx, by);
                        c.lineTo(bx + Math.cos(angle - branchAngle) * branchLen, by + Math.sin(angle - branchAngle) * branchLen);
                    }
                    c.stroke();

                    // 2. Núcleo blanco nítido interior para brillo
                    c.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
                    c.lineWidth = 0.9;
                    c.stroke();

                    // Pequeño centro estelar
                    c.fillStyle = '#ffffff';
                    c.beginPath();
                    c.arc(0, 0, 1.2, 0, Math.PI * 2);
                    c.fill();
                } else {
                    // Copo esponjoso con halo y visos azul celeste brillante
                    c.shadowColor = this.palette.glow;
                    c.shadowBlur = 7;

                    // Gradiente radial: centro blanco brillante rodeado de viso azul claro
                    const gradient = c.createRadialGradient(0, 0, 0, 0, 0, this.radius * 1.5);
                    gradient.addColorStop(0, '#ffffff');
                    gradient.addColorStop(0.45, `rgba(255, 255, 255, ${this.opacity})`);
                    gradient.addColorStop(0.75, this.palette.main);
                    gradient.addColorStop(1, 'rgba(56, 189, 248, 0)');

                    c.fillStyle = gradient;
                    c.beginPath();
                    c.arc(0, 0, this.radius * 1.5, 0, Math.PI * 2);
                    c.fill();

                    // Fino anillo de escarcha azul para asegurar máxima definición en fondo blanco puro
                    c.strokeStyle = this.palette.rim;
                    c.lineWidth = 0.7;
                    c.beginPath();
                    c.arc(0, 0, this.radius * 0.95, 0, Math.PI * 2);
                    c.stroke();
                }

                c.restore();
            }
        }

        const snowflakes = Array.from({ length: flakeCount }, () => new Snowflake());

        const handleMouseMove = (e) => {
            mouseRef.current.prevX = mouseRef.current.x;
            mouseRef.current.prevY = mouseRef.current.y;
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;
        };

        const handleMouseLeave = () => {
            mouseRef.current.x = -1000;
            mouseRef.current.y = -1000;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        let isTabActive = true;
        const handleVisibilityChange = () => {
            isTabActive = !document.hidden;
        };
        document.addEventListener('visibilitychange', handleVisibilityChange);

        const render = () => {
            if (isTabActive) {
                ctx.clearRect(0, 0, width, height);

                const mx = mouseRef.current.x;
                const my = mouseRef.current.y;

                for (let i = 0; i < snowflakes.length; i++) {
                    const flake = snowflakes[i];
                    flake.update(mx, my);
                    flake.draw(ctx);
                }
            }

            animationFrameRef.current = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [isSnowing]);

    return (
        <>
            <canvas ref={canvasRef} className={styles.snowCanvas} />
            <button
                type="button"
                className={styles.snowToggleBtn}
                onClick={toggleSnow}
                title={isSnowing ? 'Pausar efecto de nieve' : 'Activar efecto de nieve'}
                aria-label={isSnowing ? 'Pausar efecto de nieve' : 'Activar efecto de nieve'}
            >
                <span className={styles.snowIcon}>❄️</span>
                <span>{isSnowing ? 'Nieve Navideña' : 'Activar Nieve'}</span>
                <span
                    className={`${styles.statusIndicator} ${!isSnowing ? styles.statusInactive : ''}`}
                    aria-hidden="true"
                />
            </button>
        </>
    );
}
