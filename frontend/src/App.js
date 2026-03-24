import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

// Bilingual content
const content = {
  sv: {
    nav: {
      home: 'Hem',
      services: 'Tjänster',
      about: 'Om Oss',
      gallery: 'Galleri',
      contact: 'Kontakt',
      reviews: 'Omdömen',
    },
    hero: {
      title: 'Ni shoppar! Vi tvättar er bil!',
      subtitle: 'Premium handtvätt medan du handlar på Väla Centrum',
      cta: 'Boka Nu',
      ctaSecondary: 'Se Priser',
    },
    about: {
      title: 'Professionell Biltvätt',
      subtitle: 'Vi erbjuder den bästa servicen',
      description: 'Carwash erbjuder professionell handtvätt av högsta kvalitet. Medan du shoppar på Väla Centrum tar vårt erfarna team hand om din bil med omsorg och precision. Vi använder miljövänliga produkter och avancerade tekniker för att ge din bil den glans den förtjänar.',
      features: [
        'Professionell handtvätt',
        'Erfaren personal',
        'Miljövänliga produkter',
        'Bekvämt beläget vid Väla Centrum'
      ],
    },
    services: {
      title: 'Våra Tjänster & Priser',
      subtitle: 'Välj det paket som passar dig bäst',
      note: 'Priserna kan variera beroende på bilens storlek och skick',
      packages: [
        {
          name: 'Standardtvätt',
          price: 'från 395 kr',
          features: [
            'Utvändig handtvätt',
            'Fälgrengöring',
            'Torkning',
            'Glas & speglar'
          ]
        },
        {
          name: 'Premium Tvätt',
          price: 'från 595 kr',
          features: [
            'Allt i Standard',
            'Vaxbehandling',
            'Däcksvart',
            'Interiörrengöring (grundlig)'
          ],
          popular: true
        },
        {
          name: 'In & Ut Premium',
          price: 'från 1195 kr',
          features: [
            'Komplett utvändig tvätt',
            'Fullständig interiörrengöring',
            'Vaxbehandling',
            'Dashboard & läderbehandling'
          ]
        },
        {
          name: 'Fullständig Rekonditionering',
          price: 'från 2995 kr',
          features: [
            'Allt i Premium',
            'Polering & vaxning',
            'Djuprengöring interiör',
            'Motorrumsrengöring'
          ]
        }
      ],
      addons: {
        title: 'Tilläggstjänster',
        items: [
          'Klädselsrengöring - från 995 kr',
          'Motorrumsrengöring - från 395 kr',
          'Strålkastarpolering - 495 kr per strålkastare',
          'Hårborttagning (hund/katt) - från 395 kr',
          'Dekal- & lackskydd - efter offert'
        ]
      }
    },
    gallery: {
      title: 'Vårt Arbete',
      subtitle: 'Se resultatet av vår professionella service',
    },
    contact: {
      title: 'Boka Din Tvätt',
      subtitle: 'Fyll i formuläret så kontaktar vi dig',
      form: {
        name: 'Namn',
        phone: 'Telefon',
        email: 'E-post',
        service: 'Välj tjänst',
        date: 'Önskat datum',
        vehicle: 'Fordonstyp (valfritt)',
        message: 'Meddelande (valfritt)',
        submit: 'Skicka Bokning',
        submitting: 'Skickar...',
      },
      serviceOptions: [
        'Standardtvätt',
        'Premium Tvätt',
        'In & Ut Premium',
        'Fullständig Rekonditionering',
        'Tilläggstjänst',
        'Offertförfrågan'
      ],
      info: {
        title: 'Kontaktinformation',
        phone: 'Telefon',
        email: 'E-post',
        address: 'Adress',
        addressText: 'Väla Centrum, Helsingborg',
        hours: 'Öppettider',
        hoursText: 'Mån-Fre: 10:00 - 19:00, Lör-Sön: 10:00 - 18:00',
      },
      success: 'Tack! Din bokning har skickats. Vi kontaktar dig inom kort.',
      error: 'Något gick fel. Vänligen försök igen eller ring oss.',
    },
    reviews: {
      title: 'Vad Våra Kunder Säger',
      subtitle: 'Din åsikt är viktig för oss',
      cta: 'Lämna gärna ett omdöme på Google!',
      discount: 'Specialerbjudande',
      discountText: 'Personalen på Väla Centrum får rabatt - fråga oss!',
      button: 'Lämna Omdöme',
    },
    footer: {
      about: 'Om Oss',
      aboutText: 'Carwash erbjuder premium handtvätt vid Väla Centrum. Vi tar hand om din bil medan du shoppar.',
      quickLinks: 'Snabblänkar',
      contactInfo: 'Kontakt',
      rights: 'Alla rättigheter förbehållna.',
    }
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      gallery: 'Gallery',
      contact: 'Contact',
      reviews: 'Reviews',
    },
    hero: {
      title: 'You shop! We wash your car!',
      subtitle: 'Premium hand wash while you shop at Väla Centrum',
      cta: 'Book Now',
      ctaSecondary: 'View Prices',
    },
    about: {
      title: 'Professional Car Wash',
      subtitle: 'We offer the best service',
      description: 'Carwash offers professional hand washing of the highest quality. While you shop at Väla Centrum, our experienced team takes care of your car with care and precision. We use eco-friendly products and advanced techniques to give your car the shine it deserves.',
      features: [
        'Professional hand wash',
        'Experienced staff',
        'Eco-friendly products',
        'Conveniently located at Väla Centrum'
      ],
    },
    services: {
      title: 'Our Services & Prices',
      subtitle: 'Choose the package that suits you best',
      note: 'Prices may vary depending on vehicle size and condition',
      packages: [
        {
          name: 'Standard Wash',
          price: 'from 395 SEK',
          features: [
            'Exterior hand wash',
            'Wheel cleaning',
            'Drying',
            'Windows & mirrors'
          ]
        },
        {
          name: 'Premium Wash',
          price: 'from 595 SEK',
          features: [
            'All Standard features',
            'Wax treatment',
            'Tire shine',
            'Interior cleaning (thorough)'
          ],
          popular: true
        },
        {
          name: 'Inside & Out Premium',
          price: 'from 1195 SEK',
          features: [
            'Complete exterior wash',
            'Full interior cleaning',
            'Wax treatment',
            'Dashboard & leather treatment'
          ]
        },
        {
          name: 'Full Reconditioning',
          price: 'from 2995 SEK',
          features: [
            'All Premium features',
            'Polish & waxing',
            'Deep interior cleaning',
            'Engine bay cleaning'
          ]
        }
      ],
      addons: {
        title: 'Add-on Services',
        items: [
          'Upholstery cleaning - from 995 SEK',
          'Engine bay cleaning - from 395 SEK',
          'Headlight restoration - 495 SEK per light',
          'Pet hair removal (dog/cat) - from 395 SEK',
          'Decal & paint protection - by quote'
        ]
      }
    },
    gallery: {
      title: 'Our Work',
      subtitle: 'See the result of our professional service',
    },
    contact: {
      title: 'Book Your Wash',
      subtitle: 'Fill out the form and we will contact you',
      form: {
        name: 'Name',
        phone: 'Phone',
        email: 'Email',
        service: 'Select service',
        date: 'Preferred date',
        vehicle: 'Vehicle type (optional)',
        message: 'Message (optional)',
        submit: 'Send Booking',
        submitting: 'Sending...',
      },
      serviceOptions: [
        'Standard Wash',
        'Premium Wash',
        'Inside & Out Premium',
        'Full Reconditioning',
        'Add-on Service',
        'Request Quote'
      ],
      info: {
        title: 'Contact Information',
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        addressText: 'Väla Centrum, Helsingborg',
        hours: 'Opening Hours',
        hoursText: 'Mon-Fri: 10:00 - 19:00, Sat-Sun: 10:00 - 18:00',
      },
      success: 'Thank you! Your booking has been sent. We will contact you shortly.',
      error: 'Something went wrong. Please try again or call us.',
    },
    reviews: {
      title: 'What Our Customers Say',
      subtitle: 'Your opinion matters to us',
      cta: 'Please leave us a review on Google!',
      discount: 'Special Offer',
      discountText: 'Väla Centrum employees get discounts - ask us!',
      button: 'Leave Review',
    },
    footer: {
      about: 'About Us',
      aboutText: 'Carwash offers premium hand wash at Väla Centrum. We take care of your car while you shop.',
      quickLinks: 'Quick Links',
      contactInfo: 'Contact',
      rights: 'All rights reserved.',
    }
  }
};

function App() {
  const [lang, setLang] = useState('sv');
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

  const t = content[lang];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      const response = await axios.post(`${BACKEND_URL}/api/bookings`, formData);
      
      if (response.data.success) {
        setFormStatus({ type: 'success', message: t.contact.success });
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: '',
          date: '',
          vehicle_type: '',
          message: '',
        });
      }
    } catch (error) {
      console.error('Booking error:', error);
      setFormStatus({ type: 'error', message: t.contact.error });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 glass-effect shadow-md">
        <div className="container-custom">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🚗</span>
              <span className="text-2xl font-bold text-primary-700">Carwash</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                {t.nav.home}
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                {t.nav.services}
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                {t.nav.about}
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                {t.nav.gallery}
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                {t.nav.contact}
              </button>
              <button onClick={() => scrollToSection('reviews')} className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                {t.nav.reviews}
              </button>
              
              {/* Language Toggle */}
              <div className="flex items-center space-x-2 ml-4 border-l pl-4">
                <button
                  onClick={() => setLang('sv')}
                  className={`px-3 py-1 rounded-md font-medium transition-all ${
                    lang === 'sv' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  SV
                </button>
                <button
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 rounded-md font-medium transition-all ${
                    lang === 'en' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-primary-600 p-2"
              data-testid="mobile-menu-button"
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

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t" data-testid="mobile-menu">
            <div className="container-custom py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                {t.nav.home}
              </button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                {t.nav.services}
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                {t.nav.about}
              </button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                {t.nav.gallery}
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                {t.nav.contact}
              </button>
              <button onClick={() => scrollToSection('reviews')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                {t.nav.reviews}
              </button>
              <div className="flex space-x-2 px-4 pt-2 border-t">
                <button
                  onClick={() => setLang('sv')}
                  className={`flex-1 py-2 rounded-md font-medium ${
                    lang === 'sv' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  Svenska
                </button>
                <button
                  onClick={() => setLang('en')}
                  className={`flex-1 py-2 rounded-md font-medium ${
                    lang === 'en' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center" data-testid="hero-section">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1633014041037-f5446fb4ce99?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxjYXIlMjB3YXNofGVufDB8fHx8MTc2Mjk3MzkyM3ww&ixlib=rb-4.1.0&q=85)',
          }}
        />
        <div className="absolute inset-0 hero-overlay" />
        
        <div className="relative z-10 container-custom text-center text-white animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up" data-testid="hero-title">
            {t.hero.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-primary text-lg"
              data-testid="book-now-button"
            >
              {t.hero.cta}
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="btn-secondary text-lg"
              data-testid="view-prices-button"
            >
              {t.hero.ctaSecondary}
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding gradient-bg" data-testid="about-section">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.about.title}</h2>
              <p className="text-lg text-primary-600 mb-6">{t.about.subtitle}</p>
              <p className="text-gray-700 mb-8 leading-relaxed">
                {t.about.description}
              </p>
              <ul className="space-y-4">
                {t.about.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="animate-slide-in" style={{ animationDelay: '0.2s' }}>
              <img
                src="https://images.unsplash.com/photo-1620584898989-d39f7f9ed1b7?w=800"
                alt="Car detailing"
                className="rounded-xl shadow-2xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-white" data-testid="services-section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.services.title}</h2>
            <p className="text-lg text-gray-600">{t.services.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {t.services.packages.map((pkg, index) => (
              <div
                key={index}
                className={`card relative ${pkg.popular ? 'ring-2 ring-primary-500' : ''}`}
                data-testid={`service-package-${index}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Populär
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-3xl font-bold text-primary-600 mb-6">{pkg.price}</p>
                <ul className="space-y-3">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.services.addons.title}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {t.services.addons.items.map((addon, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{addon}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-6 italic">{t.services.note}</p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-padding gradient-bg" data-testid="gallery-section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.gallery.title}</h2>
            <p className="text-lg text-gray-600">{t.gallery.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'https://images.unsplash.com/photo-1620584898989-d39f7f9ed1b7',
              'https://images.unsplash.com/photo-1632823469850-2f77dd9c7f93',
              'https://images.unsplash.com/photo-1633014041037-f5446fb4ce99',
              'https://images.unsplash.com/photo-1565689876697-e467b6c54da2',
              'https://images.pexels.com/photos/372810/pexels-photo-372810.jpeg',
              'https://images.pexels.com/photos/237195/pexels-photo-237195.jpeg',
            ].map((img, index) => (
              <div key={index} className="image-overlay rounded-xl overflow-hidden shadow-lg hover-lift">
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-white" data-testid="contact-section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.contact.title}</h2>
            <p className="text-lg text-gray-600">{t.contact.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="booking-form">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.name} *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    data-testid="name-input"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.phone} *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    data-testid="phone-input"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.email} *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    data-testid="email-input"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.service} *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    data-testid="service-select"
                  >
                    <option value="">-- {t.contact.form.service} --</option>
                    {t.contact.serviceOptions.map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.date} *</label>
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

                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.vehicle}</label>
                  <input
                    type="text"
                    name="vehicle_type"
                    value={formData.vehicle_type}
                    onChange={handleInputChange}
                    className="input-field"
                    data-testid="vehicle-input"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">{t.contact.form.message}</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="input-field"
                    data-testid="message-input"
                  />
                </div>

                {formStatus.message && (
                  <div
                    className={`p-4 rounded-lg ${
                      formStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
                    data-testid="form-status"
                  >
                    {formStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="submit-button"
                >
                  {isSubmitting ? t.contact.form.submitting : t.contact.form.submit}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="card">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.contact.info.title}</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <svg className="w-6 h-6 text-primary-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">{t.contact.info.phone}</p>
                      <a href="tel:+46123456789" className="text-primary-600 hover:underline">+46 123 456 789</a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <svg className="w-6 h-6 text-primary-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">{t.contact.info.email}</p>
                      <a href="mailto:info@yourdomain.com" className="text-primary-600 hover:underline">info@yourdomain.com</a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <svg className="w-6 h-6 text-primary-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">{t.contact.info.address}</p>
                      <p className="text-gray-600">{t.contact.info.addressText}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <svg className="w-6 h-6 text-primary-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">{t.contact.info.hours}</p>
                      <p className="text-gray-600">{t.contact.info.hoursText}</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <div className="mt-6 pt-6 border-t">
                  <a
                    href="https://wa.me/46123456789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="card bg-gray-100 h-64 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-gray-600 font-medium">Väla Centrum, Helsingborg</p>
                  <p className="text-sm text-gray-500 mt-2">(Map to be added)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="section-padding gradient-bg" data-testid="reviews-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.reviews.title}</h2>
            <p className="text-lg text-gray-600 mb-8">{t.reviews.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Google Review CTA */}
            <div className="card text-center bg-gradient-to-br from-primary-50 to-blue-50">
              <svg className="w-16 h-16 text-primary-600 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-1.959 17l-4.5-4.319 1.395-1.435 3.08 2.937 7.021-7.183 1.422 1.409-8.418 8.591z" />
              </svg>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t.reviews.cta}</h3>
              <a
                href="https://g.page/r/YOUR_GOOGLE_PLACE_ID/review"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-block"
                data-testid="review-button"
              >
                {t.reviews.button}
              </a>
            </div>

            {/* Discount Info */}
            <div className="card text-center bg-gradient-to-br from-green-50 to-emerald-50">
              <svg className="w-16 h-16 text-green-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t.reviews.discount}</h3>
              <p className="text-gray-700 leading-relaxed">{t.reviews.discountText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {/* About */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl">🚗</span>
                <span className="text-2xl font-bold">Carwash</span>
              </div>
              <p className="text-gray-400">{t.footer.aboutText}</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4">{t.footer.quickLinks}</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-white transition-colors">
                    {t.nav.home}
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-white transition-colors">
                    {t.nav.services}
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors">
                    {t.nav.about}
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-white transition-colors">
                    {t.nav.contact}
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-bold mb-4">{t.footer.contactInfo}</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@yourdomain.com</li>
                <li>+46 123 456 789</li>
                <li>Väla Centrum, Helsingborg</li>
                <li className="pt-2">
                  <span className="text-sm">
                    {lang === 'sv' ? 'Mån-Fre: 10:00 - 19:00' : 'Mon-Fri: 10:00 - 19:00'}
                    <br />
                    {lang === 'sv' ? 'Lör-Sön: 10:00 - 18:00' : 'Sat-Sun: 10:00 - 18:00'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} Carwash. {t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
