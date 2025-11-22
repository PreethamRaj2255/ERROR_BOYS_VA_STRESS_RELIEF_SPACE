import { useState } from 'react';
import { SceneSelector } from './components/SceneSelector';
import { SceneViewer } from './components/SceneViewer';
import { BreathingExercise } from './components/BreathingExercise';
import { MindfulnessPanel } from './components/MindfulnessPanel';
import { Settings, Volume2, VolumeX } from 'lucide-react';
import { Button } from './components/ui/button';

export interface Scene {
  id: string;
  name: string;
  image: string;
  ambientSound: string;
  description: string;
}

const scenes: Scene[] = [
  {
    id: 'beach',
    name: 'Tranquil Beach',
    image: 'https://images.unsplash.com/photo-1741817813749-64dc281acf48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHBhbm9yYW1hJTIwMzYwfGVufDF8fHx8MTc2Mzc2MjM1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    ambientSound: 'ocean-waves',
    description: 'Feel the gentle ocean breeze and listen to the calming waves'
  },
  {
    id: 'forest',
    name: 'Peaceful Forest',
    image: 'https://images.unsplash.com/photo-1680551294656-65edd91863eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBwYW5vcmFtYSUyMDM2MHxlbnwxfHx8fDE3NjM3NjIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ambientSound: 'forest-birds',
    description: 'Immerse yourself in nature with bird songs and rustling leaves'
  },
  {
    id: 'mountain',
    name: 'Mountain Lake',
    image: 'https://images.unsplash.com/photo-1598380052849-f98ac40b29b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxha2UlMjBwYW5vcmFtYXxlbnwxfHx8fDE3NjM3NjIzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ambientSound: 'mountain-wind',
    description: 'Find clarity in the crisp mountain air and still waters'
  },
  {
    id: 'aurora',
    name: 'Aurora Night',
    image: 'https://images.unsplash.com/photo-1716840268384-fe7a84bf4b0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXJvcmElMjBwYW5vcmFtYSUyMHdpZGV8ZW58MXx8fHwxNzYzNzYyMzU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ambientSound: 'cosmic-ambience',
    description: 'Gaze at the dancing northern lights in peaceful solitude'
  },
  {
    id: 'zen',
    name: 'Zen Garden',
    image: 'https://images.unsplash.com/photo-1687730825342-2047739f6882?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjBnYXJkZW4lMjBwYW5vcmFtYXxlbnwxfHx8fDE3NjM3NjIzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ambientSound: 'meditation-bowl',
    description: 'Experience mindfulness in a traditional Japanese garden'
  }
];

export default function App() {
  const [selectedScene, setSelectedScene] = useState<Scene>(scenes[0]);
  const [showSceneSelector, setShowSceneSelector] = useState(false);
  const [showBreathing, setShowBreathing] = useState(false);
  const [showMindfulness, setShowMindfulness] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Main Scene Viewer */}
      <SceneViewer scene={selectedScene} audioEnabled={audioEnabled} />

      {/* Top Control Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 p-6 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1 className="text-white mb-1">VR Stress Relief Space</h1>
            <p className="text-white/70 text-sm">{selectedScene.description}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => setAudioEnabled(!audioEnabled)}
            >
              {audioEnabled ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => setShowSceneSelector(!showSceneSelector)}
            >
              <Settings className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scene Selector Overlay */}
      {showSceneSelector && (
        <SceneSelector
          scenes={scenes}
          selectedScene={selectedScene}
          onSelectScene={(scene) => {
            setSelectedScene(scene);
            setShowSceneSelector(false);
          }}
          onClose={() => setShowSceneSelector(false)}
        />
      )}

      {/* Breathing Exercise */}
      {showBreathing && (
        <BreathingExercise onClose={() => setShowBreathing(false)} />
      )}

      {/* Mindfulness Panel */}
      {showMindfulness && (
        <MindfulnessPanel onClose={() => setShowMindfulness(false)} />
      )}

      {/* Bottom Action Buttons */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-6 bg-gradient-to-t from-black/50 to-transparent">
        <div className="flex items-center justify-center gap-4 max-w-7xl mx-auto">
          <Button
            size="lg"
            className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/30"
            onClick={() => setShowBreathing(!showBreathing)}
          >
            {showBreathing ? 'Hide' : 'Start'} Breathing Exercise
          </Button>
          <Button
            size="lg"
            className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/30"
            onClick={() => setShowMindfulness(!showMindfulness)}
          >
            {showMindfulness ? 'Hide' : 'Show'} Mindfulness Guide
          </Button>
        </div>
      </div>
    </div>
  );
}