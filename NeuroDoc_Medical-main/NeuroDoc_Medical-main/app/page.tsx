"use client";

import { motion } from "framer-motion";
import { FeatureBentoGrid } from "./_components/FeatureBentoGrid";
import { UserButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Sun, Moon, ArrowRight, UserPlus, Heart, Zap, FileText, Activity } from "lucide-react"; 
import { useState, useEffect } from "react";

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function HeroSectionOne() {
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 min-h-screen pt-6 lg:pt-12 px-4 sm:px-6 md:px-12">
      
      <Navbar />

      {/* Decorative Blurred Spheres */}
      <div className="absolute top-10 left-1/4 h-64 w-64 bg-amber-200/20 dark:bg-amber-800/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 bg-teal-300/10 dark:bg-teal-700/10 rounded-full blur-[150px]" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl text-center space-y-6 md:space-y-8 lg:space-y-12">
        
        {/* Hero Title */}
        <motion.h1 
          className="mx-auto max-w-4xl text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span 
            variants={itemVariants} 
            className="block text-gray-900 dark:text-gray-100"
          >
            Neuro-Doc: Your AI Health Companion
          </motion.span>
          <motion.span 
            variants={itemVariants} 
            className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 dark:from-indigo-400 dark:to-pink-300"
          >
            for Smarter, Connected Care.
          </motion.span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mx-auto max-w-3xl text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
        >
          Neuro-Doc integrates <strong>AI consultations</strong>, <strong>health tracking</strong>, and <strong>verified doctor connections</strong>—simplifying your path to proactive and personalized well-being.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/sign-in" className="w-full sm:w-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button 
                className="w-full sm:w-56 h-12 text-lg bg-gradient-to-r from-indigo-700 to-purple-600 hover:from-indigo-800 hover:to-purple-700 text-white font-bold shadow-xl shadow-indigo-500/30 transition-all duration-300 dark:from-purple-600 dark:to-pink-500 dark:shadow-pink-500/20"
              >
                Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button 
                variant="outline" 
                className="w-full sm:w-56 h-12 text-lg border-2 border-indigo-400 text-indigo-600 bg-white/50 hover:bg-indigo-50 dark:border-indigo-600 dark:text-indigo-400 dark:bg-gray-800/50 dark:hover:bg-gray-800 transition-all"
              >
                View Demo Dashboard
              </Button>
            </motion.div>
          </Link>
        </motion.div>

        {/* How It Works Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="mt-16 lg:mt-24"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 lg:mb-10">How It Works in 6 Steps</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            <StepCard icon={UserPlus} title="Secure Onboarding" number={1} accentColor="text-indigo-600" description="Create your account and securely set up your personalized health profile." />
            <StepCard icon={Activity} title="Real-Time Health Vitals" number={2} accentColor="text-teal-600" description="Input and track vitals, symptoms, and medical history for accurate recommendations." />
            <StepCard icon={Zap} title="Instant AI Consultation" number={3} accentColor="text-purple-600" description="Engage with our AI assistant for immediate triage and preliminary health insights." />
            <StepCard icon={Heart} title="Verified Doctor Match" number={4} accentColor="text-pink-600" description="Get matched with highly qualified, specialty-verified healthcare professionals." />
            <StepCard icon={FileText} title="Continuous Monitoring" number={5} accentColor="text-orange-600" description="Track ongoing health metrics and receive timely reminders for medication and check-ups." />
            <StepCard icon={ArrowRight} title="Actionable Insights" number={6} accentColor="text-red-600" description="Review detailed reports and AI-driven summaries directly in your dashboard." />
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.2 }}
          className="mt-16 flex flex-col items-center text-sm text-gray-500 dark:text-gray-400"
        >
          <span className="mb-2">Scroll to discover features</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="h-5 w-5 border-2 border-indigo-500 dark:border-purple-400 rounded-full"
          />
        </motion.div>
      </div>

      <FeatureBentoGrid />
    </div>
  );
}

// Step Card
const StepCard = ({ icon: Icon, title, description, number, accentColor }: any) => {
  return (
      <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, delay: number * 0.1 }}
          whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(124, 58, 237, 0.2)" }}
          className="relative p-6 md:p-8 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl text-left shadow-md transition-all duration-300"
      >
          <div className={`absolute -top-3 -left-3 w-8 h-8 flex items-center justify-center rounded-full text-white font-bold text-sm`}
              style={{ backgroundColor: accentColor.replace('text', 'bg') }}
          >
              {number}
          </div>
          <div className={`flex items-center gap-3 mb-3 ${accentColor}`}>
              <Icon size={24} />
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
          </div>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
      </motion.div>
  );
};

// Navbar
const Navbar = () => {
  const { user } = useUser();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
      const storedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
          setIsDark(true);
          document.documentElement.classList.add("dark");
      } else {
          document.documentElement.classList.remove("dark");
      }
  }, []);

  const toggleTheme = () => {
      const newState = !isDark;
      setIsDark(newState);
      localStorage.setItem('theme', newState ? 'dark' : 'light');
      if (newState) document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
  };

  return (
    <nav className="sticky top-0 z-50 flex w-full items-center justify-between border-b border-gray-100/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg px-4 sm:px-6 md:px-12 py-4 md:py-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-400 shadow-md" />
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">Neuro-Doc</h1>
      </div>

      <div className="flex gap-4 items-center">
        {user && (
            <div className="hidden sm:flex gap-6 text-sm md:text-base">
                <Link href="/dashboard" className="font-medium text-gray-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-purple-400 transition">Dashboard</Link>
                <Link href="/features" className="font-medium text-gray-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-purple-400 transition">Features</Link>
                <Link href="/about" className="font-medium text-gray-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-purple-400 transition">About</Link>
            </div>
        )}
        
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            size="sm"
            variant="outline"
            className="w-8 h-8 p-0 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-transform"
            onClick={toggleTheme}
          >
            {isDark ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-indigo-500" />}
          </Button>
        </motion.div>

        {!user ? (
          <Link href="/sign-in">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-transform">Login</Button>
            </motion.div>
          </Link>
        ) : (
          <div className="flex gap-3 items-center">
            <UserButton afterSignOutUrl="/" />
          </div>
        )}
      </div>
    </nav>
  );
};
