import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copiedLabel, setCopiedLabel] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please correct the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    setStatus({
      type: 'success',
      text: `Thank you, ${form.name.trim()}. Your message has been validated. You can also reach out directly at ${PROFILE.links.email || PROFILE.links.emailPlaceholder}.`,
    });
    setForm(INITIAL_FORM);
  };

  const handleCopyPlaceholder = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(''), 2200);
    } catch {
      setCopiedLabel('');
    }
  };

  const displayEmail = PROFILE.links.email || PROFILE.links.emailPlaceholder;

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#0D1425]/45 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] mb-2">
            08 / Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
            Open to AI/ML internships, engineering collaborations, and technical discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="rounded-2xl bg-[#0D1425] border border-white/10 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-[#22D3EE] shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Email</h3>
                    <a
                      href={`mailto:${displayEmail}`}
                      className="block text-xs font-mono text-[#A1A1AA] hover:text-[#22D3EE] transition-colors mt-0.5 break-all"
                    >
                      {displayEmail}
                    </a>
                    {!PROFILE.links.email && (
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/10 text-[#22D3EE] border border-blue-500/20">
                        Placeholder — update in src/data/profile.js
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyPlaceholder(displayEmail, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              {copiedLabel === 'email' && (
                <p className="mt-2 text-xs text-emerald-300">Copied to clipboard.</p>
              )}
            </div>

            {/* LinkedIn Card */}
            <div className="rounded-2xl bg-[#0D1425] border border-white/10 p-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-[#22D3EE] shrink-0">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">LinkedIn</h3>
                  {PROFILE.links.linkedinUrl ? (
                    <a
                      href={PROFILE.links.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#22D3EE] hover:underline mt-0.5 break-all"
                    >
                      <span>linkedin.com/in/dhanush-p16</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  ) : (
                    <>
                      <p className="text-xs font-mono text-[#A1A1AA] mt-0.5 break-all">
                        {PROFILE.links.linkedinPlaceholder}
                      </p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/10 text-[#22D3EE] border border-blue-500/20">
                        Placeholder — update in src/data/profile.js
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl bg-[#0D1425] border border-white/10 hover:border-blue-500/50 p-5 transition-colors group"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-[#3B82F6] shrink-0">
                    <GitHubIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">GitHub</h3>
                    <p className="text-xs font-mono text-[#A1A1AA] group-hover:text-[#22D3EE] transition-colors mt-0.5">
                      github.com/{PROFILE.links.githubHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-[#A1A1AA] group-hover:text-white transition-colors"
                  aria-hidden="true"
                />
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl bg-[#0D1425] border border-white/10 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-white mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#22D3EE] focus:outline-none text-sm text-white placeholder:text-[#A1A1AA]/60"
                />
                {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-white mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#22D3EE] focus:outline-none text-sm text-white placeholder:text-[#A1A1AA]/60"
                />
                {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-white mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Internship / ML Engineering Opportunity"
                aria-invalid={Boolean(errors.subject)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#22D3EE] focus:outline-none text-sm text-white placeholder:text-[#A1A1AA]/60"
              />
              {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-white mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Share details about the role, project, or collaboration..."
                aria-invalid={Boolean(errors.message)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#080D1A] border border-white/15 focus:border-[#22D3EE] focus:outline-none text-sm text-white placeholder:text-[#A1A1AA]/60 resize-y"
              />
              {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs sm:text-sm border ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
