import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getProjectsAPI,
  createProjectAPI,
  explainCodeAPI,
  getProjectSnippetsAPI,
  deleteProjectAPI,
  deleteSnippetAPI,
} from "../services/api.js";
import logo from "../assets/logo.png";
import {
  Terminal, Search, Copy, Check, Plus, LogOut,
  Play, Sparkles, Cpu, AlertTriangle, Layers,
  Clock, Download, ChevronRight, RefreshCw, Trash2, Folder, Menu
} from "lucide-react";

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

// ─── High-Fidelity Responsive Space Canvas (twinkle, 3D orbits, shockwaves, stardust, meteoroids) ───
const COLORS = ["#f4f4f5", "#a1a1aa", "#71717a", "#6366f1", "#52525b", "#3f3f46"];

function SpaceCanvas({ mouseRef }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const stars = useRef([]);
  const planets = useRef([]);
  const stardust = useRef([]);
  const shockwaves = useRef([]);
  const meteoroids = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;

      const isMobile = canvas.width < 640;
      const isTablet = canvas.width >= 640 && canvas.width < 1024;

      const starCount = isMobile 
        ? 35 
        : isTablet 
          ? 70 
          : Math.round(Math.min(130, (canvas.width * canvas.height) / 7500));

      stars.current = Array.from({ length: starCount }, () => {
        const isFlare = Math.random() > 0.95;
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          ox: Math.random() * canvas.width,
          oy: Math.random() * canvas.height,
          vx: 0,
          vy: 0,
          size: isFlare ? Math.random() * 1.2 + 1.4 : Math.random() * 1.0 + 0.3,
          isFlare,
          color: ["#ffffff", "#e0e7ff", "#fef3c7", "#e0f2fe"][Math.floor(Math.random() * 4)],
          baseOpacity: Math.random() * 0.35 + 0.05,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          angle: Math.random() * Math.PI * 2,
        };
      });

      if (isMobile) {
        planets.current = [
          {
            id: "giant",
            xRatio: 0.9,
            yRatio: 0.06,
            radius: 14,
            color: "#4f46e5",
            glow: "rgba(99, 102, 241, 0.03)",
            hasRings: true,
            ringAngle: -0.2,
            moons: [{ radius: 1.0, distance: 22, speed: 0.012, angle: Math.random() * Math.PI * 2 }]
          },
          {
            id: "core",
            xRatio: 0.1,
            yRatio: 0.94,
            radius: 10,
            color: "#f59e0b",
            glow: "rgba(245, 158, 11, 0.04)",
            hasRings: false,
            moons: [{ radius: 1.0, distance: 18, speed: -0.015, angle: Math.random() * Math.PI * 2 }]
          }
        ];
      } else if (isTablet) {
        planets.current = [
          {
            id: "giant",
            xRatio: 0.85,
            yRatio: 0.12,
            radius: 22,
            color: "#4f46e5",
            glow: "rgba(99, 102, 241, 0.05)",
            hasRings: true,
            ringAngle: -0.22,
            moons: [
              { radius: 1.5, distance: 38, speed: 0.009, angle: Math.random() * Math.PI * 2 }
            ]
          },
          {
            id: "core",
            xRatio: 0.12,
            yRatio: 0.88,
            radius: 15,
            color: "#f59e0b",
            glow: "rgba(245, 158, 11, 0.06)",
            hasRings: false,
            moons: [
              { radius: 1.5, distance: 26, speed: -0.012, angle: Math.random() * Math.PI * 2 }
            ]
          }
        ];
      } else {
        planets.current = [
          {
            id: "giant",
            xRatio: 0.88,
            yRatio: 0.18,
            radius: 32,
            color: "#4f46e5",
            glow: "rgba(99, 102, 241, 0.08)",
            hasRings: true,
            ringAngle: -0.25,
            moons: [
              { radius: 2, distance: 58, speed: 0.006, angle: Math.random() * Math.PI * 2 },
              { radius: 1.5, distance: 75, speed: -0.004, angle: Math.random() * Math.PI * 2 }
            ]
          },
          {
            id: "core",
            xRatio: 0.08,
            yRatio: 0.82,
            radius: 22,
            color: "#f59e0b",
            glow: "rgba(245, 158, 11, 0.08)",
            hasRings: false,
            moons: [
              { radius: 2, distance: 38, speed: 0.008, angle: Math.random() * Math.PI * 2 }
            ]
          }
        ];
      }
    };

    const handleMove = (e) => {
      if (canvas.width < 640) return;
      const mx = e.clientX;
      const my = e.clientY;

      if (Math.random() > 0.55) {
        stardust.current.push({
          x: mx,
          y: my,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.3) * 0.3,
          size: Math.random() * 1.2 + 0.4,
          life: 0.8,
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
        maxR: isMobile ? 50 : 100,
        opacity: 0.4,
        decay: isMobile ? 0.025 : 0.015
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // ─── Spawn Meteoroids ───
      const isMobile = canvas.width < 640;
      const meteorChance = isMobile ? 0.0015 : 0.003;
      if (Math.random() < meteorChance) {
        const fromTop = Math.random() > 0.5;
        const xStart = fromTop ? Math.random() * canvas.width * 0.8 : 0;
        const yStart = fromTop ? 0 : Math.random() * canvas.height * 0.6;
        const speed = Math.random() * 6 + 10;
        meteoroids.current.push({
          x: xStart,
          y: yStart,
          vx: speed,
          vy: speed * 0.6,
          length: Math.random() * 30 + 20,
          life: 0.85,
          decay: Math.random() * 0.025 + 0.015,
          color: ["#ffffff", "#e0f2fe", "#a5b4fc"][Math.floor(Math.random() * 3)]
        });
      }

      // ─── Render Meteoroids ───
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
        ctx.lineWidth = 1.0;
        ctx.globalAlpha = Math.max(0, m.life * 0.6); // Slightly dimmer for dashboard text
        ctx.stroke();

        const inside = m.x < canvas.width + 100 && m.y < canvas.height + 100;
        return m.life > 0 && inside;
      });

      shockwaves.current = shockwaves.current.filter(sw => {
        sw.r += (sw.maxR - sw.r) * 0.08;
        sw.opacity -= sw.decay;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(99, 102, 241, ${sw.opacity})`;
        ctx.lineWidth = 1.2;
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
        ctx.globalAlpha = Math.max(0, sd.life * 0.4);
        ctx.fill();
        return sd.life > 0;
      });

      stars.current.forEach(s => {
        s.angle += s.twinkleSpeed;
        let opacity = s.baseOpacity + Math.sin(s.angle) * 0.12;

        shockwaves.current.forEach(sw => {
          const dx = s.x - sw.x;
          const dy = s.y - sw.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < sw.r && dist > sw.r - 20) {
            const push = (1 - dist / sw.r) * 4;
            s.vx += (dx / dist) * push;
            s.vy += (dy / dist) * push;
          }
        });

        const dx = mx - s.x;
        const dy = my - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const maxDist = 140;

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist * 0.06;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
        }

        s.vx += (s.ox - s.x) * 0.02;
        s.vy += (s.oy - s.y) * 0.02;
        s.vx *= 0.8;
        s.vy *= 0.8;
        s.x += s.vx;
        s.y += s.vy;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0.02, Math.min(0.7, opacity));
        ctx.fill();

        if (s.isFlare && s.size > 1.0) {
          ctx.beginPath();
          ctx.moveTo(s.x - s.size * 2, s.y);
          ctx.lineTo(s.x + s.size * 2, s.y);
          ctx.moveTo(s.x, s.y - s.size * 2);
          ctx.lineTo(s.x, s.y + s.size * 2);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.5;
          ctx.globalAlpha = opacity * 0.35;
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
            ctx.fillStyle = "#71717a";
            ctx.globalAlpha = 0.35;
            ctx.fill();
          }
        });

        ctx.beginPath();
        ctx.arc(px, py, p.radius + 12, 0, Math.PI * 2);
        const glowGrad = ctx.createRadialGradient(px, py, p.radius, px, py, p.radius + 12);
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
        ctx.globalAlpha = 0.85;
        ctx.fill();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = p.radius * 0.12;
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.arc(px, py + i * (p.radius * 0.35), p.radius * 0.95, Math.PI * 0.15, Math.PI * 0.85);
          ctx.stroke();
        }
        ctx.restore();

        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        const shadeGrad = ctx.createRadialGradient(
          px + ox, py + oy, p.radius * 0.2,
          px, py, p.radius
        );
        shadeGrad.addColorStop(0, "rgba(255, 255, 255, 0.08)");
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
          ringGrad.addColorStop(0.3, "rgba(113, 113, 122, 0.12)");
          ringGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.25)");
          ringGrad.addColorStop(0.7, "rgba(113, 113, 122, 0.12)");
          ringGrad.addColorStop(1, "rgba(99, 102, 241, 0)");
          ctx.strokeStyle = ringGrad;
          ctx.lineWidth = 2.5;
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
            ctx.fillStyle = "#a1a1aa";
            ctx.globalAlpha = 0.7;
            ctx.fill();
          }
        });
      });

      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(tick);
    };

    resize(); tick();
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

// ─── Mode Configurations ─────────────────────────────────────────────────────
const MODES = {
  beginner: { label: "Beginner", color: "#10b981", bg: "rgba(16,185,129,0.06)", border: "rgba(16,185,129,0.2)", icon: Sparkles, desc: "Explains syntax concepts in plain, direct language." },
  advanced: { label: "Advanced", color: "#6366f1", bg: "rgba(99,102,241,0.06)", border: "rgba(99,102,241,0.2)", icon: Cpu, desc: "Analyzes execution pipeline & computational complexity." },
  debug: { label: "Debug", color: "#f59e0b", bg: "rgba(245,158,11,0.06)", border: "rgba(245,158,11,0.2)", icon: AlertTriangle, desc: "Audits boundary values, exception blocks, and faults." },
  optimize: { label: "Optimize", color: "#a855f7", bg: "rgba(168,85,247,0.06)", border: "rgba(168,85,247,0.2)", icon: Layers, desc: "Refactors structure to minimize execution runtime." },
};

// ─── Code Samples ────────────────────────────────────────────────────────────
const SAMPLES = [
  {
    name: "JS Filter",
    lang: "JavaScript",
    code: `function filterEven(arr) {
  return arr.filter(n => n % 2 === 0);
}`
  },
  {
    name: "Py Binary Search",
    lang: "Python",
    code: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`
  },
  {
    name: "SQL Inner Join",
    lang: "SQL",
    code: `SELECT orders.id, customers.name, orders.amount
FROM orders
INNER JOIN customers ON orders.customer_id = customers.id
WHERE orders.status = 'completed'
ORDER BY orders.amount DESC;`
  }
];

function decodeToken(token) {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

export default function Dashboard() {
  const navigate = useNavigate();
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const token = localStorage.getItem("token");
  const user = token ? decodeToken(token) : null;

  // View States
  const [activeTab, setActiveTab] = useState("dashboard");
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState("");
  const [newProjectName, setNewProjectName] = useState("");
  const [showProjModal, setShowProjModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Form States
  const [code, setCode] = useState("");
  const [mode, setMode] = useState("beginner");
  const [explanation, setExplanation] = useState("");
  const [language, setLanguage] = useState("JavaScript");

  // History Log
  const [historyItems, setHistoryItems] = useState([]);
  const [historySearch, setHistorySearch] = useState("");
  const [historyPage, setHistoryPage] = useState(1);
  const [historyTotalPages, setHistoryTotalPages] = useState(1);

  // Interaction feedback states
  const [loading, setLoading] = useState(false);
  const [savingProject, setSavingProject] = useState(false);
  const [copied, setCopied] = useState(false);
  const [btnHover, setBtnHover] = useState(false);
  const [codeFocus, setCodeFocus] = useState(false);
  const [selFocus, setSelFocus] = useState(false);
  const [activeHistoryItem, setActiveHistoryItem] = useState(null);

  // Auth check
  useEffect(() => {
    if (!token) navigate("/");
  }, [token, navigate]);

  // Track mouse
  useEffect(() => {
    const move = e => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Fetch Projects
  const loadProjects = useCallback(async () => {
    if (!token) return;
    try {
      const data = await getProjectsAPI(token);
      setProjects(data);
      if (data.length > 0) {
        setActiveProjectId(data[0]._id);
      } else {
        const defaultProj = await createProjectAPI({ name: "Sandbox-Default" }, token);
        setProjects([defaultProj.Project]);
        setActiveProjectId(defaultProj.Project._id);
      }
    } catch (err) {
      console.error("Failed to load projects", err);
    }
  }, [token]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  // Load History
  const loadHistory = useCallback(async () => {
    if (!token || !activeProjectId) return;
    try {
      const res = await getProjectSnippetsAPI(activeProjectId, token, {
        page: historyPage,
        limit: 10,
        search: historySearch
      });
      setHistoryItems(res.data || []);
      setHistoryTotalPages(res.totalPages || 1);
    } catch (err) {
      console.error("Failed to load history", err);
    }
  }, [token, activeProjectId, historyPage, historySearch]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  // Load Latest snippet for Code Analyzer view when switching projects
  useEffect(() => {
    const loadLatest = async () => {
      if (!token || !activeProjectId) return;
      try {
        const res = await getProjectSnippetsAPI(activeProjectId, token, {
          page: 1,
          limit: 1
        });
        if (res.data && res.data.length > 0) {
          const latest = res.data[0];
          setCode(latest.code || "");
          setExplanation(latest.explanation || "");
          setLanguage(latest.language || "JavaScript");
          setMode(latest.mode || "beginner");
        } else {
          setCode("");
          setExplanation("");
          setLanguage("JavaScript");
          setMode("beginner");
        }
      } catch (err) {
        console.error("Failed to load latest snippet", err);
      }
    };
    loadLatest();
  }, [activeProjectId, token]);

  // Create Project
  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    setSavingProject(true);
    try {
      const res = await createProjectAPI({ name: newProjectName }, token);
      setProjects(prev => [...prev, res.Project]);
      setActiveProjectId(res.Project._id);
      setNewProjectName("");
      setShowProjModal(false);
    } catch (err) {
      alert("Failed to create project");
    } finally {
      setSavingProject(false);
    }
  };

  // Select Project
  const handleSelectProject = (projectId) => {
    setActiveProjectId(projectId);
    setActiveHistoryItem(null);
    setActiveTab("dashboard");
    setSidebarOpen(false);
  };

  // Delete Project
  const handleDeleteProject = async (projectId, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this project and all its explanation history?")) return;
    try {
      await deleteProjectAPI(projectId, token);
      const updatedProjects = projects.filter(p => p._id !== projectId);
      setProjects(updatedProjects);
      
      if (activeProjectId === projectId) {
        if (updatedProjects.length > 0) {
          setActiveProjectId(updatedProjects[0]._id);
        } else {
          const defaultProj = await createProjectAPI({ name: "Sandbox-Default" }, token);
          setProjects([defaultProj.Project]);
          setActiveProjectId(defaultProj.Project._id);
        }
      }
    } catch (err) {
      console.error("Failed to delete project", err);
      alert("Failed to delete project");
    }
  };

  // Delete Snippet
  const handleDeleteSnippet = async (snippetId, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this code review log?")) return;
    try {
      await deleteSnippetAPI(snippetId, token);
      setHistoryItems(prev => prev.filter(item => item._id !== snippetId));
      if (activeHistoryItem && activeHistoryItem._id === snippetId) {
        setActiveHistoryItem(null);
      }
    } catch (err) {
      console.error("Failed to delete snippet", err);
      alert("Failed to delete log entry");
    }
  };

  // Run Explain Code
  const handleExplain = async () => {
    if (!code.trim() || !activeProjectId || loading) return;
    setLoading(true);
    setExplanation("");
    try {
      const res = await explainCodeAPI({
        code,
        projectId: activeProjectId,
        mode,
        language
      }, token);
      
      setExplanation(res.explanation);
      loadHistory();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to generate analysis.");
    } finally {
      setLoading(false);
    }
  };

  // Clipboard copy
  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Download markdown
  const handleDownload = () => {
    if (!explanation) return;
    const blob = new Blob([explanation], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `analysis-${mode}-${language.toLowerCase()}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const activeModeMeta = MODES[mode];
  const ActiveIcon = activeModeMeta.icon;

  const getOptimizedSnippetOnly = (expText) => {
    const regex = /```(?:javascript|python|cpp|java|sql|rust|js|py)?\s*([\s\S]*?)```/i;
    const match = expText.match(regex);
    return match ? match[1].trim() : null;
  };

  const optSnippet = mode === "optimize" && explanation ? getOptimizedSnippetOnly(explanation) : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&family=Inter:wght@400;500;600;700;800&display=swap');
        
        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: 'Inter', sans-serif;
        }

        .code-font {
          font-family: 'Fira Code', monospace;
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade {
          animation: fade-in 0.25s ease-out forwards;
        }

        .glass-scroll::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .glass-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
        }
        .glass-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        select option {
          background: #18181b;
          color: #f4f4f5;
        }
      `}</style>

      {/* Main Workspace */}
      <div className="relative flex h-screen w-screen overflow-hidden bg-[#09090b] text-zinc-200">
        
        {/* Space Canvas background */}
        <div className="absolute inset-0" style={{ zIndex: 1 }}>
          <SpaceCanvas mouseRef={mouseRef} />
        </div>

        {/* Outer Layout wrapper */}
        <div className="relative flex w-full h-full z-10">
          
          {/* Sidebar Mobile Overlay Backdrop */}
          {sidebarOpen && (
            <div 
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 z-30 lg:hidden"
            />
          )}

          {/* Sidebar */}
          <aside className={`fixed inset-y-0 left-0 w-60 bg-[#09090b] border-r border-zinc-800 flex flex-col justify-between h-full z-40 transition-transform duration-300 lg:static lg:translate-x-0 lg:flex-shrink-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}>
            <div>
              {/* App Logo Header */}
              <div className="flex items-center gap-3 px-5 py-5 border-b border-zinc-900 bg-zinc-950/20">
                <Logo className="w-8 h-8" />
                <div>
                  <h1 className="font-extrabold text-xs tracking-tight text-zinc-100">
                    CODE EXPLAINER
                  </h1>
                  <span className="text-[9px] text-zinc-500 font-semibold uppercase tracking-wider">Console Workspace</span>
                </div>
              </div>

              {/* Sidebar Tabs */}
              <nav className="mt-5 px-3 space-y-1">
                <button
                  onClick={() => { setActiveTab("dashboard"); setActiveHistoryItem(null); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
                    activeTab === "dashboard"
                      ? "bg-zinc-900 text-zinc-100 border border-zinc-800"
                      : "text-zinc-450 hover:text-zinc-250 hover:bg-zinc-950/50"
                  }`}
                >
                  <Terminal size={14} className={activeTab === "dashboard" ? "text-zinc-200" : "text-zinc-500"} />
                  <span>Code Analyzer</span>
                </button>

                <button
                  onClick={() => { setActiveTab("history"); setActiveHistoryItem(null); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
                    activeTab === "history"
                      ? "bg-zinc-900 text-zinc-100 border border-zinc-800"
                      : "text-zinc-450 hover:text-zinc-250 hover:bg-zinc-950/50"
                  }`}
                >
                  <Clock size={14} className={activeTab === "history" ? "text-zinc-200" : "text-zinc-500"} />
                  <span>Audit Logs</span>
                </button>
              </nav>

              {/* Projects Selector */}
              <div className="mt-6 px-3">
                <div className="flex items-center justify-between px-2 mb-2">
                  <span className="text-[9px] tracking-wider uppercase text-zinc-500 font-bold">Scope Directory</span>
                  <button
                    onClick={() => setShowProjModal(true)}
                    className="p-1 hover:bg-zinc-900 rounded text-zinc-455 transition-colors"
                    title="Add Sandbox Project"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                <div className="space-y-1 max-h-[140px] overflow-y-auto glass-scroll pr-1">
                  {projects.map(proj => (
                    <div
                      key={proj._id}
                      onClick={() => handleSelectProject(proj._id)}
                      className={`group relative w-full text-left pl-2.5 pr-14 py-2 rounded-md text-[11px] cursor-pointer transition-all flex items-center justify-between border ${
                        activeProjectId === proj._id
                          ? "bg-zinc-900/50 text-zinc-100 border-zinc-800"
                          : "text-zinc-450 hover:text-zinc-250 hover:bg-zinc-950/40 border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Folder size={12} className={activeProjectId === proj._id ? "text-zinc-200" : "text-zinc-500"} />
                        <span className="truncate">{proj.name}</span>
                      </div>
                      
                      <div className="flex items-center gap-1.5">
                        {activeProjectId === proj._id ? (
                          <span className="text-[9px] font-semibold text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700 group-hover:hidden">Active</span>
                        ) : (
                          <span className="text-[9px] font-semibold text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity">Open</span>
                        )}
                        
                        {activeProjectId === proj._id && (
                          <ChevronRight size={11} className="text-zinc-400 group-hover:hidden" />
                        )}
                      </div>
                      
                      <button
                        onClick={(e) => handleDeleteProject(proj._id, e)}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded hover:bg-zinc-800 text-zinc-650 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100 z-30"
                        title="Delete Scope Folder"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Profile Details */}
            <div className="p-3 border-t border-zinc-900 bg-zinc-950/20">
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-zinc-900/30 border border-zinc-900 mb-2">
                <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold bg-zinc-800 text-zinc-250">
                  {user?.name ? user.name[0].toUpperCase() : "U"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold text-zinc-300 truncate">{user?.name || "User"}</p>
                  <p className="text-[9px] text-zinc-500 truncate">{user?.email || "user@domain.com"}</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] font-medium text-zinc-450 hover:text-zinc-200 hover:bg-zinc-900/30 transition-all"
              >
                <LogOut size={13} className="text-zinc-500" />
                <span>Exit Sandbox</span>
              </button>
            </div>
          </aside>

          {/* Main Area */}
          <main className="flex-1 flex flex-col h-full overflow-hidden bg-zinc-950/40">
            
            {/* Header Status Bar */}
            <header className="h-14 border-b border-zinc-800 bg-[#09090b]/80 backdrop-blur flex items-center justify-between px-6 z-10 flex-shrink-0">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-1.5 hover:bg-zinc-900 rounded text-zinc-400 lg:hidden flex-shrink-0"
                  title="Toggle Navigation"
                >
                  <Menu size={16} />
                </button>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-zinc-500" />
                  <span className="text-xs font-semibold tracking-wide text-zinc-300">
                    {activeTab === "dashboard" ? "Analyzer Terminal" : "Local History Logs"}
                  </span>
                </div>
              </div>
              
              <div className="text-[10px] text-zinc-550 flex items-center gap-1.5">
                <span>Active Scope:</span>
                <span className="font-bold text-zinc-300">
                  {projects.find(p => p._id === activeProjectId)?.name || "Loading..."}
                </span>
              </div>
            </header>

            {/* Content Container */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 glass-scroll">
              
              {/* TAB 1: CODE ANALYZER */}
              {activeTab === "dashboard" && (
                <div className="max-w-3xl mx-auto space-y-5 animate-fade">
                  
                  {/* Top Intro Bar */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 border-b border-zinc-850 pb-3">
                    <div>
                      <h2 className="text-lg font-extrabold text-zinc-100 tracking-tight">
                        Source Code Explainer
                      </h2>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        Deconstruct complex code snippets into technical audits.
                      </p>
                    </div>

                    {/* Pre-defined Code selector tabs */}
                    <div className="flex flex-wrap gap-1">
                      {SAMPLES.map(sample => (
                        <button
                          key={sample.name}
                          onClick={() => {
                            setCode(sample.code);
                            setLanguage(sample.lang);
                          }}
                          className="text-[9px] px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 transition-colors font-medium text-zinc-300"
                        >
                          {sample.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input Card */}
                  <div className="rounded-xl bg-zinc-900/40 border border-zinc-850 p-4 shadow-xl relative">
                    <div className="flex items-center justify-between mb-2 text-[9px] tracking-wider uppercase text-zinc-500 font-bold">
                      <span className="flex items-center gap-1.5">
                        <Terminal size={12} className="text-zinc-400" />
                        Editor Buffer
                      </span>
                      <span>{code.length} chars</span>
                    </div>

                    {/* Editor Area */}
                    <div
                      className="relative rounded-lg overflow-hidden border border-zinc-800"
                      style={{
                        borderColor: codeFocus ? "#6366f1" : "rgba(255,255,255,0.06)",
                      }}
                    >
                      {/* Gutter numbers */}
                      <div className="absolute top-2.5 left-0 bottom-2.5 w-9 flex flex-col items-end pr-2 border-r border-zinc-900 pointer-events-none select-none">
                        {Array.from({ length: 12 }, (_, i) => (
                          <span key={i} className="text-[9px] leading-5 text-zinc-650 code-font">
                            {i + 1}
                          </span>
                        ))}
                      </div>

                      <textarea
                        id="code-input"
                        rows={10}
                        value={code}
                        onChange={e => setCode(e.target.value)}
                        onFocus={() => setCodeFocus(true)}
                        onBlur={() => setCodeFocus(false)}
                        placeholder="Paste source code logic here (classes, functions, loops, queries)..."
                        className="w-full bg-[#070708] text-xs leading-5 text-zinc-300 code-font pl-12 pr-4 py-2.5 border-0 outline-none placeholder-zinc-700 resize-none overflow-y-auto"
                        spellCheck={false}
                      />
                    </div>

                    {/* Inputs & Buttons wrapper */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-3 border-t border-zinc-900">
                      
                      {/* Language Select */}
                      <div>
                        <label className="block text-[9px] tracking-wider uppercase text-zinc-550 font-bold mb-1">
                          Source Language
                        </label>
                        <select
                          value={language}
                          onChange={e => setLanguage(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2.5 text-[11px] font-semibold text-zinc-300 outline-none cursor-pointer hover:border-zinc-700 transition-colors"
                        >
                          <option value="JavaScript">JavaScript</option>
                          <option value="Python">Python</option>
                          <option value="C++">C++</option>
                          <option value="Java">Java</option>
                          <option value="Rust">Rust</option>
                          <option value="SQL">SQL Query</option>
                        </select>
                      </div>

                      {/* Mode Select */}
                      <div>
                        <label className="block text-[9px] tracking-wider uppercase text-zinc-555 font-bold mb-1">
                          Explainer Mode
                        </label>
                        <div
                          className="relative rounded-lg"
                          style={{
                            boxShadow: selFocus ? "0 0 0 1px #6366f1" : "none",
                          }}
                        >
                          <select
                            value={mode}
                            onChange={e => setMode(e.target.value)}
                            onFocus={() => setSelFocus(true)}
                            onBlur={() => setSelFocus(false)}
                            className="w-full appearance-none bg-zinc-950 border border-zinc-800 rounded-lg pl-2.5 pr-8 py-2.5 text-[11px] font-semibold outline-none cursor-pointer"
                            style={{ color: activeModeMeta.color }}
                          >
                            <option value="beginner">Beginner Summary</option>
                            <option value="advanced">Advanced Architecture</option>
                            <option value="debug">Static Bug Audit</option>
                            <option value="optimize">Optimize Code</option>
                          </select>
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none text-[8px]">▼</span>
                        </div>
                      </div>

                      {/* Explain button */}
                      <div className="flex flex-col justify-end">
                        <button
                          onClick={handleExplain}
                          disabled={loading || !code.trim()}
                          onMouseEnter={() => setBtnHover(true)}
                          onMouseLeave={() => setBtnHover(false)}
                          className="rounded-lg py-2.5 px-4 font-bold text-xs text-zinc-950 bg-zinc-100 hover:bg-white disabled:bg-zinc-800 disabled:text-zinc-500 transition-colors flex items-center justify-center gap-1.5 shadow"
                        >
                          {loading ? (
                            <>
                              <RefreshCw size={12} className="animate-spin" />
                              Parsing AST...
                            </>
                          ) : (
                            <>
                              <Play size={10} className="fill-current" />
                              Analyze Snippet
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="text-[10px] text-zinc-555 mt-2.5 pl-0.5 font-medium transition-colors" style={{ color: activeModeMeta.color + "cc" }}>
                      {activeModeMeta.desc}
                    </p>
                  </div>

                  {/* Output Card */}
                  <div
                    className="rounded-xl p-5 bg-[#121214]/80 border border-zinc-850 shadow-xl"
                  >
                    {/* Header Controls */}
                    <div className="flex items-center justify-between mb-3 border-b border-zinc-900 pb-2.5">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-md flex items-center justify-center border"
                          style={{
                            background: activeModeMeta.bg,
                            borderColor: activeModeMeta.border
                          }}
                        >
                          <ActiveIcon size={12} style={{ color: activeModeMeta.color }} />
                        </div>
                        <div>
                          <span className="text-zinc-300 font-bold text-[11px]">Analysis Output</span>
                          {explanation && (
                            <span className="ml-2 text-[8px] px-1.5 py-0.5 rounded font-extrabold uppercase" style={{ background: activeModeMeta.bg, color: activeModeMeta.color, border: `1px solid ${activeModeMeta.border}` }}>
                              {activeModeMeta.label}
                            </span>
                          )}
                        </div>
                      </div>

                      {explanation && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleCopy(explanation)}
                            className="flex items-center gap-1 px-2 py-1 rounded text-[10px] text-zinc-400 hover:text-zinc-200 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 transition-colors font-semibold"
                          >
                            {copied ? <Check size={10} className="text-green-500" /> : <Copy size={10} />}
                            <span>{copied ? "Copied" : "Copy"}</span>
                          </button>
                          
                          <button
                            onClick={handleDownload}
                            className="flex items-center gap-1 px-2 py-1 rounded text-[10px] text-zinc-400 hover:text-zinc-200 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 transition-colors font-semibold"
                          >
                            <Download size={10} />
                            <span>Export</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Result details */}
                    <div
                      className="rounded-lg min-h-[160px] max-h-[440px] overflow-y-auto bg-zinc-950/40 border border-zinc-900 p-4 glass-scroll"
                    >
                      {loading ? (
                        <div className="flex flex-col items-center justify-center h-40 gap-3">
                          <div className="flex gap-1.5">
                            {[0, 1, 2].map(i => (
                              <span
                                key={i}
                                className="w-2 h-2 rounded-full bg-zinc-500 animate-pulse"
                                style={{ animationDelay: `${i * 0.15}s` }}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-zinc-550 tracking-wider uppercase font-semibold">Generating Code Review...</span>
                        </div>
                      ) : explanation ? (
                        <div className="space-y-4">
                          {optSnippet && (
                            <div className="mb-4 border border-zinc-800 rounded-lg overflow-hidden bg-zinc-950/50">
                              <div className="bg-zinc-900/40 px-3 py-1.5 border-b border-zinc-850 text-[10px] font-bold text-zinc-400">
                                Optimized Alternative Implementation
                              </div>
                              <div className="p-3 overflow-x-auto">
                                <pre className="code-font text-[11px] text-indigo-300 leading-4">
                                  {optSnippet}
                                </pre>
                              </div>
                            </div>
                          )}
                          <div className="text-zinc-350 text-xs whitespace-pre-wrap leading-6 font-normal">
                            {explanation}
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-36 gap-2 text-center">
                          <Terminal size={18} className="text-zinc-750" />
                          <p className="text-[11px] text-zinc-500 max-w-xs leading-relaxed">
                            Input a code block and click <span className="text-zinc-300 font-semibold">Analyze Snippet</span> to generate local developer audits.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: AUDIT LOGS */}
              {activeTab === "history" && (
                <div className="max-w-3xl mx-auto space-y-5 animate-fade">
                  
                  {/* Toolbar */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-zinc-850 pb-3">
                    <div>
                      <h2 className="text-lg font-extrabold text-zinc-100 tracking-tight">
                        Workspace Snippet Logs
                      </h2>
                      <p className="text-[11px] text-zinc-555 mt-0.5">
                        Indexed history of code reviews completed in this sandbox.
                      </p>
                    </div>

                    {/* Search */}
                    <div className="relative w-full sm:w-60 bg-zinc-955 border border-zinc-800 rounded-lg hover:border-zinc-700 transition-colors">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-650">
                        <Search size={12} />
                      </span>
                      <input
                        type="text"
                        placeholder="Filter log references..."
                        value={historySearch}
                        onChange={e => { setHistorySearch(e.target.value); setHistoryPage(1); }}
                        className="w-full bg-transparent pl-8 pr-4 py-2 text-[11px] text-zinc-200 placeholder-zinc-700 outline-none border-0"
                      />
                    </div>
                  </div>

                  {activeHistoryItem ? (
                    <div className="rounded-xl border border-zinc-800 bg-zinc-905 p-5 shadow-xl animate-fade">
                      
                      {/* Responsive Flex Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-zinc-900 pb-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-md flex items-center justify-center bg-zinc-900 border border-zinc-850">
                            <Terminal size={13} className="text-zinc-400" />
                          </div>
                          <div>
                            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider">Log Review Details</h3>
                            <p className="text-[9px] text-zinc-500 mt-0.5">
                              Language: <span className="text-zinc-300 font-semibold">{activeHistoryItem.language || "JS"}</span> &bull; 
                              Mode: <span className="text-zinc-300 font-semibold uppercase">{activeHistoryItem.mode}</span> &bull;
                              Recorded: <span className="text-zinc-450">{new Date(activeHistoryItem.createdAt).toLocaleString()}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => handleDeleteSnippet(activeHistoryItem._id)}
                            className="text-[10px] font-semibold text-red-400 hover:text-red-300 transition-colors bg-red-950/20 px-2.5 py-1.5 rounded border border-red-900/30 flex items-center gap-1"
                          >
                            <Trash2 size={11} />
                            Delete Log
                          </button>
                          <button
                            onClick={() => setActiveHistoryItem(null)}
                            className="text-[10px] font-semibold text-zinc-400 hover:text-zinc-200 transition-colors bg-zinc-955 px-2.5 py-1.5 rounded border border-zinc-800"
                          >
                            Back to Logs
                          </button>
                        </div>
                      </div>

                      {/* Detail splits */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                          <div className="bg-zinc-950 rounded-lg border border-zinc-850 overflow-hidden">
                            <div className="bg-zinc-900/50 px-3 py-1 border-b border-zinc-850 text-[9px] uppercase font-bold text-zinc-500 flex justify-between items-center">
                              <span>Source Code</span>
                              <button onClick={() => handleCopy(activeHistoryItem.code)} className="hover:text-zinc-200">
                                <Copy size={10} />
                              </button>
                            </div>
                            <pre className="p-3 code-font text-[11px] text-zinc-300 leading-4 overflow-x-auto max-h-[260px]">
                              {activeHistoryItem.code}
                            </pre>
                          </div>
                        </div>

                        <div>
                          <div className="bg-zinc-950 rounded-lg border border-zinc-850 p-4 max-h-[260px] overflow-y-auto glass-scroll">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-[9px] uppercase font-bold text-zinc-500">Analysis Summary</span>
                              <button onClick={() => handleCopy(activeHistoryItem.explanation)} className="hover:text-zinc-200 text-zinc-550">
                                <Copy size={10} />
                              </button>
                            </div>
                            <div className="text-xs text-zinc-350 leading-5 whitespace-pre-wrap font-normal">
                              {activeHistoryItem.explanation}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Listing */
                    <div className="space-y-3">
                      {historyItems.length > 0 ? (
                        <>
                          <div className="space-y-2">
                            {historyItems.map(item => (
                              <div
                                key={item._id}
                                onClick={() => setActiveHistoryItem(item)}
                                className="rounded-lg border border-zinc-850 bg-zinc-900/20 hover:bg-zinc-905 p-3.5 cursor-pointer hover:border-zinc-700 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 group"
                              >
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[8px] px-1.5 py-0.5 rounded font-extrabold uppercase tracking-wide border"
                                      style={{
                                        background: MODES[item.mode]?.bg || "rgba(255,255,255,0.02)",
                                        color: MODES[item.mode]?.color || "#71717a",
                                        borderColor: MODES[item.mode]?.border || "rgba(255,255,255,0.05)"
                                      }}
                                    >
                                      {item.mode}
                                    </span>
                                    <span className="text-[9px] text-zinc-550 font-semibold">{item.language || "JS"}</span>
                                    <span className="text-[9px] text-zinc-600">{new Date(item.createdAt).toLocaleDateString()}</span>
                                  </div>
                                  <pre className="text-[11px] text-zinc-450 code-font truncate max-w-md bg-zinc-950/40 px-2 py-1 rounded border border-zinc-900">
                                    {item.code}
                                  </pre>
                                </div>

                                <div className="flex items-center gap-3">
                                  <span className="text-[10px] font-semibold text-zinc-355 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                                    View Audit
                                    <ChevronRight size={12} />
                                  </span>
                                  <button
                                    onClick={(e) => handleDeleteSnippet(item._id, e)}
                                    className="p-1.5 rounded hover:bg-zinc-800 text-zinc-650 hover:text-red-400 transition-colors"
                                    title="Delete Audit Log"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Pagination */}
                          {historyTotalPages > 1 && (
                            <div className="flex items-center justify-center gap-2 mt-5">
                              <button
                                disabled={historyPage === 1}
                                onClick={() => setHistoryPage(prev => Math.max(1, prev - 1))}
                                className="px-3 py-1.5 rounded text-[10px] bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-semibold"
                              >
                                Prev
                              </button>
                              <span className="text-[10px] text-zinc-555">
                                Page {historyPage} of {historyTotalPages}
                              </span>
                              <button
                                disabled={historyPage === historyTotalPages}
                                onClick={() => setHistoryPage(prev => Math.min(historyTotalPages, prev + 1))}
                                className="px-3 py-1.5 rounded text-[10px] bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-semibold"
                              >
                                Next
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-zinc-800 rounded-xl bg-zinc-950/10">
                          <Clock size={28} className="text-zinc-700 mb-2" />
                          <p className="text-xs font-semibold text-zinc-400">No review logs found</p>
                          <p className="text-[10px] text-zinc-600 mt-1 max-w-xs leading-normal">
                            Code analyzed in the editor sandbox will automatically be logged and stored here.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </main>
        </div>

        {/* ── CREATE PROJECT MODAL ── */}
        {showProjModal && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-2xl animate-fade relative">
              <h3 className="text-sm font-bold text-zinc-100 mb-1">Create Project Scope</h3>
              <p className="text-[10px] text-zinc-550 mb-4 leading-normal">
                Organize your analyzed scripts into logical project buckets.
              </p>

              <form onSubmit={handleCreateProject} className="space-y-3.5">
                <div>
                  <label className="block text-[9px] tracking-wider uppercase text-zinc-500 font-bold mb-1.5">
                    Scope Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Auth Microservice, Algorithmic Tests"
                    value={newProjectName}
                    onChange={e => setNewProjectName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-xs text-white placeholder-zinc-700 outline-none hover:border-zinc-700 focus:border-zinc-500 transition-colors"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => { setShowProjModal(false); setNewProjectName(""); }}
                    className="px-3 py-2 rounded-lg text-[10px] font-semibold text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingProject}
                    className="px-3.5 py-2 rounded-lg text-[10px] font-bold bg-zinc-100 hover:bg-white text-zinc-950 shadow transition-colors disabled:opacity-40"
                  >
                    {savingProject ? "Creating..." : "Create Project"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
