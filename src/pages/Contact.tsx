import React, { useState } from 'react';
import { Copy, Check, Download, ExternalLink, Github, Mail, Phone } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { Toast } from '../components/Toast';
import { personalInfo } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const mailSubject = encodeURIComponent(formData.subject.trim());
    const mailBody = encodeURIComponent(
      `Hi Nidhi,\n\n${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${mailSubject}&body=${mailBody}`;
    setToastMessage('Opened your email app with this message ready to send.');
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.phoneDisplay);
      setCopiedPhone(true);
      setToastMessage(`Copied ${personalInfo.phoneDisplay}`);
      window.setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setToastMessage(`Phone number: ${personalInfo.phoneDisplay}`);
    }
  };

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
        <SectionHeading
          kicker="Contact"
          title="Get in Touch"
          subtitle="Reach out directly for collaborations, project feedback, or student opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct contact links */}
          <div className="lg:col-span-5 space-y-6">
            <dl className="divide-y divide-[#DFD9CE] border-y border-[#DFD9CE]">
              <div className="py-4 space-y-1">
                <dt className="text-xs font-medium text-[#4B525A]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-2 text-base font-medium text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline break-all"
                  >
                    <Mail className="w-4 h-4 text-[#134E4A] shrink-0" />
                    {personalInfo.email}
                  </a>
                </dd>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <dt className="text-xs font-medium text-[#4B525A]">Phone</dt>
                  <dd>
                    <a
                      href={personalInfo.phoneHref}
                      className="inline-flex items-center gap-2 text-base font-medium text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#134E4A] shrink-0" />
                      {personalInfo.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[#DFD9CE] bg-white text-[#1A1D21] hover:bg-[#F2EFE9] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#134E4A]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 space-y-1">
                <dt className="text-xs font-medium text-[#4B525A]">GitHub</dt>
                <dd>
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-medium text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline"
                  >
                    <Github className="w-4 h-4 text-[#134E4A] shrink-0" />
                    {personalInfo.githubDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4 space-y-1">
                <dt className="text-xs font-medium text-[#4B525A]">LinkedIn</dt>
                <dd>
                  <a
                    href={personalInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-medium text-[#1A1D21] hover:text-[#134E4A] underline-offset-4 hover:underline break-all"
                  >
                    <ExternalLink className="w-4 h-4 text-[#134E4A] shrink-0" />
                    {personalInfo.linkedinDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4 space-y-1">
                <dt className="text-xs font-medium text-[#4B525A]">Resume</dt>
                <dd>
                  <a
                    href={personalInfo.resumeUrl}
                    download="Nidhi_Kumari_Resume.pdf"
                    className="inline-flex items-center gap-2 text-base font-medium text-[#134E4A] hover:text-[#0D3B38] underline underline-offset-4"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    Download Resume (PDF)
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Email draft form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-lg border border-[#DFD9CE] p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1">
                <h2 className="font-serif-display text-2xl font-medium text-[#1A1D21]">
                  Send an Email
                </h2>
                <p className="text-sm text-[#4B525A]">
                  Submitting opens your default email app pre-filled with your message to{' '}
                  {personalInfo.email}.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#1A1D21]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md text-sm bg-[#FAF8F4] text-[#1A1D21] border border-[#DFD9CE] focus:bg-white focus:border-[#134E4A] focus:outline-none"
                  />
                  {errors.name && <p className="text-xs text-rose-700">{errors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#1A1D21]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md text-sm bg-[#FAF8F4] text-[#1A1D21] border border-[#DFD9CE] focus:bg-white focus:border-[#134E4A] focus:outline-none"
                  />
                  {errors.email && <p className="text-xs text-rose-700">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-sm font-medium text-[#1A1D21]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md text-sm bg-[#FAF8F4] text-[#1A1D21] border border-[#DFD9CE] focus:bg-white focus:border-[#134E4A] focus:outline-none"
                />
                {errors.subject && <p className="text-xs text-rose-700">{errors.subject}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#1A1D21]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md text-sm bg-[#FAF8F4] text-[#1A1D21] border border-[#DFD9CE] focus:bg-white focus:border-[#134E4A] focus:outline-none resize-y"
                />
                {errors.message && <p className="text-xs text-rose-700">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-md text-sm font-medium bg-[#134E4A] text-white hover:bg-[#0D3B38] transition-colors cursor-pointer"
              >
                Open email draft
              </button>
            </form>
          </div>
        </div>

        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      </div>
    </PageTransition>
  );
};
