import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { Reveal } from './Reveal';

const HOME_FAQS = [
  {
    question: 'Which locations does Royal Properties serve?',
    answer:
      'We specialize in high-growth residential, commercial, and open plot opportunities across Vijayawada, Guntur (including Tadepalli & Amaravati corridors), and Hyderabad.',
  },
  {
    question: 'Are all listed properties legally verified and transparent?',
    answer:
      'Yes. Every property we recommend undergoes careful verification of titles, approvals, and developer credentials so you can invest with complete confidence and zero hidden surprises.',
  },
  {
    question: 'Can I schedule a guided site visit before making a decision?',
    answer:
      'Absolutely. Simply fill out the consultation form on this page and our advisory team will arrange a personalized, no-obligation site tour at a time that works best for you.',
  },
  {
    question: 'What types of properties do you offer?',
    answer:
      'Our portfolio covers ultra-luxury triplex villas, exclusive 3 BHK villaments, premium apartments, Grade-A commercial spaces, and clear-title open plots suited for both end-use and long-term investment.',
  },
  {
    question: 'Do you assist with home loans and documentation?',
    answer:
      'Yes. From initial shortlisting and negotiation to bank loan coordination, agreement review, and registration support, our team stays with you at every step of the journey.',
  },
  {
    question: 'Is the initial property consultation free?',
    answer:
      'Yes, our initial consultation is completely complimentary. Share your goals, budget, and preferred location, and our experts will tailor recommendations specifically to your needs.',
  },
];

export function FaqConsultationSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    interest: 'Residential Properties',
    location: 'Vijayawada–Guntur',
    message: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="faqs-consultation"
      className="border-t border-gold/20 bg-ivory-deep/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-start">
          {/* LEFT: FAQs Accordion */}
          <Reveal variant="left" className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="gold-eyebrow-rule" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                Frequently Asked Questions
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
              Clear Answers for <span className="italic font-medium text-gold">Confident</span> Decisions
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy/75 sm:text-base">
              Everything you need to know about buying, investing, and scheduling a consultation with Royal Properties.
            </p>

            <div className="mt-8 space-y-3.5">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <Reveal key={faq.question} variant="left" delayMs={idx * 70}>
                    <div
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? 'border-gold/60 bg-ivory-card shadow-card'
                          : 'border-gold/25 bg-ivory-card/80 hover:border-gold/45'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      >
                        <span className="font-serif text-lg font-semibold leading-snug text-navy sm:text-[1.18rem]">
                          {faq.question}
                        </span>
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isOpen ? 'bg-gold text-navy rotate-180' : 'bg-gold/15 text-gold'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="border-t border-gold/15 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-navy/80 sm:px-6">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Reveal>

          {/* RIGHT: Consultation Form */}
          <Reveal variant="right" delayMs={120} className="lg:col-span-6">
            <div className="rounded-3xl border border-gold/35 bg-[#00234B] p-7 text-ivory shadow-luxury sm:p-9">
              <div className="mb-3 flex items-center gap-3">
                <span className="gold-eyebrow-rule" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase">
                  Free Consultation
                </span>
              </div>
              <h3 className="font-serif text-3xl font-semibold text-ivory sm:text-[2.15rem]">
                Book a Consultation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                Tell us what you are looking for and our property advisor will reach out with tailored options.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-gold/35 bg-white/[0.06] p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-gold-soft" />
                  <h4 className="mt-4 font-serif text-2xl font-semibold text-ivory">
                    Thank You, {formData.fullName}!
                  </h4>
                  <p className="mt-2 text-sm text-ivory/80">
                    Your consultation request has been received. Our team will contact you shortly on{' '}
                    <span className="font-semibold text-gold-soft">{formData.phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        email: '',
                        interest: 'Residential Properties',
                        location: 'Vijayawada–Guntur',
                        message: '',
                      });
                    }}
                    className="mt-6 rounded-full border border-gold/50 px-6 py-2.5 text-sm font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-navy"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="faq-full-name"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="faq-full-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-gold/30 bg-white/[0.06] px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="faq-phone"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="faq-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-xl border border-gold/30 bg-white/[0.06] px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="faq-email"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="faq-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gold/30 bg-white/[0.06] px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="faq-interest"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase"
                      >
                        Property Interest
                      </label>
                      <select
                        id="faq-interest"
                        value={formData.interest}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, interest: e.target.value }))
                        }
                        className="w-full rounded-xl border border-gold/30 bg-[#042c5c] px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      >
                        <option value="Residential Properties">Residential Properties</option>
                        <option value="Commercial Properties">Commercial Properties</option>
                        <option value="Open Plots">Open Plots</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="faq-location"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase"
                      >
                        Preferred Location
                      </label>
                      <select
                        id="faq-location"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, location: e.target.value }))
                        }
                        className="w-full rounded-xl border border-gold/30 bg-[#042c5c] px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      >
                        <option value="Vijayawada–Guntur">Vijayawada – Guntur</option>
                        <option value="Tadepalli">Tadepalli (KLU Road)</option>
                        <option value="Hyderabad">Hyderabad</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="faq-message"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase"
                    >
                      Your Requirements
                    </label>
                    <textarea
                      id="faq-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Share your preferred budget, unit type, or timeline..."
                      className="w-full resize-none rounded-xl border border-gold/30 bg-white/[0.06] px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C5984E] px-7 py-3.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
                  >
                    <span>Request Free Consultation</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
