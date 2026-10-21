"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Recycle, 
  QrCode, 
  Award, 
  Scale, 
  TrendingUp, 
  Leaf, 
  Bell, 
  User, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Sparkles, 
  Download, 
  RefreshCw, 
  Gift, 
  X, 
  ChevronRight, 
  Plus, 
  Flame, 
  Zap, 
  TreePine, 
  Droplet, 
  MapPin, 
  ShieldCheck, 
  LogOut, 
  Edit3, 
  Save,
  Check,
  Activity,
  History,
  Coins,
  Menu,
  LayoutDashboard,
  Smartphone,
  Layers,
  BarChart3,
  Calendar,
  Share2
} from "lucide-react";
import { ROUTES } from "@/lib/routes";

// User profile interface (Feature 1: User Profile Management)
interface UserProfile {
  name: string;
  email: string;
  studentId: string;
  tier: string;
  memberSince: string;
  department: string;
  avatarInitials: string;
}

// Recycling activity ledger interface (Features 4, 5, 7, 8)
interface RecyclingActivity {
  id: string;
  timestamp: string;
  station: string;
  category: "Plastic" | "Metal" | "Paper" | "General";
  weightGrams: number;
  confidence: number;
  pointsEarned: number;
  formula: string;
}

// Reward item interface (Feature 12: Reward Points Redemption)
interface RewardItem {
  id: string;
  title: string;
  pointsCost: number;
  category: string;
  description: string;
  icon: string;
  available: boolean;
}

// Notification interface (Feature 9: Notifications & Updates)
interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  type: "deposit" | "reward" | "milestone" | "system";
}

export default function DashboardPage() {
  // Mobile side drawer state
  const [isSideDrawerOpen, setIsSideDrawerOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("overview");

  // Feature 1: User Profile Management State
  const [profile, setProfile] = useState<UserProfile>({
    name: "Afsah",
    email: "afsah@smartrecycle.io",
    studentId: "BSE-23S-187",
    tier: "Gold EcoWarrior (1.25x Multiplier)",
    memberSince: "September 2025",
    department: "Software Engineering & Smart IoT Systems",
    avatarInitials: "AF",
  });
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [tempProfile, setTempProfile] = useState<UserProfile>(profile);

  // Sync username and email dynamically from login credentials
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedName = localStorage.getItem("recycle_user_name");
      const storedEmail = localStorage.getItem("recycle_user_email");

      let resolvedName = "";
      if (storedName && storedName.trim()) {
        resolvedName = storedName.trim();
      } else if (storedEmail && storedEmail.trim()) {
        const handle = storedEmail.includes("@") ? storedEmail.split("@")[0] : storedEmail;
        resolvedName = handle.replace(/[._-]+/g, " ").trim();
      }

      if (resolvedName) {
        const formatted = resolvedName
          .split(/[\s._-]+/)
          .filter(Boolean)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(" ");

        const initials = formatted
          .split(" ")
          .filter(Boolean)
          .map((w) => w[0])
          .join("")
          .toUpperCase()
          .slice(0, 2) || "AF";

        const resolvedEmail = storedEmail && storedEmail.includes("@")
          ? storedEmail
          : `${resolvedName.toLowerCase().replace(/\s+/g, ".")}@smartrecycle.io`;

        setProfile((prev) => ({
          ...prev,
          name: formatted,
          email: resolvedEmail,
          avatarInitials: initials,
          studentId: prev.studentId.includes("BSE") ? prev.studentId : `SR-${initials}-23S`,
        }));
      }
    }
  }, []);

  // Feature 6: Reward Points & Balance State
  const [pointsBalance, setPointsBalance] = useState(1480);
  const [lifetimePoints, setLifetimePoints] = useState(2950);

  // Feature 2: QR Code-Based Identification State
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [qrToken, setQrToken] = useState("SR-9842-SESSION-8791");

  // Feature 9: Notifications & Updates State
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "notif-1",
      title: "Recycling Deposit Verified",
      message: "+25 EcoPoints credited for 240g Aluminum Can at Bin Node 01.",
      time: "10 mins ago",
      unread: true,
      type: "deposit",
    },
    {
      id: "notif-2",
      title: "Weekly Sustainability Goal",
      message: "Congratulations! You have reached 5.4 kg recycled waste this week.",
      time: "2 hours ago",
      unread: true,
      type: "milestone",
    },
    {
      id: "notif-3",
      title: "Smart Bin Network Update",
      message: "Campus Node #04 is now online at Main Library Entrance.",
      time: "1 day ago",
      unread: false,
      type: "system",
    },
  ]);

  // Feature 3: Waste Type Classification Breakdown State
  const [categoryStats, setCategoryStats] = useState({
    plastic: { weightKg: 14.8, count: 84, color: "#16A34A", accuracy: 99.2 },
    metal: { weightKg: 8.4, count: 38, color: "#0284C7", accuracy: 98.7 },
    paper: { weightKg: 6.2, count: 29, color: "#D97706", accuracy: 97.9 },
    general: { weightKg: 1.8, count: 6, color: "#64748B", accuracy: 99.0 },
  });

  // Feature 5: Recycled Waste Weight Tracking State
  const totalWeightKg = (
    categoryStats.plastic.weightKg +
    categoryStats.metal.weightKg +
    categoryStats.paper.weightKg +
    categoryStats.general.weightKg
  ).toFixed(1);

  // Features 7 & 8: Recycling History & Points Earned Per Activity State
  const [historyFilter, setHistoryFilter] = useState<string>("All");
  const [activities, setActivities] = useState<RecyclingActivity[]>([
    {
      id: "act-101",
      timestamp: "Today, 14:32",
      station: "Smart Bin Node 01 (Campus Hub)",
      category: "Metal",
      weightGrams: 240,
      confidence: 98.8,
      pointsEarned: 25,
      formula: "240g × 0.10 (Metal Rate) + 1 Bonus = +25 PTS",
    },
    {
      id: "act-102",
      timestamp: "Today, 11:15",
      station: "Smart Bin Node 02 (Engineering Block)",
      category: "Plastic",
      weightGrams: 185,
      confidence: 99.1,
      pointsEarned: 20,
      formula: "185g × 0.10 (PET Rate) + 1 Bonus = +20 PTS",
    },
    {
      id: "act-103",
      timestamp: "Yesterday, 16:45",
      station: "Smart Bin Node 01 (Campus Hub)",
      category: "Paper",
      weightGrams: 420,
      confidence: 97.5,
      pointsEarned: 28,
      formula: "420g × 0.06 (Paper Rate) + 2 Bonus = +28 PTS",
    },
    {
      id: "act-104",
      timestamp: "Yesterday, 09:20",
      station: "Smart Bin Node 03 (Library Garden)",
      category: "Plastic",
      weightGrams: 310,
      confidence: 98.4,
      pointsEarned: 25,
      formula: "310g × 0.08 (HDPE Rate) = +25 PTS",
    },
    {
      id: "act-105",
      timestamp: "Oct 18, 13:10",
      station: "Smart Bin Node 02 (Engineering Block)",
      category: "Metal",
      weightGrams: 360,
      confidence: 99.4,
      pointsEarned: 36,
      formula: "360g × 0.10 (Metal Rate) = +36 PTS",
    },
  ]);

  // Feature 12: Reward Points Redemption Catalog
  const [rewardsList] = useState<RewardItem[]>([
    {
      id: "rw-1",
      title: "Campus Eco-Café $5 Voucher",
      pointsCost: 250,
      category: "Food & Beverage",
      description: "Redeemable for any coffee, fresh beverage, or healthy lunch meal at the student center.",
      icon: "☕",
      available: true,
    },
    {
      id: "rw-2",
      title: "Sustainable Bamboo Cutlery Kit",
      pointsCost: 400,
      category: "Eco Merchandise",
      description: "Reusable travel dining kit crafted from 100% sustainable organic bamboo.",
      icon: "🎋",
      available: true,
    },
    {
      id: "rw-3",
      title: "Campus Bookstore 20% Discount",
      pointsCost: 300,
      category: "Academic Supplies",
      description: "Applies to textbooks, lab manuals, and certified recycled paper stationery.",
      icon: "📚",
      available: true,
    },
    {
      id: "rw-4",
      title: "Plant a Verified Native Tree Pledge",
      pointsCost: 500,
      category: "Environmental Action",
      description: "Directly funds the planting and geotagged tracking of a native tree sapling on campus grounds.",
      icon: "🌳",
      available: true,
    },
    {
      id: "rw-5",
      title: "Recycled Organic Cotton Tote",
      pointsCost: 350,
      category: "Zero-Waste Lifestyle",
      description: "Heavy-duty reusable grocery tote woven entirely from post-consumer recycled fiber.",
      icon: "👜",
      available: true,
    },
    {
      id: "rw-6",
      title: "Solar Mobile Charging Station Pass",
      pointsCost: 200,
      category: "Campus Tech",
      description: "Unlimited fast charging reservation at any campus solar kiosk for 30 days.",
      icon: "⚡",
      available: true,
    },
  ]);

  // Claim voucher modal state
  const [claimedReward, setClaimedReward] = useState<{ title: string; code: string } | null>(null);

  // Feature 4: Interactive Recycling Activity Tracking Simulation
  const handleSimulateDeposit = () => {
    const categories: Array<"Plastic" | "Metal" | "Paper"> = ["Plastic", "Metal", "Paper"];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomGrams = Math.floor(Math.random() * 250) + 120;
    const pointsAwarded = Math.round(randomGrams * 0.1);

    const newActivity: RecyclingActivity = {
      id: "act-" + Date.now(),
      timestamp: "Just now",
      station: "Smart Bin Node 01 (Campus Hub)",
      category: randomCategory,
      weightGrams: randomGrams,
      confidence: 99.2,
      pointsEarned: pointsAwarded,
      formula: `${randomGrams}g × 0.10 (${randomCategory} Rate) = +${pointsAwarded} PTS`,
    };

    // Update activity history
    setActivities((prev) => [newActivity, ...prev]);
    // Update points balance
    setPointsBalance((prev) => prev + pointsAwarded);
    setLifetimePoints((prev) => prev + pointsAwarded);

    // Update weight & category stats
    setCategoryStats((prev) => {
      const key = randomCategory.toLowerCase() as "plastic" | "metal" | "paper";
      return {
        ...prev,
        [key]: {
          ...prev[key],
          weightKg: parseFloat((prev[key].weightKg + randomGrams / 1000).toFixed(2)),
          count: prev[key].count + 1,
        },
      };
    });

    // Push notification
    const newNotif: NotificationItem = {
      id: "notif-" + Date.now(),
      title: "New Recycling Activity Verified!",
      message: `+${pointsAwarded} EcoPoints awarded for ${randomGrams}g ${randomCategory} deposit.`,
      time: "Just now",
      unread: true,
      type: "deposit",
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Feature 12: Reward Points Redemption Handler
  const handleRedeemReward = (reward: RewardItem) => {
    if (pointsBalance < reward.pointsCost) {
      alert("Insufficient points balance for this reward.");
      return;
    }

    setPointsBalance((prev) => prev - reward.pointsCost);
    const voucherCode = `ECO-${Math.floor(100000 + Math.random() * 900000)}`;
    setClaimedReward({ title: reward.title, code: voucherCode });

    // Add notification
    setNotifications((prev) => [
      {
        id: "notif-" + Date.now(),
        title: "Reward Points Redeemed!",
        message: `Claim code ${voucherCode} generated for ${reward.title}.`,
        time: "Just now",
        unread: true,
        type: "reward",
      },
      ...prev,
    ]);
  };

  // Feature 1: Save User Profile Handler
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(tempProfile);
    if (typeof window !== "undefined") {
      localStorage.setItem("recycle_user_name", tempProfile.name);
      localStorage.setItem("recycle_user_email", tempProfile.email);
    }
    setIsEditProfileOpen(false);
  };

  // Feature 2: Refresh Dynamic QR Token Handler
  const handleRefreshQr = () => {
    setQrToken(`SR-9842-SESSION-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  // Filter activities
  const filteredActivities = activities.filter((act) => {
    if (historyFilter === "All") return true;
    return act.category === historyFilter;
  });

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Drawer options navigation handler
  const handleNavClick = (sectionId: string) => {
    setActiveNav(sectionId);
    setIsSideDrawerOpen(false);
    if (sectionId === "qr-pass") {
      setIsQrModalOpen(true);
      return;
    }
    if (sectionId === "profile") {
      setTempProfile(profile);
      setIsEditProfileOpen(true);
      return;
    }
    if (sectionId === "notifications") {
      setIsNotificationsOpen(true);
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Navigation Items array for side drawer & desktop sidebar
  const navItems = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard, tag: "Live" },
    { id: "profile", label: "User Profile Management", icon: User, action: "modal" },
    { id: "qr-pass", label: "QR Identification Pass", icon: Smartphone, action: "modal" },
    { id: "classification", label: "Waste Classification", icon: Layers, tag: "AI 99%" },
    { id: "activity", label: "Activity Tracking", icon: Activity, tag: "Real-time" },
    { id: "weight", label: "Weight Tracking", icon: Scale, tag: `${totalWeightKg} kg` },
    { id: "points", label: "Reward Points & Balance", icon: Coins, tag: `${pointsBalance} PTS` },
    { id: "history", label: "Recycling History", icon: History },
    { id: "notifications", label: "Notifications & Updates", icon: Bell, badge: unreadCount },
    { id: "impact", label: "Impact & Environment", icon: Leaf },
    { id: "redemption", label: "Rewards Redemption", icon: Gift, tag: "Store" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-[#22C55E] selection:text-white antialiased">
      
      {/* =========================================================================
          TOP NAVBAR: White & Green Theme with Hamburger for Side Drawer
          ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Mobile Drawer Trigger + Brand */}
          <div className="flex items-center gap-3">
            {/* Hamburger button for mobile side drawer */}
            <button
              type="button"
              onClick={() => setIsSideDrawerOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200 transition-colors cursor-pointer"
              aria-label="Open navigation drawer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Brand Logo & Studio Identifier */}
            <Link
              href={ROUTES.home}
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20 group-hover:bg-emerald-700 transition-colors">
                <Recycle className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 font-bold tracking-tight text-base text-slate-900">
                  <span>SMART RECYCLE</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <span className="text-[11px] font-mono tracking-wider text-emerald-700 font-semibold uppercase">
                  Recycle Studio
                </span>
              </div>
            </Link>

            {/* Live Station Status Pill */}
            <div className="hidden xl:flex items-center gap-2 ml-4 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-medium text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Campus Node 01: Connected</span>
            </div>
          </div>

          {/* Right: Quick Deposit Simulation, QR Pass, Notifications, User Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Deposit Simulation Button (Feature 4) */}
            <button
              onClick={handleSimulateDeposit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-sm hover:shadow-md cursor-pointer"
              title="Simulate a real-time smart bin deposit to test weight & points"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Simulate Deposit</span>
              <span className="sm:hidden">Deposit</span>
            </button>

            {/* QR Code Pass Trigger Button (Feature 2) */}
            <button
              onClick={() => setIsQrModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 transition-all cursor-pointer"
              title="Open QR Identification Pass"
            >
              <QrCode className="w-4 h-4 text-emerald-600" />
              <span className="hidden md:inline">QR Pass</span>
            </button>

            {/* Feature 9: Notifications & Updates Bell */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                aria-label="Open notifications and updates"
                className="p-2 rounded-xl bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-slate-600 hover:text-emerald-700 transition-colors relative cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown Panel (Feature 9) */}
              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.96 }}
                    className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 z-50 overflow-hidden"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                          Notifications &amp; Updates
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                        }}
                        className="text-[11px] text-slate-500 hover:text-emerald-700 transition-colors font-medium cursor-pointer"
                      >
                        Mark all read
                      </button>
                    </div>

                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3 rounded-xl border text-xs transition-colors ${
                            n.unread
                              ? "bg-emerald-50/70 border-emerald-200"
                              : "bg-slate-50 border-slate-100"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-slate-900">{n.title}</span>
                            <span className="text-[10px] font-mono text-slate-500">{n.time}</span>
                          </div>
                          <p className="text-slate-600 text-[11px] leading-relaxed">{n.message}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Feature 1: User Profile Quick Avatar */}
            <button
              onClick={() => {
                setTempProfile(profile);
                setIsEditProfileOpen(true);
              }}
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-xl bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 transition-colors cursor-pointer"
              title="Edit User Profile"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                {profile.avatarInitials}
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-slate-800">
                {profile.name.split(" ")[0]}
              </span>
            </button>

            {/* Logout to landing page */}
            <Link
              href={ROUTES.login}
              className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 transition-colors"
              title="Sign Out to Login"
            >
              <LogOut className="w-4 h-4" />
            </Link>

          </div>
        </div>
      </header>

      {/* =========================================================================
          MAIN CONTAINER WITH DUAL-COLUMN LAYOUT (DESKTOP SIDEBAR + CONTENT)
          ========================================================================= */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex-1 flex gap-8">
        
        {/* =========================================================================
            DESKTOP SIDEBAR / SIDE DRAWER (Visible on lg screens)
            ========================================================================= */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-20 bg-white border border-slate-200/90 rounded-3xl p-5 shadow-xs space-y-6">
            
            {/* Recycler Profile Card Snippet */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-200/80">
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white font-bold text-sm flex items-center justify-center shadow-md shadow-emerald-600/20">
                  {profile.avatarInitials}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 leading-tight">
                    {profile.name}
                  </h3>
                  <span className="text-[11px] font-mono text-emerald-800 font-semibold">
                    {profile.studentId}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-emerald-200/60">
                <span className="text-slate-600">Points Balance</span>
                <span className="font-bold font-mono text-emerald-700">{pointsBalance} PTS</span>
              </div>
            </div>

            {/* Side Drawer Navigation Options List */}
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-600 font-bold px-3 mb-2">
                Studio Drawer Options
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/70"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-emerald-600"}`} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive ? "bg-white text-emerald-700" : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {item.badge}
                      </span>
                    )}

                    {item.tag && (
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                        isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                      }`}>
                        {item.tag}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Sidebar Quick Simulation & Actions */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <button
                onClick={handleSimulateDeposit}
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 text-emerald-600" />
                <span>Simulate Bin Deposit</span>
              </button>

              <button
                onClick={() => setIsQrModalOpen(true)}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4 text-slate-600" />
                <span>Open QR Identity Pass</span>
              </button>
            </div>

            {/* Sign out link */}
            <div className="pt-2">
              <Link
                href={ROUTES.login}
                className="w-full py-2 px-3 rounded-xl text-xs font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center gap-2 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out of Studio</span>
              </Link>
            </div>

          </div>
        </aside>

        {/* =========================================================================
            MOBILE SLIDE-OUT DRAWER (Modal Drawer)
            ========================================================================= */}
        <AnimatePresence>
          {isSideDrawerOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSideDrawerOpen(false)}
                className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
              />

              {/* Slide Drawer Panel */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 250 }}
                className="relative w-80 max-w-[85%] bg-white h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto z-10"
              >
                <div>
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                        <Recycle className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900 leading-none">
                          SMART RECYCLE
                        </div>
                        <span className="text-[10px] font-mono text-emerald-700 font-semibold uppercase">
                          Studio Drawer
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsSideDrawerOpen(false)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Recycler Profile Mini Card */}
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center text-xs">
                        {profile.avatarInitials}
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-900">{profile.name}</h4>
                        <div className="text-[10px] font-mono text-emerald-800 font-semibold">
                          {pointsBalance} PTS Available
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Drawer Navigation Links */}
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-600 font-bold px-3 mb-2">
                      Navigation Options
                    </div>
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeNav === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleNavClick(item.id)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            isActive
                              ? "bg-emerald-600 text-white"
                              : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-emerald-600"}`} />
                            <span>{item.label}</span>
                          </div>
                          {item.tag && (
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                              isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                            }`}>
                              {item.tag}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Drawer Footer Actions */}
                <div className="pt-6 border-t border-slate-100 space-y-2 mt-6">
                  <button
                    onClick={() => {
                      setIsSideDrawerOpen(false);
                      handleSimulateDeposit();
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Simulate Bin Deposit</span>
                  </button>

                  <Link
                    href={ROUTES.login}
                    className="w-full py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 flex items-center justify-center gap-2 border border-slate-200"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out to Login</span>
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* =========================================================================
            MAIN CONTENT AREA (White and Green Theme for High Visibility)
            ========================================================================= */}
        <main className="flex-1 space-y-8 min-w-0" id="overview">
          
          {/* Welcome User Greeting Banner with Active Username */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-emerald-200/90 shadow-xs">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Active Recycler Session
                </span>
                <span className="text-xs text-slate-500 font-mono">• Node 01 Connected</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                <span>Welcome back, <span className="text-emerald-700 font-bold">{profile.name}</span></span>
                <span className="inline-block">👋</span>
              </h1>
              <p className="text-xs text-slate-600 mt-1">
                Your smart recycling studio profile and real-time smart bin telemetry are loaded and active.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleSimulateDeposit}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold font-mono flex items-center gap-2 transition-all shadow-xs cursor-pointer"
                title="Simulate a real-time smart bin deposit"
              >
                <Plus className="w-4 h-4" />
                <span>Simulate Deposit</span>
              </button>
            </div>
          </div>

          {/* =========================================================================
              SECTION 1: User Profile Management, Points Balance & Weight Tracking
              (Features 1, 2, 5, 6)
              ========================================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            
            {/* Card 1: User Profile Management & QR Code-Based Identification (Feature 1 & 2) */}
            <div id="profile" className="md:col-span-12 xl:col-span-4 rounded-3xl bg-white border border-emerald-200/90 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full pointer-events-none" />

              <div>
                {/* Feature 1 Heading: User Profile Management */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono text-emerald-700 uppercase tracking-wider font-bold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    <span>User Profile Management</span>
                  </span>
                  <button
                    onClick={() => {
                      setTempProfile(profile);
                      setIsEditProfileOpen(true);
                    }}
                    className="text-xs font-medium text-slate-500 hover:text-emerald-700 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Profile</span>
                  </button>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200">
                    {profile.tier}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    UID: {profile.studentId}
                  </span>
                </div>

                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
                  {profile.name}
                </h1>
                <p className="text-xs text-slate-600 mb-5 leading-relaxed">
                  {profile.department}
                </p>
              </div>

              {/* Feature 2: QR Code-Based Identification Quick Trigger */}
              <div 
                id="qr-pass"
                onClick={() => setIsQrModalOpen(true)}
                className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/90 hover:border-emerald-400 flex items-center justify-between cursor-pointer transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span>QR Code Identification</span>
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Scan at smart bin to bind deposit
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>

            {/* Card 2: Feature 6: Reward Points & Balance */}
            <div id="points" className="md:col-span-6 xl:col-span-4 rounded-3xl bg-white border border-slate-200/90 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-600 font-bold flex items-center gap-1.5">
                    <Coins className="w-4 h-4 text-emerald-600" />
                    <span>Reward Points &amp; Balance</span>
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-extrabold text-slate-900 font-mono tracking-tight">
                    {pointsBalance.toLocaleString()}
                  </span>
                  <span className="text-sm font-bold text-emerald-600 font-mono">PTS</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Available spendable EcoReward points balance for redemption marketplace
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-600">Lifetime Points Earned:</span>
                <span className="text-slate-900 font-bold">{lifetimePoints.toLocaleString()} PTS</span>
              </div>
            </div>

            {/* Card 3: Feature 5: Recycled Waste Weight Tracking */}
            <div id="weight" className="md:col-span-6 xl:col-span-4 rounded-3xl bg-white border border-slate-200/90 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-600 font-bold flex items-center gap-1.5">
                    <Scale className="w-4 h-4 text-sky-600" />
                    <span>Recycled Waste Weight Tracking</span>
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
                    <Scale className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-extrabold text-slate-900 font-mono tracking-tight">
                    {totalWeightKg}
                  </span>
                  <span className="text-sm font-bold text-sky-600 font-mono">kg</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Verified physical deposit mass measured by calibrated strain-gauge sensors
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-600">Weekly Recycling Velocity:</span>
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  +4.2 kg this week
                </span>
              </div>
            </div>

          </div>

          {/* =========================================================================
              SECTION 2: Waste Type Classification (Feature 3)
              ========================================================================= */}
          <section id="classification" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Waste Type Classification (Plastic, Metal, Paper, General Waste)</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Real-time optical AI classification breakdown and mass distribution
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                AI Camera Inference: 98.8% Average Accuracy
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Plastic Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 transition-colors shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-900">Plastic (PET / HDPE)</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                    {categoryStats.plastic.accuracy}% Match
                  </span>
                </div>
                <div className="text-2xl font-bold font-mono text-slate-900 mb-1">
                  {categoryStats.plastic.weightKg} <span className="text-xs font-normal text-slate-600">kg</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600 mt-3 pt-2 border-t border-slate-100">
                  <span>Items: {categoryStats.plastic.count}</span>
                  <span className="text-emerald-700 font-medium">Optimal Purity</span>
                </div>
              </div>

              {/* Metal Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-400 transition-colors shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-900">Metal (Aluminum &amp; Steel)</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-semibold">
                    {categoryStats.metal.accuracy}% Match
                  </span>
                </div>
                <div className="text-2xl font-bold font-mono text-slate-900 mb-1">
                  {categoryStats.metal.weightKg} <span className="text-xs font-normal text-slate-600">kg</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600 mt-3 pt-2 border-t border-slate-100">
                  <span>Items: {categoryStats.metal.count}</span>
                  <span className="text-sky-700 font-medium">High Value</span>
                </div>
              </div>

              {/* Paper Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-colors shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-900">Paper (Cardboard &amp; Pulp)</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                    {categoryStats.paper.accuracy}% Match
                  </span>
                </div>
                <div className="text-2xl font-bold font-mono text-slate-900 mb-1">
                  {categoryStats.paper.weightKg} <span className="text-xs font-normal text-slate-600">kg</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600 mt-3 pt-2 border-t border-slate-100">
                  <span>Items: {categoryStats.paper.count}</span>
                  <span className="text-amber-700 font-medium">Clean Pulp</span>
                </div>
              </div>

              {/* General Waste Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-400 transition-colors shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-900">General Waste (Refuse)</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                    {categoryStats.general.accuracy}% Match
                  </span>
                </div>
                <div className="text-2xl font-bold font-mono text-slate-900 mb-1">
                  {categoryStats.general.weightKg} <span className="text-xs font-normal text-slate-600">kg</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600 mt-3 pt-2 border-t border-slate-100">
                  <span>Items: {categoryStats.general.count}</span>
                  <span className="text-slate-600 font-medium">Non-Recyclable</span>
                </div>
              </div>

            </div>
          </section>

          {/* =========================================================================
              SECTION 3: Recycling Activity Tracking (Feature 4) & Notifications (Feature 9)
              ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            
            {/* Feature 4: Recycling Activity Tracking */}
            <div id="activity" className="lg:col-span-7 p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Activity className="w-4 h-4 text-emerald-600" />
                      <h2 className="text-base sm:text-lg font-bold text-slate-900">
                        Recycling Activity Tracking
                      </h2>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                        LIVE
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Monitors active smart bin connection, session streaks, and hardware telemetry events
                    </p>
                  </div>

                  {/* Test Simulation Button */}
                  <button
                    onClick={handleSimulateDeposit}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold font-mono bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-sm cursor-pointer self-start sm:self-center shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Simulate Deposit</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Station Node</span>
                    </div>
                    <div className="text-xs font-bold text-slate-900">Node 01: Campus Quad</div>
                    <div className="text-[10px] font-mono text-emerald-700 font-semibold mt-1">ESP32: 100% Signal</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 mb-1">
                      <Flame className="w-3.5 h-3.5 text-amber-600" />
                      <span>Active Streak</span>
                    </div>
                    <div className="text-xs font-bold text-slate-900">7 Days Active</div>
                    <div className="text-[10px] font-mono text-amber-700 font-semibold mt-1">Multiplier: 1.25x</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 mb-1">
                      <Clock className="w-3.5 h-3.5 text-sky-600" />
                      <span>Latest Activity</span>
                    </div>
                    <div className="text-xs font-bold text-slate-900">{activities[0]?.timestamp || "Today"}</div>
                    <div className="text-[10px] font-mono text-sky-700 font-semibold mt-1">+{activities[0]?.pointsEarned || 25} PTS Logged</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-600 font-mono flex items-center justify-between">
                <span>Smart Bin Sensor Link: ACTIVE</span>
                <span className="text-emerald-700 font-bold">Synchronized</span>
              </div>
            </div>

            {/* Feature 9: Notifications & Updates Card */}
            <div id="notifications" className="lg:col-span-5 p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-emerald-600" />
                    <h2 className="text-base font-bold text-slate-900">
                      Notifications &amp; Updates
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                    }}
                    className="text-xs text-slate-500 hover:text-emerald-700 transition-colors font-medium cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>

                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {notifications.slice(0, 3).map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-2xl border text-xs transition-colors ${
                        n.unread
                          ? "bg-emerald-50/70 border-emerald-200"
                          : "bg-slate-50 border-slate-100"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-semibold text-slate-900">{n.title}</span>
                        <span className="text-[10px] font-mono text-slate-500">{n.time}</span>
                      </div>
                      <p className="text-slate-600 text-[11px] leading-relaxed">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-600 flex items-center justify-between">
                <span>Total Updates: {notifications.length}</span>
                <span className="text-emerald-700 font-bold">{unreadCount} Unread</span>
              </div>
            </div>

          </div>

          {/* =========================================================================
              SECTION 4: Impact Statistics & Environmental Contribution (Features 10 & 11)
              ========================================================================= */}
          <section id="impact" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-emerald-600" />
                  <span>Recycling Impact Statistics &amp; Environmental Contribution Tracking</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Calculated lifecycle assessment metrics and campus sustainability contribution benchmarks
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5 font-bold">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                <span>Rank #4 on Campus Leaderboard (Top 3% of Recyclers)</span>
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* CO2 Offset */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-center gap-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <TreePine className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900 font-mono">68.4 kg</div>
                  <div className="text-[11px] text-slate-600">CO₂ Offset Prevented</div>
                </div>
              </div>

              {/* Energy Conserved */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-center gap-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900 font-mono">142 kWh</div>
                  <div className="text-[11px] text-slate-600">Energy Conserved</div>
                </div>
              </div>

              {/* Water Spared */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-center gap-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                  <Droplet className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900 font-mono">310 L</div>
                  <div className="text-[11px] text-slate-600">Water Spared</div>
                </div>
              </div>

              {/* Landfill Space Spared */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-center gap-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900 font-mono">0.18 m³</div>
                  <div className="text-[11px] text-slate-600">Landfill Space Saved</div>
                </div>
              </div>

            </div>

            {/* Feature 11: Environmental Contribution Tracking Progress Bar */}
            <div id="contribution" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-slate-900">Monthly Environmental Contribution Goal (40 kg)</span>
                <span className="text-emerald-700 font-mono font-bold">{totalWeightKg} kg / 40.0 kg (78% Completed)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full transition-all duration-500" style={{ width: "78%" }} />
              </div>
            </div>
          </section>

          {/* =========================================================================
              SECTION 5: Recycling History & Points Earned Per Activity (Features 7 & 8)
              ========================================================================= */}
          <section id="history" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <History className="w-4 h-4 text-emerald-600" />
                  <span>Recycling History &amp; Points Earned Per Recycling Activity</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Full chronological activity ledger displaying per-deposit mass and points calculations
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
                {["All", "Plastic", "Metal", "Paper"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setHistoryFilter(cat)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                      historyFilter === cat
                        ? "bg-emerald-600 text-white font-bold shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* History Ledger Table */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-mono border-b border-slate-200 uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="py-3.5 px-4 font-semibold">Date &amp; Station</th>
                      <th className="py-3.5 px-4 font-semibold">Waste Category</th>
                      <th className="py-3.5 px-4 font-semibold">Verified Weight</th>
                      <th className="py-3.5 px-4 font-semibold">AI Confidence</th>
                      <th className="py-3.5 px-4 font-semibold">Points Earned Per Activity &amp; Formula</th>
                      <th className="py-3.5 px-4 text-right font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredActivities.map((act) => (
                      <tr key={act.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900">{act.timestamp}</div>
                          <div className="text-[11px] text-slate-600 font-mono">{act.station}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                            act.category === "Plastic"
                              ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                              : act.category === "Metal"
                              ? "bg-sky-100 text-sky-800 border border-sky-200"
                              : act.category === "Paper"
                              ? "bg-amber-100 text-amber-800 border border-amber-200"
                              : "bg-slate-100 text-slate-700 border border-slate-200"
                          }`}>
                            {act.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                          {act.weightGrams} <span className="text-[10px] font-normal text-slate-600">grams</span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-emerald-700 font-semibold">
                          {act.confidence}% Match
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-mono font-bold text-emerald-700">+{act.pointsEarned} PTS</div>
                          <div className="text-[11px] text-slate-600 font-mono">{act.formula}</div>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-bold">
                            <Check className="w-3 h-3 text-emerald-600" />
                            Verified
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* =========================================================================
              SECTION 6: Reward Points Redemption Store (Feature 12)
              ========================================================================= */}
          <section id="redemption" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Gift className="w-4 h-4 text-emerald-600" />
                  <span>Reward Points Redemption</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Exchange earned EcoReward points for verified campus perks, student discounts, and green actions
                </p>
              </div>
              <div className="text-xs font-mono text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                Available to Redeem: <strong className="text-emerald-700">{pointsBalance} PTS</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rewardsList.map((rw) => {
                const canAfford = pointsBalance >= rw.pointsCost;
                return (
                  <div
                    key={rw.id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between hover:border-emerald-300 transition-all shadow-xs hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-3xl">{rw.icon}</span>
                        <span className="text-xs font-bold font-mono px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {rw.pointsCost} PTS
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 mb-1.5">{rw.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        {rw.description}
                      </p>
                    </div>

                    <button
                      onClick={() => handleRedeemReward(rw)}
                      disabled={!canAfford}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 ${
                        canAfford
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shadow-xs"
                          : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                      }`}
                    >
                      <span>{canAfford ? "Redeem Reward Voucher" : "Need More Points"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

        </main>
      </div>

      {/* =========================================================================
          MODAL 1: QR Code-Based Identification Pass Modal (Feature 2)
          ========================================================================= */}
      <AnimatePresence>
        {isQrModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-3xl bg-white border border-slate-200 p-7 text-center shadow-2xl relative"
            >
              <button
                onClick={() => setIsQrModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-mono font-bold uppercase mb-4">
                <span>QR CODE IDENTIFICATION PASS</span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Smart Bin Digital Pass
              </h3>
              <p className="text-xs text-slate-600 mb-5">
                Scan this pass at any smart recycling bin to bind your session and claim reward points.
              </p>

              {/* Vector Simulated QR Code in clean high-contrast box */}
              <div className="w-56 h-56 mx-auto bg-white border-2 border-slate-900 rounded-2xl p-4 flex flex-col items-center justify-center relative shadow-md mb-4">
                <div className="w-full h-full border-4 border-slate-900 p-2 flex flex-col justify-between relative">
                  <div className="flex justify-between">
                    <div className="w-10 h-10 border-4 border-slate-900 p-1 flex items-center justify-center">
                      <div className="w-4 h-4 bg-slate-900" />
                    </div>
                    <div className="w-10 h-10 border-4 border-slate-900 p-1 flex items-center justify-center">
                      <div className="w-4 h-4 bg-slate-900" />
                    </div>
                  </div>

                  {/* Center Brand Icon */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md border-2 border-white">
                      <Recycle className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <div className="w-10 h-10 border-4 border-slate-900 p-1 flex items-center justify-center">
                      <div className="w-4 h-4 bg-slate-900" />
                    </div>
                    <div className="w-8 h-8 grid grid-cols-3 gap-0.5">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className={`w-2 h-2 ${i % 2 === 0 ? "bg-slate-900" : "bg-transparent"}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Session Token */}
              <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 font-mono text-xs text-slate-700 mb-4 flex items-center justify-between">
                <span className="font-semibold">{qrToken}</span>
                <button
                  onClick={handleRefreshQr}
                  title="Generate new session token"
                  className="p-1 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    alert("QR Pass image downloaded.");
                    setIsQrModalOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save to Phone</span>
                </button>
                <button
                  onClick={() => setIsQrModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: User Profile Management Editor Modal (Feature 1)
          ========================================================================= */}
      <AnimatePresence>
        {isEditProfileOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-7 shadow-2xl relative"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  <h3 className="text-lg font-bold text-slate-900">User Profile Management</h3>
                </div>
                <button
                  onClick={() => setIsEditProfileOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={tempProfile.name}
                    onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">E-mail Address</label>
                  <input
                    type="email"
                    value={tempProfile.email}
                    onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Department / Campus Division</label>
                  <input
                    type="text"
                    value={tempProfile.department}
                    onChange={(e) => setTempProfile({ ...tempProfile, department: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditProfileOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Profile</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: Claimed Reward Voucher Modal (Feature 12)
          ========================================================================= */}
      <AnimatePresence>
        {claimedReward && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-3xl bg-white border border-emerald-300 p-7 text-center shadow-2xl relative"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <CheckCircle2 className="w-7 h-7 text-emerald-600" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Reward Voucher Claimed!
              </h3>
              <p className="text-xs text-slate-600 mb-4">
                {claimedReward.title}
              </p>

              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 font-mono text-base text-emerald-800 font-bold tracking-wider mb-5">
                {claimedReward.code}
              </div>

              <p className="text-[11px] text-slate-500 mb-5 leading-relaxed">
                Present this verification claim code to campus vendors or staff to redeem your perk.
              </p>

              <button
                onClick={() => setClaimedReward(null)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Studio Footer */}
      <footer className="w-full border-t border-slate-200/90 py-5 px-4 text-center text-xs font-mono text-slate-500 bg-white mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} SMART RECYCLE • Recycle Studio Portal</span>
          <span className="text-emerald-700 font-semibold">ESP32 &amp; AI Telemetry Sync: Connected</span>
        </div>
      </footer>

    </div>
  );
}
