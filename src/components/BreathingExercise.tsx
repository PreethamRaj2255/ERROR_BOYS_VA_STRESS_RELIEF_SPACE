import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Button } from './ui/button';

interface BreathingExerciseProps {
  onClose: () => void;
}

type Phase = 'inhale' | 'hold' | 'exhale' | 'rest';

const phaseConfig = {
  inhale: { duration: 4000, text: 'Breathe In', color: 'from-blue-500 to-cyan-500' },
  hold: { duration: 4000, text: 'Hold', color: 'from-purple-500 to-pink-500' },
  exhale: { duration: 6000, text: 'Breathe Out', color: 'from-green-500 to-emerald-500' },
  rest: { duration: 2000, text: 'Rest', color: 'from-indigo-500 to-blue-500' }
};

export function BreathingExercise({ onClose }: BreathingExerciseProps) {
  const [phase, setPhase] = useState<Phase>('inhale');
  const [cycleCount, setCycleCount] = useState(0);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!isActive) return;

    const currentPhase = phaseConfig[phase];
    const timer = setTimeout(() => {
      switch (phase) {
        case 'inhale':
          setPhase('hold');
          break;
        case 'hold':
          setPhase('exhale');
          break;
        case 'exhale':
          setPhase('rest');
          break;
        case 'rest':
          setPhase('inhale');
          setCycleCount((prev) => prev + 1);
          break;
      }
    }, currentPhase.duration);

    return () => clearTimeout(timer);
  }, [phase, isActive]);

  const currentPhase = phaseConfig[phase];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-40 flex items-center justify-center"
    >
      <div className="relative">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute -top-16 right-0 text-white hover:bg-white/20"
          onClick={onClose}
        >
          <X className="size-5" />
        </Button>

        {/* Breathing Circle */}
        <div className="relative flex items-center justify-center">
          {/* Outer Glow */}
          <motion.div
            className={`absolute w-96 h-96 rounded-full bg-gradient-to-br ${currentPhase.color} opacity-20 blur-3xl`}
            animate={{
              scale: phase === 'inhale' ? [0.8, 1.2] : phase === 'exhale' ? [1.2, 0.8] : 1,
            }}
            transition={{
              duration: currentPhase.duration / 1000,
              ease: 'easeInOut',
            }}
          />

          {/* Main Circle */}
          <motion.div
            className={`relative w-64 h-64 rounded-full bg-gradient-to-br ${currentPhase.color} flex items-center justify-center shadow-2xl`}
            animate={{
              scale: phase === 'inhale' ? [0.8, 1] : phase === 'exhale' ? [1, 0.8] : 1,
            }}
            transition={{
              duration: currentPhase.duration / 1000,
              ease: 'easeInOut',
            }}
          >
            {/* Inner Content */}
            <div className="text-center text-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-3xl mb-2">{currentPhase.text}</p>
                  <p className="text-white/70">
                    {Math.ceil(currentPhase.duration / 1000)}s
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Breathing Ring Indicator */}
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
              <motion.circle
                cx="50"
                cy="50"
                r="48"
                stroke="white"
                strokeWidth="2"
                fill="none"
                strokeDasharray="301.59"
                initial={{ strokeDashoffset: 301.59 }}
                animate={{
                  strokeDashoffset:
                    phase === 'inhale' || phase === 'exhale'
                      ? [301.59, 0]
                      : 0,
                }}
                transition={{
                  duration: currentPhase.duration / 1000,
                  ease: 'linear',
                }}
                opacity={0.5}
              />
            </svg>
          </motion.div>
        </div>

        {/* Instructions & Stats */}
        <div className="mt-8 text-center">
          <p className="text-white/70 text-sm mb-2">
            Follow the circle as it expands and contracts
          </p>
          <p className="text-white/50 text-xs">
            Completed Cycles: {cycleCount}
          </p>
        </div>

        {/* Control Button */}
        <div className="flex justify-center mt-6">
          <Button
            onClick={() => setIsActive(!isActive)}
            className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/30"
          >
            {isActive ? 'Pause' : 'Resume'}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}