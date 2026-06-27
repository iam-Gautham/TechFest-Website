import { FiTerminal, FiCpu, FiLayout, FiLock, FiGlobe, FiDatabase } from 'react-icons/fi';

export const competitions = [
  {
    id: 1,
    title: 'Galactic CodeSprint',
    description: 'Optimize algorithms for a simulated zero-gravity physics engine. Efficiency is your only lifeline.',
    difficulty: 'Hard',
    status: 'Open',
    seats: 100,
    icon: FiTerminal,
  },
  {
    id: 2,
    title: 'Rover Autonomy',
    description: 'Program an AI to navigate a rover through unpredictable Martian terrain with delayed telemetry.',
    difficulty: 'Expert',
    status: 'Closed',
    seats: 50,
    icon: FiCpu,
  },
  {
    id: 3,
    title: 'Astro UI Challenge',
    description: 'Design intuitive, high-contrast interfaces for next-generation interstellar starship consoles.',
    difficulty: 'Medium',
    status: 'Open',
    seats: 200,
    icon: FiLayout,
  },
  {
    id: 4,
    title: 'Quantum Cryptography',
    description: 'Decrypt intercepted alien signals using advanced quantum computing protocols and algorithms.',
    difficulty: 'Expert',
    status: 'Closing Soon',
    seats: 75,
    icon: FiLock,
  },
  {
    id: 5,
    title: 'Orbital Mechanics',
    description: 'Calculate and map the most fuel-efficient trajectory for deep space exploration probes.',
    difficulty: 'Hard',
    status: 'Open',
    seats: 150,
    icon: FiGlobe,
  },
  {
    id: 6,
    title: 'Exoplanet Data Mining',
    description: 'Analyze vast astronomical datasets to identify patterns and locate habitable exoplanets.',
    difficulty: 'Medium',
    status: 'Closing Soon',
    seats: 300,
    icon: FiDatabase,
  }
];