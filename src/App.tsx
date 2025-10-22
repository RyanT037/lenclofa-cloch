import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Check, Clock, Users, Shield, Globe, Lightbulb, User, Building2, Group, Sprout, HardHat, Truck, ChevronLeft, ChevronRight } from 'lucide-react';
import logoImg from './logo/logo.jpg';
import ctaImg from './CTA/CTA.jpg';

// Auto-import all images from images folder
const imageModules = import.meta.glob<string>('./images/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const galleryImages = Object.entries(imageModules)
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([, src]) => src);

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);

  const services = [
    {
      id: 'vehicle-sourcing',
      title: 'Vehicle Sourcing & Importation',
      icon: Truck,
      items: [
        'Sourcing of new and used passenger cars for individuals, light commercial vehicles, trucks and buses from international market',
        'Acting as an agent for individuals and corporate buyers: Procurement, inspection, shipping, customs clearance coordination, delivery and registration facilitation',
        'Supply of spare parts and accessories'
      ]
    },
    {
      id: 'freight-cargo',
      title: 'Freight and Cargo Services',
      icon: Truck,
      items: [
        'Domestic and cross-border road freight solutions',
        'Cargo consolidation and goods-in-transit support',
        'Documentation and customs liaison services'
      ]
    },
    {
      id: 'passenger-transport',
      title: 'Passenger Transport & Car Hire',
      icon: Users,
      items: [
        'Scheduled and charter passenger transport services for individuals, corporates and groups',
        'Corporate mobility contracts and private shuttles',
        'Short and long-term vehicle hire, including chauffeur services'
      ]
    },
    {
      id: 'agro-mining',
      title: 'Agro & Mining Equipment Supply',
      icon: HardHat,
      items: [
        'Import and supply of small-scale farming equipment (walking tractors, accessories & implements)',
        'Supply of mining equipment and spare parts suitable for artisanal and small/medium mines',
        'After-sales support and parts provisioning'
      ]
    },
    {
      id: 'value-added',
      title: 'Value-Added Services',
      icon: Lightbulb,
      items: [
        'Vehicle inspection & certification, maintenance partner network, insurance facilitation and fleet management advisory',
        'Logistics consultation for route optimization and cost reduction',
        'Spare parts inventory and distribution'
      ]
    }
  ];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % services.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, services.length]);

  // galleryImages sourced from import.meta.glob at module scope

  useEffect(() => {
    if (galleryPaused) return;
    const t = setInterval(() => {
      setGalleryIndex((idx) => (idx + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(t);
  }, [galleryPaused, galleryImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const goToService = (index: number) => {
    setCurrentSlide(index);
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!form.name.trim()) return 'Name is required';
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Valid email is required';
    if (!form.message.trim()) return 'Message is required';
    return null;
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }
    setFormError(null);
    setFormStatus('sending');
    try {
      const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xeorqoky';
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      if (response.ok) {
        setFormStatus('success');
        setForm({ name: '', email: '', phone: '', message: '' });
      } else {
        setFormStatus('error');
        setFormError('Failed to send message. Please try again later.');
      }
    } catch (err) {
      setFormStatus('error');
      setFormError('Failed to send message. Please try again later.');
    }
  };

  return (
    <div className="font-sans">
      <nav className="bg-slate-800 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={logoImg} alt="CLOCH Logistics Logo" className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <h1 className="text-xl font-bold">CLOCH Logistics</h1>
                <p className="text-xs text-green-400">LENCLOFA Enterprises</p>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="hover:text-green-400 transition">Home</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-green-400 transition">About</button>

              <div className="relative group">
                <button className="hover:text-green-400 transition flex items-center">
                  Services
                  <ChevronDown className="w-4 h-4 ml-1" />
                </button>
                <div className="absolute left-0 mt-2 w-64 bg-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  {services.map((service, idx) => (
                    <button
                      key={service.id}
                      onClick={() => goToService(idx)}
                      className="block w-full text-left px-4 py-3 hover:bg-slate-600 first:rounded-t-lg last:rounded-b-lg"
                    >
                      {service.title}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={() => scrollToSection('contact')} className="hover:text-green-400 transition">Contact</button>
              <button onClick={() => scrollToSection('contact')} className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg transition">Get Quote</button>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4">
              <button onClick={() => scrollToSection('home')} className="block py-2 hover:text-green-400 w-full text-left">Home</button>
              <button onClick={() => scrollToSection('about')} className="block py-2 hover:text-green-400 w-full text-left">About</button>
              <div className="py-2">
                <button onClick={() => setMobileServicesOpen(!mobileServicesOpen)} className="flex items-center justify-between w-full hover:text-green-400">
                  Services
                  <ChevronDown className="w-4 h-4" />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 mt-2 space-y-2">
                    {services.map((service, idx) => (
                      <button
                        key={service.id}
                        onClick={() => goToService(idx)}
                        className="block py-1 text-sm hover:text-green-400 w-full text-left"
                      >
                        {service.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={() => scrollToSection('contact')} className="block py-2 hover:text-green-400 w-full text-left">Contact</button>
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="relative text-white py-24 bg-center bg-cover home-hero">
        <div className="absolute inset-0 bg-slate-900/70"></div>
        <div className="container mx-auto px-6 relative min-h-[60vh] flex items-center">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Simplifying Logistics Across Zimbabwe and Beyond</h1>
            <p className="text-xl mb-8 text-gray-300">Your trusted partner in vehicle importation, logistics services, and equipment supply</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button onClick={() => scrollToSection('about')} className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold transition">Learn More</button>
              <button onClick={() => scrollToSection('contact')} className="border-2 border-white hover:bg-white hover:text-slate-900 px-8 py-3 rounded-lg font-semibold transition">Contact Us</button>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">About CLOCH Logistics</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Company Overview</h3>
              <p className="text-gray-700 mb-4 leading-relaxed justify-text">
                LENCLOFA Enterprises (Pvt) Ltd, trading as CLOCH Logistics, is a private limited company incorporated in April 2025 and headquartered in Marondera, Zimbabwe. We are a diversified enterprise specializing in vehicle importation, agro-business & mining equipment supply, and integrated logistics services.
              </p>
              <p className="text-gray-700 leading-relaxed justify-text">
                We provide individuals, small businesses and corporate clients with reliable solutions in vehicle sourcing, passenger & freight transportation, farming & mining equipment procurement and car hiring. Founded by experienced logistics professionals, CLOCH Logistics is positioned as a trusted partner bridging international suppliers and the Zimbabwean market with efficiency, transparency and professionalism.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-slate-900 mb-2">Our Vision</h4>
                <p className="text-gray-700">To become Zimbabwe's most trusted provider of diversified logistics and importation services, connecting people, industries and communities through reliable transport and sourcing solutions.</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h4>
                <p className="text-gray-700">To deliver cost-effective, safe, reliable and sustainable customer-centric services in vehicle importation, logistics and equipment supply for individuals, businesses and communities across Zimbabwe.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Integrity & Transparency</h3>
              <p className="text-gray-700">In all transactions</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Reliability & Timeliness</h3>
              <p className="text-gray-700">Always on schedule</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Customer-Centric Service</h3>
              <p className="text-gray-700">Your needs first</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Safety & Compliance</h3>
              <p className="text-gray-700">In all operations</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Environmental Responsibility</h3>
              <p className="text-gray-700">Sustainable practices</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Innovation</h3>
              <p className="text-gray-700">Driving progress forward</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 min-h-[500px]">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.id}
                      className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                        index === currentSlide
                          ? 'opacity-100 translate-x-0'
                          : index < currentSlide
                          ? 'opacity-0 -translate-x-full'
                          : 'opacity-0 translate-x-full'
                      }`}
                    >
                      <div className="p-12 h-full flex flex-col justify-center">
                        <div className="flex items-center mb-8">
                          <div className="w-20 h-20 bg-green-600 rounded-xl flex items-center justify-center mr-6 flex-shrink-0">
                            <Icon className="w-10 h-10 text-white" />
                          </div>
                          <h3 className="text-3xl md:text-4xl font-bold text-white">{service.title}</h3>
                        </div>

                        <div className="space-y-4">
                          {service.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-start group">
                              <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1 mr-4 group-hover:scale-110 transition-transform">
                                <Check className="w-4 h-4 text-white" />
                              </div>
                              <p className="text-gray-200 text-lg leading-relaxed">{item}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}

                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all group"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all group"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                </button>

                <button
                  onClick={() => setPaused(!paused)}
                  className="absolute right-4 bottom-4 px-3 py-1.5 text-sm bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-md text-white transition"
                  aria-label={paused ? 'Play carousel' : 'Pause carousel'}
                >
                  {paused ? 'Play' : 'Pause'}
                </button>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                  {services.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`transition-all ${
                        index === currentSlide
                          ? 'w-12 h-3 bg-green-500'
                          : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                      } rounded-full`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Slide {currentSlide + 1} of {services.length}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Slideshow */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">What We Do Best at Cloch Logistics</h2>
            <div className="w-20 h-1 bg-green-600 mx-auto"></div>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-2xl shadow-2xl aspect-[16/9] bg-slate-200">
              <div className="relative w-full h-full">
                {galleryImages.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt="Gallery"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                      idx === galleryIndex
                        ? 'opacity-100 translate-x-0'
                        : idx < galleryIndex
                        ? 'opacity-0 -translate-x-full'
                        : 'opacity-0 translate-x-full'
                    }`}
                    loading="lazy"
                  />
                ))}
              </div>
            </div>

            <button
              onClick={() => setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/30 hover:bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center transition"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => setGalleryIndex((i) => (i + 1) % galleryImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/30 hover:bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center transition"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={() => setGalleryPaused(!galleryPaused)}
              className="absolute right-4 bottom-4 px-3 py-1.5 text-sm bg-black/30 hover:bg-black/40 backdrop-blur-sm rounded-md text-white transition"
              aria-label={galleryPaused ? 'Play gallery' : 'Pause gallery'}
            >
              {galleryPaused ? 'Play' : 'Pause'}
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setGalleryIndex(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === galleryIndex ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-lg hover:bg-slate-700 transition">
              <h3 className="text-xl font-bold text-green-400 mb-3">One-Stop Solutions</h3>
              <p className="text-gray-300">Covering imports, freight, passenger services, equipment supply and after-sales support</p>
            </div>

            <div className="bg-slate-800 p-8 rounded-lg hover:bg-slate-700 transition">
              <h3 className="text-xl font-bold text-green-400 mb-3">Local Market Knowledge</h3>
              <p className="text-gray-300">In customs clearance, duty structures and transport regulations</p>
            </div>

            <div className="bg-slate-800 p-8 rounded-lg hover:bg-slate-700 transition">
              <h3 className="text-xl font-bold text-green-400 mb-3">Flexible Service Models</h3>
              <p className="text-gray-300">Tailored to individuals and corporate needs</p>
            </div>

            <div className="bg-slate-800 p-8 rounded-lg hover:bg-slate-700 transition">
              <h3 className="text-xl font-bold text-green-400 mb-3">Trusted Network</h3>
              <p className="text-gray-300">Global supplier network for reliable sourcing</p>
            </div>

            <div className="bg-slate-800 p-8 rounded-lg hover:bg-slate-700 transition">
              <h3 className="text-xl font-bold text-green-400 mb-3">Quality & Compliance</h3>
              <p className="text-gray-300">Commitment to Zimbabwean laws and transport safety standards</p>
            </div>

            <div className="bg-slate-800 p-8 rounded-lg hover:bg-slate-700 transition">
              <h3 className="text-xl font-bold text-green-400 mb-3">Experienced Team</h3>
              <p className="text-gray-300">Founded by experienced logistics professionals</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Who We Serve</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Individuals</h3>
              <p className="text-gray-700 text-sm">Requiring importation of vehicles or hiring cars</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Corporate Clients</h3>
              <p className="text-gray-700 text-sm">Seeking passenger or freight transport solutions</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Group className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">SMEs & Cooperatives</h3>
              <p className="text-gray-700 text-sm">With fleet, freight or passenger transport needs</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Sprout className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Agricultural Enterprises</h3>
              <p className="text-gray-700 text-sm">Requiring farm equipment and related logistics</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <HardHat className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Mining Operations</h3>
              <p className="text-gray-700 text-sm">Small & artisanal miners needing equipment and parts</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Fleet Operators</h3>
              <p className="text-gray-700 text-sm">Needing procurement, management or hire services</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={ctaImg}
                alt="Call to action"
                className="w-full rounded-2xl shadow-2xl object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Ready to move forward?</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Get a fast, transparent quote for vehicle importation, freight & cargo, passenger transport, or equipment supply. Our team will guide you end‑to‑end.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => scrollToSection('contact')} className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold text-white transition">
                  Get a Quote
                </button>
                <button onClick={() => scrollToSection('services')} className="border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-8 py-3 rounded-lg font-semibold transition">
                  Explore Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Get In Touch</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Address</h4>
                    <p className="text-gray-700">21 Sandura Street, YellowCity,<br></br>Marondera, Zimbabwe</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email</h4>
                    <p className="text-gray-700">cloud.chiuswa@lenclofa.co.zw</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Phone</h4>
                    <p className="text-gray-700">+263 71 294 0871</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-bold text-slate-900 mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="https://wa.me/263712940871/" aria-label="WhatsApp" className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center text-white transition">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.52 3.48A11.77 11.77 0 0012.05.25C5.5.25.25 5.5.25 12.05c0 2.12.55 4.18 1.58 6.01L0 24l6.09-1.59a11.83 11.83 0 005.96 1.58h.01c6.55 0 11.8-5.25 11.8-11.8a11.77 11.77 0 00-3.34-8.71zm-8.47 19.2h-.01a10.1 10.1 0 01-5.15-1.41l-.37-.22-3.62.95.97-3.53-.24-.36a10.12 10.12 0 01-1.56-5.41c0-5.6 4.56-10.16 10.17-10.16 2.72 0 5.27 1.06 7.2 2.98a10.1 10.1 0 012.98 7.2c0 5.6-4.56 10.16-10.17 10.16zm5.58-7.6c-.31-.16-1.83-.9-2.11-1.01-.28-.1-.49-.16-.7.16-.21.31-.8 1.01-.98 1.22-.18.21-.36.24-.66.08-.31-.16-1.3-.48-2.47-1.53-.91-.81-1.52-1.81-1.7-2.12-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.7-1.68-.96-2.31-.25-.6-.5-.52-.7-.53l-.6-.01c-.21 0-.54.08-.82.39-.28.31-1.08 1.05-1.08 2.56 0 1.51 1.11 2.97 1.27 3.18.16.21 2.19 3.34 5.31 4.68.74.32 1.32.51 1.77.65.74.24 1.41.21 1.94.13.59-.09 1.83-.75 2.09-1.48.26-.73.26-1.36.18-1.48-.08-.12-.28-.2-.59-.36z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Send Us a Message</h3>
              <form className="space-y-4" onSubmit={submitForm} noValidate>
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-900 mb-2">Name</label>
                  <input id="contact-name" name="name" value={form.name} onChange={onChange} required type="text" placeholder="Your full name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-900 mb-2">Email</label>
                  <input id="contact-email" name="email" value={form.email} onChange={onChange} required type="email" placeholder="you@example.com" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-900 mb-2">Phone</label>
                  <input id="contact-phone" name="phone" value={form.phone} onChange={onChange} type="tel" placeholder="+263 ..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-900 mb-2">Message</label>
                  <textarea id="contact-message" name="message" value={form.message} onChange={onChange} required rows={4} placeholder="How can we help you?" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"></textarea>
                </div>
                {formError && (
                  <p className="text-sm text-red-600">{formError}</p>
                )}
                {formStatus === 'success' && (
                  <p className="text-sm text-green-600">Thank you! Your message has been sent.</p>
                )}
                <button disabled={formStatus === 'sending'} type="submit" className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition">
                  {formStatus === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src={logoImg} alt="CLOCH Logistics Logo" className="w-10 h-10 rounded-lg object-cover" />
                <div>
                  <h3 className="font-bold">CLOCH Logistics</h3>
                  <p className="text-xs text-green-400">LENCLOFA Enterprises</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Simplifying logistics across Zimbabwe and beyond</p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('home')} className="block text-gray-400 hover:text-green-400 transition text-sm">Home</button>
                <button onClick={() => scrollToSection('about')} className="block text-gray-400 hover:text-green-400 transition text-sm">About</button>
                <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-green-400 transition text-sm">Services</button>
                <button onClick={() => scrollToSection('contact')} className="block text-gray-400 hover:text-green-400 transition text-sm">Contact</button>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('vehicle-sourcing')} className="block text-gray-400 hover:text-green-400 transition text-sm">Vehicle Importation</button>
                <button onClick={() => scrollToSection('freight-cargo')} className="block text-gray-400 hover:text-green-400 transition text-sm">Freight Services</button>
                <button onClick={() => scrollToSection('passenger-transport')} className="block text-gray-400 hover:text-green-400 transition text-sm">Passenger Transport</button>
                <button onClick={() => scrollToSection('agro-mining')} className="block text-gray-400 hover:text-green-400 transition text-sm">Equipment Supply</button>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>
                  21 Sandura Street,<br></br>
                  Marondera, Zimbabwe
                </p>
                <p>cloud.chiuswa@lenclofa.co.zw</p>
                <p>+263 71 294 0871</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 LENCLOFA Enterprises (Pvt) Ltd trading as CLOCH Logistics. All rights reserved. Dev by Vitlas</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
