import { motion } from 'motion/react';
import { X, Check } from 'lucide-react';
import { Scene } from '../App';
import { Button } from './ui/button';

interface SceneSelectorProps {
  scenes: Scene[];
  selectedScene: Scene;
  onSelectScene: (scene: Scene) => void;
  onClose: () => void;
}

export function SceneSelector({ scenes, selectedScene, onSelectScene, onClose }: SceneSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-30 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-8 max-w-5xl w-full mx-4 border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 text-white hover:bg-white/20"
          onClick={onClose}
        >
          <X className="size-5" />
        </Button>

        <h2 className="text-white mb-6">Choose Your Calming Environment</h2>

        {/* Scene Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {scenes.map((scene) => (
            <motion.button
              key={scene.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative overflow-hidden rounded-xl aspect-video group cursor-pointer ${
                selectedScene.id === scene.id ? 'ring-4 ring-white/50' : ''
              }`}
              onClick={() => onSelectScene(scene)}
            >
              {/* Scene Image */}
              <img
                src={scene.image}
                alt={scene.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <h3 className="text-white mb-1">{scene.name}</h3>
                    <p className="text-white/70 text-xs">{scene.description}</p>
                  </div>
                  {selectedScene.id === scene.id && (
                    <div className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                      <Check className="size-4 text-black" />
                    </div>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
