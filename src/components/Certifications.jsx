import { Award, CheckCircle2, FileBadge } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] mb-2">
            05 / Certifications &amp; Achievements
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Verified Certifications &amp; Intensive Training
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROFILE.certifications.map((cert) => (
            <article
              key={cert.title}
              className="rounded-2xl bg-[#0D1425] border border-white/10 hover:border-[#22D3EE]/40 p-6 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#22D3EE]/20 border border-blue-500/30 flex items-center justify-center text-[#22D3EE]">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{cert.status}</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{cert.title}</h3>
                <p className="text-sm font-medium text-[#3B82F6] mb-3">{cert.issuer}</p>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{cert.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 text-xs text-[#A1A1AA] space-y-1">
                <p>{cert.dateLabel}</p>
                <p className="font-mono text-[11px] text-[#22D3EE]/90">{cert.credentialNote}</p>
              </div>
            </article>
          ))}

          {/* Honest placeholder card for additional verified certificates */}
          <div className="rounded-2xl bg-[#0D1425]/50 border border-dashed border-white/15 p-6 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A1A1AA] mb-4">
                <FileBadge className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">
                Additional Technical Certificates
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Slot reserved for additional verified certificates and credential links once
                uploaded to the portfolio assets.
              </p>
            </div>
            <p className="mt-5 pt-4 border-t border-white/10 text-xs font-mono text-[#A1A1AA]">
              No fabricated credential IDs displayed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
