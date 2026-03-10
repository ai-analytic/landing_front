'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Users, TrendingDown, Zap } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

export function ROICalculator() {
  const [salesReps, setSalesReps] = useState(10);
  const [avgDealValue, setAvgDealValue] = useState(5000);
  const [isActivated, setIsActivated] = useState(false);

  const callsPerRepPerMonth = 100;
  const currentConversionRate = 0.15;
  const errorRate = 0.35;
  const improvementRate = 0.40;

  const monthlyDeals = salesReps * callsPerRepPerMonth * currentConversionRate;
  const lostDealsToErrors = monthlyDeals * errorRate;
  const monthlyLostRevenue = lostDealsToErrors * avgDealValue;
  const annualLostRevenue = monthlyLostRevenue * 12;

  const recoveredDeals = lostDealsToErrors * improvementRate;
  const monthlyRecoveredRevenue = recoveredDeals * avgDealValue;
  const annualRecoveredRevenue = monthlyRecoveredRevenue * 12;

  const displayedLoss = isActivated ? 0 : monthlyLostRevenue;
  const displayedAnnualLoss = isActivated ? 0 : annualLostRevenue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-12"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold mb-4">Revenue Leak Calculator</h3>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Adjust the sliders to see how much revenue you're losing to
          preventable call mistakes
        </p>
      </div>

      {/* Sliders */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              <label className="text-lg font-medium">Number of Sales Reps</label>
            </div>
            <span className="text-2xl font-bold text-blue-400">
              {salesReps}
            </span>
          </div>
          <Slider
            value={[salesReps]}
            onValueChange={values => setSalesReps(values[0])}
            min={1}
            max={100}
            step={1}
            className="mb-2"
          />
          <p className="text-sm text-gray-500">
            {salesReps * callsPerRepPerMonth} calls per month
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-purple-400" />
              <label className="text-lg font-medium">Average Deal Value</label>
            </div>
            <span className="text-2xl font-bold text-purple-400">
              ${avgDealValue.toLocaleString()}
            </span>
          </div>
          <Slider
            value={[avgDealValue]}
            onValueChange={values => setAvgDealValue(values[0])}
            min={1000}
            max={50000}
            step={1000}
            className="mb-2"
          />
          <p className="text-sm text-gray-500">Per closed deal</p>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Monthly Loss */}
        <motion.div
          animate={{
            scale: isActivated ? 0.95 : 1,
          }}
          className="relative overflow-hidden rounded-2xl border border-red-500/30 bg-gradient-to-br from-red-500/10 to-red-900/10 backdrop-blur-sm p-6"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-5 h-5 text-red-400" />
              <span className="text-sm text-gray-400">Monthly Losses</span>
            </div>
            <motion.div
              key={displayedLoss}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-bold text-red-400 mb-2"
            >
              ${displayedLoss.toLocaleString()}
            </motion.div>
            <p className="text-sm text-gray-500">
              From {Math.round(lostDealsToErrors)} lost deals/month
            </p>
          </div>
        </motion.div>

        {/* Annual Loss */}
        <motion.div
          animate={{
            scale: isActivated ? 0.95 : 1,
          }}
          className="relative overflow-hidden rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-orange-900/10 backdrop-blur-sm p-6"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="w-5 h-5 text-orange-400" />
              <span className="text-sm text-gray-400">Annual Losses</span>
            </div>
            <motion.div
              key={displayedAnnualLoss}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-bold text-orange-400 mb-2"
            >
              ${displayedAnnualLoss.toLocaleString()}
            </motion.div>
            <p className="text-sm text-gray-500">
              Total yearly revenue leak
            </p>
          </div>
        </motion.div>

        {/* Potential Recovery */}
        <motion.div
          animate={{
            scale: isActivated ? 1.05 : 1,
            borderColor: isActivated
              ? 'rgba(34, 197, 94, 0.5)'
              : 'rgba(34, 197, 94, 0.3)',
          }}
          className="relative overflow-hidden rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-500/10 to-green-900/10 backdrop-blur-sm p-6"
        >
          {isActivated && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-green-500/20 blur-xl" />
            </motion.div>
          )}
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-green-400" />
              <span className="text-sm text-gray-400">Recoverable</span>
            </div>
            <motion.div
              key={isActivated ? 'activated' : 'not-activated'}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-bold text-green-400 mb-2"
            >
              ${monthlyRecoveredRevenue.toLocaleString()}
            </motion.div>
            <p className="text-sm text-gray-500">
              Per month with AI analysis
            </p>
          </div>
        </motion.div>
      </div>

      {/* Activation Button */}
      <div className="text-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            size="lg"
            onClick={() => setIsActivated(!isActivated)}
            className={`group relative text-xl px-12 py-7 overflow-hidden ${
              isActivated
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500'
            } text-white border-0 shadow-2xl`}
          >
            {isActivated ? (
              <>
                <Zap className="w-6 h-6 mr-2" />
                AI Analysis Activated!
              </>
            ) : (
              <>
                Activate AI Analysis
                <Zap className="w-6 h-6 ml-2 group-hover:rotate-12 transition-transform" />
              </>
            )}
          </Button>
        </motion.div>

        {isActivated && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30"
          >
            <div className="text-2xl font-bold text-green-400 mb-2">
              Revenue Leak Eliminated!
            </div>
            <div className="text-gray-300 mb-4">
              You could recover{' '}
              <span className="text-green-400 font-bold">
                ${annualRecoveredRevenue.toLocaleString()}
              </span>{' '}
              per year by preventing critical call errors
            </div>
            <Button
              size="lg"
              className="bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-xl text-white"
            >
              Get Your Free Audit Now
            </Button>
          </motion.div>
        )}

        {!isActivated && (
          <p className="text-sm text-gray-500 mt-4">
            See what happens when you stop the revenue leaks
          </p>
        )}
      </div>
    </motion.div>
  );
}
