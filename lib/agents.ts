export type IconName = 'BookOpen' | 'Newspaper' | 'Plane' | 'GraduationCap' | 'Chess' | 'BarChart3';

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  gradient: string;
  apiEndpoint: string;
  longDescription: string;
}

export const agents: Agent[] = [
  {
    id: 'contextual-rag',
    name: 'Nexus Query',
    description: 'Intelligent knowledge retrieval system that understands context and delivers precise answers from your documents.',
    icon: 'BookOpen',
    gradient: 'bg-gradient-to-br from-purple-500/20 to-blue-500/20',
    apiEndpoint: '/api/agents/contextual-rag',
    longDescription: 'Nexus Query uses advanced Retrieval-Augmented Generation (RAG) technology to search through your knowledge base intelligently. Upload documents and ask questions in natural language to get context-aware, accurate answers with source citations.'
  },
  {
    id: 'news-podcast',
    name: 'Streamline',
    description: 'Your personal content curator that aggregates the latest news and discovers podcasts tailored to your interests.',
    icon: 'Newspaper',
    gradient: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20',
    apiEndpoint: '/api/agents/news-podcast',
    longDescription: 'Streamline keeps you informed with AI-curated news summaries and personalized podcast recommendations. Stay ahead with intelligent content aggregation that learns your preferences and delivers what matters most to you.'
  },
  {
    id: 'travel-memory',
    name: 'Wanderlust AI',
    description: 'Your intelligent travel companion that remembers your preferences and crafts personalized journey recommendations.',
    icon: 'Plane',
    gradient: 'bg-gradient-to-br from-cyan-500/20 to-teal-500/20',
    apiEndpoint: '/api/agents/travel-memory',
    longDescription: 'Wanderlust AI learns from your travel history and preferences to suggest destinations, accommodations, and experiences perfectly matched to your style. Every recommendation gets smarter as it understands what makes your trips memorable.'
  },
  {
    id: 'teaching-team',
    name: 'EduSynth',
    description: 'A collaborative team of specialized AI educators working together to deliver comprehensive, adaptive learning experiences.',
    icon: 'GraduationCap',
    gradient: 'bg-gradient-to-br from-teal-500/20 to-green-500/20',
    apiEndpoint: '/api/agents/teaching-team',
    longDescription: 'EduSynth combines multiple specialized teaching agents—Concept Explainer, Example Provider, Practice Generator, and Assessment Creator—to provide a complete educational experience. Each agent focuses on different learning aspects, working together to ensure comprehensive understanding.'
  },
  {
    id: 'chess-master',
    name: 'Grandmaster AI',
    description: 'Master-level chess analysis and gameplay with real-time move evaluation and strategic insights.',
    icon: 'Chess',
    gradient: 'bg-gradient-to-br from-green-500/20 to-emerald-500/20',
    apiEndpoint: '/api/agents/chess',
    longDescription: 'Grandmaster AI provides expert-level chess analysis, move suggestions, and strategic guidance. Analyze positions, get move recommendations, and learn from detailed explanations. Perfect for improving your game at any skill level.'
  },
  {
    id: 'data-analyst',
    name: 'InsightForge',
    description: 'Transform raw data into actionable insights with natural language queries and intelligent analysis.',
    icon: 'BarChart3',
    gradient: 'bg-gradient-to-br from-emerald-500/20 to-purple-500/20',
    apiEndpoint: '/api/agents/data-analysis',
    longDescription: 'InsightForge makes data analysis accessible to everyone. Upload your data and ask questions in plain English. Get instant insights, pattern recognition, statistical analysis, and actionable recommendations powered by advanced AI algorithms.'
  },
];

export function getAgentById(id: string): Agent | undefined {
  return agents.find(agent => agent.id === id);
}
