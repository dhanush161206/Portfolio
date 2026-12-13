import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';
import { GITHUB_REPOS } from '../data/projects';

export default function GitHubShowcase() {
  return (
    <section id="github" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0D1425] to-[#080D1A] border border-blue-500/30 p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
              07 / Open Source &amp; Code
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              GitHub Repositories &amp; Active Codebase
            </h2>
            <p className="text-sm text-[#A1A1AA] max-w-2xl">
              Explore my published source code and ongoing engineering work on GitHub at{' '}
              <span className="font-mono text-white">@{PROFILE.links.githubHandle}</span>.
            </p>
          </div>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-lg shadow-blue-600/20 transition-all shrink-0"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>Visit GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Repository Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GITHUB_REPOS.map((repo) => (
            <article
              key={repo.name}
              className="rounded-2xl bg-[#0D1425] border border-white/10 hover:border-blue-500/40 p-6 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-[#22D3EE]">
                    <FolderGit2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-mono text-sm font-bold text-white truncate">
                      {repo.name}
                    </h3>
                  </div>
                </div>

                <span className="inline-block mb-3 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#080D1A] border border-white/10 text-[#A1A1AA]">
                  {repo.status}
                </span>

                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">{repo.description}</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {repo.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#080D1A] text-[#A1A1AA] border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {repo.url ? (
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:text-white transition-colors"
                  >
                    <span>Open Repository</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    <span>Check Profile for Updates</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
