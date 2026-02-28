import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  Calendar,
  ChevronRight,
  Cpu,
  Gamepad2,
  Loader2,
  MapPin,
  Menu,
  Phone,
  Radio,
  School,
  Smile,
  Target,
  User,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitRegistration } from "./hooks/useQueries";

/* ============================================================
   CIRCUIT SVG BACKGROUND
   ============================================================ */
function CircuitBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ opacity: 0.18 }}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Horizontal traces */}
      <line
        x1="0"
        y1="20%"
        x2="30%"
        y2="20%"
        stroke="#00ffff"
        strokeWidth="1"
        filter="url(#glow)"
        className="circuit-path"
      />
      <line
        x1="70%"
        y1="20%"
        x2="100%"
        y2="20%"
        stroke="#00ffff"
        strokeWidth="1"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "0.5s" }}
      />
      <line
        x1="0"
        y1="60%"
        x2="25%"
        y2="60%"
        stroke="#00ffff"
        strokeWidth="0.8"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "1s" }}
      />
      <line
        x1="75%"
        y1="60%"
        x2="100%"
        y2="60%"
        stroke="#00ffff"
        strokeWidth="0.8"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "1.5s" }}
      />
      <line
        x1="0"
        y1="80%"
        x2="40%"
        y2="80%"
        stroke="#ff00aa"
        strokeWidth="0.8"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "2s" }}
      />
      {/* Vertical traces */}
      <line
        x1="15%"
        y1="0"
        x2="15%"
        y2="40%"
        stroke="#00ffff"
        strokeWidth="1"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "0.3s" }}
      />
      <line
        x1="15%"
        y1="60%"
        x2="15%"
        y2="100%"
        stroke="#00ffff"
        strokeWidth="1"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "0.8s" }}
      />
      <line
        x1="85%"
        y1="0"
        x2="85%"
        y2="45%"
        stroke="#ff00aa"
        strokeWidth="0.8"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "1.2s" }}
      />
      <line
        x1="85%"
        y1="65%"
        x2="85%"
        y2="100%"
        stroke="#ff00aa"
        strokeWidth="0.8"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "1.8s" }}
      />
      {/* Corner L-shapes */}
      <polyline
        points="5%,10% 10%,10% 10%,25%"
        fill="none"
        stroke="#00ffff"
        strokeWidth="1"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "0.7s" }}
      />
      <polyline
        points="95%,10% 90%,10% 90%,25%"
        fill="none"
        stroke="#ff00aa"
        strokeWidth="1"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "0.9s" }}
      />
      <polyline
        points="5%,90% 10%,90% 10%,75%"
        fill="none"
        stroke="#ff00aa"
        strokeWidth="1"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "1.4s" }}
      />
      <polyline
        points="95%,90% 90%,90% 90%,75%"
        fill="none"
        stroke="#00ffff"
        strokeWidth="1"
        filter="url(#glow)"
        className="circuit-path"
        style={{ animationDelay: "1.6s" }}
      />
      {/* Circuit nodes */}
      <circle
        cx="15%"
        cy="20%"
        r="3"
        fill="#00ffff"
        filter="url(#glow)"
        className="circuit-node"
      />
      <circle
        cx="85%"
        cy="20%"
        r="3"
        fill="#ff00aa"
        filter="url(#glow)"
        className="circuit-node"
        style={{ animationDelay: "0.5s" }}
      />
      <circle
        cx="15%"
        cy="60%"
        r="3"
        fill="#00ffff"
        filter="url(#glow)"
        className="circuit-node"
        style={{ animationDelay: "1s" }}
      />
      <circle
        cx="85%"
        cy="60%"
        r="3"
        fill="#ff00aa"
        filter="url(#glow)"
        className="circuit-node"
        style={{ animationDelay: "1.5s" }}
      />
      <circle
        cx="30%"
        cy="20%"
        r="2"
        fill="#00ffff"
        filter="url(#glow)"
        className="circuit-node"
        style={{ animationDelay: "0.25s" }}
      />
      <circle
        cx="70%"
        cy="20%"
        r="2"
        fill="#00ffff"
        filter="url(#glow)"
        className="circuit-node"
        style={{ animationDelay: "0.75s" }}
      />
      <circle
        cx="25%"
        cy="60%"
        r="2"
        fill="#00ffff"
        filter="url(#glow)"
        className="circuit-node"
        style={{ animationDelay: "1.25s" }}
      />
      <circle
        cx="75%"
        cy="60%"
        r="2"
        fill="#00ffff"
        filter="url(#glow)"
        className="circuit-node"
        style={{ animationDelay: "1.75s" }}
      />
      <circle
        cx="40%"
        cy="80%"
        r="2"
        fill="#ff00aa"
        filter="url(#glow)"
        className="circuit-node"
        style={{ animationDelay: "2s" }}
      />
      {/* Chip rectangles */}
      <rect
        x="45%"
        y="35%"
        width="10%"
        height="6%"
        fill="none"
        stroke="#00ffff"
        strokeWidth="1"
        filter="url(#glow)"
        opacity="0.5"
      />
      <rect
        x="20%"
        y="70%"
        width="8%"
        height="5%"
        fill="none"
        stroke="#ff00aa"
        strokeWidth="1"
        filter="url(#glow)"
        opacity="0.5"
      />
      <rect
        x="72%"
        y="70%"
        width="8%"
        height="5%"
        fill="none"
        stroke="#00ffff"
        strokeWidth="1"
        filter="url(#glow)"
        opacity="0.5"
      />
    </svg>
  );
}

/* ============================================================
   WAVEFORM DIVIDER
   ============================================================ */
function WaveformDivider({ color = "cyan" }: { color?: "cyan" | "pink" }) {
  const barCount = 24;
  const barColor =
    color === "cyan"
      ? "oklch(0.9 0.18 195 / 0.6)"
      : "oklch(0.75 0.25 330 / 0.6)";
  return (
    <div className="waveform-divider" aria-hidden="true">
      {Array.from({ length: barCount }, (_, i) => {
        const key = `wave-bar-${i}`;
        return (
          <span
            key={key}
            className="wave-bar"
            style={{
              background: barColor,
              animationDelay: `${(i * 0.05).toFixed(2)}s`,
              minHeight: "4px",
              height: "4px",
            }}
          />
        );
      })}
    </div>
  );
}

/* ============================================================
   SECTION TITLE
   ============================================================ */
function SectionTitle({
  children,
  accent = "cyan",
}: { children: React.ReactNode; accent?: "cyan" | "pink" }) {
  const color =
    accent === "cyan" ? "oklch(0.9 0.18 195)" : "oklch(0.75 0.25 330)";
  const glow =
    accent === "cyan"
      ? "0 0 20px oklch(0.9 0.18 195 / 0.5), 0 0 40px oklch(0.9 0.18 195 / 0.2)"
      : "0 0 20px oklch(0.75 0.25 330 / 0.5), 0 0 40px oklch(0.75 0.25 330 / 0.2)";

  return (
    <div className="text-center mb-12">
      <h2
        className="section-title font-display text-3xl md:text-4xl font-bold tracking-widest"
        style={{ color, textShadow: glow }}
      >
        {children}
      </h2>
      <div className="flex items-center justify-center gap-3 mt-4">
        <div
          className="h-px flex-1 max-w-24"
          style={{
            background: `linear-gradient(90deg, transparent, ${color})`,
          }}
        />
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: color, boxShadow: glow }}
        />
        <div
          className="h-px flex-1 max-w-24"
          style={{
            background: `linear-gradient(90deg, ${color}, transparent)`,
          }}
        />
      </div>
    </div>
  );
}

/* ============================================================
   SCROLL FADE HOOK
   ============================================================ */
function useScrollFade() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ============================================================
   NAV
   ============================================================ */
const navLinks = [
  { label: "About", href: "#about" },
  { label: "Technical", href: "#technical" },
  { label: "Non-Technical", href: "#non-technical" },
  { label: "Details", href: "#details" },
  { label: "Coordinators", href: "#coordinators" },
  { label: "Register", href: "#register" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 nav-glass transition-all duration-300 ${scrolled ? "shadow-lg" : ""}`}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <Cpu
              size={22}
              style={{ color: "oklch(0.9 0.18 195)" }}
              className="group-hover:animate-spin-slow transition-all"
            />
            <span
              className="font-display font-bold text-lg tracking-widest"
              style={{
                color: "oklch(0.9 0.18 195)",
                textShadow: "0 0 10px oklch(0.9 0.18 195 / 0.6)",
              }}
            >
              INFOQUEST
            </span>
            <span
              className="font-mono text-sm"
              style={{ color: "oklch(0.75 0.25 330)" }}
            >
              2K26
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:text-[oklch(0.9_0.18_195)] hover:bg-[oklch(0.9_0.18_195_/_0.08)]"
                  style={{ color: "oklch(0.8 0.04 220)" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Register CTA */}
          <a
            href="#register"
            className="hidden md:flex btn-neon-cyan px-4 py-2 rounded-md text-sm font-semibold font-display tracking-wider"
            style={{ textDecoration: "none" }}
          >
            Register Now
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md"
            style={{ color: "oklch(0.9 0.18 195)" }}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mobile-menu">
          <ul className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block px-3 py-2 text-sm font-medium rounded-md transition-all"
                  style={{ color: "oklch(0.8 0.04 220)" }}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="w-full btn-neon-cyan px-3 py-2 rounded-md text-sm font-semibold text-center mt-2"
                onClick={() => {
                  setOpen(false);
                  window.location.hash = "#register";
                }}
              >
                Register Now
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

/* ============================================================
   HERO SECTION
   ============================================================ */
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center hero-gradient grid-overlay overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* Circuit background */}
      <CircuitBackground />

      {/* Overlay image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/circuit-bg.dim_1920x1080.jpg')",
          opacity: 0.08,
        }}
        aria-hidden="true"
      />

      {/* Scanline effect */}
      <div className="absolute inset-0 scanline" aria-hidden="true" />

      {/* Content */}
      <div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        style={{ animation: "fade-in-up 1s ease forwards" }}
      >
        {/* Organizer badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-mono tracking-widest"
          style={{
            background: "rgba(0, 200, 255, 0.08)",
            border: "1px solid rgba(0, 200, 255, 0.25)",
            color: "oklch(0.9 0.18 195 / 0.8)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-neon-pulse"
            style={{ background: "oklch(0.9 0.18 195)" }}
          />
          JB Institute of Engineering & Technology
        </div>

        {/* Main Title */}
        <h1
          className="hero-title font-display font-black tracking-tight leading-none mb-3"
          style={{
            fontSize: "clamp(3.5rem, 12vw, 7rem)",
            background:
              "linear-gradient(135deg, oklch(0.92 0.18 185), oklch(0.88 0.2 205), oklch(0.82 0.15 215))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "none",
            filter: "drop-shadow(0 0 30px oklch(0.9 0.18 195 / 0.5))",
            animation: "fade-in-up 0.8s ease forwards",
          }}
        >
          INFOQUEST 2K26
        </h1>

        {/* Subtitle */}
        <p
          className="text-base md:text-xl font-medium tracking-wide mb-4 max-w-2xl mx-auto"
          style={{
            color: "oklch(0.82 0.06 220)",
            animation: "fade-in-up 0.8s ease 0.2s both",
          }}
        >
          Department of Electronics & Communication Engineering Presents{" "}
          <span
            className="font-semibold"
            style={{ color: "oklch(0.9 0.18 195)" }}
          >
            TechTroica
          </span>
        </p>

        {/* Tagline */}
        <p
          className="text-lg md:text-2xl font-display font-bold tracking-widest mb-10"
          style={{
            color: "oklch(0.75 0.25 330)",
            textShadow:
              "0 0 15px oklch(0.75 0.25 330 / 0.6), 0 0 30px oklch(0.75 0.25 330 / 0.3)",
            animation: "fade-in-up 0.8s ease 0.4s both",
          }}
        >
          Innovate • Integrate • Inspire
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{ animation: "fade-in-up 0.8s ease 0.6s both" }}
        >
          <a
            href="#register"
            className="btn-neon-cyan submit-btn-glow px-8 py-3.5 rounded-md font-display font-bold tracking-widest text-sm uppercase"
            style={{ textDecoration: "none" }}
          >
            Register Now
          </a>
          <a
            href="#technical"
            className="btn-neon-pink px-8 py-3.5 rounded-md font-display font-bold tracking-widest text-sm uppercase"
            style={{ textDecoration: "none" }}
          >
            Explore Events
          </a>
        </div>

        {/* Event date preview */}
        <div
          className="flex items-center justify-center gap-6 mt-12 pt-8"
          style={{
            borderTop: "1px solid rgba(0, 200, 255, 0.1)",
            animation: "fade-in-up 0.8s ease 0.8s both",
          }}
        >
          <div className="text-center">
            <p
              className="text-xs font-mono tracking-widest"
              style={{ color: "oklch(0.6 0.06 220)" }}
            >
              DATE
            </p>
            <p
              className="text-sm font-semibold mt-0.5"
              style={{ color: "oklch(0.9 0.18 195)" }}
            >
              16th March 2026
            </p>
          </div>
          <div
            className="h-6 w-px"
            style={{ background: "rgba(0, 200, 255, 0.3)" }}
          />
          <div className="text-center">
            <p
              className="text-xs font-mono tracking-widest"
              style={{ color: "oklch(0.6 0.06 220)" }}
            >
              VENUE
            </p>
            <p
              className="text-sm font-semibold mt-0.5"
              style={{ color: "oklch(0.9 0.18 195)" }}
            >
              Admin Block, JBIET
            </p>
          </div>
          <div
            className="h-6 w-px"
            style={{ background: "rgba(0, 200, 255, 0.3)" }}
          />
          <div className="text-center">
            <p
              className="text-xs font-mono tracking-widest"
              style={{ color: "oklch(0.6 0.06 220)" }}
            >
              EVENTS
            </p>
            <p
              className="text-sm font-semibold mt-0.5"
              style={{ color: "oklch(0.9 0.18 195)" }}
            >
              4 Competitions
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float"
        aria-hidden="true"
      >
        <span
          className="text-xs font-mono tracking-widest"
          style={{ color: "oklch(0.6 0.06 220)" }}
        >
          SCROLL
        </span>
        <div
          className="w-5 h-9 rounded-full flex items-start justify-center pt-1.5"
          style={{ border: "1px solid rgba(0, 200, 255, 0.3)" }}
        >
          <div
            className="w-1 h-2.5 rounded-full animate-float"
            style={{ background: "oklch(0.9 0.18 195)" }}
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT SECTION
   ============================================================ */
const aboutIcons = [
  {
    icon: <Cpu size={32} />,
    label: "Microchip",
    desc: "VLSI & Embedded",
    delay: "0s",
  },
  {
    icon: <Radio size={32} />,
    label: "Antenna",
    desc: "Signal Processing",
    delay: "0.2s",
  },
  {
    icon: <Zap size={32} />,
    label: "Oscilloscope",
    desc: "Power Electronics",
    delay: "0.4s",
  },
  {
    icon: (
      <svg
        viewBox="0 0 32 32"
        width="32"
        height="32"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 6c5.523 0 10 4.477 10 10H6c0-5.523 4.477-10 10-10zm-8 10v2h16v-2H8zm-2 4h20v2H6v-2z" />
      </svg>
    ),
    label: "Drone",
    desc: "IoT & Automation",
    delay: "0.6s",
  },
];

function AboutSection() {
  const ref = useScrollFade() as React.RefObject<HTMLElement>;
  return (
    <section
      id="about"
      ref={ref}
      className="scroll-fade relative py-24 px-4 grid-overlay-fine"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.08 0.045 265) 0%, oklch(0.1 0.05 258) 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionTitle>ABOUT THE FEST</SectionTitle>

        <div className="glass-card glow-border-cyan rounded-2xl p-8 mb-12 max-w-3xl mx-auto text-center">
          <p
            className="text-base md:text-lg leading-relaxed"
            style={{ color: "oklch(0.82 0.04 220)" }}
          >
            <span
              className="font-semibold"
              style={{ color: "oklch(0.9 0.18 195)" }}
            >
              INFOQUEST 2K26
            </span>{" "}
            is the annual technical fest of the Department of Electronics &
            Communication Engineering,{" "}
            <span
              className="font-semibold"
              style={{ color: "oklch(0.75 0.25 330)" }}
            >
              JB Institute of Engineering & Technology
            </span>
            . It is a platform for students to showcase their technical prowess,
            creativity, and innovation through a series of exciting events.
          </p>
        </div>

        {/* Icon cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {aboutIcons.map((item) => (
            <div
              key={item.label}
              className="glass-card glow-border-cyan rounded-xl p-6 flex flex-col items-center gap-3 text-center coord-card"
              style={{
                animationDelay: item.delay,
              }}
            >
              <div
                className="animate-float"
                style={{
                  color: "oklch(0.9 0.18 195)",
                  filter: "drop-shadow(0 0 8px oklch(0.9 0.18 195 / 0.7))",
                  animationDelay: item.delay,
                }}
              >
                {item.icon}
              </div>
              <p
                className="font-display font-semibold text-sm"
                style={{ color: "oklch(0.9 0.18 195)" }}
              >
                {item.label}
              </p>
              <p className="text-xs" style={{ color: "oklch(0.6 0.04 220)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TECH EVENTS CARD
   ============================================================ */
interface EventCardProps {
  title: string;
  subtitle?: string;
  tracks: string[];
  teamSize?: number;
  fee: number;
  accent?: "cyan" | "pink";
  icon?: React.ReactNode;
  delay?: string;
}

function EventCard({
  title,
  subtitle,
  tracks,
  teamSize,
  fee,
  accent = "cyan",
  icon,
  delay = "0s",
}: EventCardProps) {
  const color =
    accent === "cyan" ? "oklch(0.9 0.18 195)" : "oklch(0.75 0.25 330)";
  const cardClass =
    accent === "cyan"
      ? "glass-card glow-border-cyan"
      : "glass-card-pink glow-border-pink";

  return (
    <div
      className={`${cardClass} rounded-2xl p-7 flex flex-col gap-4 coord-card`}
      style={{ animationDelay: delay }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3
            className="font-display font-bold text-xl tracking-wide"
            style={{ color }}
          >
            {title}
          </h3>
          {subtitle && (
            <p
              className="text-xs mt-1 font-mono tracking-wider"
              style={{ color: "oklch(0.6 0.04 220)" }}
            >
              {subtitle}
            </p>
          )}
        </div>
        {icon && (
          <div style={{ color, filter: `drop-shadow(0 0 8px ${color})` }}>
            {icon}
          </div>
        )}
      </div>

      {/* Tracks */}
      <div className="flex flex-wrap gap-2">
        {tracks.map((t) => (
          <span
            key={t}
            className="px-2.5 py-0.5 rounded-full text-xs font-medium"
            style={{
              background: `${color.replace(")", " / 0.1)")}`,
              border: `1px solid ${color.replace(")", " / 0.3)")}`,
              color,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Footer info */}
      <div
        className="flex items-center justify-between pt-4 mt-auto"
        style={{ borderTop: `1px solid ${color.replace(")", " / 0.15)")}` }}
      >
        {teamSize && (
          <div>
            <p
              className="text-xs font-mono"
              style={{ color: "oklch(0.55 0.04 220)" }}
            >
              TEAM SIZE
            </p>
            <p className="font-semibold text-sm mt-0.5" style={{ color }}>
              {teamSize} Members
            </p>
          </div>
        )}
        <div className={teamSize ? "text-right" : ""}>
          <p
            className="text-xs font-mono"
            style={{ color: "oklch(0.55 0.04 220)" }}
          >
            REG. FEE
          </p>
          <p
            className="font-display font-bold text-xl mt-0.5"
            style={{ color }}
          >
            ₹{fee}
          </p>
        </div>
      </div>
    </div>
  );
}

function TechnicalEventsSection() {
  const ref = useScrollFade() as React.RefObject<HTMLElement>;
  return (
    <section
      id="technical"
      ref={ref}
      className="scroll-fade relative py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.1 0.05 258) 0%, oklch(0.09 0.045 262) 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <WaveformDivider color="cyan" />
        <div className="mt-8">
          <SectionTitle>TECHNICAL EVENTS</SectionTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
          <EventCard
            title="TECH-WAVE"
            subtitle="IDEATHON"
            tracks={[
              "Communication Systems",
              "VLSI & Embedded Systems",
              "Signal Processing",
              "IoT & Automation",
              "Power Electronics",
              "Robotics",
              "Drones",
            ]}
            teamSize={3}
            fee={149}
            accent="cyan"
            icon={<Cpu size={28} />}
            delay="0s"
          />
          <EventCard
            title="CIRCUIT SPRINT"
            subtitle="SPEED BUILD CHALLENGE"
            tracks={["Build-It-Fast", "Circuit Debugging"]}
            teamSize={3}
            fee={99}
            accent="cyan"
            icon={<Zap size={28} />}
            delay="0.15s"
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   NON-TECHNICAL EVENTS SECTION
   ============================================================ */
function NonTechnicalEventsSection() {
  const ref = useScrollFade() as React.RefObject<HTMLElement>;
  return (
    <section
      id="non-technical"
      ref={ref}
      className="scroll-fade relative py-24 px-4 grid-overlay-fine"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.09 0.045 262) 0%, oklch(0.11 0.05 255) 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <WaveformDivider color="pink" />
        <div className="mt-8">
          <SectionTitle accent="pink">NON-TECHNICAL EVENTS</SectionTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
          <EventCard
            title="WAR ZONE"
            subtitle="BATTLEGROUNDS"
            tracks={["Battlegrounds (BGMI/FreeFire)"]}
            teamSize={4}
            fee={299}
            accent="pink"
            icon={<Gamepad2 size={28} />}
            delay="0s"
          />

          {/* Meme Making Card with animated emoji */}
          <div className="glass-card-pink glow-border-pink rounded-2xl p-7 flex flex-col gap-4 coord-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  className="font-display font-bold text-xl tracking-wide"
                  style={{ color: "oklch(0.75 0.25 330)" }}
                >
                  MEME MAKING
                </h3>
                <p
                  className="text-xs mt-1 font-mono tracking-wider"
                  style={{ color: "oklch(0.6 0.04 220)" }}
                >
                  ECE MEME CONTEST
                </p>
              </div>
              <span
                className="text-3xl animate-bounce-emoji"
                role="img"
                aria-label="Laughing emoji"
              >
                😂
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                style={{
                  background: "oklch(0.75 0.25 330 / 0.1)",
                  border: "1px solid oklch(0.75 0.25 330 / 0.3)",
                  color: "oklch(0.75 0.25 330)",
                }}
              >
                ECE Memes
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                style={{
                  background: "oklch(0.75 0.25 330 / 0.1)",
                  border: "1px solid oklch(0.75 0.25 330 / 0.3)",
                  color: "oklch(0.75 0.25 330)",
                }}
              >
                Individual
              </span>
            </div>

            <div
              className="flex items-center justify-between pt-4 mt-auto"
              style={{ borderTop: "1px solid oklch(0.75 0.25 330 / 0.15)" }}
            >
              <div>
                <p
                  className="text-xs font-mono"
                  style={{ color: "oklch(0.55 0.04 220)" }}
                >
                  PARTICIPATION
                </p>
                <p
                  className="font-semibold text-sm mt-0.5"
                  style={{ color: "oklch(0.75 0.25 330)" }}
                >
                  Open to All
                </p>
              </div>
              <div className="text-right">
                <p
                  className="text-xs font-mono"
                  style={{ color: "oklch(0.55 0.04 220)" }}
                >
                  REG. FEE
                </p>
                <p
                  className="font-display font-bold text-xl mt-0.5"
                  style={{ color: "oklch(0.75 0.25 330)" }}
                >
                  ₹49
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   EVENT DETAILS SECTION
   ============================================================ */
function EventDetailsSection() {
  const ref = useScrollFade() as React.RefObject<HTMLElement>;
  return (
    <section
      id="details"
      ref={ref}
      className="scroll-fade relative py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.11 0.05 255) 0%, oklch(0.09 0.04 265) 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <WaveformDivider color="cyan" />
        <div className="mt-8">
          <SectionTitle>EVENT DETAILS</SectionTitle>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Date card */}
          <div className="glass-card glow-border-cyan rounded-2xl p-8 flex flex-col items-center gap-4 text-center coord-card">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center animate-float"
              style={{
                background: "oklch(0.9 0.18 195 / 0.12)",
                border: "1px solid oklch(0.9 0.18 195 / 0.3)",
              }}
            >
              <Calendar size={28} style={{ color: "oklch(0.9 0.18 195)" }} />
            </div>
            <div>
              <p
                className="text-xs font-mono tracking-widest mb-1"
                style={{ color: "oklch(0.6 0.04 220)" }}
              >
                DATE
              </p>
              <p
                className="font-display font-bold text-3xl"
                style={{
                  color: "oklch(0.9 0.18 195)",
                  textShadow: "0 0 15px oklch(0.9 0.18 195 / 0.5)",
                }}
              >
                16th March
              </p>
              <p
                className="text-sm mt-1"
                style={{ color: "oklch(0.7 0.04 220)" }}
              >
                2026 | Saturday
              </p>
            </div>
          </div>

          {/* Venue card */}
          <div className="glass-card glow-border-cyan rounded-2xl p-8 flex flex-col items-center gap-4 text-center coord-card">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center animate-float"
              style={{
                background: "oklch(0.75 0.25 330 / 0.12)",
                border: "1px solid oklch(0.75 0.25 330 / 0.3)",
                animationDelay: "0.5s",
              }}
            >
              <MapPin size={28} style={{ color: "oklch(0.75 0.25 330)" }} />
            </div>
            <div>
              <p
                className="text-xs font-mono tracking-widest mb-1"
                style={{ color: "oklch(0.6 0.04 220)" }}
              >
                VENUE
              </p>
              <p
                className="font-display font-bold text-2xl"
                style={{
                  color: "oklch(0.75 0.25 330)",
                  textShadow: "0 0 15px oklch(0.75 0.25 330 / 0.5)",
                }}
              >
                Admin Block
              </p>
              <p
                className="text-sm mt-1"
                style={{ color: "oklch(0.7 0.04 220)" }}
              >
                JB Institute of Engineering & Technology
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   COORDINATORS SECTION
   ============================================================ */
function CoordinatorsSection() {
  const ref = useScrollFade() as React.RefObject<HTMLElement>;
  return (
    <section
      id="coordinators"
      ref={ref}
      className="scroll-fade relative py-24 px-4 grid-overlay-fine"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.09 0.04 265) 0%, oklch(0.1 0.05 260) 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionTitle>COORDINATORS</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Faculty coordinator */}
          <div className="glass-card glow-border-cyan rounded-2xl p-7 coord-card">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  background: "oklch(0.9 0.18 195 / 0.12)",
                  border: "1px solid oklch(0.9 0.18 195 / 0.3)",
                }}
              >
                <User size={18} style={{ color: "oklch(0.9 0.18 195)" }} />
              </div>
              <div>
                <p
                  className="text-xs font-mono tracking-widest"
                  style={{ color: "oklch(0.9 0.18 195 / 0.7)" }}
                >
                  FACULTY COORDINATOR
                </p>
              </div>
            </div>
            <h3
              className="font-display font-bold text-xl mb-4"
              style={{ color: "oklch(0.92 0.04 220)" }}
            >
              B. Kishor Kumar
            </h3>
            <a
              href="tel:9182467547"
              className="flex items-center gap-2 group"
              style={{ textDecoration: "none" }}
            >
              <Phone size={15} style={{ color: "oklch(0.9 0.18 195)" }} />
              <span
                className="text-sm font-mono transition-all group-hover:text-[oklch(0.9_0.18_195)]"
                style={{ color: "oklch(0.7 0.04 220)" }}
              >
                9182467547
              </span>
            </a>
          </div>

          {/* Student coordinators */}
          <div className="glass-card glow-border-pink rounded-2xl p-7 coord-card">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  background: "oklch(0.75 0.25 330 / 0.12)",
                  border: "1px solid oklch(0.75 0.25 330 / 0.3)",
                }}
              >
                <User size={18} style={{ color: "oklch(0.75 0.25 330)" }} />
              </div>
              <div>
                <p
                  className="text-xs font-mono tracking-widest"
                  style={{ color: "oklch(0.75 0.25 330 / 0.7)" }}
                >
                  STUDENT COORDINATORS
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { name: "D. Naresh", phone: "8179311096" },
                { name: "N. Mohan", phone: "9059580605" },
              ].map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <h4
                    className="font-semibold text-base"
                    style={{ color: "oklch(0.92 0.04 220)" }}
                  >
                    {c.name}
                  </h4>
                  <a
                    href={`tel:${c.phone}`}
                    className="flex items-center gap-1.5 group"
                    style={{ textDecoration: "none" }}
                  >
                    <Phone
                      size={13}
                      style={{ color: "oklch(0.75 0.25 330)" }}
                    />
                    <span
                      className="text-sm font-mono transition-all group-hover:text-[oklch(0.75_0.25_330)]"
                      style={{ color: "oklch(0.7 0.04 220)" }}
                    >
                      {c.phone}
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   REGISTRATION SECTION
   ============================================================ */
const eventOptions = [
  { value: "TECH-WAVE", label: "TECH-WAVE (Ideathon) — ₹149" },
  { value: "CIRCUIT SPRINT", label: "CIRCUIT SPRINT — ₹99" },
  { value: "WAR ZONE", label: "WAR ZONE (Battlegrounds) — ₹299" },
  { value: "MEME MAKING", label: "MEME MAKING — ₹49" },
];

function RegistrationSection() {
  const ref = useScrollFade() as React.RefObject<HTMLElement>;
  const mutation = useSubmitRegistration();

  const [form, setForm] = useState({
    name: "",
    college: "",
    phone: "",
    event: "",
    teamMembers: "",
  });

  const handleChange =
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.college || !form.phone || !form.event) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      const result = await mutation.mutateAsync(form);
      if (result) {
        toast.success(
          "Registration submitted successfully! We'll see you at INFOQUEST 2K26! 🎉",
        );
        setForm({
          name: "",
          college: "",
          phone: "",
          event: "",
          teamMembers: "",
        });
      } else {
        toast.error("Registration failed. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(0, 10, 30, 0.7)",
    border: "1px solid rgba(0, 200, 255, 0.25)",
    color: "oklch(0.95 0.01 220)",
    borderRadius: "8px",
    padding: "10px 14px",
    width: "100%",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.2s ease",
    fontFamily: "Sora, sans-serif",
  };

  return (
    <section
      id="register"
      ref={ref}
      className="scroll-fade relative py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.1 0.05 260) 0%, oklch(0.08 0.045 265) 100%)",
      }}
    >
      <div className="max-w-2xl mx-auto">
        <WaveformDivider color="cyan" />
        <div className="mt-8">
          <SectionTitle>REGISTER NOW</SectionTitle>
        </div>

        <div className="glass-card glow-border-cyan rounded-2xl p-8">
          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-xs font-mono tracking-widest mb-1.5"
                  style={{ color: "oklch(0.9 0.18 195 / 0.8)" }}
                >
                  FULL NAME *
                </label>
                <div className="relative">
                  <User
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "oklch(0.5 0.06 220)" }}
                  />
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange("name")}
                    required
                    className="neon-input"
                    style={{ ...inputStyle, paddingLeft: "36px" }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.9 0.18 195 / 0.7)";
                      e.target.style.boxShadow =
                        "0 0 0 2px oklch(0.9 0.18 195 / 0.15), 0 0 15px oklch(0.9 0.18 195 / 0.15)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(0, 200, 255, 0.25)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>

              {/* College */}
              <div>
                <label
                  htmlFor="reg-college"
                  className="block text-xs font-mono tracking-widest mb-1.5"
                  style={{ color: "oklch(0.9 0.18 195 / 0.8)" }}
                >
                  COLLEGE *
                </label>
                <div className="relative">
                  <School
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "oklch(0.5 0.06 220)" }}
                  />
                  <input
                    id="reg-college"
                    type="text"
                    placeholder="Your college name"
                    value={form.college}
                    onChange={handleChange("college")}
                    required
                    style={{ ...inputStyle, paddingLeft: "36px" }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.9 0.18 195 / 0.7)";
                      e.target.style.boxShadow =
                        "0 0 0 2px oklch(0.9 0.18 195 / 0.15), 0 0 15px oklch(0.9 0.18 195 / 0.15)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(0, 200, 255, 0.25)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="reg-phone"
                  className="block text-xs font-mono tracking-widest mb-1.5"
                  style={{ color: "oklch(0.9 0.18 195 / 0.8)" }}
                >
                  PHONE NUMBER *
                </label>
                <div className="relative">
                  <Phone
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "oklch(0.5 0.06 220)" }}
                  />
                  <input
                    id="reg-phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={handleChange("phone")}
                    required
                    style={{ ...inputStyle, paddingLeft: "36px" }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.9 0.18 195 / 0.7)";
                      e.target.style.boxShadow =
                        "0 0 0 2px oklch(0.9 0.18 195 / 0.15), 0 0 15px oklch(0.9 0.18 195 / 0.15)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(0, 200, 255, 0.25)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>

              {/* Event */}
              <div>
                {/* biome-ignore lint/a11y/noLabelWithoutControl: Radix Select manages its own labeling */}
                <label
                  className="block text-xs font-mono tracking-widest mb-1.5"
                  style={{ color: "oklch(0.9 0.18 195 / 0.8)" }}
                >
                  SELECT EVENT *
                </label>
                <Select
                  value={form.event}
                  onValueChange={(val) =>
                    setForm((prev) => ({ ...prev, event: val }))
                  }
                >
                  <SelectTrigger
                    style={{
                      ...inputStyle,
                      paddingLeft: "14px",
                    }}
                  >
                    <SelectValue placeholder="Choose your event" />
                  </SelectTrigger>
                  <SelectContent
                    style={{
                      background: "rgba(5, 10, 30, 0.97)",
                      border: "1px solid rgba(0, 200, 255, 0.25)",
                      backdropFilter: "blur(16px)",
                    }}
                  >
                    {eventOptions.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        style={{ color: "oklch(0.85 0.04 220)" }}
                      >
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Team members */}
              <div>
                <label
                  htmlFor="reg-team"
                  className="block text-xs font-mono tracking-widest mb-1.5"
                  style={{ color: "oklch(0.9 0.18 195 / 0.8)" }}
                >
                  TEAM MEMBERS{" "}
                  <span style={{ color: "oklch(0.6 0.04 220)" }}>
                    (optional)
                  </span>
                </label>
                <input
                  id="reg-team"
                  type="text"
                  placeholder="e.g., John Doe, Jane Smith"
                  value={form.teamMembers}
                  onChange={handleChange("teamMembers")}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = "oklch(0.9 0.18 195 / 0.7)";
                    e.target.style.boxShadow =
                      "0 0 0 2px oklch(0.9 0.18 195 / 0.15), 0 0 15px oklch(0.9 0.18 195 / 0.15)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(0, 200, 255, 0.25)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full py-3.5 rounded-md font-display font-bold tracking-widest text-sm uppercase submit-btn-glow btn-neon-cyan flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    SUBMITTING...
                  </>
                ) : (
                  <>
                    <ChevronRight size={17} />
                    SUBMIT REGISTRATION
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer
      className="relative py-10 px-4 text-center"
      style={{
        background: "oklch(0.06 0.04 265)",
        borderTop: "1px solid rgba(0, 200, 255, 0.1)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <Cpu size={18} style={{ color: "oklch(0.9 0.18 195)" }} />
          <span
            className="font-display font-bold tracking-widest"
            style={{
              color: "oklch(0.9 0.18 195)",
              textShadow: "0 0 10px oklch(0.9 0.18 195 / 0.5)",
            }}
          >
            INFOQUEST 2K26
          </span>
        </div>

        <p
          className="text-sm font-medium mb-1"
          style={{ color: "oklch(0.65 0.04 220)" }}
        >
          © {year} INFOQUEST 2K26 | JB Institute of Engineering & Technology
        </p>
        <p className="text-xs mb-4" style={{ color: "oklch(0.5 0.03 220)" }}>
          Department of Electronics & Communication Engineering
        </p>

        {/* Caffeine attribution */}
        <p className="text-xs" style={{ color: "oklch(0.45 0.03 220)" }}>
          Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-[oklch(0.9_0.18_195)]"
            style={{ color: "oklch(0.55 0.04 220)" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */
export default function App() {
  // Update page title & meta
  useEffect(() => {
    document.title = "INFOQUEST 2K26 | ECE Tech Fest | JBIET";
    const desc = document.querySelector("meta[name='description']");
    if (desc) {
      desc.setAttribute(
        "content",
        "INFOQUEST 2K26 – Annual Technical Fest of the Department of Electronics & Communication Engineering, JB Institute of Engineering & Technology. 16th March 2026.",
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "INFOQUEST 2K26 – Annual Technical Fest of the Department of Electronics & Communication Engineering, JB Institute of Engineering & Technology. 16th March 2026.";
      document.head.appendChild(meta);
    }
    // theme color
    const themeColor = document.querySelector("meta[name='theme-color']");
    if (themeColor) {
      themeColor.setAttribute("content", "#050819");
    } else {
      const meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.content = "#050819";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.08 0.045 265)" }}
    >
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "rgba(5, 10, 30, 0.95)",
            border: "1px solid rgba(0, 200, 255, 0.3)",
            color: "oklch(0.9 0.18 195)",
            backdropFilter: "blur(16px)",
          },
        }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <TechnicalEventsSection />
        <NonTechnicalEventsSection />
        <EventDetailsSection />
        <CoordinatorsSection />
        <RegistrationSection />
      </main>
      <Footer />
    </div>
  );
}
