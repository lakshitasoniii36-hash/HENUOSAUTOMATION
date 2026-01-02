import { notFound } from 'next/navigation';
import { getAgentById } from '@/lib/agents';
import AgentInterface from '@/components/AgentInterface';
import AgentIcon from '@/components/AgentIcon';

export default async function AgentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const agent = getAgentById(id);

  if (!agent) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-purple-300 transition-colors mb-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Automations
          </a>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 to-slate-700/20 flex items-center justify-center">
              <AgentIcon icon={agent.icon} className="w-8 h-8 text-purple-300" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-100 bg-gradient-to-r from-purple-300 to-slate-200 bg-clip-text text-transparent">
                {agent.name}
              </h1>
              <p className="text-slate-400 mt-2">{agent.longDescription}</p>
            </div>
          </div>
        </div>

        {/* Agent Interface */}
        <AgentInterface agent={agent} />
      </div>
    </div>
  );
}

