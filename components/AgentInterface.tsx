'use client';

import { useState } from 'react';
import { Agent } from '@/lib/agents';
import { Loader2, CheckCircle, XCircle, Send } from 'lucide-react';

interface AgentInterfaceProps {
  agent: Agent;
}

export default function AgentInterface({ agent }: AgentInterfaceProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;

    setStatus('loading');
    setError('');
    setOutput('');

    try {
      const response = await fetch(agent.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: input.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process request');
      }

      setOutput(data.output || data.result || data.response || JSON.stringify(data, null, 2));
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    }
  };

  return (
    <div className="
      backdrop-blur-xl bg-slate-900/50 border border-slate-700/50
      rounded-2xl p-6 md:p-8
      hover:border-slate-600/50 transition-all duration-300
      shadow-[0_0_20px_rgba(0,0,0,0.3)]
    ">
      {/* Input Section */}
      <div className="mb-6">
        <label htmlFor="agent-input" className="block text-sm font-medium text-slate-300 mb-3">
          Input
        </label>
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            id="agent-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={4}
            className="
              w-full px-4 py-3 rounded-xl
              backdrop-blur-xl bg-slate-800/50 border border-slate-700/50
              text-slate-100 placeholder-slate-500 resize-none
              focus:outline-none focus:border-purple-500/70 focus:ring-2 focus:ring-purple-500/30
              transition-all duration-300
              hover:border-slate-600/50
            "
            placeholder="Enter your query or input here..."
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            disabled={status === 'loading' || !input.trim()}
            className="
              px-6 py-3 rounded-xl
              backdrop-blur-xl bg-purple-900/30 border border-purple-500/50
              text-purple-300 font-medium
              transition-all duration-300
              hover:bg-purple-800/40 hover:border-purple-400/70 hover:text-purple-200
              hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]
              disabled:opacity-50 disabled:cursor-not-allowed
              flex items-center gap-2
            "
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Process
              </>
            )}
          </button>
        </form>
      </div>

      {/* Output Section */}
      {(output || status === 'error') && (
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            {status === 'success' && (
              <>
                <CheckCircle className="w-5 h-5 text-green-400" />
                <label className="text-sm font-medium text-slate-300">Output</label>
              </>
            )}
            {status === 'error' && (
              <>
                <XCircle className="w-5 h-5 text-red-400" />
                <label className="text-sm font-medium text-red-400">Error</label>
              </>
            )}
          </div>
          
          <div className="
            px-4 py-4 rounded-xl
            backdrop-blur-xl bg-slate-800/50 border border-slate-700/50
            text-slate-100
            min-h-[200px] max-h-[600px] overflow-y-auto
            hover:border-slate-600/50 transition-colors duration-300
          ">
            {status === 'error' ? (
              <div className="space-y-2">
                <p className="text-red-400 font-medium">{error}</p>
                <p className="text-slate-400 text-sm">
                  Please check your input and try again. If the problem persists, ensure your API keys are configured correctly.
                </p>
              </div>
            ) : (
              <div className="prose prose-invert prose-sm max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-100">
                  {output}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Status Indicator */}
      {status === 'idle' && (
        <div className="mt-6 text-center text-slate-500 text-sm">
          Enter your input above to interact with {agent.name}
        </div>
      )}
    </div>
  );
}

