import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Download,
  Sparkles,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [showLinkedInNotice, setShowLinkedInNotice] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.animatedRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const currentRole = PROFILE.animatedRoles[roleIndex];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle Background Lighting & Grid */}
      <div className="absolute inset-0 bg-tech-grid pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-[130px] animate-pulse-glow pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/5 w-80 h-80 bg-[#22D3EE]/12 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1425] border border-blue-500/30 text-xs sm:text-sm font-medium text-[#22D3EE]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>B.E. CSE (AI &amp; ML) · VSB Engineering · 2024–2028</span>
            </div>

            <div className="space-y-3">
              <p className="text-base sm:text-lg font-medium text-[#3B82F6] tracking-wide">
                Hello, I&apos;m {PROFILE.name}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                {PROFILE.title}
              </h1>
              <div
                className="h-9 flex items-center gap-2 font-mono text-base sm:text-xl text-[#22D3EE]"
                aria-live="polite"
              >
                <Terminal className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                <span key={currentRole} className="animate-fade-up">
                  {currentRole}
                </span>
                <span
                  className="inline-block w-2 h-5 bg-[#22D3EE] animate-caret"
                  aria-hidden="true"
                />
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
              {PROFILE.heroIntro}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-[#0D1425] border border-blue-500/30 hover:border-[#22D3EE]/60 hover:bg-[#131C33] transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D1425]/90 border border-white/10 hover:border-[#3B82F6]/60 text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-[#3B82F6]" />
                <span>GitHub</span>
              </a>

              {PROFILE.links.linkedinUrl ? (
                <a
                  href={PROFILE.links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D1425]/90 border border-white/10 hover:border-[#3B82F6]/60 text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4 text-[#22D3EE]" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowLinkedInNotice((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D1425]/90 border border-white/10 hover:border-[#22D3EE]/50 text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                >
                  <LinkedInIcon className="w-4 h-4 text-[#22D3EE]" />
                  <span>LinkedIn (Placeholder)</span>
                </button>
              )}
            </div>

            {showLinkedInNotice && !PROFILE.links.linkedinUrl && (
              <div className="p-3 rounded-lg bg-[#0D1425] border border-[#22D3EE]/30 text-xs text-[#A1A1AA] max-w-md">
                LinkedIn profile URL is currently a placeholder. Update{' '}
                <code className="font-mono text-[#22D3EE]">PROFILE.links.linkedinUrl</code> in{' '}
                <code className="font-mono text-white">src/data/profile.js</code> with your live
                profile link.
              </div>
            )}
          </div>

          {/* Right Profile Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up">
            <div className="relative w-full max-w-sm">
              {/* Outer Ambient Glow */}
              <div
                className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#2563EB]/40 via-[#3B82F6]/20 to-[#22D3EE]/40 blur-xl opacity-70"
                aria-hidden="true"
              />

              <div className="relative rounded-3xl bg-[#0D1425] border border-blue-500/25 p-6 shadow-2xl">
                <div className="group aspect-[4/4.4] w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#0B1222] to-[#080D1A] border border-blue-400/25 hover:border-[#22D3EE]/50 shadow-lg shadow-blue-950/40 transition-colors duration-300 flex flex-col items-center justify-center relative">
                  {PROFILE.profileImageUrl ? (
                    <img
                      src={PROFILE.profileImageUrl}
                      alt="Dhanush – AI/ML Engineer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 bg-tech-grid opacity-50"
                        aria-hidden="true"
                      />
                      <div className="relative flex flex-col items-center text-center px-6">
                        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#2563EB] to-[#22D3EE] p-[2px] shadow-lg shadow-blue-500/30 mb-4">
                          <div className="w-full h-full rounded-full bg-[#080D1A] flex items-center justify-center">
                            <span className="font-display text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white to-[#22D3EE] bg-clip-text text-transparent">
                              {PROFILE.initials}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-white">
                          Profile Photograph Slot
                        </p>
                        <p className="mt-1 text-xs text-[#A1A1AA] max-w-[210px]">
                          Add <code className="font-mono text-[#22D3EE]">src/assets/profile.jpg</code>{' '}
                          to display your headshot here.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Engineering Identity Strip */}
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                    <p className="text-xs text-[#A1A1AA]">Coimbatore · AI &amp; ML Undergraduate</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-[11px] font-medium text-[#22D3EE]">
                    <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open to Internships</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
