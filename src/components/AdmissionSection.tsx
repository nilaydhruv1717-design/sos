import React, { useState } from 'react';

interface AdmissionSectionProps {
  branchValue: string;
  courseValue: string;
  onBranchChange: (val: string) => void;
  onCourseChange: (val: string) => void;
  onOpenWhatsAppDemo: () => void;
}

export function AdmissionSection({
  branchValue,
  courseValue,
  onBranchChange,
  onCourseChange,
  onOpenWhatsAppDemo,
}: AdmissionSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [standard, setStandard] = useState('');
  const [medium, setMedium] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('Demo only, form not active.');
  };

  return (
    <section id="admission" className="py-section-lg bg-surface-alt">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Admissions 2026–27</span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-deep-navy text-balance">
              Your Future Starts Here.
            </h2>
            <p className="font-body text-body-md text-muted text-pretty">
              Submit an admission enquiry for Std. 1–10, Std. 11–12 Science, or NEET/JEE/GUJCET preparation. Our
              academic counsellors will guide you on branch availability and campus tours.
            </p>

            <div className="rounded-xl bg-deep-navy text-on-deep-navy p-gutter-lg flex flex-col gap-gutter-sm mt-2">
              <h3 className="font-headline text-headline-sm text-gold-accent">Need Immediate Guidance?</h3>
              <p className="font-body text-body-sm text-on-deep-navy/85">
                Connect directly with our admissions desk on WhatsApp or visit either campus Monday to Saturday.
              </p>
              <button
                type="button"
                onClick={onOpenWhatsAppDemo}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-gold-accent text-on-gold-accent font-label text-label-lg hover:bg-secondary-container transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Admission Enquiry Form */}
          <div className="lg:col-span-7 bg-surface rounded-xl border border-outline-variant shadow-md p-gutter-lg lg:p-gutter-xl">
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Student Name *</span>
                <input
                  type="text"
                  name="studentName"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter student full name"
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Parent Name *</span>
                <input
                  type="text"
                  name="parentName"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Enter parent / guardian name"
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Contact Number (10 digits) *</span>
                <input
                  type="tel"
                  name="phone"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9687664164"
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Email Address *</span>
                <input
                  type="email"
                  name="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Standard *</span>
                <select
                  name="standard"
                  required
                  value={standard}
                  onChange={(e) => setStandard(e.target.value)}
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                >
                  <option value="">Select Standard</option>
                  <option value="Kindergarten">Kindergarten</option>
                  <option value="Std. 1 to 5 (Primary)">Std. 1 to 5 (Primary)</option>
                  <option value="Std. 6 to 10 (Secondary)">Std. 6 to 10 (Secondary)</option>
                  <option value="Std. 11 Science">Std. 11 Science</option>
                  <option value="Std. 12 Science">Std. 12 Science</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Medium *</span>
                <select
                  name="medium"
                  required
                  value={medium}
                  onChange={(e) => setMedium(e.target.value)}
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                >
                  <option value="">Select Medium</option>
                  <option value="English Medium">English Medium</option>
                  <option value="Gujarati Medium">Gujarati Medium</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Preferred Branch *</span>
                <select
                  name="branch"
                  required
                  value={branchValue}
                  onChange={(e) => onBranchChange(e.target.value)}
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                >
                  <option value="">Select Branch</option>
                  <option value="Rajkot City Branch">Rajkot City Branch</option>
                  <option value="Khambhala Branch">Khambhala Branch</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Course / Pathway *</span>
                <select
                  name="course"
                  required
                  value={courseValue}
                  onChange={(e) => onCourseChange(e.target.value)}
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                >
                  <option value="">Select Course</option>
                  <option value="Higher Secondary Science">Higher Secondary Science</option>
                  <option value="NEET Preparation">NEET Preparation</option>
                  <option value="JEE Preparation">JEE Preparation</option>
                  <option value="GUJCET Preparation">GUJCET Preparation</option>
                  <option value="Kindergarten / Primary / Secondary">Kindergarten / Primary / Secondary</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Message (Optional)</span>
                <textarea
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Any questions regarding hostel, transport, or scholarship..."
                  className="rounded border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </label>

              {/* Demo Notice */}
              <div
                className="sm:col-span-2 rounded-lg px-gutter-md py-2.5 bg-secondary-container/70 border border-gold-accent/40 text-on-secondary-container flex items-center gap-2 text-body-sm"
                role="status"
              >
                <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                  lock
                </span>
                <span className="font-label text-label-md">Demo only, form not active.</span>
              </div>

              {feedback && (
                <div
                  className="sm:col-span-2 rounded-lg p-gutter-md text-body-sm bg-secondary-container text-on-secondary-container border border-gold-accent/40"
                  role="status"
                  aria-live="polite"
                >
                  {feedback}
                </div>
              )}

              <div className="sm:col-span-2 flex flex-wrap items-center gap-gutter-md pt-2">
                <button
                  type="submit"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded bg-primary/50 text-on-primary font-label text-label-lg cursor-not-allowed opacity-70 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                  <span>Submit Enquiry</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenWhatsAppDemo}
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded border border-primary bg-surface text-primary font-label text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
