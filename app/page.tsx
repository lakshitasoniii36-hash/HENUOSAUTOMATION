import { agents } from '@/lib/agents';
import AgentCard from '@/components/AgentCard';

export default function Home() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-100 mb-4 bg-gradient-to-r from-purple-300 via-slate-200 to-purple-300 bg-clip-text text-transparent">
            AI Automations
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Discover powerful AI agents designed to enhance your productivity and automate complex tasks
          </p>
        </div>

        {/* Agent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              id={agent.id}
              name={agent.name}
              description={agent.description}
              icon={agent.icon}
              gradient={agent.gradient}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
