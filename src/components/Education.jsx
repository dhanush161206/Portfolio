import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 bg-[#0D1425]/45 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] mb-2">
            06 / Education
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Academic Background
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-[#22D3EE]/35">
          {PROFILE.education.map((edu) => (
            <article key={edu.institution} className="relative">
              <span
                className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-[#3B82F6] ring-4 ring-[#080D1A]"
                aria-hidden="true"
              />
              <div className="rounded-2xl bg-[#0D1425] border border-blue-500/25 p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#22D3EE]">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                      <span>Undergraduate Degree</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{edu.degree}</h3>
                    <div className="flex items-center gap-2 text-sm text-[#3B82F6] font-medium">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{edu.institution}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#080D1A] border border-blue-500/30 text-white">
                      <Calendar className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                      <span>{edu.period}</span>
                    </span>
                    <span className="text-xs text-[#A1A1AA]">{edu.status}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
                  {edu.highlights.map((item) => (
                    <div
                      key={item}
                      className="px-4 py-3 rounded-xl bg-[#080D1A] border border-white/5 text-sm text-[#A1A1AA]"
                    >
                      {item}
                    </div>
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
