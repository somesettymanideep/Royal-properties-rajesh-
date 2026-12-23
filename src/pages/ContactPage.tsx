import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Gem,
  Handshake,
  Home,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, BUDGET_OPTIONS, PROPERTY_LISTINGS, type PageRoute } from '../data/siteData';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onViewProperty: (propertyId: string) => void;
  defaultInterest?: string;
  defaultLocation?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  interestedIn: string;
  preferredLocation: string;
  budget: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  interestedIn?: string;
  preferredLocation?: string;
  message?: string;
}

export function ContactPage({
  onNavigate,
  onViewProperty,
  defaultInterest = '',
  defaultLocation = '',
}: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    interestedIn: defaultInterest,
    preferredLocation: defaultLocation,
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      interestedIn: defaultInterest || prev.interestedIn,
      preferredLocation: defaultLocation || prev.preferredLocation,
    }));
  }, [defaultInterest, defaultLocation]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[^\d]/g, '');
    if (cleanPhone.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.interestedIn) {
      next.interestedIn = 'Please select a property category.';
    }
    if (!form.preferredLocation) {
      next.preferredLocation = 'Please select your preferred market.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      fullName: '',
      phone: '',
      email: '',
      interestedIn: '',
      preferredLocation: '',
      budget: '',
      message: '',
    });
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="bg-ivory contact-page-gold">
      {/* SECTION 1: CONTACT HERO BANNER */}
      <section className="relative flex min-h-[430px] items-center overflow-hidden bg-navy pt-28 pb-16 sm:min-h-[470px]">
        <div className="absolute inset-0">
          <img
            src="./images/contact-banner-image.webp"
            alt="Luxury modern villa overlooking a calm river and skyline at twilight"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase">
                GET IN TOUCH
              </span>
              <span className="gold-eyebrow-rule" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-[3.9rem]">
              Let&apos;s Find Your <span className="italic font-medium text-gold-soft">Perfect</span>{' '}
              Property.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white sm:text-lg">
              Our team is ready to help you explore the right property opportunities.
            </p>

            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold-soft/45 bg-navy/60 px-4 py-2 text-xs font-medium text-ivory/85 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => onNavigate('home', 'hero')}
                className="inline-flex items-center gap-1.5 hover:text-gold-soft transition-colors"
              >
                <Home className="h-3.5 w-3.5 text-gold-soft" />
                <span>Home</span>
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-gold-soft/80" />
              <span className="text-gold-soft">Contact</span>
            </nav>
          </div>
        </div>
      </section>

      {/* SECTION 2: CONTACT INFORMATION (4 CARDS) */}
      <section aria-label="Contact Information" className="relative z-20 -mt-9 mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 divide-y divide-gold/25 overflow-hidden rounded-2xl border border-gold/25 bg-ivory-card shadow-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {/* Call Us */}
            <div className="flex items-start gap-4 p-6">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C5984E] text-[#FAF4E7] border border-[#C5984E]">
                <Phone className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-navy">Call Us</h2>
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="mt-1 block text-sm font-medium text-navy/85 hover:text-gold transition-colors"
                >
                  {BRAND.phone}
                </a>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-navy/60">
                  <Clock className="h-3 w-3 text-gold" />
                  <span>{BRAND.hours}</span>
                </p>
              </div>
            </div>

            {/* Email Us */}
            <div className="flex items-start gap-4 p-6 sm:border-l sm:border-gold/25">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C5984E] text-[#FAF4E7] border border-[#C5984E]">
                <Mail className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-navy">Email Us</h2>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="mt-1 block text-sm font-medium text-navy/85 hover:text-gold transition-colors break-all"
                >
                  {BRAND.email}
                </a>
                <p className="mt-0.5 text-xs text-navy/60">{BRAND.emailNote}</p>
              </div>
            </div>

            {/* Visit Us */}
            <div className="flex items-start gap-4 p-6 sm:border-t sm:border-gold/25 lg:border-t-0 lg:border-l">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C5984E] text-[#FAF4E7] border border-[#C5984E]">
                <MapPin className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-navy">Visit Us</h2>
                <p className="mt-1 text-sm text-navy/85 leading-snug">
                  {BRAND.addressLine1}
                  <br />
                  {BRAND.addressLine2}
                </p>
              </div>
            </div>

            {/* Our Markets */}
            <div className="flex items-start gap-4 p-6 sm:border-t sm:border-l sm:border-gold/25 lg:border-t-0">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C5984E] text-[#FAF4E7] border border-[#C5984E]">
                <Building2 className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-navy">Our Markets</h2>
                <p className="mt-1 text-sm text-navy/85 leading-snug">
                  Vijayawada – Guntur
                  <br />
                  Hyderabad
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ACTIVE PROPERTY LISTING */}
      {PROPERTY_LISTINGS.length > 0 && (
        <section aria-label="Our Active Property" className="bg-[#FAF4E7] pt-16 sm:pt-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-3">
                    <span className="gold-eyebrow-rule" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                      Active Listing
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
                    Our Featured Property
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('properties')}
                  className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy transition-colors hover:text-gold sm:self-auto"
                >
                  <span>View All Properties</span>
                  <ArrowRight className="h-4 w-4 text-gold" />
                </button>
              </div>

              <div className="space-y-6">
                {PROPERTY_LISTINGS.map((property) => (
                  <article
                    key={property.id}
                    className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-gold/30 bg-ivory-card shadow-card transition-all duration-300 hover:border-gold/60 hover:shadow-luxury lg:grid-cols-12"
                  >
                    <button
                      type="button"
                      onClick={() => onViewProperty(property.id)}
                      aria-label={`View details for ${property.title}`}
                      className="relative block overflow-hidden text-left lg:col-span-5"
                    >
                      <img
                        src={property.image}
                        alt={property.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:h-full"
                      />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-navy shadow-sm">
                        <Home className="h-3.5 w-3.5" />
                        <span>{property.categoryLabel}</span>
                      </span>
                    </button>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-navy/65">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-gold" />
                            <span>{property.fullAddress ?? property.location}</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onViewProperty(property.id)}
                          className="mt-2 block text-left"
                        >
                          <h3 className="font-serif text-2xl font-semibold text-navy transition-colors hover:text-gold sm:text-3xl">
                            {property.title}
                          </h3>
                        </button>

                        {property.tagline && (
                          <p className="mt-1 font-serif text-lg italic text-gold">
                            {property.tagline}
                          </p>
                        )}

                        <p className="mt-3 text-sm leading-relaxed text-navy/80 sm:text-base">
                          {property.description}
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {property.highlights.slice(0, 4).map((hl) => (
                            <div
                              key={hl}
                              className="flex items-center gap-2 text-xs font-medium text-navy/85 sm:text-sm"
                            >
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                              <span>{hl}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-gold/20 pt-5">
                        <button
                          type="button"
                          onClick={() => onViewProperty(property.id)}
                          className="group/btn inline-flex items-center gap-2 rounded-full bg-[#C5984E] px-6 py-2.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5"
                        >
                          <span>Explore Details</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* SECTION 3: CONTACT FORM (TWO-COLUMN) */}
      <section id="contact-form" className="bg-[#FAF4E7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Dark Navy Visual Advisory Card */}
            <Reveal variant="left" className="lg:col-span-5">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gold/30 bg-navy p-8 text-ivory shadow-luxury sm:p-10">
                <img
                  src="./images/contact-building.webp"
                  alt="Modern luxury residential architecture illuminated at dusk"
                  className="absolute inset-0 h-full w-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-navy/95 via-navy/85 to-navy/90" />

                <div className="relative z-10">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase">
                      LET&apos;S CONNECT
                    </span>
                    <span className="gold-eyebrow-rule" aria-hidden="true" />
                  </div>

                  <h2 className="font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
                    Tell Us What You&apos;re Looking For
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
                    Whether you are buying, selling, or investing, our real estate experts are here
                    to guide you with the best options and professional advice.
                  </p>

                  <ul className="mt-8 space-y-4">
                    {[
                      { icon: Home, label: 'Expert Guidance' },
                      { icon: Handshake, label: 'Transparent Process' },
                      { icon: ShieldCheck, label: 'Trusted Partnership' },
                      { icon: Gem, label: 'Long-Term Value' },
                    ].map((point) => (
                      <li key={point.label} className="flex items-center gap-3.5">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft/45 bg-navy/70 text-gold-soft">
                          <point.icon className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <span className="text-sm font-medium text-ivory">{point.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social & Direct Info */}
                <div className="relative z-10 mt-10 border-t border-gold/30 pt-6">
                  <p className="text-xs font-semibold tracking-[0.2em] text-gold-soft uppercase">
                    Direct Advisory Desk
                  </p>
                  <p className="mt-2 text-sm text-ivory/85">{BRAND.fullAddress}</p>
                  <p className="mt-1 text-sm text-ivory/80">
                    {BRAND.phone} · {BRAND.email}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Premium Contact Form */}
            <Reveal variant="right" delayMs={100} className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-gold/30 bg-ivory-card p-7 shadow-card sm:p-10">
                <div className="flex items-center gap-3">
                  <h2 className="font-serif text-3xl font-semibold text-navy sm:text-[2.2rem]">
                    Send Us a Message
                  </h2>
                  <span className="gold-eyebrow-rule hidden sm:inline-block" aria-hidden="true" />
                </div>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-gold/40 bg-ivory p-8 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <CheckCircle2 className="h-9 w-9" strokeWidth={1.65} />
                    </div>
                    <h3 className="mt-5 font-serif text-3xl font-semibold text-navy">
                      Thank You, {form.fullName}
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy/75 sm:text-base">
                      Your enquiry for{' '}
                      <span className="font-semibold text-navy">{form.interestedIn}</span> in{' '}
                      <span className="font-semibold text-navy">{form.preferredLocation}</span> has
                      been received. Our property advisor will reach out within 24 hours.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-navy shadow-gold transition-colors hover:bg-gold-light"
                      >
                        Send Another Enquiry
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('home', 'hero')}
                        className="rounded-full border border-navy/25 px-6 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
                      >
                        Back to Home
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase"
                        >
                          Full Name <span className="text-gold">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Enter your name"
                          className="luxury-input"
                          aria-invalid={Boolean(errors.fullName)}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs font-medium text-gold-dark">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase"
                        >
                          Phone Number <span className="text-gold">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="Enter your phone number"
                          className="luxury-input"
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-gold-dark">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase"
                        >
                          Email Address <span className="text-gold">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="Enter your email address"
                          className="luxury-input"
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-gold-dark">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Interested In */}
                      <div>
                        <label
                          htmlFor="interestedIn"
                          className="mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase"
                        >
                          Interested In <span className="text-gold">*</span>
                        </label>
                        <select
                          id="interestedIn"
                          value={form.interestedIn}
                          onChange={(e) => updateField('interestedIn', e.target.value)}
                          className="luxury-input"
                          aria-invalid={Boolean(errors.interestedIn)}
                        >
                          <option value="">Select Option</option>
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Open Plots">Open Plots</option>
                        </select>
                        {errors.interestedIn && (
                          <p className="mt-1.5 text-xs font-medium text-gold-dark">
                            {errors.interestedIn}
                          </p>
                        )}
                      </div>

                      {/* Preferred Location */}
                      <div>
                        <label
                          htmlFor="preferredLocation"
                          className="mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase"
                        >
                          Preferred Location <span className="text-gold">*</span>
                        </label>
                        <select
                          id="preferredLocation"
                          value={form.preferredLocation}
                          onChange={(e) => updateField('preferredLocation', e.target.value)}
                          className="luxury-input"
                          aria-invalid={Boolean(errors.preferredLocation)}
                        >
                          <option value="">Select Location</option>
                          <option value="Vijayawada–Guntur">Vijayawada – Guntur</option>
                          <option value="Hyderabad">Hyderabad</option>
                        </select>
                        {errors.preferredLocation && (
                          <p className="mt-1.5 text-xs font-medium text-gold-dark">
                            {errors.preferredLocation}
                          </p>
                        )}
                      </div>

                      {/* Budget Range */}
                      <div>
                        <label
                          htmlFor="budget"
                          className="mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase"
                        >
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          value={form.budget}
                          onChange={(e) => updateField('budget', e.target.value)}
                          className="luxury-input"
                        >
                          <option value="">Select Budget</option>
                          {BUDGET_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase"
                      >
                        Message <span className="text-gold">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Tell us about your preferred property type, timeline, or any questions..."
                        className="luxury-input resize-none"
                        aria-invalid={Boolean(errors.message)}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-gold-dark">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C5984E] px-7 py-3.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Enquiry</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR OFFICE LOCATION */}
      <section id="office-map" className="border-t border-gold/20 bg-[#FAF4E7] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="gold-eyebrow-rule-left" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.26em] text-gold uppercase">
                VISIT US
              </span>
              <span className="gold-eyebrow-rule" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
              Our Office Location
            </h2>
            <p className="mt-2 text-sm text-navy/70 sm:text-base">
              Visit our office for a personal discussion with our advisory team.
            </p>
          </Reveal>

          <Reveal delayMs={100} className="mt-10">
            <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
              {/* Interactive Google Map */}
              <div className="overflow-hidden rounded-2xl border border-gold/35 bg-ivory-card shadow-card lg:col-span-8">
                <iframe
                  title="Royal Properties Office Location in Vijayawada"
                  src={BRAND.mapEmbedUrl}
                  className="h-[340px] w-full border-0 sm:h-[380px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              {/* Office Info Card */}
              <div className="flex flex-col justify-center rounded-2xl border border-gold/30 bg-ivory-card p-7 shadow-card lg:col-span-4">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <div className="text-xs font-semibold tracking-wider text-gold uppercase">
                        Head Office
                      </div>
                      <p className="mt-1 text-sm font-medium text-navy leading-relaxed">
                        {BRAND.addressLine1}
                        <br />
                        {BRAND.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <div className="text-xs font-semibold tracking-wider text-gold uppercase">
                        Phone
                      </div>
                      <a
                        href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                        className="mt-1 block text-sm font-medium text-navy hover:text-gold"
                      >
                        {BRAND.phone}
                      </a>
                      <p className="text-xs text-navy/65">({BRAND.hours})</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <div className="text-xs font-semibold tracking-wider text-gold uppercase">
                        Email
                      </div>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="mt-1 block text-sm font-medium text-navy hover:text-gold"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={BRAND.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-ivory transition-all hover:bg-gold"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
