'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TriangleAlert as AlertTriangle, CircleCheck as CheckCircle2, Circle as XCircle } from 'lucide-react';

interface TranscriptLine {
  speaker: string;
  text: string;
  time: string;
  hasError?: boolean;
  errorType?: string;
  errorMessage?: string;
}

export function LiveAnalysis() {
  const [currentLine, setCurrentLine] = useState(0);
  const [visibleLines, setVisibleLines] = useState<TranscriptLine[]>([]);

  const transcript: TranscriptLine[] = [
    {
      speaker: 'Rep',
      text: "Hi, this is John from SalesForce. How are you doing today?",
      time: '0:03',
    },
    {
      speaker: 'Prospect',
      text: "I'm doing okay, pretty busy though.",
      time: '0:06',
    },
    {
      speaker: 'Rep',
      text: "I understand you're busy. I'll just take a quick minute to tell you about our amazing product that everyone is buying...",
      time: '0:09',
      hasError: true,
      errorType: 'Critical',
      errorMessage: 'Failed to acknowledge prospect\'s time constraint. Generic pitch without discovery.',
    },
    {
      speaker: 'Prospect',
      text: "Look, I really don't have time for this right now.",
      time: '0:15',
    },
    {
      speaker: 'Rep',
      text: "But wait, we have a special discount this week! You're going to love our features like...",
      time: '0:18',
      hasError: true,
      errorType: 'Critical',
      errorMessage: 'Ignored prospect\'s objection. Pushed features before establishing value or pain points.',
    },
    {
      speaker: 'Prospect',
      text: "I'm not interested. Thanks anyway.",
      time: '0:24',
    },
    {
      speaker: 'Rep',
      text: "Are you sure? The price is really good and...",
      time: '0:26',
      hasError: true,
      errorType: 'Deal Breaker',
      errorMessage: 'Failed to respect prospect\'s decision. Desperate closing attempt without value demonstration.',
    },
    {
      speaker: 'System',
      text: "Call ended - Prospect hung up",
      time: '0:28',
    },
  ];

  useEffect(() => {
    if (currentLine < transcript.length) {
      const timer = setTimeout(() => {
        setVisibleLines(prev => [...prev, transcript[currentLine]]);
        setCurrentLine(prev => prev + 1);
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      const resetTimer = setTimeout(() => {
        setCurrentLine(0);
        setVisibleLines([]);
      }, 5000);

      return () => clearTimeout(resetTimer);
    }
  }, [currentLine]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl"
    >
      {/* Header */}
      <div className="border-b border-white/10 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Live Call Analysis</h3>
            <p className="text-gray-400">
              Watch AI detect critical errors in real-time
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm text-gray-400">Recording</span>
          </div>
        </div>
      </div>

      {/* Transcript Container */}
      <div className="p-6 min-h-[500px] max-h-[600px] overflow-y-auto">
        <AnimatePresence>
          {visibleLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 last:mb-0"
            >
              {line.speaker !== 'System' ? (
                <div
                  className={`relative ${
                    line.hasError
                      ? 'border-2 border-red-500/50 rounded-xl p-4 bg-red-500/5'
                      : ''
                  }`}
                >
                  {line.hasError && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute -top-3 -right-3 z-10"
                    >
                      <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg shadow-red-500/50">
                        <AlertTriangle className="w-3 h-3" />
                        {line.errorType}
                      </div>
                    </motion.div>
                  )}

                  {line.hasError && (
                    <motion.div
                      className="absolute inset-0 rounded-xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.5, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <div className="absolute inset-0 rounded-xl bg-red-500/20 blur-xl" />
                    </motion.div>
                  )}

                  <div className="relative">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-sm font-bold ${
                          line.speaker === 'Rep'
                            ? 'text-blue-400'
                            : 'text-purple-400'
                        }`}
                      >
                        {line.speaker}
                      </span>
                      <span className="text-xs text-gray-500">{line.time}</span>
                    </div>
                    <p className="text-gray-200">{line.text}</p>

                    {line.hasError && line.errorMessage && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ delay: 0.3 }}
                        className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg"
                      >
                        <div className="flex items-start gap-2">
                          <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-red-400 font-medium text-sm mb-1">
                              AI Detection:
                            </div>
                            <div className="text-gray-300 text-sm">
                              {line.errorMessage}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <span className="inline-block px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-sm text-gray-400">
                    {line.text}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {currentLine === 0 && visibleLines.length === 0 && (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
              <p className="text-gray-400">Starting analysis...</p>
            </div>
          </div>
        )}
      </div>

      {/* Stats Footer */}
      <div className="border-t border-white/10 p-6">
        <div className="grid grid-cols-3 gap-6">
          <div>
            <div className="text-2xl font-bold text-red-400">3</div>
            <div className="text-sm text-gray-400">Critical Errors</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-400">
              {Math.round((3 / 8) * 100)}%
            </div>
            <div className="text-sm text-gray-400">Error Rate</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-400">$0</div>
            <div className="text-sm text-gray-400">Deal Value (Lost)</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
