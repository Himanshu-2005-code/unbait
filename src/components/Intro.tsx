import { tr, type Lang } from "../i18n";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { Stamp } from "./Stamp";

/*
  Opening, about 3.3 s, in two acts.
  1. The bait: a scam text dangles on a fishing hook, gets stamped SCAM and
     the line snaps, so the bait drops away. Other bait texts break apart.
  2. The signal: a scan line sweeps the screen, the noise gathers into one
     clean signal line, the Unbait tile lights up, the name rises letter by
     letter, and the screen opens like curtains.
  Canvas draws the dots, beam and wave; CSS does the rest. Any key, a tap
  or "Skip" ends it.
*/
const BAIT = [
  { en: "Your parcel is on hold", x: 9, y: 22 },
  { en: "KYC expires today!", x: 66, y: 17 },
  { en: "You won ₹50,000", x: 74, y: 68 },
  { en: "Pay the $1.99 fee now", x: 7, y: 72 },
  { en: "Verify your account", x: 40, y: 82 },
];
const COLORS = ["#8d75e6", "#60c7d7", "#efa3c2", "#91d9bc", "#8aaefa"];
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);

function lowEnd() {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return innerWidth < 600 || (n.hardwareConcurrency ?? 8) <= 4 || (n.deviceMemory ?? 8) <= 4 || !!n.connection?.saveData;
}

function useCanvas(ref: React.RefObject<HTMLCanvasElement | null>, on: boolean) {
  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!on || !canvas || !g) return;
    let seed = 1457;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const dots = Array.from({ length: lowEnd() ? 40 : 90 }, (_, i) => ({ x: 0.04 + rnd() * 0.92, y: 0.07 + rnd() * 0.86, r: 1.2 + rnd() * 2.2, c: COLORS[i % COLORS.length], d: rnd() * 6.28 }));
    let w = 0,
      h = 0,
      raf = 0;
    const t0 = performance.now();
    const size = () => {
      const k = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth;
      h = innerHeight;
      canvas.width = Math.round(w * k);
      canvas.height = Math.round(h * k);
      g.setTransform(k, 0, 0, k, 0, 0);
    };
    const draw = (now: number) => {
      const t0s = (now - t0) / 1000;
      // Act two starts once the line has snapped.
      const t = t0s - 0.55;
      g.clearRect(0, 0, w, h);
      const gather = ease((t - 0.62) / 0.82);
      const vanish = 1 - ease((t - 1.8) / 0.43);
      const mid = h * 0.5;
      dots.forEach((p, i) => {
        const tx = w * (0.13 + (i / Math.max(1, dots.length - 1)) * 0.74);
        const sx = p.x * w + Math.sin(t * 2 + p.d) * 7;
        const sy = p.y * h + Math.cos(t * 1.7 + p.d) * 7;
        g.globalAlpha = clamp((0.55 + Math.sin(t0s * 5 + p.d) * 0.2) * vanish * clamp(t0s / 0.4));
        g.fillStyle = p.c;
        g.beginPath();
        g.arc(sx + (tx - sx) * gather, sy + (mid - sy) * gather, p.r * (1 - gather * 0.45), 0, 6.283);
        g.fill();
      });
      g.globalAlpha = 1;
      if (t >= 0.58 && t < 1.55) {
        const x = -w * 0.15 + ease((t - 0.58) / 0.92) * w * 1.3;
        const trail = g.createLinearGradient(x - 110, 0, x + 22, 0);
        trail.addColorStop(0, "#8d75e600");
        trail.addColorStop(0.72, "#9a84ff45");
        trail.addColorStop(1, "#e5ddffcc");
        g.fillStyle = trail;
        g.fillRect(x - 110, 0, 132, h);
        g.fillStyle = "#f5f0ff";
        g.fillRect(x, 0, 2, h);
      }
      if (t > 0.86 && t < 2.22) {
        const appear = ease((t - 0.86) / 0.54);
        const contract = ease((t - 1.72) / 0.45);
        const half = w * 0.37 * (1 - contract);
        const a = w / 2 - half,
          b = w / 2 + half;
        const grad = g.createLinearGradient(a, 0, Math.max(a + 1, b), 0);
        grad.addColorStop(0, "#554bd8");
        grad.addColorStop(0.53, "#9d61eb");
        grad.addColorStop(1, "#43c4d6");
        for (const [lw, al] of [
          [18, 0.08],
          [9, 0.16],
          [3.2, 1],
        ] as const) {
          g.globalAlpha = appear * al * (1 - contract * 0.65);
          g.strokeStyle = grad;
          g.lineWidth = lw;
          g.lineCap = "round";
          g.beginPath();
          const len = (b - a) * appear;
          for (let s = 0; s <= 48; s++) {
            const x = a + (len * s) / 48;
            const y = mid + Math.sin(s * 0.54) * (12 + Math.sin(s * 0.18) * 5) * (1 - contract);
            if (s) g.lineTo(x, y);
            else g.moveTo(x, y);
          }
          g.stroke();
        }
        g.globalAlpha = 1;
        if (t > 1.5 && t < 2.08) {
          const px = a + ((t - 1.5) / 0.58) * Math.max(1, b - a);
          const pulse = g.createRadialGradient(px, mid, 0, px, mid, 34);
          pulse.addColorStop(0, "#ffffffd9");
          pulse.addColorStop(0.25, "#b8a7ff99");
          pulse.addColorStop(1, "#b8a7ff00");
          g.fillStyle = pulse;
          g.beginPath();
          g.arc(px, mid, 34, 0, 6.283);
          g.fill();
        }
      }
      if (t < 2.7) raf = requestAnimationFrame(draw);
    };
    size();
    addEventListener("resize", size);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
    };
  }, [ref, on]);
}

export function Intro({ onDone, lang }: { onDone: () => void; lang: Lang }) {
  const [leaving, setLeaving] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);
  useCanvas(canvas, !leaving);
  const finish = useRef<(quick?: boolean) => void>(() => {});
  useEffect(() => {
    let ended = false;
    const timers: number[] = [];
    finish.current = (quick = false) => {
      if (ended) return;
      ended = true;
      setLeaving(true);
      timers.push(window.setTimeout(() => done.current(), quick ? 200 : 760));
    };
    timers.push(window.setTimeout(() => finish.current(), 3300));
    const key = () => finish.current(true);
    addEventListener("keydown", key);
    try {
      sessionStorage.setItem("unbait.intro", "1");
    } catch {
      /* ignore */
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      timers.forEach(clearTimeout);
      removeEventListener("keydown", key);
      document.body.style.overflow = prev;
    };
  }, []);
  const word = "Unbait";
  const bait = lowEnd() ? BAIT.slice(0, 3) : BAIT;
  return (
    <div className={`aintro ${leaving ? "leaving" : ""}`} onClick={() => finish.current(true)} role="presentation" data-testid="intro">
      <div className="aintro-curtain left" />
      <div className="aintro-curtain right" />
      <canvas ref={canvas} className="aintro-canvas" aria-hidden="true" />
      <div className="aintro-rig" aria-hidden="true">
        <span className="aintro-line" />
        <span className="aintro-line-cut" />
        <div className="aintro-catch">
          <svg className="aintro-hook" width="62" height="86" viewBox="0 0 70 96">
            <circle cx="22" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="5" />
            <path d="M22 14v50a16 16 0 0 0 32 0V50" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M54 50l-8 8" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
          </svg>
          <div className="aintro-msg">
            <span>{lang === "hi" ? "आपका पार्सल रुका है। $1.99 फ़ीस भरें: usps-redeliver.top" : "Your parcel is on hold. Pay the $1.99 fee: usps-redeliver.top"}</span>
            <div className="aintro-stamp">
              <Stamp verdict="scam" lang={lang} animate={false} />
            </div>
          </div>
        </div>
      </div>
      <div className="aintro-bait" aria-hidden="true">
        {bait.map((b, i) => (
          <span key={b.en} style={{ left: `${b.x}%`, top: `${b.y}%`, ["--i" as string]: i }}>
            {b.en}
            <i />
            <i />
            <i />
          </span>
        ))}
      </div>
      <div className="aintro-center" aria-hidden="true">
        <div className="aintro-badge">
          <Logo size={84} />
          <span className="aintro-progress" />
        </div>
        <p className="aintro-word">
          {[...word].map((c, i) => (
            <span key={i} className="aintro-mask">
              <span style={{ ["--i" as string]: i }}>{c}</span>
            </span>
          ))}
        </p>
        <p className="aintro-tag">
          {tr(lang, "Check it before you bite.", "फँसने से पहले जाँचें।")}
          <span className="aintro-shimmer" />
        </p>
      </div>
      <button
        className="aintro-skip"
        onClick={(e) => {
          e.stopPropagation();
          finish.current(true);
        }}
      >
        {tr(lang, "Skip", "छोड़ें")} <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
