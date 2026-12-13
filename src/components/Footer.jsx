import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print bg-[#080D1A] border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-white text-base">{PROFILE.name}</p>
          <p className="text-xs text-[#A1A1AA] mt-0.5">{PROFILE.title} · {PROFILE.identityLine}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2.5 rounded-lg bg-[#0D1425] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-blue-500/40 transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>

          {PROFILE.links.linkedinUrl ? (
            <a
              href={PROFILE.links.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-lg bg-[#0D1425] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-blue-500/40 transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
          ) : (
            <a
              href="#contact"
              title="LinkedIn placeholder — configure in profile.js"
              aria-label="LinkedIn placeholder in contact section"
              className="p-2.5 rounded-lg bg-[#0D1425] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#22D3EE]/40 transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
          )}

          <a
            href={PROFILE.links.email ? `mailto:${PROFILE.links.email}` : '#contact'}
            title={PROFILE.links.email || 'Email placeholder in contact section'}
            aria-label="Email contact"
            className="p-2.5 rounded-lg bg-[#0D1425] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#22D3EE]/40 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-[#A1A1AA] text-center sm:text-right">
          &copy; {year} {PROFILE.name} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
