import { useState } from 'react';
import { BrainCircuit, Code2, Layers, ScanEye, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
  Code2,
  BrainCircuit,
  Layers,
  ScanEye,
  Wrench,
};

export default function Skills() {
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Skills' },
    { id: 'proficient', label: 'Core Working Foundations' },
    { id: 'developing', label: 'Actively Developing' },
  ];

  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#0D1425]/45 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] mb-2">
              02 / Technical Skills
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Structured Skill Stack &amp; Current Proficiency
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
              Core foundations practiced in projects and coursework are separated clearly from
              technologies I am actively developing.
            </p>
          </div>

          {/* Honest Proficiency Filter */}
          <div
            role="group"
            aria-label="Filter skills by proficiency tier"
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#080D1A] border border-white/10"
          >
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  filter === item.id
                    ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/30'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tier Legend */}
        <div className="flex flex-wrap items-center gap-6 mb-8 text-xs text-[#A1A1AA]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
            <span>Core Working Foundation (Applied in projects / tools)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]/60 ring-1 ring-[#3B82F6]" aria-hidden="true" />
            <span>Developing &amp; Applied Skill (Actively learning)</span>
          </div>
        </div>

        {/* Skill Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const visibleSkills =
              filter === 'all'
                ? category.skills
                : category.skills.filter((s) => s.level === filter);

            if (visibleSkills.length === 0) return null;

            return (
              <div
                key={category.id}
                className="rounded-2xl bg-[#0D1425] border border-white/10 hover:border-blue-500/40 p-6 transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-blue-500/30 flex items-center justify-center text-[#22D3EE]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {visibleSkills.map((skill) => {
                    const isProficient = skill.level === 'proficient';
                    return (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                          isProficient
                            ? 'bg-[#080D1A] border-[#22D3EE]/35 text-white'
                            : 'bg-[#080D1A]/60 border-white/10 text-[#A1A1AA]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isProficient ? 'bg-[#22D3EE]' : 'bg-[#3B82F6]/70'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
