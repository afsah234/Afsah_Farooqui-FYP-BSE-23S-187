"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Recycle, 
  ArrowLeft, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Loader2,
  User
} from "lucide-react";
import { ROUTES } from "@/lib/routes";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"register" | "login">("register");
  
  // Credentials state (supports both direct username and email address)
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  // Helper to format names nicely (e.g., "afsah" -> "Afsah")
  const formatName = (str: string) => {
    if (!str.trim()) return "Afsah";
    return str
      .trim()
      .split(/[\s._-]+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Determine user identifier (either from username or email field)
    const rawIdentifier = (mode === "register" ? (username || email) : email || username).trim();

    if (!rawIdentifier || !password.trim()) {
      setErrorMsg("Please provide your username or e-mail address and password.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    // Resolve display username for dashboard (e.g., "afsah" -> "Afsah")
    let resolvedName = "Afsah";
    let resolvedEmail = rawIdentifier;

    if (username.trim()) {
      resolvedName = formatName(username);
    } else if (rawIdentifier.includes("@")) {
      const handle = rawIdentifier.split("@")[0];
      resolvedName = formatName(handle);
      resolvedEmail = rawIdentifier;
    } else {
      resolvedName = formatName(rawIdentifier);
      resolvedEmail = `${rawIdentifier.toLowerCase()}@smartrecycle.io`;
    }

    // Authenticate and store credentials for Dashboard to read
    setIsLoading(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("recycle_user_name", resolvedName);
      localStorage.setItem("recycle_user_email", resolvedEmail);
      localStorage.setItem("recycle_authenticated", "true");
    }

    setTimeout(() => {
      router.push("/dashboard");
    }, 700);
  };

  // Demo fill: Sets username as Afsah as requested
  const handleDemoFill = () => {
    setUsername("Afsah");
    setEmail("afsah@smartrecycle.io");
    setPassword("Recycle2026!Studio");
    setErrorMsg("");
  };

  const handleQuickLoginAsAfsah = () => {
    setUsername("Afsah");
    setEmail("afsah@smartrecycle.io");
    setPassword("Recycle2026!Studio");
    setIsLoading(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("recycle_user_name", "Afsah");
      localStorage.setItem("recycle_user_email", "afsah@smartrecycle.io");
      localStorage.setItem("recycle_authenticated", "true");
    }
    setTimeout(() => {
      router.push("/dashboard");
    }, 500);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotSent(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] relative flex flex-col justify-between overflow-x-hidden selection:bg-[#22C55E] selection:text-[#111111] bg-grid-pattern">
      {/* Background ambient green radiance */}
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[500px] green-radial-glow blur-3xl pointer-events-none opacity-30" 
        aria-hidden="true" 
      />

      {/* Top Navigation Bar */}
      <header className="w-full border-b border-[#1C1C1C] bg-[#0E0E0E]/80 backdrop-blur-md relative z-20 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href={ROUTES.home}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] rounded-md px-1"
          >
            <div className="w-9 h-9 rounded-lg bg-[#161616] border border-[#262626] group-hover:border-[#22C55E]/60 flex items-center justify-center transition-all duration-300 relative overflow-hidden">
              <Recycle className="w-5 h-5 text-[#22C55E] group-hover:rotate-180 transition-transform duration-700 ease-out" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-wider text-base text-white group-hover:text-[#22C55E] transition-colors flex items-center gap-1.5">
                SMART RECYCLE
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              </span>
              <span className="text-[10px] tracking-widest text-[#737373] uppercase font-mono">
                Recycle Studio
              </span>
            </div>
          </Link>

          {/* Return link */}
          <Link
            href={ROUTES.home}
            className="inline-flex items-center gap-2 text-xs font-mono text-[#A3A3A3] hover:text-[#22C55E] transition-colors px-3 py-1.5 rounded-xl border border-[#262626] bg-[#141414] hover:border-[#22C55E]/40"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Landing Page</span>
          </Link>
        </div>
      </header>

      {/* Main Authentication Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-[480px] rounded-3xl bg-[#111111]/95 backdrop-blur-xl border border-[#262626] p-7 sm:p-10 shadow-2xl shadow-black/80 relative overflow-hidden"
        >
          {/* Decorative corner glow */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#22C55E]/10 rounded-bl-full pointer-events-none" />

          {/* Header pill */}
          <div className="flex items-center justify-between mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#2B2B2B] text-[11px] font-mono text-[#22C55E]">
              <Sparkles className="w-3 h-3 text-[#22C55E]" />
              <span>RECYCLE STUDIO PORTAL</span>
            </div>

            {/* Quick Demo Pre-fill */}
            <button
              type="button"
              onClick={handleDemoFill}
              className="text-[11px] font-mono text-[#737373] hover:text-[#22C55E] transition-colors underline decoration-dotted cursor-pointer"
              title="Click to fill sample Afsah credentials"
            >
              Demo: Afsah
            </button>
          </div>

          {/* Mode Switcher (Register vs Login) */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#0A0A0A] border border-[#222222] mb-7">
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setErrorMsg("");
              }}
              className={`py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                mode === "register"
                  ? "bg-[#22C55E] text-[#111111] shadow-md shadow-[#22C55E]/20"
                  : "text-[#737373] hover:text-white"
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrorMsg("");
              }}
              className={`py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                mode === "login"
                  ? "bg-[#22C55E] text-[#111111] shadow-md shadow-[#22C55E]/20"
                  : "text-[#737373] hover:text-white"
              }`}
            >
              Sign In
            </button>
          </div>

          {/* Main Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Heading & Subtitle as requested */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                {mode === "register" ? "Register" : "Sign In"}
              </h1>
              <p className="text-sm text-[#888888] leading-relaxed">
                {mode === "register"
                  ? "With the address at which you were invited."
                  : "Access your recycling rewards, history, and smart bin telemetry."}
              </p>
            </div>

            {/* Error Alert */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* In Register mode: Username field */}
            {mode === "register" && (
              <div className="space-y-1.5">
                <label 
                  htmlFor="auth-username" 
                  className="block text-xs font-mono text-[#A3A3A3] tracking-wide"
                >
                  Username / Recycler Name
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 text-[#555555] absolute left-3.5 pointer-events-none" />
                  <input
                    id="auth-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. Afsah"
                    autoComplete="username"
                    required
                    className="w-full rounded-2xl bg-[#0A0A0A] border border-[#262626] hover:border-[#383838] focus:border-[#22C55E] py-3 pl-10 pr-4 text-sm text-white placeholder-[#525252] focus:outline-none focus:ring-1 focus:ring-[#22C55E] transition-all"
                  />
                </div>
              </div>
            )}

            {/* E-mail address or Username Input */}
            <div className="space-y-1.5">
              <label 
                htmlFor="auth-email" 
                className="block text-xs font-mono text-[#A3A3A3] tracking-wide"
              >
                {mode === "register" ? "E-mail address" : "Username or E-mail address"}
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-[#555555] absolute left-3.5 pointer-events-none" />
                <input
                  id="auth-email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={mode === "register" ? "invited-address@domain.com" : "e.g. afsah or afsah@domain.com"}
                  autoComplete="email"
                  required
                  className="w-full rounded-2xl bg-[#0A0A0A] border border-[#262626] hover:border-[#383838] focus:border-[#22C55E] py-3 pl-10 pr-4 text-sm text-white placeholder-[#525252] focus:outline-none focus:ring-1 focus:ring-[#22C55E] transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label 
                  htmlFor="auth-password" 
                  className="block text-xs font-mono text-[#A3A3A3] tracking-wide"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-xs font-mono text-[#737373] hover:text-[#22C55E] transition-colors cursor-pointer"
                >
                  Forgot your password?
                </button>
              </div>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-[#555555] absolute left-3.5 pointer-events-none" />
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  required
                  className="w-full rounded-2xl bg-[#0A0A0A] border border-[#262626] hover:border-[#383838] focus:border-[#22C55E] py-3 pl-10 pr-11 text-sm text-white placeholder-[#525252] focus:outline-none focus:ring-1 focus:ring-[#22C55E] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 text-[#555555] hover:text-[#A3A3A3] transition-colors p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button with Loading Spinner */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-6 rounded-2xl text-sm font-bold text-[#111111] bg-[#22C55E] hover:bg-[#16A34A] active:scale-[0.99] transition-all duration-200 shadow-xl shadow-[#22C55E]/20 flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-75 disabled:cursor-wait"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#111111]" />
                  <span>Entering Studio Dashboard...</span>
                </>
              ) : (
                <>
                  <span>{mode === "register" ? "Register" : "Sign In to Studio"}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Quick One-Click Access as Afsah */}
            <button
              type="button"
              onClick={handleQuickLoginAsAfsah}
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-mono text-[#A3A3A3] hover:text-[#22C55E] bg-[#141414] hover:bg-[#181818] border border-[#262626] hover:border-[#22C55E]/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>Instant Recycler Access (Afsah)</span>
            </button>

            {/* Notice Box */}
            <div className="mt-5 pt-4 border-t border-[#1C1C1C]">
              <div className="p-3.5 rounded-2xl bg-[#141414] border border-[#222222] flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                <div className="text-xs text-[#888888] leading-relaxed">
                  <strong className="text-white font-medium block mb-0.5">Access Notice</strong>
                  No access? Access is granted by the administration.
                </div>
              </div>
            </div>
          </form>
        </motion.div>
      </main>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {forgotModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-3xl bg-[#111111] border border-[#262626] p-6 sm:p-8 shadow-2xl relative"
            >
              <h3 className="text-xl font-bold text-white mb-2">Reset Password</h3>
              <p className="text-xs text-[#A3A3A3] mb-5 leading-relaxed">
                Enter your invited address. An administrator verification link will be dispatched.
              </p>

              {forgotSent ? (
                <div className="text-center py-4">
                  <CheckCircle2 className="w-10 h-10 text-[#22C55E] mx-auto mb-2" />
                  <p className="text-xs text-[#CCCCCC] mb-4">
                    Password reset link sent to <strong>{forgotEmail}</strong> if registered by administration.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotModalOpen(false);
                      setForgotSent(false);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#181818] border border-[#2B2B2B] text-xs font-mono text-white hover:border-[#22C55E] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <input
                    type="text"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="Enter your registered username or email"
                    required
                    className="w-full rounded-2xl bg-[#0A0A0A] border border-[#262626] p-3 text-sm text-white placeholder-[#555555] focus:outline-none focus:border-[#22C55E]"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setForgotModalOpen(false)}
                      className="flex-1 py-2.5 rounded-xl bg-[#161616] border border-[#262626] text-xs text-[#A3A3A3] hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-xl bg-[#22C55E] text-[#111111] font-bold text-xs hover:bg-[#16A34A] cursor-pointer"
                    >
                      Send Reset Link
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="w-full border-t border-[#1C1C1C] py-5 px-4 text-center text-xs font-mono text-[#525252] relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} SMART RECYCLE • Recycle Studio Portal</span>
          <span>Access Restricted to Authorized Campuses</span>
        </div>
      </footer>
    </div>
  );
}
