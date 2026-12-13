import { Compass, Cpu, GraduationCap, Lightbulb } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function About() {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Academic Foundation',
      detail: 'B.E. CSE (AI & ML) at VSB College of Engineering Technical Campus (2024–2028).',
    },
    {
      icon: Cpu,
      title: 'Applied Engineering',
      detail: 'Built AI-RAIL in Python & Streamlit; developing CyberSentinel-AI on CIC-IDS2017.',
    },
    {
      icon: Lightbulb,
      title: 'Problem-Solving Mindset',
      detail: 'Focused on turning ML and algorithmic concepts into measurable software tools.',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] mb-2">
            01 / About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Engineering Intelligent Systems from First Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-[#0D1425] border border-white/10 p-6 sm:p-8 space-y-4">
              <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                {PROFILE.summary}
              </p>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Across my undergraduate studies and hands-on builds—from optimizing 11,113 train
                schedules in <strong className="text-white font-medium">AI-RAIL</strong> to
                organizing CIC-IDS2017 Parquet datasets for{' '}
                <strong className="text-white font-medium">CyberSentinel-AI</strong>—I prioritize
                clean data workflows, reproducible Python code, and honest engineering evaluation
                over hype.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl bg-[#0D1425]/80 border border-white/10 hover:border-blue-500/40 p-4 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-[#22D3EE] mb-2.5" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Career Interests */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0D1425] border border-blue-500/20 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-4">
              <Compass className="w-5 h-5 text-[#3B82F6]" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white">Career Interests</h3>
            </div>
            <p className="text-sm text-[#A1A1AA] mb-5">
              Target engineering domains where I am actively building skills and seeking internships
              or technical collaboration:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {PROFILE.careerInterests.map((interest) => (
                <span
                  key={interest}
                  className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[#080D1A] border border-blue-500/25 text-white/90 hover:border-[#22D3EE]/60 transition-colors"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
