/* ============================================================
   MGFX — lớp hiệu ứng dùng chung cho mọi Mini Game
   Âm thanh tổng hợp (Web Audio) · hạt (canvas) · chữ bay · rung · pháo giấy
   Dùng: MGfx.sfx("ok"), MGfx.burstAt(el), MGfx.floatAt(el, "+10"), MGfx.confetti()
   ============================================================ */
(function () {
    "use strict";

    /* ----------------------------- ÂM THANH ----------------------------- */
    let actx = null;
    function audio() {
        try {
            if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
            if (actx.state === "suspended") actx.resume();
        } catch (e) { actx = null; }
        return actx;
    }
    function beep(freq, start, dur, type, vol) {
        const a = audio();
        if (!a) return;
        const t0 = a.currentTime + (start || 0);
        const o = a.createOscillator();
        const g = a.createGain();
        o.type = type || "sine";
        o.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(vol || 0.1, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + (dur || 0.12));
        o.connect(g);
        g.connect(a.destination);
        o.start(t0);
        o.stop(t0 + (dur || 0.12) + 0.03);
    }
    function sweep(f1, f2, dur, vol) {
        const a = audio();
        if (!a) return;
        const t0 = a.currentTime;
        const o = a.createOscillator(), g = a.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(f1, t0);
        o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
        g.gain.setValueAtTime(vol || 0.08, t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g); g.connect(a.destination);
        o.start(t0); o.stop(t0 + dur + 0.03);
    }
    const SFX = {
        tick: function () { beep(360, 0, 0.045, "square", 0.045); },
        pick: function () { beep(520, 0, 0.06, "triangle", 0.07); },
        place: function () { beep(300, 0, 0.05, "sine", 0.09); beep(620, 0.05, 0.09, "sine", 0.06); },
        ok: function () { beep(700, 0, 0.1, "triangle", 0.11); beep(940, 0.07, 0.14, "triangle", 0.09); },
        bad: function () { beep(200, 0, 0.14, "sawtooth", 0.07); beep(150, 0.1, 0.18, "sawtooth", 0.05); },
        pop: function () { beep(480 + Math.random() * 180, 0, 0.07, "square", 0.05); },
        spin: function () { sweep(240, 720, 0.5, 0.06); },
        win: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { beep(f, i * 0.1, 0.26, "triangle", 0.11); }); },
        lose: function () { [400, 330, 260].forEach(function (f, i) { beep(f, i * 0.13, 0.3, "sawtooth", 0.07); }); }
    };
    function sfx(name) {
        if (SFX[name]) SFX[name]();
    }

    /* ----------------------------- HẠT ----------------------------- */
    let cv = null, ctx = null, parts = [], raf = null;
    const PALETTE = ["#00f0ff", "#ffd60a", "#06d6a0", "#ff4d6d", "#9d4edd", "#ffffff"];
    function ensureCanvas() {
        if (cv) return;
        cv = document.createElement("canvas");
        cv.id = "mgfx-canvas";
        cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99999";
        document.body.appendChild(cv);
        ctx = cv.getContext("2d");
        resize();
        window.addEventListener("resize", resize);
    }
    function resize() {
        if (!cv) return;
        cv.width = window.innerWidth;
        cv.height = window.innerHeight;
    }
    function tick() {
        if (!ctx) return;
        ctx.clearRect(0, 0, cv.width, cv.height);
        for (let i = parts.length - 1; i >= 0; i--) {
            const p = parts[i];
            p.vy += p.g;
            p.vx *= 0.992;
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vr;
            p.life -= p.decay;
            if (p.life <= 0 || p.y > cv.height + 40) { parts.splice(i, 1); continue; }
            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            if (p.star) {
                ctx.fillStyle = p.col;
                ctx.fillRect(-p.size, -p.size * 0.28, p.size * 2, p.size * 0.56);
                ctx.fillRect(-p.size * 0.28, -p.size, p.size * 0.56, p.size * 2);
            } else if (p.ring) {
                ctx.strokeStyle = p.col;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(0, 0, p.size * (2 - p.life), 0, Math.PI * 2);
                ctx.stroke();
            } else {
                ctx.fillStyle = p.col;
                ctx.beginPath();
                ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
        ctx.globalAlpha = 1;
        if (parts.length) raf = requestAnimationFrame(tick);
        else { raf = null; ctx.clearRect(0, 0, cv.width, cv.height); }
    }
    function kick() {
        if (!raf) raf = requestAnimationFrame(tick);
    }
    function burst(x, y, opts) {
        ensureCanvas();
        opts = opts || {};
        const n = opts.n || 16;
        const cols = opts.colors || PALETTE;
        const power = opts.power || 5;
        for (let i = 0; i < n; i++) {
            const ang = Math.random() * Math.PI * 2;
            const sp = power * (0.4 + Math.random() * 0.9);
            parts.push({
                x: x, y: y,
                vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.6,
                g: opts.g === undefined ? 0.18 : opts.g,
                size: 2.5 + Math.random() * (opts.size || 4),
                col: cols[i % cols.length],
                life: 1, decay: 0.014 + Math.random() * 0.012,
                rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.35,
                star: !!opts.stars && i % 3 === 0
            });
        }
        kick();
    }
    function ring(x, y, col) {
        ensureCanvas();
        parts.push({ x: x, y: y, vx: 0, vy: 0, g: 0, size: 22, col: col || "#00f0ff", life: 1, decay: 0.05, rot: 0, vr: 0, ring: true });
        kick();
    }
    function centerOf(el) {
        if (!el || !el.getBoundingClientRect) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    function burstAt(el, opts) {
        const c = centerOf(el);
        burst(c.x, c.y, opts);
    }
    function confetti() {
        ensureCanvas();
        const w = window.innerWidth;
        for (let k = 0; k < 5; k++) {
            burstAt({ getBoundingClientRect: function () { return { left: w * (0.15 + k * 0.18), top: 40, width: 0, height: 0 }; } },
                { n: 22, power: 9, g: 0.12, stars: true, size: 6 });
        }
    }

    /* ----------------------------- CHỮ BAY ----------------------------- */
    function floatAt(el, text, color) {
        const c = centerOf(el);
        const d = document.createElement("div");
        d.className = "mgfx-pop";
        d.textContent = text;
        d.style.left = Math.round(c.x) + "px";
        d.style.top = Math.round(c.y) + "px";
        if (color) d.style.color = color;
        document.body.appendChild(d);
        setTimeout(function () { d.remove(); }, 950);
    }

    /* ----------------------------- RUNG ----------------------------- */
    function shake(el) {
        if (!el) return;
        el.classList.remove("mgfx-shake");
        void el.offsetWidth;
        el.classList.add("mgfx-shake");
        setTimeout(function () { el.classList.remove("mgfx-shake"); }, 420);
    }

    /* --------------------- PHẢN HỒI TỰ ĐỘNG KHI BẤM --------------------- */
    function autoWire() {
        document.addEventListener("pointerdown", function (e) {
            const t = e.target.closest ? e.target.closest("button, .mgx-chip, .mgx-file, .mgx-app, .mgx-tile, .mgx-deskicon, .mgx-bin, .mgx-pcslot, .mgx-folder, .mgx-subitem, .mgx-fitem, .mgx-mail-line, .mgx-chain-card, .mgx-vkey, .drop-zone, .item-chip, .bin, .power-opt, .safety-opt") : null;
            if (!t) return;
            audio();
            sfx("tick");
            t.classList.add("mgfx-press");
            setTimeout(function () { t.classList.remove("mgfx-press"); }, 130);
        }, true);
    }

    window.MGfx = {
        sfx: sfx,
        burst: burst,
        burstAt: burstAt,
        ring: ring,
        confetti: confetti,
        floatAt: floatAt,
        shake: shake,
        centerOf: centerOf
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", autoWire);
    else autoWire();
})();
