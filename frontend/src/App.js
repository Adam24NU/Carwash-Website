import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

// ── Data ──────────────────────────────────────────────────────────────────────

const services = [
  {
    name: 'Express Wash',
    price: 'from £25',
    description: 'A thorough exterior clean for when time matters.',
    features: [
      'Exterior hand wash',
      'Wheel & tyre clean',
      'Window & mirror polish',
      'Hand dry',
    ],
    cta: 'Book Express',
  },
  {
    name: 'Premium Wash',
    price: 'from £45',
    description: 'Our most popular service — inside and out.',
    features: [
      'Full exterior hand wash & wax',
      'Tyre dressing',
      'Interior vacuum & wipe down',
      'Dashboard clean',
    ],
    popular: true,
    cta: 'Book Premium',
  },
  {
    name: 'Full Valet',
    price: 'from £85',
    description: 'A deep clean that leaves your car showroom-ready.',
    features: [
      'Complete exterior wash & wax',
      'Full interior deep clean',
      'Dashboard & leather treatment',
      'Glass polish inside & out',
    ],
    cta: 'Book Full Valet',
  },
  {
    name: 'Signature Detail',
    price: 'from £160',
    description: 'Machine polish, deep detail, paint protection.',
    features: [
      'Machine polish & paint correction',
      'Deep interior reconditioning',
      'Engine bay clean',
      'Ceramic wax finish',
    ],
    cta: 'Get a Quote',
  },
];

const addons = [
  { name: 'Pet hair removal', price: 'from £25' },
  { name: 'Headlight restoration', price: '£30 per light' },
  { name: 'Upholstery shampoo', price: 'from £55' },
  { name: 'Engine bay clean', price: 'from £25' },
  { name: 'Paint protection film', price: 'by quote' },
  { name: 'Ceramic coating', price: 'by quote' },
];

const testimonials = [
  {
    name: 'James T.',
    rating: 5,
    text: "Used the Full Valet and couldn't believe the transformation. Car looked better than when I bought it. Will be back every month.",
    location: 'Bristol',
    date: 'March 2025',
  },
  {
    name: 'Sarah M.',
    rating: 5,
    text: 'Really impressed by the attention to detail. I came in with a muddy dog-walk car and left with something spotless. Quick, friendly, and great value.',
    location: 'Clifton',
    date: 'February 2025',
  },
  {
    name: 'David K.',
    rating: 5,
    text: "Booked the Premium Wash for my wife's birthday — she thought I'd bought a new car! Professional team and finished ahead of schedule.",
    location: 'Filton',
    date: 'January 2025',
  },
];

const faqs = [
  {
    q: 'Do I need to book in advance?',
    a: "We recommend booking ahead, especially for Full Valet and Signature Detail services. Express and Premium Washes can often be done same-day — just call or message us first.",
  },
  {
    q: 'How long does each service take?',
    a: "Express Wash: 30–45 mins. Premium Wash: 60–90 mins. Full Valet: 2.5–4 hours. Signature Detail: a full day. We'll give you an accurate estimate when you book.",
  },
  {
    q: 'Do you use eco-friendly products?',
    a: 'Yes. We use biodegradable, water-efficient products wherever possible and are committed to reducing our environmental footprint.',
  },
  {
    q: 'Will prices vary for larger vehicles?',
    a: "Yes — prices shown are for standard cars. SUVs, vans, and large vehicles may attract a small surcharge. We'll always confirm the exact cost before we start.",
  },
  {
    q: 'Can I wait while you wash my car?',
    a: "Absolutely. We have a comfortable waiting area with Wi-Fi. Alternatively, drop your keys and we'll call you when it's ready.",
  },
  {
    q: 'Do you offer a loyalty scheme?',
    a: 'Yes! After every 5 washes you get a free Premium Wash. Just ask us for a loyalty card on your first visit.',
  },
];

const serviceOptions = [
  'Express Wash',
  'Premium Wash',
  'Full Valet',
  'Signature Detail',
  'Add-on Service',
  'Request a Quote',
];

const navLinks = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Book Now' },
];

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1620584898989-d39f7f9ed1b7', label: 'Interior Detail' },
  { url: 'https://images.unsplash.com/photo-1632823469850-2f77dd9c7f93', label: 'Exterior Finish' },
  { url: 'https://images.unsplash.com/photo-1633014041037-f5446fb4ce99', label: 'Hand Wash' },
  { url: 'https://images.unsplash.com/photo-1565689876697-e467b6c54da2', label: 'Wheel Detail' },
  { url: 'https://images.pexels.com/photos/372810/pexels-photo-372810.jpeg', label: 'Paint Protection' },
  { url: 'https://images.pexels.com/photos/237195/pexels-photo-237195.jpeg', label: 'Showroom Finish' },
];

const whyChooseUs = [
  {
    title: 'Fully hand washed, every time',
    desc: 'No automated tunnels. Every wash is done by hand for the best result and zero paint damage.',
    icon: 'M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11',
  },
  {
    title: 'Professional-grade products',
    desc: 'We use premium, eco-conscious products safe for all paint types, coatings, and protective films.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    title: 'Transparent pricing, no surprises',
    desc: "Prices shown are honest starting points. We confirm the exact cost before we begin — always.",
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
  },
  {
    title: 'Loyalty rewards',
    desc: 'Book 5 washes, get your 6th Premium Wash free. Our way of saying thanks for coming back.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  },
];

const openingHours = [
  { day: 'Monday – Friday', hours: '8:00 – 18:00' },
  { day: 'Saturday', hours: '8:00 – 17:00' },
  { day: 'Sunday', hours: '9:00 – 15:00' },
];

// ── Small components ──────────────────────────────────────────────────────────

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 pr-4 text-sm md:text-base">{q}</span>
        <svg
          className={`w-5 h-5 text-primary-600 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-6 pb-5 pt-4 text-gray-600 leading-relaxed text-sm border-t border-gray-100 bg-white">
          {a}
        </div>
      )}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    vehicle_type: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });
    try {
      const response = await axios.post(`${BACKEND_URL}/api/bookings`, formData);
      if (response.data.success) {
        setFormStatus({
          type: 'success',
          message: "Thanks! We've received your booking and will be in touch shortly.",
        });
        setFormData({ name: '', phone: '', email: '', service: '', date: '', vehicle_type: '', message: '' });
      }
    } catch (error) {
      console.error('Booking error:', error);
      setFormStatus({
        type: 'error',
        message: 'Something went wrong. Please try again or give us a call.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">

      {/* ── Navigation ─────────────────────────────────────────────────────── */}
      <nav className="fixed w-full top-0 z-50 glass-effect shadow-sm" data-testid="nav">
        <div className="container-custom">
          <div className="flex justify-between items-center py-4">

            {/* Logo */}
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2.5"
            >
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold leading-none">CW</span>
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                Carwash<span className="text-primary-600">.</span>
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) =>
                link.id === 'contact' ? (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="btn-primary py-2.5 px-6 text-sm"
                    data-testid="book-now-button"
                  >
                    {link.label}
                  </button>
                ) : (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-600 hover:text-primary-600 font-medium text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                )
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700 p-2 -mr-2"
              data-testid="mobile-menu-button"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100" data-testid="mobile-menu">
            <div className="container-custom py-3 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-colors ${
                    link.id === 'contact'
                      ? 'bg-primary-600 text-white mt-2'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-16" data-testid="hero-section">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1633014041037-f5446fb4ce99?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxjYXIlMjB3YXNofGVufDB8fHx8MTc2Mjk3MzkyM3ww&ixlib=rb-4.1.0&q=85)',
          }}
        />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative z-10 container-custom text-center text-white px-4">
          {/* Social proof pill */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8 text-sm font-medium">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span>4.9 stars · 300+ happy customers</span>
          </div>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            data-testid="hero-title"
          >
            Your car deserves<br className="hidden sm:block" /> to look its best.
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-white/85 max-w-xl mx-auto leading-relaxed">
            Professional hand wash and detailing in Bristol.
            Results you&apos;ll notice every time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-primary text-base px-8 py-4"
            >
              Book Your Wash
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="btn-secondary text-base px-8 py-4"
              data-testid="view-prices-button"
            >
              View Services &amp; Pricing
            </button>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── Stats strip ────────────────────────────────────────────────────── */}
      <section className="bg-gray-900 text-white py-10" data-testid="stats-section">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '300+', label: 'Cars Washed' },
              { value: '4.9★', label: 'Google Rating' },
              { value: '5+', label: 'Years in Business' },
              { value: '100%', label: 'Hand Washed' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-primary-400 mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services & Pricing ─────────────────────────────────────────────── */}
      <section id="services" className="section-padding bg-white" data-testid="services-section">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="section-label">What we offer</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Services &amp; Pricing</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Every wash is done by hand. Prices vary slightly by vehicle size — we&apos;ll always confirm before we start.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {services.map((pkg, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-6 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  pkg.popular
                    ? 'bg-primary-600 text-white shadow-xl shadow-primary-200'
                    : 'bg-white border border-gray-200 shadow-sm'
                }`}
                data-testid={`service-package-${index}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-amber-400 text-amber-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-4 mt-2">
                  <h3 className={`text-lg font-bold mb-1 ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>
                    {pkg.name}
                  </h3>
                  <p className={`text-sm leading-relaxed ${pkg.popular ? 'text-white/75' : 'text-gray-500'}`}>
                    {pkg.description}
                  </p>
                </div>

                <div className={`text-3xl font-bold mb-6 ${pkg.popular ? 'text-white' : 'text-primary-600'}`}>
                  {pkg.price}
                </div>

                <ul className="space-y-2.5 flex-grow mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <svg
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pkg.popular ? 'text-white/70' : 'text-primary-500'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className={`text-sm ${pkg.popular ? 'text-white/90' : 'text-gray-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollToSection('contact')}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors duration-200 ${
                    pkg.popular
                      ? 'bg-white text-primary-700 hover:bg-gray-100'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Add-ons */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Add-on Services</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {addons.map((addon, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100"
                >
                  <span className="text-gray-700 text-sm font-medium">{addon.name}</span>
                  <span className="text-primary-600 font-semibold text-sm">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us / About ───────────────────────────────────────────── */}
      <section id="about" className="section-padding bg-gray-50" data-testid="about-section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: content */}
            <div>
              <p className="section-label">Why choose us</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                We take care of your car like it&apos;s our own.
              </h2>
              <p className="text-gray-600 mb-10 leading-relaxed text-lg">
                We&apos;re a local, family-run car wash with over five years serving Bristol.
                Every car is hand washed by an experienced team member — no machines, no shortcuts.
              </p>
              <div className="space-y-6">
                {whyChooseUs.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1620584898989-d39f7f9ed1b7?w=800"
                alt="Professional car detailing in progress"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />
              {/* Floating trust badge */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4 border border-gray-100">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">Eco-Friendly</div>
                  <div className="text-gray-400 text-xs">Biodegradable products</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────────────── */}
      <section id="testimonials" className="section-padding bg-white" data-testid="reviews-section">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="section-label">Customer reviews</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Don&apos;t just take our word for it.
            </h2>
            <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-semibold text-gray-900">4.9</span>
              <span>based on 80+ Google reviews</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {testimonials.map((review) => (
              <div
                key={review.name}
                className="bg-gray-50 rounded-2xl p-7 border border-gray-100 flex flex-col"
              >
                <StarRating rating={review.rating} />
                <blockquote className="mt-4 text-gray-700 leading-relaxed flex-grow text-sm md:text-base">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <div className="mt-6 pt-5 border-t border-gray-200 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                    <div className="text-gray-400 text-xs">{review.location}</div>
                  </div>
                  <div className="text-gray-400 text-xs">{review.date}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Google review CTA */}
          <div className="text-center">
            <a
              href="https://g.page/r/YOUR_GOOGLE_PLACE_ID/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-gray-200 rounded-xl px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
              data-testid="review-button"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
              </svg>
              Leave us a Google review
            </a>
          </div>
        </div>
      </section>

      {/* ── Gallery ────────────────────────────────────────────────────────── */}
      <section id="gallery" className="section-padding bg-gray-50" data-testid="gallery-section">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="section-label">Our work</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Results speak for themselves.</h2>
            <p className="text-gray-500 max-w-sm mx-auto">Every car leaves looking and feeling like new.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map(({ url, label }, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden bg-gray-200"
                style={{ aspectRatio: '4/3' }}
              >
                <img
                  src={`${url}?w=600`}
                  alt={label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <span className="text-white font-medium text-sm">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────────── */}
      <section id="faq" className="section-padding bg-white" data-testid="faq-section">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-14">
            <p className="section-label">Questions</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently asked.</h2>
            <p className="text-gray-500">Can&apos;t find what you need? Just give us a call.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact & Booking ──────────────────────────────────────────────── */}
      <section id="contact" className="section-padding bg-gray-50" data-testid="contact-section">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="section-label">Get in touch</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Book your wash.</h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Fill in the form and we&apos;ll confirm your booking within a few hours.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 xl:gap-14">

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <form onSubmit={handleSubmit} className="space-y-5" data-testid="booking-form">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Your full name"
                        className="input-field"
                        data-testid="name-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="07xxx xxxxxx"
                        className="input-field"
                        data-testid="phone-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your@email.com"
                      className="input-field"
                      data-testid="email-input"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label">Service *</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        required
                        className="input-field"
                        data-testid="service-select"
                      >
                        <option value="">Select a service</option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Preferred date *</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="input-field"
                        data-testid="date-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Vehicle (optional)</label>
                    <input
                      type="text"
                      name="vehicle_type"
                      value={formData.vehicle_type}
                      onChange={handleInputChange}
                      placeholder="e.g. BMW 3 Series, VW Golf"
                      className="input-field"
                      data-testid="vehicle-input"
                    />
                  </div>

                  <div>
                    <label className="form-label">Message (optional)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Any specific requirements or questions?"
                      className="input-field resize-none"
                      data-testid="message-input"
                    />
                  </div>

                  {formStatus.message && (
                    <div
                      className={`p-4 rounded-xl text-sm ${
                        formStatus.type === 'success'
                          ? 'bg-green-50 text-green-800 border border-green-200'
                          : 'bg-red-50 text-red-800 border border-red-200'
                      }`}
                      data-testid="form-status"
                    >
                      {formStatus.message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    data-testid="submit-button"
                  >
                    {isSubmitting ? 'Sending…' : 'Send Booking Request'}
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-5">

              {/* Contact details */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
                <h3 className="font-bold text-gray-900 mb-6">Contact Details</h3>
                <div className="space-y-5">
                  {[
                    {
                      icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
                      label: 'Phone',
                      value: '0117 000 0000',
                      href: 'tel:01170000000',
                    },
                    {
                      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
                      label: 'Email',
                      value: 'hello@carwashbristol.co.uk',
                      href: 'mailto:hello@carwashbristol.co.uk',
                    },
                    {
                      icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
                      label: 'Location',
                      value: 'Unit 5, Parkway Retail Park, Bristol',
                      href: null,
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-0.5">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-gray-900">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Opening hours */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
                <h3 className="font-bold text-gray-900 mb-5">Opening Hours</h3>
                <div className="space-y-0">
                  {openingHours.map((row, i) => (
                    <div
                      key={row.day}
                      className={`flex justify-between items-center py-3 text-sm ${
                        i < openingHours.length - 1 ? 'border-b border-gray-100' : ''
                      }`}
                    >
                      <span className="text-gray-500">{row.day}</span>
                      <span className="font-semibold text-gray-900">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/441170000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5c] text-white font-semibold py-4 px-6 rounded-2xl transition-colors w-full"
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span>Message us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-white py-14">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-10 mb-10">

            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold leading-none">CW</span>
                </div>
                <span className="text-xl font-bold tracking-tight">
                  Carwash<span className="text-primary-400">.</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Professional hand wash and detailing in Bristol.
                Every car is treated with care — no machines, no shortcuts.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {[
                  { id: 'services', label: 'Services & Pricing' },
                  { id: 'about', label: 'About Us' },
                  { id: 'testimonials', label: 'Reviews' },
                  { id: 'faq', label: 'FAQ' },
                  { id: 'contact', label: 'Book a Wash' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
                Contact
              </h4>
              <ul className="space-y-2.5 text-sm text-gray-400">
                <li>
                  <a href="tel:01170000000" className="hover:text-white transition-colors">
                    0117 000 0000
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@carwashbristol.co.uk" className="hover:text-white transition-colors">
                    hello@carwashbristol.co.uk
                  </a>
                </li>
                <li className="leading-relaxed">
                  Unit 5, Parkway Retail Park<br />Bristol, BS1 1AA
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Carwash Bristol. All rights reserved.</p>
            <p>Built for local business.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
