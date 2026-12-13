import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Terminal,
  X,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROJECTS } from '../data/projects';

function StatusBadge({ status, tone }) {
  const styles = {
    completed: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    'in-progress': 'bg-[#22D3EE]/10 text-[#22D3EE] border-[#22D3EE]/30',
    exploratory: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
        styles[tone] || styles.exploratory
      }`}
    >
      {tone === 'completed' ? (
        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}

export default function Projects() {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const flagship = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] mb-2">
            03 / Featured Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Engineering Projects &amp; Verified Implementations
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
            Selected work demonstrating applied optimization, dataset engineering, and honest
            distinction between completed systems and active R&amp;D.
          </p>
        </div>

        {/* Flagship Project: AI-RAIL */}
        <article className="rounded-3xl bg-[#0D1425] border border-blue-500/30 p-6 sm:p-8 lg:p-10 shadow-2xl shadow-blue-950/30 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono text-[#3B82F6] uppercase tracking-wider">
                Featured Case Study · {flagship.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                {flagship.title}
              </h3>
            </div>
            <StatusBadge status={flagship.status} tone={flagship.statusTone} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-base text-white/90 leading-relaxed">{flagship.description}</p>

              <div className="rounded-xl bg-[#080D1A] border border-white/10 p-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] mb-1.5">
                  Problem Statement
                </h4>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {flagship.problemStatement}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">Key Capabilities</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {flagship.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-[#A1A1AA]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {flagship.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-[#080D1A] border border-blue-500/25 text-[#22D3EE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={flagship.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-md shadow-blue-600/25 transition-all"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setShowDemoModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#080D1A] border border-white/15 hover:border-[#22D3EE]/60 transition-colors cursor-pointer"
                >
                  <Terminal className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>Local Streamlit Demo Guide</span>
                </button>
              </div>
            </div>

            {/* Right: Verified Metrics & Architecture Visual Preview */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#080D1A] border border-blue-500/25 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                    <h4 className="text-sm font-semibold text-white">
                      Verified Optimization Results
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-[#A1A1AA]">Dataset Snapshot</span>
                </div>

                {/* Conflict Reduction Bar Comparison */}
                <div className="space-y-3 mb-5 p-3.5 rounded-xl bg-[#0D1425] border border-white/5">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#A1A1AA]">Detected Platform Conflicts</span>
                      <span className="font-mono text-white font-semibold">11,189</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-full rounded-full bg-[#3B82F6]/80" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#A1A1AA]">After Rule-Based Optimization</span>
                      <span className="font-mono text-[#22D3EE] font-semibold">
                        7,933 (~29.1% reduction)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[70.9%] rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]" />
                    </div>
                  </div>
                </div>

                {/* 6 Verified Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  {flagship.verifiedMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-3 rounded-xl bg-[#0D1425] border border-white/5"
                    >
                      <p className="font-mono text-lg font-bold text-white">{metric.value}</p>
                      <p className="text-[11px] text-[#A1A1AA] mt-0.5">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Pipeline */}
              <div className="rounded-2xl bg-[#080D1A] border border-white/10 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  <h4 className="text-sm font-semibold text-white">Architecture Overview</h4>
                </div>
                <div className="space-y-2">
                  {flagship.architecture.map((step, index) => (
                    <div key={step} className="flex items-center gap-2.5 text-xs text-[#A1A1AA]">
                      <span className="w-5 h-5 rounded-md bg-blue-500/15 border border-blue-500/30 text-[#22D3EE] font-mono flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl bg-[#0D1425] border border-white/10 hover:border-blue-500/35 p-6 sm:p-7 flex flex-col justify-between transition-all"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono text-[#3B82F6]">{project.category}</span>
                    <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
                  </div>
                  <StatusBadge status={project.status} tone={project.statusTone} />
                </div>

                <p className="text-sm text-white/90 leading-relaxed">{project.description}</p>

                <div className="rounded-xl bg-[#080D1A] border border-white/10 p-3.5">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] mb-1">
                    Problem Focus
                  </p>
                  <p className="text-xs sm:text-sm text-[#A1A1AA]">{project.problemStatement}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
                    Current Implementation Context
                  </h4>
                  <ul className="space-y-1.5">
                    {project.keyFeatures.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#A1A1AA]">
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.scopeNotice && (
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-blue-500/5 border border-blue-500/20 text-xs text-[#A1A1AA]">
                    <AlertCircle className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{project.scopeNotice}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#080D1A] border border-white/10 text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#A1A1AA]">{project.demoNote}</span>
                <a
                  href={project.githubUrl || project.githubFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>{project.githubUrl ? 'View Repository' : 'View GitHub Profile'}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Local Demo Modal for AI-RAIL */}
      {showDemoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#0D1425] border border-blue-500/30 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 id="demo-modal-title" className="text-lg font-bold text-white">
                Running AI-RAIL Locally (Streamlit)
              </h3>
              <button
                type="button"
                onClick={() => setShowDemoModal(false)}
                aria-label="Close dialog"
                className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#A1A1AA] mb-4">
              AI-RAIL is a Python and Streamlit application. Clone the repository and launch the
              interactive railway analytics dashboard locally:
            </p>
            <pre className="p-4 rounded-xl bg-[#080D1A] border border-white/10 font-mono text-xs text-[#22D3EE] overflow-x-auto">
{`git clone https://github.com/dhanush161206/AI-RAIL-2026.git
cd AI-RAIL-2026
pip install -r requirements.txt
streamlit run app.py`}
            </pre>
            <div className="mt-5 flex justify-end gap-3">
              <a
                href={flagship.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8]"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>Open GitHub Repo</span>
              </a>
              <button
                type="button"
                onClick={() => setShowDemoModal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-[#A1A1AA] hover:text-white bg-white/5 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
