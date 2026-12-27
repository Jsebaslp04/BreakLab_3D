import React, { useEffect, useRef, useState } from "react";
import styles from "./HeroPrinterAnimation.module.css";

const CYCLE_DURATION = 5.6; // segundos por personaje

const CHARACTERS = [
    {
        id: "pikachu",
        label: "Pikachu",
        emoji: "⚡",
        filaments: ["#ffd93d", "#ff525b"],
        particleColors: ["#ffe047", "#ff6b6b", "#5cecff", "#fff3a1"],
        auraColor: "rgba(255, 214, 64, 0.32)",
        effect: "electric",
    },
    {
        id: "goku",
        label: "Goku",
        emoji: "🔥",
        filaments: ["#ff7821", "#ffe14d"],
        particleColors: ["#ffe252", "#ff8c2e", "#fff4b8", "#38d9ff"],
        auraColor: "rgba(255, 186, 56, 0.36)",
        effect: "ki",
    },
    {
        id: "sonic",
        label: "Sonic",
        emoji: "💨",
        filaments: ["#2174f5", "#eb3140"],
        particleColors: ["#ffd447", "#38d9ff", "#2e82ff", "#ff5768"],
        auraColor: "rgba(56, 178, 255, 0.3)",
        effect: "rings",
    },
    {
        id: "mario",
        label: "Mario Bros",
        emoji: "🍄",
        filaments: ["#e52521", "#2265d8"],
        particleColors: ["#ffd43b", "#ff4747", "#38d9ff", "#fff3a1"],
        auraColor: "rgba(229, 37, 33, 0.28)",
        effect: "coins",
    },
];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeInOutCubic = (t) => {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

function isoProject(x, y, z, originX, originY, scale) {
    const cos30 = 0.866;
    const sin30 = 0.48;
    return {
        x: originX + (x - y) * cos30 * scale,
        y: originY + (x + y) * sin30 * scale - z * scale,
    };
}

function drawStar4(ctx, x, y, outerR, innerR, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function drawGoldRing(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#ffcf33";
    ctx.lineWidth = Math.max(2, r * 0.32);
    ctx.shadowColor = "rgba(255, 207, 51, 0.75)";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
}

function drawMarioCoin(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#ffd43b";
    ctx.strokeStyle = "#c9850c";
    ctx.lineWidth = Math.max(1.4, r * 0.18);
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.82, r * 1.05, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Ranura central brillante de moneda clásica
    ctx.fillStyle = "#fff4a3";
    ctx.beginPath();
    ctx.roundRect(x - r * 0.16, y - r * 0.48, r * 0.32, r * 0.96, r * 0.14);
    ctx.fill();
    ctx.restore();
}

// Cama isométrica BREAKLAB 3D sobre fondo 100% transparente
function drawBuildPlate(ctx, ox, oy, s, time, glowIntensity) {
    const half = 128;
    const thick = 16;

    // Sombra suave integrada directamente al fondo cálido de la web
    ctx.save();
    const shadowGrad = ctx.createRadialGradient(ox, oy + 16 * s, 18 * s, ox, oy + 16 * s, 190 * s);
    shadowGrad.addColorStop(0, "rgba(74, 42, 32, 0.24)");
    shadowGrad.addColorStop(0.58, "rgba(74, 42, 32, 0.08)");
    shadowGrad.addColorStop(1, "rgba(74, 42, 32, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(ox, oy + 18 * s, 196 * s, 94 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const pTop = [
        isoProject(-half, -half, 0, ox, oy, s),
        isoProject(half, -half, 0, ox, oy, s),
        isoProject(half, half, 0, ox, oy, s),
        isoProject(-half, half, 0, ox, oy, s),
    ];
    const pBot = [
        isoProject(-half, -half, -thick, ox, oy, s),
        isoProject(half, -half, -thick, ox, oy, s),
        isoProject(half, half, -thick, ox, oy, s),
        isoProject(-half, half, -thick, ox, oy, s),
    ];

    ctx.save();
    // Frente izquierdo
    const leftGrad = ctx.createLinearGradient(pTop[3].x, pTop[3].y, pTop[2].x, pTop[2].y);
    leftGrad.addColorStop(0, "#272f3a");
    leftGrad.addColorStop(1, "#3b4654");
    ctx.fillStyle = leftGrad;
    ctx.beginPath();
    ctx.moveTo(pTop[3].x, pTop[3].y);
    ctx.lineTo(pTop[2].x, pTop[2].y);
    ctx.lineTo(pBot[2].x, pBot[2].y);
    ctx.lineTo(pBot[3].x, pBot[3].y);
    ctx.closePath();
    ctx.fill();

    // Frente derecho
    const rightGrad = ctx.createLinearGradient(pTop[2].x, pTop[2].y, pTop[1].x, pTop[1].y);
    rightGrad.addColorStop(0, "#1f2630");
    rightGrad.addColorStop(1, "#151a22");
    ctx.fillStyle = rightGrad;
    ctx.beginPath();
    ctx.moveTo(pTop[2].x, pTop[2].y);
    ctx.lineTo(pTop[1].x, pTop[1].y);
    ctx.lineTo(pBot[1].x, pBot[1].y);
    ctx.lineTo(pBot[2].x, pBot[2].y);
    ctx.closePath();
    ctx.fill();

    // Superficie superior
    const topGrad = ctx.createLinearGradient(pTop[0].x, pTop[0].y, pTop[2].x, pTop[2].y);
    topGrad.addColorStop(0, "#313b48");
    topGrad.addColorStop(0.5, "#252e3a");
    topGrad.addColorStop(1, "#1b222c");
    ctx.fillStyle = topGrad;
    ctx.beginPath();
    ctx.moveTo(pTop[0].x, pTop[0].y);
    ctx.lineTo(pTop[1].x, pTop[1].y);
    ctx.lineTo(pTop[2].x, pTop[2].y);
    ctx.lineTo(pTop[3].x, pTop[3].y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 1.2 * s;
    ctx.stroke();

    // Cuadrícula LED cian
    const gMin = -half + 18;
    const gMax = half - 18;
    const steps = 10;
    ctx.strokeStyle = `rgba(74, 224, 255, ${0.14 + 0.08 * glowIntensity})`;
    ctx.lineWidth = 0.85 * s;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
        const v = lerp(gMin, gMax, i / steps);
        const a1 = isoProject(v, gMin, 0.5, ox, oy, s);
        const a2 = isoProject(v, gMax, 0.5, ox, oy, s);
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);

        const b1 = isoProject(gMin, v, 0.5, ox, oy, s);
        const b2 = isoProject(gMax, v, 0.5, ox, oy, s);
        ctx.moveTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
    }
    ctx.stroke();

    // Borde LED luminoso
    const ledPts = [
        isoProject(gMin, gMin, 0.8, ox, oy, s),
        isoProject(gMax, gMin, 0.8, ox, oy, s),
        isoProject(gMax, gMax, 0.8, ox, oy, s),
        isoProject(gMin, gMax, 0.8, ox, oy, s),
    ];
    const pulse = 0.8 + 0.2 * Math.sin(time * 2.8);
    ctx.shadowColor = "rgba(56, 232, 255, 0.85)";
    ctx.shadowBlur = (9 + 6 * glowIntensity) * s;
    ctx.strokeStyle = `rgba(92, 236, 255, ${(0.72 + 0.25 * glowIntensity) * pulse})`;
    ctx.lineWidth = 2.1 * s;
    ctx.beginPath();
    ctx.moveTo(ledPts[0].x, ledPts[0].y);
    ctx.lineTo(ledPts[1].x, ledPts[1].y);
    ctx.lineTo(ledPts[2].x, ledPts[2].y);
    ctx.lineTo(ledPts[3].x, ledPts[3].y);
    ctx.closePath();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Etiqueta BREAKLAB 3D
    const midFrontX = (pTop[3].x + pTop[2].x) / 2;
    const midFrontY = (pTop[3].y + pTop[2].y) / 2 + thick * 0.56 * s;
    const angle = Math.atan2(pTop[2].y - pTop[3].y, pTop[2].x - pTop[3].x);
    ctx.save();
    ctx.translate(midFrontX, midFrontY);
    ctx.rotate(angle);
    ctx.fillStyle = "rgba(226, 240, 248, 0.88)";
    ctx.font = `800 ${Math.max(8, 8.8 * s)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("BREAKLAB 3D", 0, 0);
    ctx.restore();

    ctx.restore();
}

// ============================================================
// PERSONAJE 1: PIKACHU (Chibi Coleccionable 3D)
// ============================================================
function drawPikachu(ctx, s, anim) {
    const { celebrate, wave, blink } = anim;
    const tailWag = celebrate ? Math.sin(wave * 1.4) * 0.14 : 0;

    // Cola en rayo icónica detrás
    ctx.save();
    ctx.translate(28 * s, -36 * s);
    ctx.rotate(tailWag);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18 * s, -12 * s);
    ctx.lineTo(14 * s, -22 * s);
    ctx.lineTo(36 * s, -36 * s);
    ctx.lineTo(28 * s, -52 * s);
    ctx.lineTo(62 * s, -72 * s);
    ctx.lineTo(54 * s, -34 * s);
    ctx.lineTo(34 * s, -24 * s);
    ctx.lineTo(38 * s, -14 * s);
    ctx.lineTo(12 * s, 2 * s);
    ctx.closePath();
    const tailGrad = ctx.createLinearGradient(0, 0, 60 * s, -72 * s);
    tailGrad.addColorStop(0, "#8c4d21");
    tailGrad.addColorStop(0.28, "#8c4d21");
    tailGrad.addColorStop(0.32, "#ffd93b");
    tailGrad.addColorStop(1, "#ffeb66");
    ctx.fillStyle = tailGrad;
    ctx.fill();
    ctx.strokeStyle = "rgba(110, 62, 18, 0.25)";
    ctx.lineWidth = 1.2 * s;
    ctx.stroke();
    ctx.restore();

    // Orejas largas con puntas negras
    const drawEar = (side, angleDeg) => {
        ctx.save();
        ctx.translate(side * 24 * s, -110 * s);
        ctx.rotate((angleDeg * Math.PI) / 180);
        ctx.beginPath();
        ctx.moveTo(-10 * s, 8 * s);
        ctx.quadraticCurveTo(-11 * s, -34 * s, 0, -54 * s);
        ctx.quadraticCurveTo(11 * s, -34 * s, 10 * s, 8 * s);
        ctx.closePath();
        const earGrad = ctx.createLinearGradient(0, 6 * s, 0, -54 * s);
        earGrad.addColorStop(0, "#ffd836");
        earGrad.addColorStop(0.68, "#ffe45e");
        earGrad.addColorStop(0.7, "#242026");
        earGrad.addColorStop(1, "#18151a");
        ctx.fillStyle = earGrad;
        ctx.fill();
        ctx.strokeStyle = "rgba(92, 58, 12, 0.2)";
        ctx.lineWidth = 1.1 * s;
        ctx.stroke();
        ctx.restore();
    };
    drawEar(-1, -28 + (celebrate ? Math.sin(wave) * 5 : 0));
    drawEar(1, 22 - (celebrate ? Math.sin(wave) * 5 : 0));

    // Pies
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.fillStyle = "#f2b824";
        ctx.beginPath();
        ctx.ellipse(side * 22 * s, -7 * s, 16 * s, 8 * s, side * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // Cuerpo regordete
    const bodyGrad = ctx.createRadialGradient(-16 * s, -76 * s, 10 * s, 0, -58 * s, 72 * s);
    bodyGrad.addColorStop(0, "#fff078");
    bodyGrad.addColorStop(0.55, "#ffd93b");
    bodyGrad.addColorStop(1, "#e8a718");
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-42 * s, -48 * s);
    ctx.bezierCurveTo(-45 * s, -98 * s, -36 * s, -120 * s, 0, -120 * s);
    ctx.bezierCurveTo(36 * s, -120 * s, 45 * s, -98 * s, 42 * s, -48 * s);
    ctx.bezierCurveTo(46 * s, -14 * s, 28 * s, -8 * s, 0, -8 * s);
    ctx.bezierCurveTo(-28 * s, -8 * s, -46 * s, -14 * s, -42 * s, -48 * s);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(130, 82, 14, 0.2)";
    ctx.lineWidth = 1.2 * s;
    ctx.stroke();

    // Brillo glossy en la frente
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.beginPath();
    ctx.ellipse(-16 * s, -104 * s, 14 * s, 6 * s, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Brazos
    const drawArm = (side, angleDeg) => {
        ctx.save();
        ctx.translate(side * 34 * s, -54 * s);
        ctx.rotate((angleDeg * Math.PI) / 180);
        ctx.fillStyle = "#ffd633";
        ctx.beginPath();
        ctx.ellipse(side * 8 * s, 10 * s, 10 * s, 17 * s, side * -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    };
    drawArm(-1, celebrate ? 120 + Math.sin(wave) * 14 : 20);
    drawArm(1, celebrate ? -125 - Math.sin(wave) * 18 : -20);

    // Ojos expresivos
    for (const side of [-1, 1]) {
        const ex = side * 19 * s;
        const ey = -84 * s;
        if (blink > 0.5) {
            ctx.strokeStyle = "#241d21";
            ctx.lineWidth = 3 * s;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.arc(ex, ey + 2 * s, 6.5 * s, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        } else {
            ctx.fillStyle = "#1c181d";
            ctx.beginPath();
            ctx.arc(ex, ey, 7.6 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(ex - 2.3 * s, ey - 2.6 * s, 2.8 * s, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Mejillas rojas icónicas
    for (const side of [-1, 1]) {
        const cheekGrad = ctx.createRadialGradient(side * 29 * s, -69 * s, 2 * s, side * 29 * s, -69 * s, 10 * s);
        cheekGrad.addColorStop(0, "#ff5b64");
        cheekGrad.addColorStop(1, "#e62c38");
        ctx.fillStyle = cheekGrad;
        ctx.beginPath();
        ctx.arc(side * 29 * s, -69 * s, 9.2 * s, 0, Math.PI * 2);
        ctx.fill();
    }

    // Naricita
    ctx.fillStyle = "#241d21";
    ctx.beginPath();
    ctx.ellipse(0, -76 * s, 2.8 * s, 1.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Boca :3 / sonrisa abierta alegre
    if (celebrate) {
        ctx.fillStyle = "#8a2234";
        ctx.beginPath();
        ctx.moveTo(-10 * s, -68 * s);
        ctx.quadraticCurveTo(0, -70 * s, 10 * s, -68 * s);
        ctx.quadraticCurveTo(8 * s, -54 * s, 0, -54 * s);
        ctx.quadraticCurveTo(-8 * s, -54 * s, -10 * s, -68 * s);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ff7c96";
        ctx.beginPath();
        ctx.ellipse(0, -57 * s, 5.5 * s, 3 * s, 0, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.strokeStyle = "#2b1f22";
        ctx.lineWidth = 2.2 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-10 * s, -68 * s);
        ctx.quadraticCurveTo(-5 * s, -63 * s, 0, -68 * s);
        ctx.quadraticCurveTo(5 * s, -63 * s, 10 * s, -68 * s);
        ctx.stroke();
    }
}

// ============================================================
// PERSONAJE 2: GOKU SUPER SAIYAN (Chibi Coleccionable 3D)
// ============================================================
function drawGoku(ctx, s, anim) {
    const { celebrate, wave, blink } = anim;

    // Botas azules de artes marciales
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.fillStyle = "#1d4496";
        ctx.beginPath();
        ctx.roundRect(side * 16 * s - 13 * s, -22 * s, 26 * s, 22 * s, [6 * s, 6 * s, 10 * s, 10 * s]);
        ctx.fill();
        // Borde amarillo de la bota
        ctx.fillStyle = "#ffcf40";
        ctx.fillRect(side * 16 * s - 12 * s, -22 * s, 24 * s, 4 * s);
        // Franja roja central
        ctx.fillStyle = "#e63946";
        ctx.fillRect(side * 16 * s - 3 * s, -18 * s, 6 * s, 14 * s);
        ctx.restore();
    }

    // Pantalón y Gi naranja icónico
    const giGrad = ctx.createLinearGradient(-34 * s, -72 * s, 34 * s, -18 * s);
    giGrad.addColorStop(0, "#ff8b2b");
    giGrad.addColorStop(0.55, "#ff6814");
    giGrad.addColorStop(1, "#d9480b");
    ctx.fillStyle = giGrad;
    ctx.beginPath();
    ctx.roundRect(-34 * s, -70 * s, 68 * s, 52 * s, [16 * s, 16 * s, 12 * s, 12 * s]);
    ctx.fill();

    // Camiseta azul en V debajo del gi
    ctx.fillStyle = "#1d48a8";
    ctx.beginPath();
    ctx.moveTo(-16 * s, -70 * s);
    ctx.lineTo(16 * s, -70 * s);
    ctx.lineTo(0, -49 * s);
    ctx.closePath();
    ctx.fill();

    // Cinturón Obi azul
    ctx.fillStyle = "#193e8f";
    ctx.beginPath();
    ctx.roundRect(-35 * s, -44 * s, 70 * s, 10 * s, 4 * s);
    ctx.fill();
    // Nudo del cinturón
    ctx.beginPath();
    ctx.moveTo(14 * s, -36 * s);
    ctx.lineTo(26 * s, -20 * s);
    ctx.lineTo(16 * s, -20 * s);
    ctx.lineTo(8 * s, -36 * s);
    ctx.closePath();
    ctx.fill();

    // Emblema circular en el pecho
    ctx.fillStyle = "#fff8eb";
    ctx.beginPath();
    ctx.arc(16 * s, -56 * s, 6.2 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2b1d18";
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.moveTo(13.5 * s, -58 * s);
    ctx.lineTo(18.5 * s, -58 * s);
    ctx.moveTo(16 * s, -60 * s);
    ctx.lineTo(16 * s, -53 * s);
    ctx.stroke();

    // Brazos con muñequeras azules
    const drawArm = (side, angleDeg) => {
        ctx.save();
        ctx.translate(side * 34 * s, -60 * s);
        ctx.rotate((angleDeg * Math.PI) / 180);
        // Piel brazo
        ctx.fillStyle = "#f9c49e";
        ctx.beginPath();
        ctx.ellipse(side * 9 * s, 10 * s, 9.5 * s, 16 * s, side * -0.25, 0, Math.PI * 2);
        ctx.fill();
        // Muñequera azul
        ctx.fillStyle = "#1d48a8";
        ctx.beginPath();
        ctx.roundRect(side * 4 * s - 6 * s, 12 * s, 14 * s, 7 * s, 3 * s);
        ctx.fill();
        // Puño
        ctx.fillStyle = "#f9c49e";
        ctx.beginPath();
        ctx.arc(side * 11 * s, 23 * s, 7.5 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    };
    drawArm(-1, celebrate ? 128 + Math.sin(wave) * 10 : 22);
    drawArm(1, celebrate ? -135 - Math.sin(wave) * 16 : -22);

    // Orejas
    for (const side of [-1, 1]) {
        ctx.fillStyle = "#f5ba92";
        ctx.beginPath();
        ctx.ellipse(side * 35 * s, -96 * s, 6 * s, 9 * s, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Cabeza chibi
    const faceGrad = ctx.createRadialGradient(-10 * s, -106 * s, 8 * s, 0, -96 * s, 42 * s);
    faceGrad.addColorStop(0, "#ffe0c7");
    faceGrad.addColorStop(0.65, "#f9c49e");
    faceGrad.addColorStop(1, "#e5a377");
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.arc(0, -96 * s, 35 * s, 0, Math.PI * 2);
    ctx.fill();

    // Cabello Super Saiyan dorado en puntas icónicas
    ctx.save();
    const hairGrad = ctx.createLinearGradient(0, -162 * s, 0, -94 * s);
    hairGrad.addColorStop(0, "#fff48c");
    hairGrad.addColorStop(0.5, "#ffd93b");
    hairGrad.addColorStop(1, "#f0a514");
    ctx.fillStyle = hairGrad;
    ctx.beginPath();
    ctx.moveTo(-34 * s, -100 * s);
    ctx.lineTo(-56 * s, -114 * s);
    ctx.lineTo(-38 * s, -122 * s);
    ctx.lineTo(-52 * s, -144 * s);
    ctx.lineTo(-24 * s, -134 * s);
    ctx.lineTo(-18 * s, -162 * s);
    ctx.lineTo(-2 * s, -138 * s);
    ctx.lineTo(12 * s, -164 * s);
    ctx.lineTo(20 * s, -135 * s);
    ctx.lineTo(48 * s, -146 * s);
    ctx.lineTo(36 * s, -122 * s);
    ctx.lineTo(54 * s, -112 * s);
    ctx.lineTo(34 * s, -100 * s);
    // Mechones frontales sobre la frente
    ctx.lineTo(24 * s, -114 * s);
    ctx.lineTo(10 * s, -101 * s);
    ctx.lineTo(2 * s, -116 * s);
    ctx.lineTo(-10 * s, -100 * s);
    ctx.lineTo(-22 * s, -115 * s);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(180, 112, 12, 0.35)";
    ctx.lineWidth = 1.2 * s;
    ctx.stroke();
    ctx.restore();

    // Ojos Super Saiyan turquesa-esmeralda + cejas doradas
    for (const side of [-1, 1]) {
        const ex = side * 14 * s;
        const ey = -93 * s;
        // Ceja decidida dorada
        ctx.strokeStyle = "#e09a10";
        ctx.lineWidth = 3.2 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(ex - side * 8 * s, ey - 7 * s);
        ctx.lineTo(ex + side * 7 * s, ey - 10 * s);
        ctx.stroke();

        if (blink > 0.5) {
            ctx.strokeStyle = "#2b1d18";
            ctx.lineWidth = 2.6 * s;
            ctx.beginPath();
            ctx.moveTo(ex - 6 * s, ey);
            ctx.lineTo(ex + 6 * s, ey);
            ctx.stroke();
        } else {
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.ellipse(ex, ey, 7.5 * s, 6.2 * s, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#17b897";
            ctx.beginPath();
            ctx.arc(ex, ey, 4.6 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#0e292b";
            ctx.beginPath();
            ctx.arc(ex, ey, 2.3 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(ex - 1.8 * s, ey - 2 * s, 1.8 * s, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Sonrisa confiada de Goku
    if (celebrate) {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#4d2318";
        ctx.lineWidth = 1.8 * s;
        ctx.beginPath();
        ctx.moveTo(-12 * s, -77 * s);
        ctx.quadraticCurveTo(0, -75 * s, 12 * s, -77 * s);
        ctx.quadraticCurveTo(8 * s, -67 * s, 0, -67 * s);
        ctx.quadraticCurveTo(-8 * s, -67 * s, -12 * s, -77 * s);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else {
        ctx.strokeStyle = "#5c2f22";
        ctx.lineWidth = 2.3 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-10 * s, -76 * s);
        ctx.quadraticCurveTo(0, -71 * s, 11 * s, -77 * s);
        ctx.stroke();
    }
}

// ============================================================
// PERSONAJE 3: SONIC (Chibi Coleccionable 3D)
// ============================================================
function drawSonic(ctx, s, anim) {
    const { celebrate, wave, blink } = anim;

    // Púas traseras azul cobalto icónicas
    const quillGrad = ctx.createLinearGradient(-46 * s, -130 * s, 54 * s, -65 * s);
    quillGrad.addColorStop(0, "#388bff");
    quillGrad.addColorStop(0.55, "#1961dc");
    quillGrad.addColorStop(1, "#0f3f9c");
    ctx.fillStyle = quillGrad;
    ctx.beginPath();
    ctx.moveTo(-8 * s, -132 * s);
    ctx.quadraticCurveTo(38 * s, -140 * s, 60 * s, -114 * s);
    ctx.quadraticCurveTo(42 * s, -104 * s, 32 * s, -102 * s);
    ctx.quadraticCurveTo(52 * s, -94 * s, 58 * s, -78 * s);
    ctx.quadraticCurveTo(34 * s, -76 * s, 24 * s, -78 * s);
    ctx.quadraticCurveTo(42 * s, -64 * s, 44 * s, -52 * s);
    ctx.quadraticCurveTo(16 * s, -56 * s, 6 * s, -68 * s);
    ctx.closePath();
    ctx.fill();

    // Zapatillas rojas icónicas con franja blanca y hebilla dorada
    for (const side of [-1, 1]) {
        ctx.save();
        const sx = side * 19 * s;
        // Piernita azul
        ctx.fillStyle = "#1961dc";
        ctx.fillRect(sx - 5 * s, -34 * s, 10 * s, 18 * s);
        // Calcetín blanco
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.roundRect(sx - 9 * s, -22 * s, 18 * s, 7 * s, 3 * s);
        ctx.fill();
        // Zapatilla roja
        ctx.fillStyle = "#e82c3a";
        ctx.beginPath();
        ctx.ellipse(sx + side * 4 * s, -10 * s, 18 * s, 10 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        // Franja blanca
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(sx - 4 * s, -18 * s, 8 * s, 15 * s);
        // Hebilla dorada
        ctx.fillStyle = "#ffd13b";
        ctx.fillRect(sx + side * 6 * s - 3 * s, -13 * s, 6 * s, 5 * s);
        ctx.restore();
    }

    // Torso azul + barriguita durazno
    ctx.fillStyle = "#1d68e8";
    ctx.beginPath();
    ctx.ellipse(0, -49 * s, 26 * s, 24 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffd2a6";
    ctx.beginPath();
    ctx.ellipse(0, -48 * s, 16 * s, 17 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brazos durazno + guantes blancos grandes
    const drawArm = (side, angleDeg) => {
        ctx.save();
        ctx.translate(side * 24 * s, -58 * s);
        ctx.rotate((angleDeg * Math.PI) / 180);
        ctx.fillStyle = "#ffd2a6";
        ctx.beginPath();
        ctx.ellipse(side * 8 * s, 8 * s, 6.5 * s, 13 * s, side * -0.3, 0, Math.PI * 2);
        ctx.fill();
        // Guante blanco
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "rgba(40, 62, 110, 0.18)";
        ctx.lineWidth = 1.1 * s;
        ctx.beginPath();
        ctx.arc(side * 12 * s, 20 * s, 9.5 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    };
    drawArm(-1, celebrate ? 124 + Math.sin(wave) * 12 : 24);
    drawArm(1, celebrate ? -130 - Math.sin(wave) * 16 : -24);

    // Orejitas triangulares
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 24 * s, -124 * s);
        ctx.rotate(side * 0.25);
        ctx.fillStyle = "#1d68e8";
        ctx.beginPath();
        ctx.moveTo(-10 * s, 12 * s);
        ctx.lineTo(0, -14 * s);
        ctx.lineTo(10 * s, 12 * s);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ffd2a6";
        ctx.beginPath();
        ctx.moveTo(-5 * s, 10 * s);
        ctx.lineTo(0, -5 * s);
        ctx.lineTo(5 * s, 10 * s);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    // Cabeza azul cobalto brillante
    const headGrad = ctx.createRadialGradient(-12 * s, -112 * s, 10 * s, 0, -98 * s, 44 * s);
    headGrad.addColorStop(0, "#4b9bff");
    headGrad.addColorStop(0.55, "#1d68e8");
    headGrad.addColorStop(1, "#1143a3");
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.arc(0, -98 * s, 37 * s, 0, Math.PI * 2);
    ctx.fill();

    // Ojos unidos blancos icónicos + iris verdes
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(-11 * s, -99 * s, 13 * s, 16 * s, -0.08, 0, Math.PI * 2);
    ctx.ellipse(11 * s, -99 * s, 13 * s, 16 * s, 0.08, 0, Math.PI * 2);
    ctx.fill();

    for (const side of [-1, 1]) {
        const ex = side * 9 * s;
        const ey = -98 * s;
        if (blink > 0.5) {
            ctx.strokeStyle = "#1143a3";
            ctx.lineWidth = 2.8 * s;
            ctx.beginPath();
            ctx.moveTo(ex - 6 * s, ey);
            ctx.lineTo(ex + 6 * s, ey);
            ctx.stroke();
        } else {
            ctx.fillStyle = "#1ec468";
            ctx.beginPath();
            ctx.ellipse(ex, ey, 5.2 * s, 8.2 * s, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#111a24";
            ctx.beginPath();
            ctx.ellipse(ex, ey, 2.8 * s, 5 * s, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(ex - 1.6 * s, ey - 3 * s, 1.8 * s, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Hocico durazno + nariz negra + sonrisa confiada
    ctx.fillStyle = "#ffd2a6";
    ctx.beginPath();
    ctx.ellipse(0, -78 * s, 26 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#181d26";
    ctx.beginPath();
    ctx.ellipse(0, -84 * s, 5.5 * s, 3.6 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#4d2c1e";
    ctx.lineWidth = 2.2 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (celebrate) {
        ctx.moveTo(-12 * s, -76 * s);
        ctx.quadraticCurveTo(0, -68 * s, 14 * s, -78 * s);
    } else {
        ctx.moveTo(-6 * s, -74 * s);
        ctx.quadraticCurveTo(6 * s, -72 * s, 14 * s, -79 * s);
    }
    ctx.stroke();
}

// ============================================================
// PERSONAJE 4: MARIO BROS (Chibi Coleccionable 3D)
// ============================================================
function drawMario(ctx, s, anim) {
    const { celebrate, wave, blink } = anim;

    // Botas cafés clásicas
    for (const side of [-1, 1]) {
        ctx.save();
        const bx = side * 18 * s;
        const bootGrad = ctx.createLinearGradient(bx - 16 * s, -22 * s, bx + 16 * s, 0);
        bootGrad.addColorStop(0, "#8f4b24");
        bootGrad.addColorStop(0.55, "#6e3516");
        bootGrad.addColorStop(1, "#4a210c");
        ctx.fillStyle = bootGrad;
        ctx.beginPath();
        ctx.ellipse(bx + side * 3 * s, -10 * s, 17 * s, 10.5 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        // Suela oscura
        ctx.fillStyle = "#3a1909";
        ctx.beginPath();
        ctx.ellipse(bx + side * 3 * s, -3 * s, 15.5 * s, 3.2 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        // Brillo sutil en la punta
        ctx.fillStyle = "rgba(255, 224, 195, 0.28)";
        ctx.beginPath();
        ctx.ellipse(bx + side * 5 * s, -14 * s, 6 * s, 2.6 * s, side * -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // Camiseta roja (base del torso)
    const shirtGrad = ctx.createLinearGradient(-34 * s, -74 * s, 34 * s, -22 * s);
    shirtGrad.addColorStop(0, "#ff3b36");
    shirtGrad.addColorStop(0.55, "#e52521");
    shirtGrad.addColorStop(1, "#ad1512");
    ctx.fillStyle = shirtGrad;
    ctx.beginPath();
    ctx.roundRect(-33 * s, -72 * s, 66 * s, 44 * s, [18 * s, 18 * s, 14 * s, 14 * s]);
    ctx.fill();

    // Overol azul icónico
    const overallGrad = ctx.createLinearGradient(-34 * s, -62 * s, 34 * s, -14 * s);
    overallGrad.addColorStop(0, "#3478f6");
    overallGrad.addColorStop(0.55, "#1f56c9");
    overallGrad.addColorStop(1, "#143a8f");
    ctx.fillStyle = overallGrad;
    // Parte inferior del overol
    ctx.beginPath();
    ctx.roundRect(-34 * s, -48 * s, 68 * s, 32 * s, [10 * s, 10 * s, 16 * s, 16 * s]);
    ctx.fill();
    // Pechera delantera del overol
    ctx.beginPath();
    ctx.roundRect(-22 * s, -64 * s, 44 * s, 24 * s, 6 * s);
    ctx.fill();
    // Tirantes azules sobre los hombros
    ctx.fillRect(-22 * s, -72 * s, 10 * s, 16 * s);
    ctx.fillRect(12 * s, -72 * s, 10 * s, 16 * s);

    // Dos botones amarillos dorados del overol
    for (const side of [-1, 1]) {
        ctx.fillStyle = "#ffd93b";
        ctx.strokeStyle = "#b87a08";
        ctx.lineWidth = 1.3 * s;
        ctx.beginPath();
        ctx.arc(side * 16.5 * s, -54 * s, 5.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        ctx.beginPath();
        ctx.arc(side * 16.5 * s - 1.5 * s, -55.8 * s, 1.8 * s, 0, Math.PI * 2);
        ctx.fill();
    }

    // Brazos con mangas rojas y guantes blancos icónicos (salto puño arriba al celebrar)
    const drawArm = (side, angleDeg) => {
        ctx.save();
        ctx.translate(side * 33 * s, -60 * s);
        ctx.rotate((angleDeg * Math.PI) / 180);
        // Manga roja
        ctx.fillStyle = "#e52521";
        ctx.beginPath();
        ctx.ellipse(side * 8 * s, 9 * s, 9.5 * s, 15 * s, side * -0.28, 0, Math.PI * 2);
        ctx.fill();
        // Puño del guante blanco
        ctx.fillStyle = "#f1f5f9";
        ctx.beginPath();
        ctx.roundRect(side * 3 * s - 6 * s, 13 * s, 15 * s, 6 * s, 3 * s);
        ctx.fill();
        // Guante blanco redondeado
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "rgba(60, 45, 40, 0.18)";
        ctx.lineWidth = 1.2 * s;
        ctx.beginPath();
        ctx.arc(side * 11 * s, 23 * s, 9.5 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    };
    drawArm(-1, celebrate ? 42 + Math.sin(wave) * 10 : 22);
    drawArm(1, celebrate ? -148 - Math.sin(wave) * 12 : -22);

    // Orejas
    for (const side of [-1, 1]) {
        ctx.fillStyle = "#f4b78c";
        ctx.beginPath();
        ctx.ellipse(side * 35 * s, -98 * s, 6.5 * s, 9.5 * s, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Cabello castaño en la nuca/patillas
    ctx.fillStyle = "#5c2e14";
    ctx.beginPath();
    ctx.arc(0, -104 * s, 37 * s, Math.PI * 0.85, Math.PI * 2.15);
    ctx.fill();
    for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(side * 31 * s, -102 * s, 7 * s, 11 * s, side * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }

    // Cabeza chibi
    const faceGrad = ctx.createRadialGradient(-10 * s, -106 * s, 8 * s, 0, -96 * s, 42 * s);
    faceGrad.addColorStop(0, "#ffe4cc");
    faceGrad.addColorStop(0.65, "#f9c49e");
    faceGrad.addColorStop(1, "#e29f74");
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.arc(0, -97 * s, 34 * s, 0, Math.PI * 2);
    ctx.fill();

    // Ojos azules brillantes + cejas cafés
    for (const side of [-1, 1]) {
        const ex = side * 13 * s;
        const ey = -102 * s;
        // Ceja café
        ctx.strokeStyle = "#4d240f";
        ctx.lineWidth = 3.2 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(ex, ey - 5 * s, 8 * s, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();

        if (blink > 0.5) {
            ctx.strokeStyle = "#3b1d0d";
            ctx.lineWidth = 2.6 * s;
            ctx.beginPath();
            ctx.arc(ex, ey + 2 * s, 6 * s, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        } else {
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.ellipse(ex, ey, 6.8 * s, 8.6 * s, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#1e88e5";
            ctx.beginPath();
            ctx.ellipse(ex, ey + 0.5 * s, 4.6 * s, 6.2 * s, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#101824";
            ctx.beginPath();
            ctx.ellipse(ex, ey + 0.8 * s, 2.5 * s, 3.8 * s, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(ex - 1.8 * s, ey - 2.6 * s, 2.1 * s, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Sonrisa alegre debajo del bigote
    if (celebrate) {
        ctx.fillStyle = "#8a2234";
        ctx.beginPath();
        ctx.moveTo(-11 * s, -79 * s);
        ctx.quadraticCurveTo(0, -77 * s, 11 * s, -79 * s);
        ctx.quadraticCurveTo(9 * s, -68 * s, 0, -68 * s);
        ctx.quadraticCurveTo(-9 * s, -68 * s, -11 * s, -79 * s);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ff7c96";
        ctx.beginPath();
        ctx.ellipse(0, -71 * s, 5.5 * s, 2.6 * s, 0, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.strokeStyle = "#5c2e1c";
        ctx.lineWidth = 2.2 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(0, -82 * s, 9 * s, 0.25, Math.PI - 0.25);
        ctx.stroke();
    }

    // Bigote icónico ondulado
    ctx.fillStyle = "#3a1c0d";
    ctx.beginPath();
    ctx.moveTo(-24 * s, -86 * s);
    ctx.quadraticCurveTo(-18 * s, -93 * s, 0, -90 * s);
    ctx.quadraticCurveTo(18 * s, -93 * s, 24 * s, -86 * s);
    ctx.quadraticCurveTo(22 * s, -78 * s, 14 * s, -80 * s);
    ctx.quadraticCurveTo(10 * s, -76 * s, 4 * s, -79 * s);
    ctx.quadraticCurveTo(0, -76 * s, -4 * s, -79 * s);
    ctx.quadraticCurveTo(-10 * s, -76 * s, -14 * s, -80 * s);
    ctx.quadraticCurveTo(-22 * s, -78 * s, -24 * s, -86 * s);
    ctx.closePath();
    ctx.fill();

    // Nariz redonda icónica de Mario
    const noseGrad = ctx.createRadialGradient(-3 * s, -94 * s, 2 * s, 0, -91 * s, 12 * s);
    noseGrad.addColorStop(0, "#ffdfbe");
    noseGrad.addColorStop(0.65, "#f7b58a");
    noseGrad.addColorStop(1, "#da8e62");
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.ellipse(0, -91 * s, 11.5 * s, 9 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gorra roja icónica con visera y emblema blanco "M"
    const capGrad = ctx.createRadialGradient(-12 * s, -138 * s, 8 * s, 0, -128 * s, 46 * s);
    capGrad.addColorStop(0, "#ff4b45");
    capGrad.addColorStop(0.55, "#e52521");
    capGrad.addColorStop(1, "#a6120f");
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.moveTo(-38 * s, -114 * s);
    ctx.bezierCurveTo(-44 * s, -142 * s, -24 * s, -156 * s, 0, -156 * s);
    ctx.bezierCurveTo(24 * s, -156 * s, 44 * s, -142 * s, 38 * s, -114 * s);
    ctx.closePath();
    ctx.fill();

    // Visera curva de la gorra
    ctx.fillStyle = "#c91b18";
    ctx.beginPath();
    ctx.ellipse(0, -114 * s, 39 * s, 10 * s, 0, Math.PI, Math.PI * 2);
    ctx.quadraticCurveTo(0, -108 * s, -39 * s, -114 * s);
    ctx.closePath();
    ctx.fill();

    // Emblema circular blanco en el frente de la gorra
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, -133 * s, 12.5 * s, 0, Math.PI * 2);
    ctx.fill();

    // Letra "M" roja clásica dentro del emblema
    ctx.strokeStyle = "#e52521";
    ctx.lineWidth = 2.8 * s;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-6.2 * s, -128.5 * s);
    ctx.lineTo(-4.8 * s, -137.8 * s);
    ctx.lineTo(0, -132.2 * s);
    ctx.lineTo(4.8 * s, -137.8 * s);
    ctx.lineTo(6.2 * s, -128.5 * s);
    ctx.stroke();

    // Brillo glossy en la gorra
    ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
    ctx.beginPath();
    ctx.ellipse(-18 * s, -142 * s, 11 * s, 4.5 * s, -0.45, 0, Math.PI * 2);
    ctx.fill();
}

// Envuelve cualquier personaje con el efecto de impresión 3D capa por capa + salto
function drawCharacterWithPrintEffect(ctx, charObj, cx, baseY, s, state) {
    const {
        printProgress,
        layerLineAlpha,
        jumpOffset,
        squashX,
        squashY,
        celebrate,
        wave,
        blink,
        overallAlpha,
    } = state;

    if (overallAlpha <= 0.01 || printProgress <= 0.01) return;

    const totalH = 166 * s;
    const clipTopY = baseY - totalH * printProgress - jumpOffset * s;

    // Sombra bajo los pies
    ctx.save();
    const shadowScale = clamp(1 - jumpOffset / 90, 0.48, 1) * clamp(printProgress * 2.4, 0, 1);
    ctx.globalAlpha = 0.34 * overallAlpha * shadowScale;
    const footShadow = ctx.createRadialGradient(cx, baseY + 2 * s, 4 * s, cx, baseY + 2 * s, 56 * s * shadowScale);
    footShadow.addColorStop(0, "rgba(12, 18, 28, 0.85)");
    footShadow.addColorStop(1, "rgba(12, 18, 28, 0)");
    ctx.fillStyle = footShadow;
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 2 * s, 52 * s * shadowScale, 19 * s * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = overallAlpha;

    // Recorte progresivo de abajo hacia arriba (impresión 3D real)
    if (printProgress < 0.999) {
        ctx.beginPath();
        ctx.rect(cx - 150 * s, clipTopY, 300 * s, totalH + 65 * s);
        ctx.clip();
    }

    ctx.translate(cx, baseY - jumpOffset * s);
    ctx.scale(squashX, squashY);

    const anim = { celebrate, wave, blink };
    if (charObj.id === "pikachu") drawPikachu(ctx, s, anim);
    else if (charObj.id === "goku") drawGoku(ctx, s, anim);
    else if (charObj.id === "sonic") drawSonic(ctx, s, anim);
    else drawMario(ctx, s, anim);

    // Estrías horizontales de impresión 3D FDM durante la impresión
    if (layerLineAlpha > 0.03) {
        ctx.save();
        ctx.globalCompositeOperation = "source-atop";
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.34 * layerLineAlpha})`;
        ctx.lineWidth = 1.1 * s;
        for (let y = -164 * s; y <= 0; y += 4.2 * s) {
            ctx.beginPath();
            ctx.moveTo(-90 * s, y);
            ctx.lineTo(90 * s, y);
            ctx.stroke();
        }
        ctx.strokeStyle = `rgba(38, 20, 30, ${0.15 * layerLineAlpha})`;
        ctx.lineWidth = 0.8 * s;
        for (let y = -162 * s; y <= 0; y += 4.2 * s) {
            ctx.beginPath();
            ctx.moveTo(-90 * s, y);
            ctx.lineTo(90 * s, y);
            ctx.stroke();
        }
        ctx.restore();
    }

    // Anillo incandescente en la capa activa
    if (printProgress > 0.04 && printProgress < 0.995) {
        const layerY = -totalH * printProgress;
        const ringRx = (printProgress > 0.84 ? 26 : 44) * s;
        const ringRy = ringRx * 0.3;
        ctx.save();
        ctx.shadowColor = "rgba(255, 214, 110, 0.9)";
        ctx.shadowBlur = 12 * s;
        ctx.strokeStyle = "rgba(255, 240, 175, 0.92)";
        ctx.lineWidth = 2.2 * s;
        ctx.beginPath();
        ctx.ellipse(0, layerY, ringRx, ringRy, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }

    ctx.restore();
}

// Puente y cabezal extrusor 3D alimentado con los colores del personaje actual
function drawExtruderGantry(ctx, nozzleX, nozzleY, s, time, retractProgress, filamentColors) {
    if (retractProgress >= 0.999) return;

    const easeRetract = easeInOutCubic(retractProgress);
    const shiftX = easeRetract * 240 * s;
    const shiftY = -easeRetract * 190 * s;
    const alpha = 1 - clamp((retractProgress - 0.55) / 0.45, 0, 1);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(shiftX, shiftY);

    const railAngle = -0.46;
    const railLen = 265 * s;
    const dx = Math.cos(railAngle) * railLen;
    const dy = Math.sin(railAngle) * railLen;
    const railCenterY = nozzleY - 52 * s;

    const drawChromeRod = (offsetY) => {
        const x1 = nozzleX - dx * 0.95;
        const y1 = railCenterY + offsetY - dy * 0.95;
        const x2 = nozzleX + dx * 0.95;
        const y2 = railCenterY + offsetY + dy * 0.95;

        ctx.strokeStyle = "#5c6673";
        ctx.lineWidth = 6.2 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.strokeStyle = "#e2e8ee";
        ctx.lineWidth = 2.8 * s;
        ctx.beginPath();
        ctx.moveTo(x1, y1 - 1.2 * s);
        ctx.lineTo(x2, y2 - 1.2 * s);
        ctx.stroke();
    };

    drawChromeRod(-18 * s);
    drawChromeRod(14 * s);

    ctx.strokeStyle = "#262c34";
    ctx.lineWidth = 3.8 * s;
    ctx.beginPath();
    ctx.moveTo(nozzleX - dx * 0.92, railCenterY - 2 * s - dy * 0.92);
    ctx.lineTo(nozzleX + dx * 0.92, railCenterY - 2 * s + dy * 0.92);
    ctx.stroke();

    // Tubos de filamento con el color del personaje
    const drawTube = (offsetX, color) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 3.4 * s;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(nozzleX + offsetX, nozzleY - 78 * s);
        ctx.bezierCurveTo(
            nozzleX + offsetX + 4 * s,
            nozzleY - 122 * s,
            nozzleX + offsetX + 36 * s,
            nozzleY - 152 * s,
            nozzleX + offsetX + 62 * s,
            nozzleY - 188 * s
        );
        ctx.stroke();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
        ctx.lineWidth = 1.1 * s;
        ctx.stroke();
        ctx.restore();
    };
    drawTube(-4.5 * s, filamentColors[0]);
    drawTube(4.5 * s, filamentColors[1]);

    // Bloque metálico cobrizo
    const headTopY = nozzleY - 82 * s;
    const copperGrad = ctx.createLinearGradient(nozzleX - 24 * s, headTopY, nozzleX + 24 * s, headTopY + 54 * s);
    copperGrad.addColorStop(0, "#f29663");
    copperGrad.addColorStop(0.5, "#d86b3f");
    copperGrad.addColorStop(1, "#8f3f24");
    ctx.fillStyle = copperGrad;
    ctx.beginPath();
    ctx.roundRect(nozzleX - 20 * s, headTopY, 40 * s, 54 * s, 7 * s);
    ctx.fill();
    ctx.strokeStyle = "#4d271a";
    ctx.lineWidth = 1.4 * s;
    ctx.stroke();

    // Dos ventiladores laterales
    const drawFan = (fx, fy) => {
        ctx.save();
        ctx.translate(fx, fy);
        ctx.fillStyle = "#262d36";
        ctx.strokeStyle = "#485260";
        ctx.lineWidth = 1.3 * s;
        ctx.beginPath();
        ctx.roundRect(-14 * s, -15 * s, 28 * s, 30 * s, 5 * s);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#161b22";
        ctx.beginPath();
        ctx.arc(0, 0, 10.5 * s, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.rotate(time * 16);
        ctx.fillStyle = "#4c5868";
        for (let b = 0; b < 5; b++) {
            ctx.rotate((Math.PI * 2) / 5);
            ctx.beginPath();
            ctx.ellipse(4.5 * s, 0, 4.8 * s, 2.1 * s, 0.3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        ctx.fillStyle = "#c9855a";
        ctx.beginPath();
        ctx.arc(0, 0, 2.7 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    };
    drawFan(nozzleX - 24 * s, headTopY + 34 * s);
    drawFan(nozzleX + 24 * s, headTopY + 34 * s);

    // Boquilla dorada caliente
    const nozzleGrad = ctx.createLinearGradient(nozzleX - 9 * s, nozzleY - 26 * s, nozzleX + 9 * s, nozzleY);
    nozzleGrad.addColorStop(0, "#ffd97d");
    nozzleGrad.addColorStop(0.5, "#e6a332");
    nozzleGrad.addColorStop(1, "#9c6314");
    ctx.fillStyle = nozzleGrad;
    ctx.beginPath();
    ctx.moveTo(nozzleX - 10 * s, nozzleY - 28 * s);
    ctx.lineTo(nozzleX + 10 * s, nozzleY - 28 * s);
    ctx.lineTo(nozzleX + 7 * s, nozzleY - 14 * s);
    ctx.lineTo(nozzleX + 2.2 * s, nozzleY);
    ctx.lineTo(nozzleX - 2.2 * s, nozzleY);
    ctx.lineTo(nozzleX - 7 * s, nozzleY - 14 * s);
    ctx.closePath();
    ctx.fill();

    // Brillo incandescente en la punta
    if (retractProgress < 0.05) {
        const tipGlow = ctx.createRadialGradient(nozzleX, nozzleY + 1 * s, 1 * s, nozzleX, nozzleY + 1 * s, 18 * s);
        tipGlow.addColorStop(0, "rgba(255, 250, 210, 1)");
        tipGlow.addColorStop(0.45, "rgba(255, 194, 92, 0.7)");
        tipGlow.addColorStop(1, "rgba(255, 130, 165, 0)");
        ctx.fillStyle = tipGlow;
        ctx.beginPath();
        ctx.arc(nozzleX, nozzleY + 1 * s, 18 * s, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}

export function HeroPrinterAnimation() {
    const canvasRef = useRef(null);
    const wrapRef = useRef(null);
    const activeIndexRef = useRef(0);
    const cycleStartRef = useRef(performance.now());
    const [activeIndex, setActiveIndex] = useState(0);
    const [statusText, setStatusText] = useState("Imprimiendo Pikachu en 3D...");

    const selectCharacter = (idx) => {
        activeIndexRef.current = idx;
        cycleStartRef.current = performance.now();
        setActiveIndex(idx);
        setStatusText(`Imprimiendo ${CHARACTERS[idx].label} en 3D...`);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const wrap = wrapRef.current;
        if (!canvas || !wrap) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let width = 540;
        let height = 410;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            const rect = wrap.getBoundingClientRect();
            width = Math.max(240, rect.width);
            height = Math.max(230, rect.height);
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(wrap);

        const particleSeeds = Array.from({ length: 18 }, (_, i) => ({
            angle: (i / 18) * Math.PI * 2 + (i % 3) * 0.15,
            dist: 58 + (i % 4) * 20,
            size: 4.5 + (i % 3) * 2,
            speed: 0.9 + (i % 3) * 0.25,
            delay: (i % 4) * 0.05,
        }));

        let animId = null;
        let lastPhaseTag = "";

        const render = (now) => {
            let elapsed = prefersReduced ? 3.6 : (now - cycleStartRef.current) / 1000;

            // Avanzar automáticamente al siguiente personaje al terminar el ciclo
            if (!prefersReduced && elapsed >= CYCLE_DURATION) {
                const nextIdx = (activeIndexRef.current + 1) % CHARACTERS.length;
                activeIndexRef.current = nextIdx;
                cycleStartRef.current = now;
                elapsed = 0;
                setActiveIndex(nextIdx);
            }

            const charObj = CHARACTERS[activeIndexRef.current];
            ctx.clearRect(0, 0, width, height);

            const s = Math.min(width / 510, height / 390);
            const cx = width * 0.5;
            const plateY = height * 0.77;
            const charBaseY = plateY - 6 * s;

            let printProgress = 1;
            let layerLineAlpha = 0;
            let retractProgress = 1;
            let jumpOffset = 0;
            let squashX = 1;
            let squashY = 1;
            let celebrate = false;
            let blink = 0;
            let overallAlpha = 1;
            let plateGlow = 0.5;
            let phaseKey = "print";

            if (elapsed < 2.2) {
                phaseKey = "print";
                printProgress = easeInOutCubic(elapsed / 2.12);
                layerLineAlpha = 1;
                retractProgress = 0;
                plateGlow = 1;
            } else if (elapsed < 2.7) {
                phaseKey = "retract";
                const t = (elapsed - 2.2) / 0.5;
                printProgress = 1;
                layerLineAlpha = 1 - easeOutCubic(t) * 0.5;
                retractProgress = t;
                plateGlow = 0.85;
            } else if (elapsed < 5.0) {
                phaseKey = "celebrate";
                const t = (elapsed - 2.7) / 2.3;
                printProgress = 1;
                layerLineAlpha = Math.max(0, 0.5 - t * 2);
                retractProgress = 1;
                celebrate = true;
                plateGlow = 0.9;

                // Saltito alegre inicial
                if (t < 0.36) {
                    const air = t / 0.36;
                    jumpOffset = Math.sin(air * Math.PI) * 34;
                    const st = Math.sin(air * Math.PI);
                    squashX = 1 - st * 0.07;
                    squashY = 1 + st * 0.08;
                } else if (t > 0.62 && t < 0.72) {
                    blink = 1;
                }
            } else {
                phaseKey = "reset";
                const t = (elapsed - 5.0) / (CYCLE_DURATION - 5.0);
                overallAlpha = 1 - easeInOutCubic(t);
                celebrate = true;
                plateGlow = 0.6;
            }

            const tag = `${charObj.id}-${phaseKey}`;
            if (tag !== lastPhaseTag) {
                lastPhaseTag = tag;
                if (phaseKey === "print") setStatusText(`Imprimiendo ${charObj.label} en 3D...`);
                else if (phaseKey === "retract") setStatusText(`Finalizando detalles de ${charObj.label}`);
                else setStatusText(`${charObj.emoji} ¡${charObj.label} listo para tu colección!`);
            }

            // 1. Cama BREAKLAB 3D
            drawBuildPlate(ctx, cx, plateY, s, elapsed, plateGlow);

            // 2. Aura temática suave del personaje (ki de Goku, electricidad de Pikachu, etc.)
            const auraIntensity = celebrate ? 0.95 : 0.4 * printProgress;
            ctx.save();
            const auraR = (celebrate && charObj.effect === "ki" ? 132 : 112) * s;
            const auraGrad = ctx.createRadialGradient(cx, charBaseY - 78 * s, 10 * s, cx, charBaseY - 78 * s, auraR);
            auraGrad.addColorStop(0, charObj.auraColor);
            auraGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.globalAlpha = auraIntensity * overallAlpha;
            ctx.fillStyle = auraGrad;
            ctx.beginPath();
            ctx.arc(cx, charBaseY - 78 * s, auraR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // 3. Personaje imprimiéndose capa por capa
            drawCharacterWithPrintEffect(ctx, charObj, cx, charBaseY, s, {
                printProgress,
                layerLineAlpha,
                jumpOffset,
                squashX,
                squashY,
                celebrate,
                wave: elapsed * 8,
                blink,
                overallAlpha,
            });

            // 4. Partículas temáticas durante la celebración (anillos de Sonic, monedas de Mario, destellos de Goku/Pikachu)
            if (celebrate && overallAlpha > 0.1) {
                const ct = clamp((elapsed - 2.7) / 2.2, 0, 1);
                for (let i = 0; i < particleSeeds.length; i++) {
                    const p = particleSeeds[i];
                    const pt = clamp((ct - p.delay) * p.speed, 0, 1);
                    if (pt <= 0) continue;
                    const spread = easeOutCubic(Math.min(pt * 2.2, 1));
                    const px = cx + Math.cos(p.angle) * p.dist * spread * s;
                    const py = charBaseY - 84 * s + Math.sin(p.angle) * p.dist * 0.8 * spread * s - pt * 10 * s;
                    const alpha = (pt < 0.15 ? pt / 0.15 : 1 - clamp((pt - 0.65) / 0.35, 0, 1)) * overallAlpha;
                    const color = charObj.particleColors[i % charObj.particleColors.length];

                    if (charObj.effect === "rings" && i % 3 === 0) {
                        drawGoldRing(ctx, px, py, p.size * 1.15 * s, alpha);
                    } else if (charObj.effect === "coins" && i % 3 === 0) {
                        drawMarioCoin(ctx, px, py, p.size * 1.25 * s, alpha);
                    } else {
                        drawStar4(ctx, px, py, p.size * 1.4 * s, p.size * 0.45 * s, elapsed * 2 + p.angle, color, alpha);
                    }
                }
            }

            // 5. Puente extrusor 3D siguiendo la capa activa
            if (retractProgress < 1) {
                const activeY = charBaseY - printProgress * 162 * s;
                const orbitR = (printProgress > 0.85 ? 18 : 38) * s;
                const nozzleX = cx + Math.cos(elapsed * 13.5) * orbitR;
                const nozzleY = activeY + Math.sin(elapsed * 13.5) * (orbitR * 0.25);
                drawExtruderGantry(ctx, nozzleX, nozzleY, s, elapsed, retractProgress, charObj.filaments);
            }

            if (!prefersReduced && isVisible && !document.hidden) {
                animId = requestAnimationFrame(render);
            } else {
                animId = null;
            }
        };

        let isVisible = true;

        const resumeLoop = () => {
            if (!prefersReduced && isVisible && !document.hidden && !animId) {
                animId = requestAnimationFrame(render);
            }
        };

        const io = typeof IntersectionObserver !== 'undefined'
            ? new IntersectionObserver((entries) => {
                isVisible = entries[0]?.isIntersecting ?? true;
                if (isVisible) resumeLoop();
                else if (animId) {
                    cancelAnimationFrame(animId);
                    animId = null;
                }
            }, { threshold: 0.05 })
            : null;
        if (io) io.observe(wrap);

        const onVisibilityChange = () => {
            if (document.hidden && animId) {
                cancelAnimationFrame(animId);
                animId = null;
            } else if (!document.hidden) {
                resumeLoop();
            }
        };
        document.addEventListener('visibilitychange', onVisibilityChange);

        animId = requestAnimationFrame(render);

        return () => {
            ro.disconnect();
            if (io) io.disconnect();
            document.removeEventListener('visibilitychange', onVisibilityChange);
            if (animId) cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <div className={styles.wrapper}>
            <div
                ref={wrapRef}
                className={styles.stage}
                role="img"
                aria-label={`Animación de impresora 3D BreakLab imprimiendo a ${CHARACTERS[activeIndex].label}`}
            >
                <canvas ref={canvasRef} className={styles.canvas} />
            </div>

            <div className={styles.controlsBar}>
                <div className={styles.statusPill} aria-live="polite">
                    <span className={styles.statusDot} aria-hidden="true" />
                    <span>{statusText}</span>
                </div>

                <div className={styles.charSwitcher} role="tablist" aria-label="Elegir personaje para imprimir en 3D">
                    {CHARACTERS.map((ch, idx) => (
                        <button
                            key={ch.id}
                            type="button"
                            role="tab"
                            aria-selected={activeIndex === idx}
                            className={`${styles.charBtn} ${activeIndex === idx ? styles.charBtnActive : ""}`}
                            onClick={() => selectCharacter(idx)}
                        >
                            <span aria-hidden="true">{ch.emoji}</span>
                            <span>{ch.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
