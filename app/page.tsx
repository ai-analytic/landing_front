'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CircleCheck as CheckCircle2, TrendingUp, Shield, Zap, Brain, TriangleAlert as AlertTriangle, DollarSign, Users, ChartBar as BarChart3, Eye, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LiveAnalysis } from '@/components/live-analysis';
import { FeatureCard } from '@/components/feature-card';
import { ROICalculator } from '@/components/roi-calculator';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning evaluates every second of your sales calls',
      metrics: '90+ Points',
    },
    {
      icon: AlertTriangle,
      title: 'Critical Error Detection',
      description: 'Instantly identify deal-breaking mistakes before they cost you revenue',
      metrics: 'Real-Time',
    },
    {
      icon: Target,
      title: 'Revenue Leak Prevention',
      description: 'Stop losing deals to preventable mistakes and poor execution',
      metrics: '40% Increase',
    },
    {
      icon: Eye,
      title: 'Total Visibility',
      description: 'Know exactly what happens on every call, every time',
      metrics: '100% Coverage',
    },
    {
      icon: BarChart3,
      title: 'Performance Tracking',
      description: 'Track team performance with granular metrics and insights',
      metrics: 'Live Dashboard',
    },
    {
      icon: Shield,
      title: 'Compliance Guard',
      description: 'Ensure every call meets your standards and regulatory requirements',
      metrics: 'Zero Risk',
    },
  ];

  const evaluationPoints = [
    'Opening Hook Quality',
    'Value Proposition Clarity',
    'Objection Handling',
    'Discovery Questions',
    'Active Listening',
    'Closing Techniques',
    'Pricing Presentation',
    'Competitor Positioning',
    'Urgency Creation',
    'Follow-up Commitment',
    'Rapport Building',
    'Pain Point Identification',
  ];

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 opacity-[0.015] pointer-events-none z-50">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Animated Mesh Gradient Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-900/30 via-purple-900/30 to-transparent blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-900/30 via-blue-900/30 to-transparent blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Navigation */}
      <nav className="relative z-40 border-b border-white/5 backdrop-blur-xl bg-black/30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <Brain className="w-8 h-8 text-blue-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                SalesAI
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Button
                className="bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl text-white"
                size="lg"
              >
                Sign In
              </Button>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Bento Grid */}
      <section className="relative z-10 pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            style={{ opacity, scale }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12"
          >
            {/* Main Hero Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-8 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-12"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent" />
              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block mb-6 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm"
                >
                  <span className="text-blue-400 text-sm font-medium flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    AI-Powered Revenue Protection
                  </span>
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
                >
                  Stop the{' '}
                  <span className="bg-gradient-to-r from-red-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
                    Revenue Leaks
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-gray-400 mb-8 max-w-2xl"
                >
                  Every sales call is either making you money or costing you
                  deals. AI analysis gives you total control over what your team
                  says, how they say it, and the revenue it generates.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button
                    size="lg"
                    className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white border-0 text-lg px-8 py-6 shadow-2xl shadow-blue-500/25"
                  >
                    Get a Free AI Audit of 10 Calls
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl text-white text-lg px-8 py-6"
                  >
                    Watch Demo
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Stats Cards */}
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl" />
                <TrendingUp className="w-8 h-8 text-blue-400 mb-3" />
                <div className="text-4xl font-bold mb-1">40%</div>
                <div className="text-gray-400 text-sm">
                  Average Revenue Increase
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl" />
                <Eye className="w-8 h-8 text-purple-400 mb-3" />
                <div className="text-4xl font-bold mb-1">90+</div>
                <div className="text-gray-400 text-sm">Evaluation Points</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Analysis Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              See{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Critical Errors
              </span>{' '}
              in Real-Time
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Watch as our AI identifies revenue-killing mistakes as they
              happen. Never lose another deal to preventable errors.
            </p>
          </motion.div>

          <LiveAnalysis />
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              Total Control Over Your{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Sales Pipeline
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Know exactly what's happening on every call. Eliminate guesswork.
              Maximize revenue.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>

          {/* Evaluation Points Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-12">
              <h3 className="text-3xl font-bold mb-8 text-center">
                90+ Critical Evaluation Points
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {evaluationPoints.map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-2 text-gray-300"
                  >
                    <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    <span className="text-sm">{point}</span>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: evaluationPoints.length * 0.05 }}
                  className="flex items-center gap-2 text-blue-400 font-medium"
                >
                  <span className="text-sm">+ 78 more points...</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              Calculate Your{' '}
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                Hidden Losses
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              See exactly how much revenue you're losing to preventable call
              mistakes right now.
            </p>
          </motion.div>

          <ROICalculator />
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-white/[0.02] backdrop-blur-xl p-12 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent" />
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Stop Losing Revenue Today
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Get your first 10 calls analyzed for free. See exactly where
                your revenue is leaking and how to plug the holes.
              </p>
              <Button
                size="lg"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white border-0 text-xl px-12 py-7 shadow-2xl shadow-blue-500/25"
              >
                Get a Free AI Audit of 10 Calls
                <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-sm text-gray-400 mt-6">
                No credit card required • 5-minute setup • See results in 24
                hours
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 backdrop-blur-xl bg-black/30 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <Brain className="w-6 h-6 text-blue-500" />
              <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                SalesAI
              </span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 SalesAI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
