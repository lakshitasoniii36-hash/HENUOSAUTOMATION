import { ExternalLink } from 'lucide-react';

export default function HENUOSPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="
          backdrop-blur-xl bg-slate-900/40 border border-slate-700/50
          rounded-2xl p-8 md:p-12
        ">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6 bg-gradient-to-r from-purple-300 to-slate-200 bg-clip-text text-transparent">
            HENU OS
          </h1>
          
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-slate-300 leading-relaxed mb-6">
              HENU OS represents the next generation of operating systems, engineered for the future of computing. 
              Built with cutting-edge technology, HENU OS delivers exceptional performance, enterprise-grade security, 
              and an intuitive user experience that adapts to your workflow.
            </p>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Our operating system provides a seamless, intelligent interface that learns from your usage patterns 
              to optimize performance and deliver personalized experiences. With advanced AI integration at its core, 
              HENU OS anticipates your needs and streamlines your computing experience.
            </p>
            
            <p className="text-slate-300 leading-relaxed mb-6">
              Designed for developers, creators, and power users, HENU OS combines the reliability of traditional 
              systems with the innovation of modern AI-driven interfaces. Experience unparalleled efficiency, 
              security, and customization in a unified platform.
            </p>
            
            <p className="text-slate-300 leading-relaxed mb-8">
              Experience the future of computing with HENU OS—where innovation meets usability, and technology 
              serves humanity. Join the next evolution of operating systems.
            </p>
          </div>

          <a
            href="https://henuos.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2 px-6 py-3 rounded-xl
              backdrop-blur-xl bg-purple-900/30 border border-purple-500/50
              text-purple-300 font-medium
              transition-all duration-300
              hover:bg-purple-800/40 hover:border-purple-400/70 hover:text-purple-200
              hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]
            "
          >
            Visit Official Website
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

