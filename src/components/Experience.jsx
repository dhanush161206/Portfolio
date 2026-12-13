import { Briefcase, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 bg-[#0D1425]/45 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] mb-2">
            04 / Experience &amp; Internships
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Industry Internships &amp; Applied Data Experience
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-blue-500/30 space-y-8">
          {PROFILE.experiences.map((exp) => (
            <article key={exp.organization} className="relative">
              {/* Timeline Node */}
              <span
                className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-[#22D3EE] ring-4 ring-[#080D1A] shadow-md shadow-cyan-500/40"
                aria-hidden="true"
              />

              <div className="rounded-2xl bg-[#0D1425] border border-white/10 hover:border-blue-500/40 p-6 sm:p-7 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 text-[#22D3EE] text-xs font-mono uppercase tracking-wider mb-1">
                      <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{exp.type}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-sm font-medium text-[#3B82F6] mt-0.5">
                      {exp.organization}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#080D1A] border border-white/10 text-[#A1A1AA]">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">{exp.summary}</p>

                <ul className="space-y-2 mb-5">
                  {exp.verifiedHighlights.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-white/90">
                      <CheckCircle2
                        className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md text-xs font-mono bg-[#080D1A] border border-blue-500/20 text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
