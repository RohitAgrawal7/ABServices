import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, Mail, MapPin, Award, Users, Briefcase, TrendingUp, Check, Star, ArrowRight, Facebook, Twitter, Linkedin, Instagram, Send, ChevronDown, Clock, Shield, Target, Zap, Globe, BarChart3, MessageSquare, FileText, Calendar } from 'lucide-react';

const AgrawalBrothersWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [particles, setParticles] = useState([]);
  const canvasRef = useRef(null);

  // Generate floating particles for background
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.2
    }));
    setParticles(newParticles);

    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: (p.x + p.speedX + 100) % 100,
        y: (p.y + p.speedY + 100) % 100
      })));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'services', 'process', 'why-us', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ 
        x: e.clientX / window.innerWidth, 
        y: e.clientY / window.innerHeight 
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: "Business Consulting",
      description: "Strategic guidance to help your business grow and achieve sustainable success with data-driven insights.",
      features: ["Market Analysis", "Business Strategy", "Growth Planning", "Risk Assessment"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Financial Advisory",
      description: "Expert financial planning and investment strategies for optimal returns and long-term stability.",
      features: ["Investment Planning", "Risk Management", "Portfolio Analysis", "Tax Optimization"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "HR Solutions",
      description: "Comprehensive human resource management and talent development services for organizational excellence.",
      features: ["Recruitment", "Training Programs", "Performance Management", "Culture Building"],
      color: "from-green-500 to-teal-500"
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "Quality Assurance",
      description: "Ensuring excellence in every aspect of your business operations with industry-leading standards.",
      features: ["Process Audit", "ISO Certification", "Quality Control", "Compliance Management"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Digital Transformation",
      description: "Modernize your business with cutting-edge technology solutions and digital strategies.",
      features: ["Tech Integration", "Automation", "Cloud Solutions", "Digital Strategy"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Market Research",
      description: "In-depth market analysis and consumer insights to drive informed business decisions.",
      features: ["Competitor Analysis", "Consumer Insights", "Trend Forecasting", "Data Analytics"],
      color: "from-cyan-500 to-blue-500"
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Clients", icon: <Users className="w-8 h-8" /> },
    { number: "15+", label: "Years Experience", icon: <Award className="w-8 h-8" /> },
    { number: "50+", label: "Expert Team", icon: <Briefcase className="w-8 h-8" /> },
    { number: "98%", label: "Success Rate", icon: <TrendingUp className="w-8 h-8" /> }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      company: "Tech Innovations Pvt Ltd",
      role: "CEO",
      text: "Agrawal Brothers transformed our business strategy completely. Their professional approach, deep industry knowledge, and dedication to our success are truly unmatched. We've seen 150% growth since partnering with them.",
      rating: 5,
      image: "👨‍💼"
    },
    {
      name: "Priya Sharma",
      company: "Global Enterprises",
      role: "Managing Director",
      text: "Outstanding service quality and expert guidance at every step. They truly understand business needs and deliver results that exceed expectations. The team's commitment to excellence is remarkable.",
      rating: 5,
      image: "👩‍💼"
    },
    {
      name: "Amit Patel",
      company: "Future Solutions Inc",
      role: "Founder",
      text: "The team's expertise and commitment to excellence helped us achieve our goals faster than expected. Their innovative solutions and strategic insights have been invaluable to our growth journey.",
      rating: 5,
      image: "👨‍💻"
    }
  ];

  const process = [
    { step: "01", title: "Consultation", desc: "Initial meeting to understand your needs", icon: <MessageSquare /> },
    { step: "02", title: "Analysis", desc: "Deep dive into your business challenges", icon: <BarChart3 /> },
    { step: "03", title: "Strategy", desc: "Custom solution development", icon: <FileText /> },
    { step: "04", title: "Implementation", desc: "Execute the plan with precision", icon: <Zap /> },
    { step: "05", title: "Monitoring", desc: "Continuous support and optimization", icon: <Clock /> }
  ];

  const whyChooseUs = [
    { 
      icon: <Shield />, 
      title: "Trusted Partner", 
      desc: "15+ years of proven excellence and reliability in the industry",
      stats: "500+ Clients"
    },
    { 
      icon: <Target />, 
      title: "Result-Oriented", 
      desc: "98% success rate with measurable outcomes and ROI",
      stats: "98% Success"
    },
    { 
      icon: <Users />, 
      title: "Expert Team", 
      desc: "50+ certified professionals with diverse expertise",
      stats: "50+ Experts"
    },
    { 
      icon: <Zap />, 
      title: "Fast Delivery", 
      desc: "Quick turnaround without compromising quality",
      stats: "On-Time Always"
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen overflow-x-hidden relative">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute rounded-full bg-blue-400"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              filter: 'blur(1px)',
              transition: 'all 0.05s linear'
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20 pointer-events-none z-0" />

      {/* 3D Parallax Mouse Effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`,
          transition: 'background 0.3s ease'
        }}
      />

      {/* Enhanced Cursor */}
      <div 
        className="fixed w-6 h-6 rounded-full border-2 border-blue-400 pointer-events-none z-50 mix-blend-difference"
        style={{
          left: `${mousePosition.x * window.innerWidth}px`,
          top: `${mousePosition.y * window.innerHeight}px`,
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.1s ease-out'
        }}
      />

      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-500 ${scrolled ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-blue-500/10 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg shadow-blue-500/50">
                <span className="text-white font-bold text-2xl">AB</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Agrawal Brothers
              </h1>
              <p className="text-xs text-blue-300">Excellence in Service</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-2">
            {['home', 'about', 'services', 'process', 'why-us', 'testimonials', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`relative px-5 py-2.5 rounded-xl font-medium transition-all duration-300 group ${
                  activeSection === item 
                    ? 'text-white' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {activeSection === item && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg shadow-blue-500/50" />
                )}
                <span className="relative z-10">{item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}</span>
                {activeSection !== item && (
                  <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900/98 backdrop-blur-xl shadow-2xl border-t border-blue-500/20">
            <div className="flex flex-col p-6 space-y-2">
              {['home', 'about', 'services', 'process', 'why-us', 'testimonials', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="px-5 py-3 rounded-xl text-left font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with 3D Elements */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div className={`space-y-8 transition-all duration-1000 ${isVisible.home ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <div className="inline-flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full border border-blue-400/30">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-blue-300 font-semibold text-sm">Your Trusted Business Partner Since 2010</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              <span className="block text-white mb-2">Transform Your</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Business Future
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              Delivering professional solutions with integrity, innovation, and unwavering commitment to your success. We transform challenges into opportunities.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <button 
                onClick={() => scrollToSection('services')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105"
              >
                Explore Services
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-3">
                {['👨‍💼', '👩‍💼', '👨‍💻', '👩‍💻'].map((emoji, i) => (
                  <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center border-2 border-slate-900 text-xl">
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-400">500+ Happy Clients</p>
              </div>
            </div>
          </div>

          <div className={`relative transition-all duration-1000 delay-300 ${isVisible.home ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="relative">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/80 to-purple-500/80 rounded-3xl backdrop-blur-sm border border-white/20 shadow-2xl"
                  style={{
                    transform: `translateY(${i * 30}px) translateX(${i * 30}px) rotateY(${i * 8}deg) rotateX(${i * 5}deg)`,
                    opacity: 1 - i * 0.25,
                    zIndex: 3 - i,
                    animation: `float ${3 + i}s ease-in-out infinite`,
                    animationDelay: `${i * 0.5}s`
                  }}
                >
                  <div className="p-10 h-96 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                        {i === 0 && <Award className="w-8 h-8 text-white" />}
                        {i === 1 && <TrendingUp className="w-8 h-8 text-white" />}
                        {i === 2 && <Users className="w-8 h-8 text-white" />}
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-white mb-1">
                          {i === 0 && '500+'}
                          {i === 1 && '98%'}
                          {i === 2 && '15+'}
                        </div>
                        <div className="text-blue-100">
                          {i === 0 && 'Happy Clients'}
                          {i === 1 && 'Success Rate'}
                          {i === 2 && 'Years Experience'}
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {i === 0 && 'Professional Excellence'}
                      {i === 1 && 'Proven Results'}
                      {i === 2 && 'Expert Team'}
                    </h3>
                    <p className="text-blue-100">Trusted by leading businesses worldwide</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-blue-400" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className={`group text-center transform transition-all duration-700 hover:scale-110 ${
                  isVisible.home ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative inline-block mb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white transform group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-blue-500/50">
                    {stat.icon}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                </div>
                <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-blue-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block px-6 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full border border-blue-400/30 mb-4">
              <span className="text-blue-300 font-semibold">About Us</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Building Trust Through
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Excellence & Innovation
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Empowering businesses since 2010 with professional services that drive growth and success
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
              <div className="relative h-[500px] rounded-3xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/90 to-purple-500/90 backdrop-blur-sm" />
                <div className="relative h-full p-12 flex flex-col justify-center">
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-8 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Award className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-4xl font-bold text-white mb-6">15+ Years of Excellence</h3>
                  <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                    Committed to delivering exceptional service and building lasting partnerships that transform businesses and drive sustainable growth.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                      <div className="text-3xl font-bold text-white mb-1">500+</div>
                      <div className="text-blue-100 text-sm">Projects Completed</div>
                    </div>
                    <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                      <div className="text-3xl font-bold text-white mb-1">98%</div>
                      <div className="text-blue-100 text-sm">Client Satisfaction</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible.about ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              <p className="text-lg text-gray-300 leading-relaxed">
                Agrawal Brothers is a leading professional service provider dedicated to helping businesses achieve their full potential. With over 15 years of industry experience, we bring expertise, integrity, and innovation to every project we undertake.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Our team of 50+ certified experts combines deep industry knowledge with cutting-edge methodologies to deliver solutions that drive measurable results and sustainable growth for our clients.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {[
                  { icon: <Check />, text: "Client-Centric Approach", color: "from-blue-500 to-cyan-500" },
                  { icon: <Check />, text: "Expert Team of 50+ Professionals", color: "from-purple-500 to-pink-500" },
                  { icon: <Check />, text: "Proven Track Record", color: "from-green-500 to-teal-500" },
                  { icon: <Check />, text: "Innovative Solutions", color: "from-orange-500 to-red-500" }
                ].map((item, index) => (
                  <div 
                    key={index} 
                    className="group flex items-center gap-4 p-5 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                      {React.cloneElement(item.icon, { className: "w-6 h-6 text-white" })}
                    </div>
                    <span className="text-base font-semibold text-white">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.services ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block px-6 py-2 bg-purple-500/20 backdrop-blur-sm rounded-full border border-purple-400/30 mb-4">
              <span className="text-purple-300 font-semibold">Our Services</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Comprehensive Solutions
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                For Your Business
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Tailored professional services designed to accelerate your growth and maximize success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                  isVisible.services ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl" style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
                
                <div className="relative">
                  <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg text-white`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors">{service.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                        <div className={`w-5 h-5 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 w-full px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-medium hover:bg-white/20 transition-all duration-300 group-hover:shadow-lg">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.process ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block px-6 py-2 bg-green-500/20 backdrop-blur-sm rounded-full border border-green-400/30 mb-4">
              <span className="text-green-300 font-semibold">Our Process</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              How We Work
              <span className="block bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
                With You
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A systematic approach to delivering excellence at every step
            </p>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform -translate-y-1/2 hidden lg:block" />
            
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
              {process.map((step, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ${
                    isVisible.process ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 hover:scale-105 transition-all duration-300 group">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform duration-300 shadow-lg text-white">
                        {React.cloneElement(step.icon, { className: "w-10 h-10" })}
                      </div>
                      <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                        {step.step}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-400">{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible['why-us'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block px-6 py-2 bg-orange-500/20 backdrop-blur-sm rounded-full border border-orange-400/30 mb-4">
              <span className="text-orange-300 font-semibold">Why Choose Us</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              What Makes Us
              <span className="block bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Your Best Choice
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Experience the difference of working with true professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className={`group relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                  isVisible['why-us'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg text-white">
                    {React.cloneElement(item.icon, { className: "w-10 h-10" })}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">{item.title}</h3>
                  <p className="text-gray-400 mb-4 leading-relaxed">{item.desc}</p>
                  <div className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full border border-blue-400/30 inline-block">
                    <span className="text-blue-300 font-semibold text-sm">{item.stats}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.testimonials ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block px-6 py-2 bg-yellow-500/20 backdrop-blur-sm rounded-full border border-yellow-400/30 mb-4">
              <span className="text-yellow-300 font-semibold">Testimonials</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              What Our Clients
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Say About Us
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Real feedback from businesses we've helped transform
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 px-4"
                  >
                    <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm rounded-3xl p-12 border border-white/10 hover:border-white/30 transition-all duration-500">
                      <div className="flex items-center gap-6 mb-8">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                          {testimonial.image}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-1">{testimonial.name}</h3>
                          <p className="text-blue-300 font-medium">{testimonial.role}</p>
                          <p className="text-gray-400 text-sm">{testimonial.company}</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      
                      <p className="text-xl text-gray-300 leading-relaxed italic">
                        "{testimonial.text}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentTestimonial === index 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 w-12' 
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block px-6 py-2 bg-pink-500/20 backdrop-blur-sm rounded-full border border-pink-400/30 mb-4">
              <span className="text-pink-300 font-semibold">Get In Touch</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Let's Start Your
              <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                Success Journey
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Ready to transform your business? Our experts are here to help you succeed
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className={`space-y-8 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
              {[
                { icon: <Phone />, title: "Phone", info: "+91 98765 43210", subinfo: "Mon-Sat, 9AM-6PM", color: "from-green-500 to-teal-500" },
                { icon: <Mail />, title: "Email", info: "info@agrawalbrothers.com", subinfo: "24/7 Support", color: "from-blue-500 to-cyan-500" },
                { icon: <MapPin />, title: "Location", info: "Pimpri-Chinchwad", subinfo: "Maharashtra, India", color: "from-purple-500 to-pink-500" }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="group flex items-start gap-6 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white flex-shrink-0 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                    {React.cloneElement(item.icon, { className: "w-8 h-8" })}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white group-hover:text-blue-300 transition-colors">{item.title}</h3>
                    <p className="text-gray-300 font-medium mb-1">{item.info}</p>
                    <p className="text-gray-500 text-sm">{item.subinfo}</p>
                  </div>
                </div>
              ))}

              <div>
                <h3 className="text-xl font-bold text-white mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, color: "from-blue-600 to-blue-400" },
                    { icon: Twitter, color: "from-sky-600 to-sky-400" },
                    { icon: Linkedin, color: "from-blue-700 to-blue-500" },
                    { icon: Instagram, color: "from-pink-600 to-purple-600" }
                  ].map((social, index) => (
                    <button 
                      key={index}
                      className={`w-14 h-14 bg-gradient-to-br ${social.color} rounded-xl flex items-center justify-center text-white cursor-pointer hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-lg`}
                    >
                      <social.icon className="w-7 h-7" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={`bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 focus:border-blue-500 outline-none transition-all duration-300 text-white placeholder-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 focus:border-blue-500 outline-none transition-all duration-300 text-white placeholder-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 focus:border-blue-500 outline-none transition-all duration-300 text-white placeholder-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Your Message</label>
                  <textarea
                    placeholder="Tell us about your project..."
                    rows="4"
                    className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 focus:border-blue-500 outline-none transition-all duration-300 resize-none text-white placeholder-gray-500"
                  />
                </div>
                <button className="group relative w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                  <span className="relative flex items-center justify-center gap-2">
                    Send Message
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 border-t border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">AB</span>
                </div>
                <span className="text-2xl font-bold text-white">Agrawal Brothers</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Professional services you can trust. Delivering excellence since 2010.
              </p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                  <button 
                    key={index}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
              <div className="space-y-2">
                {['About Us', 'Services', 'Process', 'Testimonials'].map((link) => (
                  <button 
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase().replace(' ', '-'))}
                    className="block text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Services</h3>
              <div className="space-y-2">
                {['Business Consulting', 'Financial Advisory', 'HR Solutions', 'Quality Assurance'].map((service) => (
                  <div key={service} className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                    {service}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Newsletter</h3>
              <p className="text-gray-400 mb-4">Subscribe for updates and insights</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 outline-none focus:border-white/40 transition-all text-white placeholder-gray-500"
                />
                <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:scale-105 transition-transform text-white shadow-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © 2024 Agrawal Brothers. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-400">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px) rotateY(0deg); }
          50% { transform: translateY(-20px) translateX(10px) rotateY(10deg); }
        }
      `}</style>
    </div>
  );
};

export default AgrawalBrothersWebsite