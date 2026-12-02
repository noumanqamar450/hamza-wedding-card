import { useEffect, useRef, useState } from "react";
import { CalendarPlus, MapPin, RotateCcw, Volume2, VolumeX } from "lucide-react";

const MAPS =
  "https://www.google.com/maps/search/?api=1&query=295-B%20Block%20Multan%20Road%20Sabzazar%20Shadiwal%20Lahore";

const CALENDAR =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Walima%20of%20Muhammad%20Meer%20Hamza%20%26%20Mrs.%20Hamza&dates=20270117T073000Z/20270117T113000Z&location=295-B%20Block%2C%20Multan%20Road%2C%20Sabzazar%20Shadiwal%2C%20Lahore&details=We%20request%20the%20honour%20of%20your%20presence%20at%20the%20Walima.";

type Petal = {
  x: number;
  y: number;
  size: number;
  speed: number;
  spin: number;
  angle: number;
  sway: number;
  leaf: boolean;
  shade: number;
};

const ROSE = ["#c45c74", "#e7a3b4", "#f4c7d2"];
const LEAVES = ["#6d8f5c", "#4f7348", "#8eaa78"];
const FOLDS = 12;
const WALIMA_AT = Date.UTC(2027, 0, 17, 7, 30, 0);

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = Math.max(0, WALIMA_AT - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

function Countdown() {
  const left = useCountdown();
  const parts = [
    ["Days", left.days],
    ["Hours", left.hours],
    ["Min", left.minutes],
    ["Sec", left.seconds],
  ] as const;

  return (
    <div className="mt-5 grid w-full grid-cols-4 gap-2" aria-live="polite" aria-label="Time until the Walima">
      {parts.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-gold/40 bg-white px-1 py-2">
          <p className="text-2xl leading-none font-semibold text-ink">{String(value).padStart(2, "0")}</p>
          <p className="mt-1 text-xs tracking-wide text-ink-soft uppercase">{label}</p>
        </div>
      ))}
    </div>
  );
}

function Petals({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let petals: Petal[] = [];
    let frame = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, width < 800 ? 1 : 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      const count = Math.min(28, Math.max(12, Math.floor(width / 36)));
      petals = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 10 + Math.random() * 12,
        speed: 0.7 + Math.random() * 1.3,
        spin: (Math.random() - 0.5) * 0.03,
        angle: Math.random() * Math.PI * 2,
        sway: Math.random() * Math.PI * 2,
        leaf: Math.random() < 0.28,
        shade: Math.floor(Math.random() * 3),
      }));
    };

    resize();
    seed();

    const drawRose = (p: Petal) => {
      const s = p.size;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = 0.92;
      if (p.leaf) {
        ctx.fillStyle = LEAVES[p.shade] ?? LEAVES[0];
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.85, -s * 0.15, s * 0.4, s * 0.75, 0, s * 0.95);
        ctx.bezierCurveTo(-s * 0.4, s * 0.75, -s * 0.85, -s * 0.15, 0, -s);
        ctx.fill();
        ctx.strokeStyle = "rgba(40, 72, 36, 0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.75);
        ctx.lineTo(0, s * 0.7);
        ctx.moveTo(0, -s * 0.15);
        ctx.lineTo(s * 0.28, s * 0.05);
        ctx.moveTo(0, s * 0.2);
        ctx.lineTo(-s * 0.26, s * 0.38);
        ctx.stroke();
      } else {
        const tone = ROSE[p.shade] ?? ROSE[0];
        const fill = ctx.createLinearGradient(0, -s, 0, s);
        fill.addColorStop(0, "#fff6f8");
        fill.addColorStop(0.42, tone);
        fill.addColorStop(1, "#9d445c");
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 1.05, -s * 0.2, s * 0.72, s * 0.78, 0, s);
        ctx.bezierCurveTo(-s * 0.72, s * 0.78, -s * 1.05, -s * 0.2, 0, -s);
        ctx.fill();
        ctx.strokeStyle = "rgba(150, 60, 80, 0.35)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.65);
        ctx.quadraticCurveTo(s * 0.08, 0, 0, s * 0.72);
        ctx.stroke();
      }
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        p.sway += 0.02;
        p.y += p.speed;
        p.x += Math.sin(p.sway) * 0.6;
        p.angle += p.spin;
        if (p.y > height + 30) {
          p.y = -30;
          p.x = Math.random() * width;
        }
        drawRose(p);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}

function Curtain({ side, open }: { side: "left" | "right"; open: boolean }) {
  return (
    <div className={`curtain curtain-${side} ${open ? "is-open" : ""}`} aria-hidden="true">
      {Array.from({ length: FOLDS }, (_, index) => (
        <span key={index} className="fold" />
      ))}
    </div>
  );
}

export function Invitation() {
  const [open, setOpen] = useState(false);
  const [cover, setCover] = useState(true);
  const [copied, setCopied] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;
    if (open && !muted) return;
    audio.pause();
    if (!open) audio.currentTime = 0;
  }, [open, muted]);

  const beginOpen = () => setOpen(true);

  const openInvitation = () => {
    setOpen(true);
    setCover(false);
    const audio = audioRef.current;
    if (!audio || muted) return;
    audio.volume = 0.55;
    const start = () => {
      void audio.play().catch(() => {});
    };
    start();
    if (audio.readyState < 2) {
      audio.addEventListener("canplay", start, { once: true });
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    setMuted((value) => {
      const next = !value;
      if (audio) {
        if (next) audio.pause();
        else void audio.play().catch(() => {});
      }
      return next;
    });
  };

  const replay = () => {
    setOpen(false);
    setCover(true);
    setCopied(false);
  };

  const copyAddress = async () => {
    const text = "295-B Block, Multan Road, Sabzazar, Shadiwal, Lahore";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className={`stage relative min-h-screen ${open ? "is-open" : "h-dvh overflow-hidden"}`}>
      <audio ref={audioRef} src="/music/walima.mp3" loop preload="auto" />
      <Petals active={open} />

      <div className="rod" aria-hidden="true" />
      <Curtain side="left" open={open} />
      <Curtain side="right" open={open} />

      {open && (
        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? "Play music" : "Mute music"}
          className="fixed right-4 bottom-4 z-50 flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-gold/50 bg-white text-ink shadow-md"
        >
          {muted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
        </button>
      )}
      {cover && (
        <section className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center text-ink">
          <div className="w-full max-w-sm rounded-lg border border-gold/40 bg-white/85 px-8 py-10 shadow-lg">
            <p className="text-sm tracking-widest text-ink-soft uppercase">Walima</p>
            <h1 className="script mt-3 text-7xl text-ink sm:text-8xl">Hamza</h1>
            <p className="script mt-1 text-4xl text-bloom">& Mrs. Hamza</p>
            <p className="mt-6 text-lg text-ink-soft">Sunday, 17 January 2027 · Lahore</p>
            <Countdown />
            <button
              type="button"
              onPointerDown={beginOpen}
              onPointerUp={openInvitation}
              onClick={openInvitation}
              className="mt-6 min-h-12 rounded-lg bg-gold px-8 text-lg font-medium tracking-wide text-ink shadow-md"
            >
              Open the curtains
            </button>
            <p className="mt-4 text-base text-ink-soft">Music begins as the curtains open</p>
          </div>
        </section>
      )}

      <section
        className="relative z-10 mx-auto w-full max-w-lg px-4 pt-10 pb-20"
        inert={!open ? true : undefined}
        aria-hidden={!open}
      >
          <article className="card-sheet px-8 py-16 sm:px-12">
            <div className="card-frame" />
            <img className="corner corner-tl" src="/florals/tl.jpg" alt="" />
            <img className="corner corner-tr" src="/florals/tr.jpg" alt="" />
            <img className="corner corner-bl" src="/florals/bl.jpg" alt="" />
            <img className="corner corner-br" src="/florals/br.jpg" alt="" />

            <div className="relative z-10 flex flex-col items-center text-center text-ink">
              <p className="arabic reveal delay-1 text-4xl text-ink sm:text-5xl">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p className="reveal delay-2 mt-3 max-w-xs text-lg leading-snug text-ink-soft italic">
                In the Name of Allah, the Most Beneficent, the Most Merciful.
              </p>
              <h2 className="script reveal delay-3 mt-8 text-6xl text-petal sm:text-7xl">Save The Date</h2>
              <p className="reveal delay-4 mt-3 text-xl text-ink-soft">
                we request the honour of your presence at the
              </p>
              <p className="reveal delay-5 mt-4 text-xl tracking-widest text-ink uppercase">Walima of</p>
              <p className="script reveal delay-6 mt-4 text-6xl text-ink sm:text-7xl">Muhammad Meer</p>
              <p className="script reveal delay-7 text-6xl text-ink sm:text-7xl">Hamza</p>
              <p className="script reveal delay-8 my-1 text-5xl text-ink">&</p>
              <p className="script reveal delay-9 text-6xl text-ink sm:text-7xl">Mrs. Hamza</p>

              <div className="reveal delay-10 mt-10 w-full">
                <p className="text-2xl tracking-widest text-ink-soft">January</p>
                <div className="mt-3 grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2">
                  <span className="rounded-lg border border-gold/40 bg-white py-2 text-lg">Sunday</span>
                  <span className="text-5xl leading-none font-semibold sm:text-6xl">17</span>
                  <span className="rounded-lg border border-gold/40 bg-white py-2 text-lg">12:30 PM</span>
                </div>
                <p className="mt-2 text-2xl tracking-widest">2027</p>
                <Countdown />
              </div>

              <address className="reveal delay-11 mt-8 text-xl leading-relaxed text-ink not-italic">
                295-B Block, Multan Road, Sabzazar
                <br />
                Shadiwal, Lahore
              </address>

              <div className="reveal delay-11 mt-10 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={CALENDAR}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-ink px-5 text-lg text-white"
                >
                  <CalendarPlus size={18} aria-hidden="true" />
                  Add to calendar
                </a>
                <a
                  href={MAPS}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-gold/50 bg-white px-5 text-lg text-ink"
                >
                  <MapPin size={18} aria-hidden="true" />
                  Directions
                </a>
              </div>

              <button
                type="button"
                onClick={copyAddress}
                className="reveal delay-11 mt-3 text-base text-ink-soft underline-offset-4 hover:underline"
              >
                {copied ? "Address copied" : "Copy the address"}
              </button>

              <button
                type="button"
                onClick={replay}
                className="mt-8 inline-flex min-h-11 items-center gap-2 text-base tracking-wide text-ink-soft"
              >
                <RotateCcw size={16} aria-hidden="true" />
                Close the curtains
              </button>
            </div>
          </article>
        </section>
    </main>
  );
}
