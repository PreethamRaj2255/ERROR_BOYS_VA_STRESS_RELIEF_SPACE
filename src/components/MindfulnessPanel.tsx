import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Heart, Brain, Moon } from 'lucide-react';
import { Button } from './ui/button';

interface MindfulnessPanelProps {
  onClose: () => void;
}

const mindfulnessPrompts = [
  {
    icon: Heart,
    category: 'Gratitude',
    prompts: [
      'Name three things you are grateful for today',
      'Think of someone who made you smile recently',
      'Appreciate a simple pleasure you experienced today',
      'Acknowledge a personal strength you possess'
    ]
  },
  {
    icon: Brain,
    category: 'Awareness',
    prompts: [
      'Notice five things you can see around you',
      'Feel your feet touching the ground',
      'Listen to the sounds in your environment',
      'Observe your breath without changing it'
    ]
  },
  {
    icon: Sparkles,
    category: 'Affirmations',
    prompts: [
      'I am capable of handling whatever comes my way',
      'I choose peace and calmness in this moment',
      'I am worthy of rest and relaxation',
      'I release what I cannot control'
    ]
  },
  {
    icon: Moon,
    category: 'Reflection',
    prompts: [
      'What emotion am I feeling right now?',
      'What does my body need in this moment?',
      'What would bring me peace today?',
      'How can I be kind to myself right now?'
    ]
  }
];

export function MindfulnessPanel({ onClose }: MindfulnessPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (!autoRotate) return;

    const interval = setInterval(() => {
      setCurrentPromptIndex((prev) => {
        const maxIndex = mindfulnessPrompts[selectedCategory].prompts.length - 1;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, [selectedCategory, autoRotate]);

  const currentCategory = mindfulnessPrompts[selectedCategory];
  const currentPrompt = currentCategory.prompts[currentPromptIndex];

  const nextPrompt = () => {
    setAutoRotate(false);
    setCurrentPromptIndex((prev) => {
      const maxIndex = currentCategory.prompts.length - 1;
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const prevPrompt = () => {
    setAutoRotate(false);
    setCurrentPromptIndex((prev) => {
      const maxIndex = currentCategory.prompts.length - 1;
      return prev <= 0 ? maxIndex : prev - 1;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-40 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="relative rounded-3xl p-8 max-w-2xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 text-white hover:bg-white/20 bg-black/30 backdrop-blur-sm"
          onClick={onClose}
        >
          <X className="size-5" />
        </Button>

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-white mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">Mindfulness Guide</h2>
          <p className="text-white text-sm drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Take a moment to reflect and center yourself
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {mindfulnessPrompts.map((category, index) => {
            const Icon = category.icon;
            return (
              <button
                key={index}
                onClick={() => {
                  setSelectedCategory(index);
                  setCurrentPromptIndex(0);
                  setAutoRotate(true);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all backdrop-blur-md ${
                  selectedCategory === index
                    ? 'bg-white text-black shadow-lg'
                    : 'bg-black/40 text-white hover:bg-black/60 border border-white/30'
                }`}
              >
                <Icon className="size-4" />
                <span className="text-sm">{category.category}</span>
              </button>
            );
          })}
        </div>

        {/* Prompt Display */}
        <div className="relative min-h-[200px] flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${currentPromptIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block mb-4 drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
              >
                {(() => {
                  const Icon = currentCategory.icon;
                  return <Icon className="size-12 text-white" />;
                })()}
              </motion.div>
              <p className="text-white text-2xl leading-relaxed max-w-lg mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] [text-shadow:_0_0_20px_rgb(0_0_0_/_80%)]">
                {currentPrompt}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation & Controls */}
        <div className="flex items-center justify-between">
          <Button
            onClick={prevPrompt}
            className="bg-black/40 hover:bg-black/60 text-white backdrop-blur-md border border-white/30"
          >
            Previous
          </Button>

          <div className="flex gap-2">
            {currentCategory.prompts.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentPromptIndex(index);
                  setAutoRotate(false);
                }}
                className={`h-2 rounded-full transition-all backdrop-blur-sm ${
                  index === currentPromptIndex
                    ? 'bg-white w-6 shadow-lg'
                    : 'bg-white/40 w-2 hover:bg-white/60 border border-white/30'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={nextPrompt}
            className="bg-black/40 hover:bg-black/60 text-white backdrop-blur-md border border-white/30"
          >
            Next
          </Button>
        </div>

        {/* Auto-rotate indicator */}
        {autoRotate && (
          <p className="text-center text-white text-xs mt-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Auto-rotating every 8 seconds
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}