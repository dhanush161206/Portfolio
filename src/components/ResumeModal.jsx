import { Download, Printer, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';
import { PROJECTS } from '../data/projects';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0D1425] border border-blue-500/30 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="no-print px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#080D1A]">
          <div>
            <h2 id="resume-modal-title" className="text-base font-bold text-white">
              Resume Summary — {PROFILE.name}
            </h2>
            <p className="text-xs text-[#A1A1AA]">
              {PROFILE.links.resumePdfPath
                ? 'Download the attached PDF or print this summary.'
                : 'Add public/Dhanush_P_Resume.pdf for 1-click PDF download, or Save as PDF below.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {PROFILE.links.resumePdfPath && (
              <a
                href={PROFILE.links.resumePdfPath}
                download="Dhanush_P_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-[#A1A1AA]">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-2xl font-bold text-white">{PROFILE.name}</h3>
            <p className="text-[#22D3EE] font-medium">{PROFILE.identityLine}</p>
            <p className="text-xs mt-1 font-mono">
              GitHub: {PROFILE.links.github} · LinkedIn:{' '}
              {PROFILE.links.linkedinUrl || PROFILE.links.linkedinPlaceholder} · Email:{' '}
              {PROFILE.links.email || `${PROFILE.links.emailPlaceholder} (Placeholder)`}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-1.5">
              Summary
            </h4>
            <p className="leading-relaxed">{PROFILE.summary}</p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-1.5">
              Education
            </h4>
            {PROFILE.education.map((edu) => (
              <div key={edu.institution} className="flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-semibold text-white">{edu.degree}</p>
                  <p>{edu.institution}</p>
                </div>
                <span className="font-mono text-xs text-[#22D3EE]">{edu.period}</span>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-2">
              Technical Skills
            </h4>
            <div className="space-y-1.5 text-xs">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="text-white font-semibold">{cat.title}: </span>
                  <span>{cat.skills.map((s) => s.name).join(', ')}</span>
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-2">
              Projects
            </h4>
            <div className="space-y-2.5 text-xs">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <p className="text-white font-semibold">
                    {proj.title} ({proj.status})
                  </p>
                  <p>{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-2">
              Experience &amp; Certifications
            </h4>
            <ul className="list-disc list-inside space-y-1 text-xs">
              {PROFILE.experiences.map((exp) => (
                <li key={exp.organization}>
                  <span className="text-white font-medium">{exp.organization}</span> — {exp.role}
                </li>
              ))}
              {PROFILE.certifications.map((cert) => (
                <li key={cert.title}>
                  <span className="text-white font-medium">{cert.title}</span> ({cert.issuer})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
