import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { Hexagon, Zap, Shield, Cpu, Globe, Fingerprint, Lock, Mail, Eye, EyeOff, UserPlus, LogIn, Chrome } from "lucide-react";
import { supabase } from "@/lib/supabase";

import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

// ─── 3D Warp Tunnel ───
function WarpTunnel({ active }: { active: boolean }) {
  const meshRef = useRef<THREE.Points>(null);
  const count = 2000;
  const speedRef = useRef(0);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.5 + Math.random() * 3;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;

    speedRef.current = active
      ? Math.min(speedRef.current + delta * 2, 8)
      : Math.max(speedRef.current - delta * 0.5, 0.02);

    for (let i = 0; i < count; i++) {
      posAttr.array[i * 3 + 2] += speedRef.current * delta * 10;
      if (posAttr.array[i * 3 + 2] > 15) {
        posAttr.array[i * 3 + 2] = -15;
      }
    }
    posAttr.needsUpdate = true;
    meshRef.current.rotation.z += delta * (active ? 0.3 : 0.05);
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#00F5FF" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

// ─── Hex Ring Decoration ───
function HexRing({ delay, size }: { delay: number; size: number }) {
  return (
    <motion.div
      className="absolute"
      initial={{ scale: 0, opacity: 0, rotate: 0 }}
      animate={{ scale: 1, opacity: 0.15, rotate: 360 }}
      transition={{ delay, duration: 20, repeat: Infinity, ease: "linear" }}
    >
      <Hexagon className="text-primary" style={{ width: size, height: size }} strokeWidth={0.5} />
    </motion.div>
  );
}

// ─── Loading Phase Lines ───
const loadingLines = [
  { text: "ESTABLISHING NEURAL LINK", icon: Cpu, delay: 0 },
  { text: "DECRYPTING BIOMETRIC SIGNATURE", icon: Fingerprint, delay: 0.6 },
  { text: "SYNCHRONIZING QUANTUM CORES", icon: Zap, delay: 1.2 },
  { text: "MAPPING HOLOGRAPHIC MATRIX", icon: Globe, delay: 1.8 },
  { text: "ACTIVATING DEFENSE PROTOCOLS", icon: Shield, delay: 2.4 },
  { text: "LIFE OS INITIALIZED", icon: Hexagon, delay: 3.0 },
];

interface StartPageProps {
  onEnter: () => void;
}

export default function StartPage({ onEnter }: StartPageProps) {
  const { user, loading: authLoading } = useAuth();
  const [phase, setPhase] = useState<"auth" | "idle" | "loading" | "warp" | "done">("auth");
  const [loadProgress, setLoadProgress] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // When user is authenticated, move to idle phase
  useEffect(() => {
    if (!authLoading && user && phase === "auth") {
      setPhase("idle");
    }
  }, [user, authLoading, phase]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Please enter both email and password");
      return;
    }
    setAuthSubmitting(true);
    try {
      if (authMode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        toast.success("Account created! Check your email to verify.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
      }
    } catch (err: any) {
      toast.error(err.message || "Authentication failed");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleStart = useCallback(() => {
    setPhase("loading");
  }, []);

  // Loading phase — reveal lines one by one
  useEffect(() => {
    if (phase !== "loading") return;
    const interval = setInterval(() => {
      setVisibleLines((v) => {
        if (v >= loadingLines.length) {
          clearInterval(interval);
          return v;
        }
        return v + 1;
      });
    }, 500);
    return () => clearInterval(interval);
  }, [phase]);

  // Progress bar during loading
  useEffect(() => {
    if (phase !== "loading") return;
    const interval = setInterval(() => {
      setLoadProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [phase]);

  // When loading complete, go to warp
  useEffect(() => {
    if (phase === "loading" && loadProgress >= 100 && visibleLines >= loadingLines.length) {
      const t = setTimeout(() => setPhase("warp"), 600);
      return () => clearTimeout(t);
    }
  }, [phase, loadProgress, visibleLines]);

  // Warp phase — hold for 2s then done
  useEffect(() => {
    if (phase !== "warp") return;
    const t = setTimeout(() => {
      setPhase("done");
      setTimeout(onEnter, 800);
    }, 2000);
    return () => clearTimeout(t);
  }, [phase, onEnter]);

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 70 }}>
          <WarpTunnel active={phase === "warp"} />
        </Canvas>
      </div>

      {/* Hex decorations */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <HexRing delay={0} size={600} />
        <HexRing delay={2} size={450} />
        <HexRing delay={4} size={300} />
      </div>

      {/* Scan lines overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--primary) / 0.1) 2px, hsl(var(--primary) / 0.1) 4px)",
        }}
      />

      <AnimatePresence mode="wait">
        {/* ─── AUTH: Login / Signup ─── */}
        {phase === "auth" && !authLoading && (
          <motion.div
            key="auth"
            className="relative z-10 flex flex-col items-center justify-center h-full px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.3, filter: "blur(40px)" }}
            transition={{ duration: 0.8 }}
          >
            {/* Logo */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, type: "spring", damping: 10 }}
              className="relative mb-6"
            >
              <div className="w-24 h-24 relative flex items-center justify-center">
                <motion.div
                  className="absolute inset-0 rounded-2xl neon-border"
                  style={{ rotate: "45deg" }}
                  animate={{
                    boxShadow: [
                      "0 0 20px hsl(var(--neon-blue) / 0.3), inset 0 0 20px hsl(var(--neon-blue) / 0.1)",
                      "0 0 40px hsl(var(--neon-blue) / 0.6), inset 0 0 40px hsl(var(--neon-blue) / 0.2)",
                      "0 0 20px hsl(var(--neon-blue) / 0.3), inset 0 0 20px hsl(var(--neon-blue) / 0.1)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.span
                  className="font-display text-2xl font-bold neon-text-blue relative z-10"
                  animate={{
                    textShadow: [
                      "0 0 10px hsl(var(--neon-blue) / 0.5)",
                      "0 0 30px hsl(var(--neon-blue) / 0.8)",
                      "0 0 10px hsl(var(--neon-blue) / 0.5)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  OS
                </motion.span>
              </div>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl font-display font-bold text-gradient-neon mb-1"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              LIFE OS
            </motion.h1>

            <motion.p
              className="text-muted-foreground font-display text-[10px] tracking-[0.4em] mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              IDENTITY VERIFICATION REQUIRED
            </motion.p>

            {/* Auth Form */}
            <motion.form
              onSubmit={handleAuth}
              className="w-full max-w-sm space-y-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              {/* Glass card */}
              <div className="glass-panel rounded-xl p-6 space-y-4 border border-primary/20">
                {/* Mode toggle */}
                <div className="flex gap-1 p-1 rounded-lg bg-muted/30">
                  <button
                    type="button"
                    onClick={() => setAuthMode("login")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md font-display text-xs tracking-wider transition-all duration-300 ${
                      authMode === "login"
                        ? "bg-primary/20 text-primary neon-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    LOGIN
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode("signup")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md font-display text-xs tracking-wider transition-all duration-300 ${
                      authMode === "signup"
                        ? "bg-primary/20 text-primary neon-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    REGISTER
                  </button>
                </div>

                {/* Email */}
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <input
                    type="email"
                    placeholder="NEURAL ID (EMAIL)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-background/50 border border-primary/10 rounded-lg font-display text-xs tracking-wider text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_hsl(var(--primary)/0.15)] transition-all"
                    required
                  />
                </div>

                {/* Password */}
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="ACCESS KEY (PASSWORD)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    className="w-full pl-10 pr-10 py-3 bg-background/50 border border-primary/10 rounded-lg font-display text-xs tracking-wider text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_hsl(var(--primary)/0.15)] transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={authSubmitting}
                  className="relative w-full py-3 font-display text-xs tracking-[0.3em] uppercase overflow-hidden rounded-lg cursor-pointer disabled:opacity-50"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="absolute inset-0 neon-border rounded-lg" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                  <span className="relative z-10 neon-text-blue">
                    {authSubmitting
                      ? "AUTHENTICATING..."
                      : authMode === "login"
                      ? "VERIFY IDENTITY"
                      : "CREATE NEURAL ID"}
                  </span>
                </motion.button>

                {/* Google Sign In */}
                <motion.button
                  type="button"
                  onClick={async () => {
                    const { error } = await supabase.auth.signInWithOAuth({
                      provider: "google",
                      options: {
                        redirectTo: window.location.origin,
                      },
                    });
                    if (error) toast.error(error.message || "Google sign-in failed");
                  }}
                  className="relative w-full py-3 font-display text-xs tracking-[0.2em] uppercase overflow-hidden rounded-lg cursor-pointer flex items-center justify-center gap-2 border border-border/30 hover:bg-muted/20 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Chrome className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">SIGN IN WITH GOOGLE</span>
                </motion.button>
              </div>
            </motion.form>

            {/* Bottom decoration */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            />
            <motion.p
              className="absolute bottom-4 text-[10px] font-display tracking-widest text-muted-foreground/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              SECURE AUTHENTICATION · ENCRYPTED CHANNEL
            </motion.p>
          </motion.div>
        )}

        {/* ─── IDLE: Authenticated — Start Button ─── */}
        {phase === "idle" && (
          <motion.div
            key="idle"
            className="relative z-10 flex flex-col items-center justify-center h-full"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.2, filter: "blur(30px)" }}
            transition={{ duration: 0.8 }}
          >
            {/* Logo hexagon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, type: "spring", damping: 10 }}
              className="relative mb-8"
            >
              <div className="w-28 h-28 relative flex items-center justify-center">
                <motion.div
                  className="absolute inset-0 rounded-2xl neon-border"
                  style={{ rotate: "45deg" }}
                  animate={{
                    boxShadow: [
                      "0 0 20px hsl(var(--neon-blue) / 0.3), inset 0 0 20px hsl(var(--neon-blue) / 0.1)",
                      "0 0 40px hsl(var(--neon-blue) / 0.6), inset 0 0 40px hsl(var(--neon-blue) / 0.2)",
                      "0 0 20px hsl(var(--neon-blue) / 0.3), inset 0 0 20px hsl(var(--neon-blue) / 0.1)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.span
                  className="font-display text-3xl font-bold neon-text-blue relative z-10"
                  animate={{
                    textShadow: [
                      "0 0 10px hsl(var(--neon-blue) / 0.5)",
                      "0 0 30px hsl(var(--neon-blue) / 0.8)",
                      "0 0 10px hsl(var(--neon-blue) / 0.5)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  OS
                </motion.span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-5xl md:text-7xl font-display font-bold text-gradient-neon mb-3"
              initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              LIFE OS
            </motion.h1>

            <motion.p
              className="text-muted-foreground font-display text-xs tracking-[0.4em] mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              PERSONAL LIFE OPERATING SYSTEM
            </motion.p>

            <motion.p
              className="text-muted-foreground/50 font-body text-sm mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              v3.7.1 · Neural Interface Ready
            </motion.p>

            {/* Start Button */}
            <motion.button
              onClick={handleStart}
              className="group relative px-12 py-4 font-display text-sm tracking-[0.3em] uppercase overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 rounded-lg neon-border"
                animate={{
                  boxShadow: [
                    "0 0 15px hsl(var(--neon-blue) / 0.2), inset 0 0 15px hsl(var(--neon-blue) / 0.05)",
                    "0 0 30px hsl(var(--neon-blue) / 0.4), inset 0 0 30px hsl(var(--neon-blue) / 0.1)",
                    "0 0 15px hsl(var(--neon-blue) / 0.2), inset 0 0 15px hsl(var(--neon-blue) / 0.05)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <span className="relative z-10 neon-text-blue">INITIALIZE SYSTEM</span>
            </motion.button>

            {/* Bottom decorative line */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            />
            <motion.p
              className="absolute bottom-4 text-[10px] font-display tracking-widest text-muted-foreground/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              PRESS TO BEGIN · SYSTEM AWAITING INPUT
            </motion.p>
          </motion.div>
        )}

        {/* ─── LOADING: Cinematic Boot Sequence ─── */}
        {phase === "loading" && (
          <motion.div
            key="loading"
            className="relative z-10 flex items-center justify-center h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8, filter: "blur(40px)" }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-full max-w-xl px-8">
              <motion.div
                className="flex items-center gap-3 mb-8"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse-glow" />
                <span className="font-display text-xs tracking-[0.3em] text-primary">SYSTEM INITIALIZATION</span>
              </motion.div>

              <div className="space-y-4 mb-8">
                {loadingLines.slice(0, visibleLines).map((line, i) => {
                  const Icon = line.icon;
                  const isComplete = i < visibleLines - 1 || loadProgress >= 100;
                  return (
                    <motion.div
                      key={line.text}
                      initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
                      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.4 }}
                      className="flex items-center gap-4"
                    >
                      <motion.div
                        animate={isComplete ? { scale: [1, 1.3, 1] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon className={`w-4 h-4 ${isComplete ? "text-neon-green" : "text-primary animate-pulse-glow"}`} />
                      </motion.div>
                      <span className={`font-display text-xs tracking-[0.2em] ${isComplete ? "text-neon-green" : "text-primary/70"}`}>
                        {line.text}
                        {isComplete && " ✓"}
                      </span>
                      {!isComplete && i === visibleLines - 1 && (
                        <motion.span
                          className="inline-block w-2 h-4 bg-primary ml-2"
                          animate={{ opacity: [1, 0] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <div className="relative">
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: "linear-gradient(90deg, hsl(var(--neon-blue)), hsl(var(--neon-purple)), hsl(var(--neon-pink)))",
                    }}
                    initial={{ width: "0%" }}
                    animate={{ width: `${loadProgress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <div className="flex justify-between mt-2">
                  <span className="font-display text-[10px] text-muted-foreground tracking-wider">PROGRESS</span>
                  <span className="font-display text-[10px] text-primary tracking-wider">{loadProgress}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ─── WARP: Hyperspace Jump ─── */}
        {phase === "warp" && (
          <motion.div
            key="warp"
            className="relative z-10 flex items-center justify-center h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.1, 0] }}
              transition={{ duration: 2, times: [0, 0.7, 1] }}
            >
              <motion.h2
                className="font-display text-2xl font-bold neon-text-blue tracking-[0.5em]"
                animate={{ letterSpacing: ["0.5em", "1em"] }}
                transition={{ duration: 2 }}
              >
                ENTERING SYSTEM
              </motion.h2>
            </motion.div>

            <motion.div
              className="absolute inset-0 bg-primary/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{ duration: 1, delay: 1.5 }}
            />
          </motion.div>
        )}

        {/* ─── DONE: Flash exit ─── */}
        {phase === "done" && (
          <motion.div
            key="done"
            className="relative z-10 inset-0 bg-primary/20"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
