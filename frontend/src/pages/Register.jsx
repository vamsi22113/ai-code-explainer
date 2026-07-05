import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { registerAPI } from "../services/api.js";
import { Mail, Lock, User, Terminal, ArrowRight, ShieldAlert } from "lucide-react";

// ─── Professional Isometric SVG Logo Component ───
function Logo({ className = "w-8 h-8" }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer isometric 3D frame - white */}
      <path d="M16 2L29.856 10V22L16 30L2.144 22V10L16 2Z" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Inner divider lines - white */}
      <path d="M16 2V16L29.856 22" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M16 16L2.144 22" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Space Canvas (Twinkling Stars, 3D orbits, meteoroids, shockwaves, stardust) ───
const COLORS = ["#f4f4f5", "#a1a1aa", "#71717a", "#6366f1", "#52525b", "#3f3f46"];

function SpaceCanvas({ mouseRef }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const stars = useRef([]);
  const planets = useRef([]);
  const stardust = useRef([]);
  const shockwaves = useRef([]);
  const meteoroids = useRef([]);
  const rockets = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;

      const isMobile = canvas.width < 640;
      const isTablet = canvas.width >= 640 && canvas.width < 1024;

      const starCount = isMobile 
        ? 45 
        : isTablet 
          ? 90 
          : Math.round(Math.min(180, (canvas.width * canvas.height) / 5000));

      stars.current = Array.from({ length: starCount }, () => {
        const isFlare = Math.random() > 0.94;
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          ox: Math.random() * canvas.width,
          oy: Math.random() * canvas.height,
          vx: 0,
          vy: 0,
          size: isFlare ? Math.random() * 1.5 + 1.8 : Math.random() * 1.2 + 0.4,
          isFlare,
          color: ["#ffffff", "#e0e7ff", "#fef3c7", "#e0f2fe"][Math.floor(Math.random() * 4)],
          baseOpacity: Math.random() * 0.5 + 0.1,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          angle: Math.random() * Math.PI * 2,
        };
      });

      if (isMobile) {
        planets.current = [
          {
            id: "giant",
            xRatio: 0.88,
            yRatio: 0.08,
            radius: 18,
            color: "#4f46e5",
            glow: "rgba(99, 102, 241, 0.06)",
            hasRings: true,
            ringAngle: -0.2,
            moons: [{ radius: 1.5, distance: 30, speed: 0.012, angle: Math.random() * Math.PI * 2 }]
          },
          {
            id: "core",
            xRatio: 0.12,
            yRatio: 0.92,
            radius: 12,
            color: "#f59e0b",
            glow: "rgba(245, 158, 11, 0.08)",
            hasRings: false,
            moons: [{ radius: 1.5, distance: 20, speed: -0.015, angle: Math.random() * Math.PI * 2 }]
          }
        ];
      } else if (isTablet) {
        planets.current = [
          {
            id: "giant",
            xRatio: 0.82,
            yRatio: 0.15,
            radius: 28,
            color: "#4f46e5",
            glow: "rgba(99, 102, 241, 0.08)",
            hasRings: true,
            ringAngle: -0.22,
            moons: [
              { radius: 2, distance: 48, speed: 0.009, angle: Math.random() * Math.PI * 2 }
            ]
          },
          {
            id: "core",
            xRatio: 0.15,
            yRatio: 0.85,
            radius: 18,
            color: "#f59e0b",
            glow: "rgba(245, 158, 11, 0.12)",
            hasRings: false,
            moons: [
              { radius: 2, distance: 30, speed: -0.012, angle: Math.random() * Math.PI * 2 }
            ]
          }
        ];
      } else {
        planets.current = [
          {
            id: "giant",
            xRatio: 0.84,
            yRatio: 0.22,
            radius: 44,
            color: "#4f46e5",
            glow: "rgba(99, 102, 241, 0.12)",
            hasRings: true,
            ringAngle: -0.25,
            moons: [
              { radius: 3, distance: 75, speed: 0.006, angle: Math.random() * Math.PI * 2 },
              { radius: 2, distance: 100, speed: -0.004, angle: Math.random() * Math.PI * 2 }
            ]
          },
          {
            id: "core",
            xRatio: 0.14,
            yRatio: 0.78,
            radius: 28,
            color: "#f59e0b",
            glow: "rgba(245, 158, 11, 0.15)",
            hasRings: false,
            moons: [
              { radius: 2.5, distance: 48, speed: 0.008, angle: Math.random() * Math.PI * 2 }
            ]
          }
        ];
      }
    };

    const handleMove = (e) => {
      if (canvas.width < 640) return;
      const mx = e.clientX;
      const my = e.clientY;

      if (Math.random() > 0.45) {
        stardust.current.push({
          x: mx,
          y: my,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 1.5 + 0.5,
          life: 1.0,
          decay: Math.random() * 0.03 + 0.02,
          color: COLORS[Math.floor(Math.random() * COLORS.length)]
        });
      }
    };

    const handleClick = (e) => {
      const isMobile = canvas.width < 640;
      shockwaves.current.push({
        x: e.clientX,
        y: e.clientY,
        r: 0,
        maxR: isMobile ? 60 : 120,
        opacity: 0.6,
        decay: isMobile ? 0.025 : 0.015
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const isMobile = canvas.width < 640;
      const meteorChance = isMobile ? 0.0018 : 0.004;
      if (Math.random() < meteorChance) {
        const fromTop = Math.random() > 0.5;
        const xStart = fromTop ? Math.random() * canvas.width * 0.8 : 0;
        const yStart = fromTop ? 0 : Math.random() * canvas.height * 0.6;
        const speed = Math.random() * 8 + 12;
        meteoroids.current.push({
          x: xStart,
          y: yStart,
          vx: speed,
          vy: speed * 0.6,
          length: Math.random() * 40 + 25,
          life: 1.0,
          decay: Math.random() * 0.02 + 0.015,
          color: ["#ffffff", "#e0f2fe", "#a5b4fc"][Math.floor(Math.random() * 3)]
        });
      }

      meteoroids.current = meteoroids.current.filter(m => {
        m.x += m.vx;
        m.y += m.vy;
        m.life -= m.decay;

        const tailX = m.x - m.vx * (m.length / 20);
        const tailY = m.y - m.vy * (m.length / 20);

        const g = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        g.addColorStop(0, "rgba(255, 255, 255, 0)");
        g.addColorStop(1, m.color);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.2;
        ctx.globalAlpha = Math.max(0, m.life);
        ctx.stroke();

        const inside = m.x < canvas.width + 100 && m.y < canvas.height + 100;
        return m.life > 0 && inside;
      });

      // ─── Spawn Rocket ───
      const rocketChance = isMobile ? 0.00015 : 0.0003; // Very rare spawn chance (~once per minute)
      if (rockets.current.length === 0 && Math.random() < rocketChance) {
        const rx = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
        rockets.current.push({
          x: rx,
          y: canvas.height + 20,
          vx: (Math.random() - 0.5) * 1.5,
          vy: -(Math.random() * 2 + 4)
        });
      }

      // ─── Render Rockets ───
      rockets.current = rockets.current.filter(r => {
        r.x += r.vx;
        r.y += r.vy;

        // Thrust flame particles
        if (Math.random() > 0.25) {
          stardust.current.push({
            x: r.x,
            y: r.y + 8,
            vx: (Math.random() - 0.5) * 1.2,
            vy: 1.5 + Math.random() * 1.5,
            size: Math.random() * 2.2 + 0.8,
            life: 0.85,
            decay: 0.035,
            color: ["#f97316", "#ef4444", "#eab308"][Math.floor(Math.random() * 3)]
          });
        }

        const angle = Math.atan2(r.vy, r.vx) + Math.PI / 2;

        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.rotate(angle);
        ctx.globalAlpha = 0.85;

        // Fuselage
        ctx.fillStyle = "#e4e4e7";
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.lineTo(4, -4);
        ctx.lineTo(4, 7);
        ctx.lineTo(-4, 7);
        ctx.lineTo(-4, -4);
        ctx.closePath();
        ctx.fill();

        // Tip
        ctx.fillStyle = "#6366f1";
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.lineTo(4, -4);
        ctx.lineTo(-4, -4);
        ctx.closePath();
        ctx.fill();

        // Fins
        ctx.fillStyle = "#4f46e5";
        ctx.beginPath();
        ctx.moveTo(-4, 3);
        ctx.lineTo(-7, 7);
        ctx.lineTo(-4, 7);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(4, 3);
        ctx.lineTo(7, 7);
        ctx.lineTo(4, 7);
        ctx.closePath();
        ctx.fill();

        // circular pilot window
        ctx.fillStyle = "#06b6d4";
        ctx.beginPath();
        ctx.arc(0, -1, 1.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        return r.y > -30 && r.x > -30 && r.x < canvas.width + 30;
      });

      shockwaves.current = shockwaves.current.filter(sw => {
        sw.r += (sw.maxR - sw.r) * 0.08;
        sw.opacity -= sw.decay;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(99, 102, 241, ${sw.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        return sw.opacity > 0;
      });

      stardust.current = stardust.current.filter(sd => {
        sd.x += sd.vx;
        sd.y += sd.vy;
        sd.life -= sd.decay;
        ctx.beginPath();
        ctx.arc(sd.x, sd.y, sd.size, 0, Math.PI * 2);
        ctx.fillStyle = sd.color;
        ctx.globalAlpha = Math.max(0, sd.life);
        ctx.fill();
        return sd.life > 0;
      });

      stars.current.forEach(s => {
        s.angle += s.twinkleSpeed;
        let opacity = s.baseOpacity + Math.sin(s.angle) * 0.15;

        shockwaves.current.forEach(sw => {
          const dx = s.x - sw.x;
          const dy = s.y - sw.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < sw.r && dist > sw.r - 20) {
            const push = (1 - dist / sw.r) * 6;
            s.vx += (dx / dist) * push;
            s.vy += (dy / dist) * push;
          }
        });

        const dx = mx - s.x;
        const dy = my - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const maxDist = 160;

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist * 0.08;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
        }

        s.vx += (s.ox - s.x) * 0.025;
        s.vy += (s.oy - s.y) * 0.025;
        s.vx *= 0.8;
        s.vy *= 0.8;
        s.x += s.vx;
        s.y += s.vy;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0.04, Math.min(0.85, opacity));
        ctx.fill();

        if (s.isFlare && s.size > 1.2) {
          ctx.beginPath();
          ctx.moveTo(s.x - s.size * 2.5, s.y);
          ctx.lineTo(s.x + s.size * 2.5, s.y);
          ctx.moveTo(s.x, s.y - s.size * 2.5);
          ctx.lineTo(s.x, s.y + s.size * 2.5);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.55;
          ctx.globalAlpha = opacity * 0.45;
          ctx.stroke();
        }
      });

      planets.current.forEach(p => {
        const px = canvas.width * p.xRatio;
        const py = canvas.height * p.yRatio;

        const dx = mx - px;
        const dy = my - py;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const maxOffset = p.radius * 0.45;
        const ox = (dx / dist) * Math.min(maxOffset, dist * 0.05);
        const oy = (dy / dist) * Math.min(maxOffset, dist * 0.05);

        p.moons.forEach(m => {
          m.angle += m.speed;
          const normalizedAngle = ((m.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          const isBehind = normalizedAngle >= Math.PI && normalizedAngle < Math.PI * 2;

          if (isBehind) {
            const mx_pos = px + Math.cos(m.angle) * m.distance;
            const my_pos = py + Math.sin(m.angle) * m.distance * 0.35;
            ctx.beginPath();
            ctx.arc(mx_pos, my_pos, m.radius, 0, Math.PI * 2);
            ctx.fillStyle = "#8a8a93";
            ctx.globalAlpha = 0.45;
            ctx.fill();
          }
        });

        ctx.beginPath();
        ctx.arc(px, py, p.radius + 15, 0, Math.PI * 2);
        const glowGrad = ctx.createRadialGradient(px, py, p.radius, px, py, p.radius + 15);
        glowGrad.addColorStop(0, p.glow);
        glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glowGrad;
        ctx.globalAlpha = 1;
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.95;
        ctx.fill();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = p.radius * 0.12;
        for (let i = -3; i <= 3; i++) {
          ctx.beginPath();
          ctx.arc(px, py + i * (p.radius * 0.3), p.radius * 0.95, Math.PI * 0.15, Math.PI * 0.85);
          ctx.stroke();
        }
        ctx.restore();

        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        const shadeGrad = ctx.createRadialGradient(
          px + ox, py + oy, p.radius * 0.2,
          px, py, p.radius
        );
        shadeGrad.addColorStop(0, "rgba(255, 255, 255, 0.12)");
        shadeGrad.addColorStop(0.55, "rgba(0, 0, 0, 0.45)");
        shadeGrad.addColorStop(1, "rgba(0, 0, 0, 0.96)");
        ctx.fillStyle = shadeGrad;
        ctx.fill();

        if (p.hasRings) {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(p.ringAngle);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.radius * 2, p.radius * 0.38, 0, 0, Math.PI * 2);
          const ringGrad = ctx.createLinearGradient(-p.radius * 1.8, 0, p.radius * 1.8, 0);
          ringGrad.addColorStop(0, "rgba(99, 102, 241, 0)");
          ringGrad.addColorStop(0.3, "rgba(113, 113, 122, 0.18)");
          ringGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.28)");
          ringGrad.addColorStop(0.7, "rgba(113, 113, 122, 0.18)");
          ringGrad.addColorStop(1, "rgba(99, 102, 241, 0)");
          ctx.strokeStyle = ringGrad;
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.restore();
        }

        p.moons.forEach(m => {
          const normalizedAngle = ((m.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          const isFront = normalizedAngle >= 0 && normalizedAngle < Math.PI;

          if (isFront) {
            const mx_pos = px + Math.cos(m.angle) * m.distance;
            const my_pos = py + Math.sin(m.angle) * m.distance * 0.35;
            ctx.beginPath();
            ctx.arc(mx_pos, my_pos, m.radius, 0, Math.PI * 2);
            ctx.fillStyle = "#d4d4d8";
            ctx.globalAlpha = 0.85;
            ctx.fill();
          }
        });
      });

      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("click", handleClick);
    };
  }, [mouseRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }} />;
}

// ─── Input Field Component ───────────────────────────────────────────────────
function FormField({ type, label, placeholder, icon: Icon, value, onChange, name, disabled, hint }) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="mb-4 text-left">
      <label className="block text-[10px] tracking-wider uppercase text-zinc-500 mb-1.5 font-semibold">
        {label}
      </label>
      <div
        className="relative rounded-lg transition-all duration-150 bg-zinc-900/50"
        style={{
          boxShadow: focused
            ? "0 0 0 1px #6366f1, 0 0 12px rgba(99,102,241,0.15)"
            : "0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none">
          <Icon size={14} />
        </span>
        <input
          type={type}
          name={name}
          disabled={disabled}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent rounded-lg pl-9 pr-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-750 outline-none border-0"
        />
      </div>
      {hint && <p className="text-[9px] text-zinc-650 mt-1 pl-1">{hint}</p>}
    </div>
  );
}

// ─── Main Register Page ──────────────────────────────────────────────────────
export default function Register() {
  const navigate = useNavigate();
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  useEffect(() => {
    const handleMove = e => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      await registerAPI({ name, email, password, confirmpassword: confirmPassword });
      alert("Registration completed. Please sign in.");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .form-enter { animation: fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      <div className="relative h-screen w-screen overflow-hidden bg-[#09090b] flex items-center justify-center px-4">
        
        {/* Subtle background glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "50%", left: "50%", transform: "translate(-50%, -50%)",
            width: "60vw", height: "60vw", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.03) 0%, transparent 60%)",
            zIndex: 0
          }}
        />

        {/* Space Canvas Particles */}
        <div className="absolute inset-0 animate-fade" style={{ zIndex: 1 }}>
          <SpaceCanvas mouseRef={mouseRef} />
        </div>

        {/* Content Box */}
        <div className="relative w-full max-w-[420px] z-10 form-enter text-center">
          
          {/* Logo Header */}
          <div className="flex flex-col items-center mb-5">
            <Logo className="w-8 h-8 mb-2.5" />
            <h1 className="text-xl font-extrabold tracking-tight text-zinc-100">
              Create workspace account
            </h1>
            <p className="text-xs text-zinc-500 mt-1 max-w-[280px]">
              Set up credentials to access the sandbox project manager.
            </p>
          </div>

          {/* Form Card */}
          <div
            className="rounded-xl p-6 bg-zinc-900/60 backdrop-blur-md border border-zinc-800/80 shadow-2xl text-left"
          >
            {error && (
              <div className="error-msg flex items-start gap-2.5 p-3 mb-4 rounded-lg border border-red-900/20 bg-red-950/20 text-red-400 text-xs">
                <ShieldAlert size={14} className="mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <FormField
                type="text"
                name="name"
                label="Full Name"
                placeholder="John Doe"
                icon={User}
                value={name}
                onChange={e => setName(e.target.value)}
                disabled={loading}
              />

              <FormField
                type="email"
                name="email"
                label="Email Address"
                placeholder="name@domain.com"
                icon={Mail}
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={loading}
              />

              <FormField
                type="password"
                name="password"
                label="Password"
                placeholder="••••••••"
                icon={Lock}
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={loading}
                hint="Must be at least 6 characters."
              />

              <FormField
                type="password"
                name="confirmPassword"
                label="Confirm Password"
                placeholder="••••••••"
                icon={Lock}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                disabled={loading}
              />

              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setBtnHover(true)}
                onMouseLeave={() => setBtnHover(false)}
                className="w-full py-3 mt-2 rounded-lg font-semibold text-xs text-white bg-zinc-100 hover:bg-white text-zinc-950 transition-all duration-150 flex items-center justify-center gap-1.5 shadow"
                style={{
                  transform: btnHover && !loading ? "translateY(-1px)" : "translateY(0)",
                }}
              >
                {loading ? (
                  <>
                    <svg className="w-3.5 h-3.5 animate-spin text-zinc-950" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Creating account...
                  </>
                ) : (
                  <>
                    <span>Create workspace</span>
                    <ArrowRight size={14} className="transition-transform duration-150" style={{ transform: btnHover ? "translateX(2px)" : "translateX(0)" }} />
                  </>
                )}
              </button>
            </form>
          </div>

          <p className="text-xs text-zinc-500 mt-6">
            Already have an account?{" "}
            <Link to="/" className="text-zinc-300 hover:text-white font-medium transition-colors underline-offset-2 underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}