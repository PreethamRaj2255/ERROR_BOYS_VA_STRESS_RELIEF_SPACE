import { useEffect, useRef } from 'react';

interface AmbientSoundProps {
  soundType: string;
  enabled: boolean;
}

export function AmbientSound({ soundType, enabled }: AmbientSoundProps) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodesRef = useRef<GainNode[]>([]);
  const masterGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Initialize Web Audio API context
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioContextRef.current = new AudioContextClass();
    masterGainRef.current = audioContextRef.current.createGain();
    masterGainRef.current.connect(audioContextRef.current.destination);
    masterGainRef.current.gain.value = 0.3; // Master volume

    return () => {
      // Cleanup
      stopAllOscillators();
      if (audioContextRef.current?.state !== 'closed') {
        audioContextRef.current?.close();
      }
    };
  }, []);

  useEffect(() => {
    if (!audioContextRef.current || !masterGainRef.current) return;

    // Stop previous sounds
    stopAllOscillators();

    if (!enabled) return;

    // Resume audio context if suspended (browser autoplay policy)
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    // Create different ambient sounds based on scene type
    switch (soundType) {
      case 'ocean-waves':
        createOceanWaves();
        break;
      case 'forest-birds':
        createForestBirds();
        break;
      case 'mountain-wind':
        createMountainWind();
        break;
      case 'cosmic-ambience':
        createCosmicAmbience();
        break;
      case 'meditation-bowl':
        createMeditationBowl();
        break;
    }
  }, [soundType, enabled]);

  const stopAllOscillators = () => {
    oscillatorsRef.current.forEach(osc => {
      try {
        osc.stop();
      } catch (e) {
        // Oscillator might already be stopped
      }
    });
    oscillatorsRef.current = [];
    gainNodesRef.current = [];
  };

  const createOscillator = (
    frequency: number,
    type: OscillatorType,
    gain: number,
    detune: number = 0
  ) => {
    if (!audioContextRef.current || !masterGainRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.detune.value = detune;
    gainNode.gain.value = gain;

    oscillator.connect(gainNode);
    gainNode.connect(masterGainRef.current);
    oscillator.start();

    oscillatorsRef.current.push(oscillator);
    gainNodesRef.current.push(gainNode);

    return { oscillator, gainNode };
  };

  const createOceanWaves = () => {
    // Low rumble for waves
    createOscillator(40, 'sine', 0.15);
    createOscillator(60, 'sine', 0.12, 5);
    
    // Mid frequencies for water movement
    createOscillator(120, 'sine', 0.08);
    
    // Add some variation with LFO effect
    const lfoOsc = createOscillator(0.2, 'sine', 0);
    if (lfoOsc && gainNodesRef.current[0]) {
      lfoOsc.oscillator.connect(gainNodesRef.current[0].gain);
    }
  };

  const createForestBirds = () => {
    // Gentle wind (leaves rustling)
    createOscillator(200, 'sine', 0.05);
    createOscillator(250, 'sine', 0.04, 10);
    
    // Bird-like chirps (higher frequencies)
    const chirp1 = createOscillator(800, 'sine', 0.03);
    const chirp2 = createOscillator(1200, 'sine', 0.02);
    
    // Modulate for natural variation
    if (chirp1 && chirp2) {
      const lfo = createOscillator(0.5, 'sine', 0);
      if (lfo && gainNodesRef.current[2]) {
        lfo.oscillator.connect(gainNodesRef.current[2].gain);
      }
    }
  };

  const createMountainWind = () => {
    // Wind whooshing
    createOscillator(150, 'sine', 0.1);
    createOscillator(180, 'sine', 0.08, -10);
    createOscillator(220, 'sine', 0.06, 15);
    
    // Low frequency for depth
    createOscillator(50, 'sine', 0.12);
    
    // Slow LFO for wind gusts
    const lfo = createOscillator(0.15, 'sine', 0);
    if (lfo && gainNodesRef.current[0]) {
      lfo.oscillator.connect(gainNodesRef.current[0].gain);
    }
  };

  const createCosmicAmbience = () => {
    // Deep space drone
    createOscillator(30, 'sine', 0.15);
    createOscillator(45, 'sine', 0.12, 7);
    
    // Ethereal high frequencies
    createOscillator(400, 'sine', 0.04);
    createOscillator(600, 'sine', 0.03, -5);
    
    // Very slow modulation for mysterious effect
    const lfo = createOscillator(0.1, 'sine', 0);
    if (lfo && gainNodesRef.current[2]) {
      lfo.oscillator.connect(gainNodesRef.current[2].gain);
    }
  };

  const createMeditationBowl = () => {
    // Singing bowl fundamental
    createOscillator(220, 'sine', 0.15); // A3
    
    // Harmonics
    createOscillator(440, 'sine', 0.08); // A4
    createOscillator(660, 'sine', 0.05); // E5
    createOscillator(880, 'sine', 0.03); // A5
    
    // Very slow LFO for shimmer effect
    const lfo = createOscillator(0.3, 'sine', 0);
    if (lfo && gainNodesRef.current[0]) {
      lfo.oscillator.connect(gainNodesRef.current[0].gain);
    }
  };

  return null; // This component doesn't render anything
}
