
import React from 'react';
import { GameMode, GameMetadata } from './types';
import { Zap, Brain, MessageSquare, Play, Activity } from 'lucide-react';

export const GAMES: GameMetadata[] = [
  {
    id: GameMode.SNAKE_IO,
    title: "Snake.io",
    description: "The classic arcade battle. Consume, grow, and dominate the arena.",
    icon: "Activity",
    color: "from-orange-500 to-red-600"
  },
  {
    id: GameMode.NEON_DASH,
    title: "Neon Dash",
    description: "Dodge the incoming pulse waves in this high-speed reflex challenge.",
    icon: "Zap",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: GameMode.TEXT_ADVENTURE,
    title: "AI Quest",
    description: "Embark on an infinite journey guided by the Gemini Game Master.",
    icon: "MessageSquare",
    color: "from-emerald-500 to-teal-600"
  },
  {
    id: GameMode.PATTERN_NEXUS,
    title: "Pattern Nexus",
    description: "Enhance your cognitive link by matching the neural sequences.",
    icon: "Brain",
    color: "from-purple-500 to-pink-600"
  }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
  MessageSquare: <MessageSquare className="w-6 h-6" />,
  Play: <Play className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />
};
