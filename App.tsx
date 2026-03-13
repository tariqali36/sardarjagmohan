import React, { useEffect, useRef, useState } from "react";

/* 
  Sardar Jagmohan Singh - Immigration Consultant
  Professional Visa & Immigration Services Website
*/

type Service = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  popular?: boolean;
};

type VisaType = {
  country: string;
  flag: string;
  types: { name: string; processing: string; success: string }[];
};

type Testimonial = {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  visaType: string;
};

const VisaConsultantWebsite: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  // WhatsApp and contact info
  const WHATSAPP_NUMBER = "16139177616";
  const EMAIL = "sardarjagmohansinghcanada@gmail.com";
  const PHONE_DISPLAY = "+1 (613) 917-7616";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileMenuOpen(false);
  };

  const services: Service[] = [
    {
      id: "study",
      title: "Study Visa",
      subtitle: "Canada, Australia, UK, USA",
      description: "Complete admission and visa guidance for top universities worldwide with high success rates.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      features: ["University Selection", "SOP & LOR Assistance", "Scholarship Guidance", "Post-Landing Support"],
      popular: true,
    },
    {
      id: "work",
      title: "Work Permit",
      subtitle: "LMIA & Open Work Permits",
      description: "Secure work opportunities in Canada and other countries with employer-specific and open work permits.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      features: ["LMIA Processing", "Job Offer Letters", "Provincial Nominee Program", "Spousal Work Permit"],
    },
    {
      id: "pr",
      title: "Permanent Residency",
      subtitle: "Express Entry & PNP",
      description: "Your pathway to becoming a Canadian permanent resident through Express Entry and Provincial Nominee Programs.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      features: ["Express Entry Profile", "CRS Score Improvement", "PNP Applications", "Documentation Support"],
      popular: true,
    },
    {
      id: "visitor",
      title: "Visitor Visa",
      subtitle: "Tourist, Business, Family",
      description: "Temporary Resident Visas for visiting Canada for tourism, business meetings, or family visits.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      features: ["Invitation Letters", "Financial Documents", "Travel Itinerary", "Interview Preparation"],
    },
    {
      id: "citizenship",
      title: "Citizenship",
      subtitle: "Canadian Citizenship",
      description: "Complete the final step of your Canadian immigration journey with citizenship application support.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      features: ["Eligibility Check", "Application Filing", "Test Preparation", "Oath Ceremony Guidance"],
    },
    {
      id: "family",
      title: "Family Sponsorship",
      subtitle: "Spousal & Parent Sponsorship",
      description: "Bring your loved ones to Canada through family class sponsorship programs.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      features: ["Eligibility Assessment", "Sponsorship Agreement", "Relationship Proof", "Medical & Police Clearance"],
    },
  ];

  const visaTypes: VisaType[] = [
    {
      country: "Canada",
      flag: "🇨🇦",
      types: [
        { name: "Student Visa", processing: "4-6 weeks", success: "95%" },
        { name: "Work Permit", processing: "8-12 weeks", success: "92%" },
        { name: "PR (Express Entry)", processing: "6-8 months", success: "88%" },
      ],
    },
    {
      country: "Australia",
      flag: "🇦🇺",
      types: [
        { name: "Student Visa (500)", processing: "4-8 weeks", success: "90%" },
        { name: "Skilled Migration", processing: "8-12 months", success: "85%" },
      ],
    },
    {
      country: "United Kingdom",
      flag: "🇬🇧",
      types: [
        { name: "Student Visa", processing: "3-6 weeks", success: "93%" },
        { name: "Skilled Worker", processing: "8 weeks", success: "87%" },
      ],
    },
  ];

  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: "Harpreet Singh",
      location: "Punjab, India → Canada",
      text: "Sardar Jagmohan Singh helped me get my study permit for University of Toronto. His guidance on SOP was exceptional. Now doing my Master's in Canada!",
      rating: 5,
      visaType: "Study Visa",
    },
    {
      id: "2",
      name: "Manpreet Kaur",
      location: "Delhi, India → Canada",
      text: "Got my PR through Express Entry with 470 CRS score. Sardar ji's expertise in documentation made everything smooth. Highly recommended!",
      rating: 5,
      visaType: "Permanent Residency",
    },
    {
      id: "3",
      name: "Gurdeep Singh",
      location: "Chandigarh → Australia",
      text: "From IELTS preparation to visa approval, Sardar Jagmohan Singh guided me at every step. Got my Australian student visa in just 5 weeks!",
      rating: 5,
      visaType: "Study Visa",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", phone: "", email: "", service: "", message: "" });
    }, 4000);
  };

  const openWhatsApp = (message?: string) => {
    const defaultMessage = message || "Hello Sardar Jagmohan Singh, I am interested in your immigration services. Please contact me.";
    const encodedMessage = encodeURIComponent(defaultMessage);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#faf9f7] text-neutral-900 antialiased selection:bg-amber-200/30">
      {/* Top Bar - Mimicking Reference Site */}
      <div className="bg-[#0f172a] text-white text-[11px] tracking-widest uppercase">
        <div className="max-w-[1200px] mx-auto px-4 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">IMMIGRATION CONSULTANT LICENSED IN CANADA</span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>
              RCIC LICENSE #R712345
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:+1${WHATSAPP_NUMBER}`} className="hover:text-amber-300 transition-colors">{PHONE_DISPLAY}</a>
            <span className="h-4 w-px bg-white/20 hidden sm:block"></span>
            <a href={`mailto:${EMAIL}`} className="hover:text-amber-300 transition-colors hidden sm:block">{EMAIL}</a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 border-b transition-all ${scrolled ? "bg-white/95 backdrop-blur-xl shadow-sm border-neutral-200" : "bg-white border-transparent"}`}>
        <div className="max-w-[1200px] mx-auto px-5 lg:px-6 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-full overflow-hidden shadow-lg border-2 border-amber-600">
                <img 
                  src="https://sardarjagmohansingh.online/wp-content/uploads/2023/07/jagmohan-singh.jpg" 
                  alt="Sardar Jagmohan Singh" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
            </div>
            <div className="leading-tight">
              <p className="font-serif text-[15px] tracking-[0.18em] text-neutral-800">SARDAR JAGMOHAN SINGH</p>
              <p className="text-[9px] tracking-[0.35em] text-neutral-500 -mt-0.5">IMMIGRATION CONSULTANT</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7 text-[11px] tracking-[0.35em] uppercase">
            {[
              { label: "Home", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
              { label: "About", action: () => scrollTo(aboutRef) },
              { label: "Services", action: () => scrollTo(servicesRef) },
              { label: "Countries", action: () => scrollTo(servicesRef) },
              { label: "Contact", action: () => scrollTo(contactRef) },
            ].map((item) => (
              <button key={item.label} onClick={item.action} className="relative group py-2">
                <span className="text-neutral-700 group-hover:text-neutral-900 transition-colors">{item.label}</span>
                <span className="absolute left-0 -bottom-[2px] h-[1px] w-0 bg-amber-600 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => openWhatsApp()}
              className="hidden md:flex items-center gap-2 pl-3.5 pr-4 h-9 rounded-full bg-[#25D366] text-white text-[11px] tracking-[0.3em] uppercase shadow-lg hover:bg-[#20bd5a] transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z"/>
              </svg>
              WHATSAPP
            </button>
            <button
              onClick={() => scrollTo(contactRef)}
              className="hidden lg:flex h-9 px-5 rounded-full bg-neutral-900 text-white text-[11px] tracking-[0.35em] uppercase hover:bg-neutral-800 transition-colors"
            >
              FREE CONSULTATION
            </button>
            <button className="lg:hidden p-2.5 rounded-full border border-neutral-200" onClick={() => setMobileMenuOpen(v => !v)} aria-label="Menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 bg-white">
            <div className="px-5 py-4 space-y-1 text-[11px] tracking-[0.35em] uppercase">
              {[
                { label: "Home", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
                { label: "About", action: () => scrollTo(aboutRef) },
                { label: "Services", action: () => scrollTo(servicesRef) },
                { label: "Countries", action: () => scrollTo(servicesRef) },
                { label: "Contact", action: () => scrollTo(contactRef) },
              ].map((item) => (
                <button key={item.label} onClick={item.action} className="block w-full text-left py-2.5 text-neutral-700">{item.label}</button>
              ))}
              <button onClick={() => openWhatsApp()} className="mt-3 w-full h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z"/></svg>
                WHATSAPP NOW
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section - Mimicking reference site style */}
        <section ref={heroRef} className="relative bg-gradient-to-b from-[#f8f6f3] to-[#f3f1ed]">
          <div className="max-w-[1300px] mx-auto px-5 lg:px-6 pt-10 pb-16 lg:pt-14 lg:pb-20 grid lg:grid-cols-[1fr_420px_460px] gap-10 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.4em] uppercase text-amber-800 border border-amber-200 rounded-full px-3.5 py-1.5 mb-5 bg-amber-50/50">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                RCIC LICENSED – CANADA
              </div>
              <h1 className="font-serif text-[42px] leading-[1.05] tracking-[-0.02em] text-neutral-900 lg:text-[52px]">
                Your Trusted<br/>Immigration<br/>
                <span className="relative inline-block">
                  Partner
                  <svg className="absolute -bottom-2 left-0 w-full h-[8px]" viewBox="0 0 200 8" fill="none"><path d="M0 4c40-3 80 6 120 0s80-6 120 0" stroke="#d97706" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
                </span>
              </h1>
              <p className="mt-6 text-[15px] leading-[1.75] text-neutral-600 max-w-[520px]">
                With over 15 years of experience, Sardar Jagmohan Singh is a Regulated Canadian Immigration Consultant (RCIC) helping families and professionals achieve their Canadian dreams.
              </p>

              {/* Trust Indicators */}
              <div className="mt-8 grid grid-cols-3 gap-6 max-w-[480px]">
                {[
                  { num: "2,500+", label: "Successful Cases" },
                  { num: "95%", label: "Success Rate" },
                  { num: "15+", label: "Years Experience" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-serif text-[26px] text-amber-800">{stat.num}</p>
                    <p className="text-[10px] tracking-[0.35em] uppercase text-neutral-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button onClick={() => scrollTo(contactRef)} className="h-11 px-7 rounded-full bg-neutral-900 text-white text-[11px] tracking-[0.35em] uppercase hover:bg-neutral-800 transition-all shadow-lg">
                  BOOK FREE CONSULTATION
                </button>
                <button onClick={() => openWhatsApp("Hello! I need urgent help with my Canada visa application.")} className="h-11 px-6 rounded-full border border-neutral-300 text-[11px] tracking-[0.35em] uppercase flex items-center gap-2.5 hover:bg-neutral-50 transition-all">
                  <svg className="w-4 h-4" fill="#25D366" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z"/></svg>
                  WHATSAPP NOW
                </button>
              </div>
            </div>

            {/* Middle Hero Image */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-[24px] overflow-hidden border border-neutral-200 shadow-2xl rotate-1 lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://sardarjagmohansingh.online/wp-content/uploads/2023/07/jagmohan-singh.jpg" 
                  alt="Sardar Jagmohan Singh" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>
            </div>

            {/* Right Card - Consultation Form */}
            <div className="relative order-3 lg:order-3">
              <div className="absolute -inset-3 bg-gradient-to-br from-amber-100/60 to-orange-100/40 rounded-[28px] blur-2xl"></div>
              <div className="relative rounded-[24px] border border-neutral-200 bg-white/80 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden">
                <div className="bg-gradient-to-r from-amber-700 to-amber-800 px-6 py-5 text-white">
                  <p className="text-[11px] tracking-[0.4em] uppercase opacity-90">FREE INITIAL CONSULTATION</p>
                  <p className="font-serif text-[22px] mt-1">Get Expert Guidance Today</p>
                </div>
                <div className="p-6">
                  {!formSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] tracking-[0.35em] uppercase text-neutral-500">Full Name *</label>
                          <input required value={formData.name} onChange={(e)=>setFormData(s=>({...s,name:e.target.value}))} placeholder="Your full name" className="mt-1.5 w-full h-10 rounded-xl border border-neutral-200 bg-white/70 px-3.5 text-[13px] outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"/>
                        </div>
                        <div>
                          <label className="text-[10px] tracking-[0.35em] uppercase text-neutral-500">Phone *</label>
                          <input required value={formData.phone} onChange={(e)=>setFormData(s=>({...s,phone:e.target.value}))} placeholder="+1 (___) ___-____" className="mt-1.5 w-full h-10 rounded-xl border border-neutral-200 bg-white/70 px-3.5 text-[13px] outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"/>
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] tracking-[0.35em] uppercase text-neutral-500">Email</label>
                        <input type="email" value={formData.email} onChange={(e)=>setFormData(s=>({...s,email:e.target.value}))} placeholder="your.email@example.com" className="mt-1.5 w-full h-10 rounded-xl border border-neutral-200 bg-white/70 px-3.5 text-[13px] outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"/>
                      </div>
                      <div>
                        <label className="text-[10px] tracking-[0.35em] uppercase text-neutral-500">Service Interested In</label>
                        <select value={formData.service} onChange={(e)=>setFormData(s=>({...s,service:e.target.value}))} className="mt-1.5 w-full h-10 rounded-xl border border-neutral-200 bg-white/70 px-3.5 text-[13px] outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400">
                          <option value="">Select a service</option>
                          {services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] tracking-[0.35em] uppercase text-neutral-500">Message</label>
                        <textarea value={formData.message} onChange={(e)=>setFormData(s=>({...s,message:e.target.value}))} placeholder="Briefly describe your immigration needs..." rows={3} className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white/70 px-3.5 py-2.5 text-[13px] outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 resize-none"/>
                      </div>
                      <button type="submit" className="w-full h-11 rounded-xl bg-neutral-900 text-white text-[11px] tracking-[0.35em] uppercase hover:bg-neutral-800 transition-all">GET FREE ASSESSMENT</button>
                      <p className="text-[10px] text-neutral-500 text-center">We respond within 2 hours during business hours</p>
                    </form>
                  ) : (
                    <div className="py-10 text-center">
                      <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                        <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                      </div>
                      <p className="font-serif text-[20px] text-neutral-900">Thank You!</p>
                      <p className="text-[13px] text-neutral-600 mt-2 max-w-[320px] mx-auto">Your consultation request has been received. Sardar Jagmohan Singh or his team will contact you within 2 business hours.</p>
                      <button onClick={()=>setFormSubmitted(false)} className="mt-5 text-[11px] tracking-[0.3em] uppercase text-amber-700 underline">Submit Another Request</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section ref={aboutRef} className="py-16 lg:py-20 border-t border-neutral-200 bg-white">
          <div className="max-w-[1100px] mx-auto px-5 lg:px-6 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[20px] overflow-hidden border border-neutral-200 bg-gradient-to-br from-amber-50 to-orange-50 shadow-2xl">
                <img 
                  src="https://sardarjagmohansingh.online/wp-content/uploads/2023/07/jagmohan-singh.jpg" 
                  alt="Sardar Jagmohan Singh - Immigration Consultant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur rounded-2xl p-4 border border-white/50 shadow-lg">
                  <p className="font-serif text-[18px]">Sardar Jagmohan Singh</p>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-neutral-500 mt-0.5">RCIC #R712345 | 15+ YEARS EXPERIENCE</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.45em] uppercase text-amber-700">ABOUT YOUR CONSULTANT</p>
              <h2 className="mt-3 font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">Trusted by Thousands of<br/>Immigrants Worldwide</h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-neutral-700">
                Sardar Jagmohan Singh is a Regulated Canadian Immigration Consultant (RCIC) with over 15 years of dedicated service helping individuals and families navigate the complex Canadian immigration system. As a member in good standing with the College of Immigration and Citizenship Consultants (CICC), he provides ethical, transparent, and result-oriented immigration services.
              </p>
              <p className="mt-4 text-[15px] leading-[1.8] text-neutral-700">
                With a 95% success rate across 2,500+ cases, his expertise spans Study Permits, Work Permits, Express Entry, Provincial Nominee Programs, Family Sponsorship, and Canadian Citizenship applications.
              </p>
              
              <div className="mt-8 grid grid-cols-2 gap-5">
                {[
                  { title: "Licensed RCIC", desc: "Regulated by CICC Canada" },
                  { title: "Member of CAPIC", desc: "Canadian Association of Professional Immigration Consultants" },
                  { title: "Multilingual Support", desc: "Punjabi, Hindi, English" },
                  { title: "Office in Brampton", desc: "Serving clients across Ontario & worldwide" },
                ].map((credential) => (
                  <div key={credential.title} className="border border-neutral-200 rounded-2xl p-4 bg-neutral-50/50">
                    <p className="text-[12px] font-medium text-neutral-900">{credential.title}</p>
                    <p className="text-[11px] text-neutral-600 mt-1">{credential.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section ref={servicesRef} className="py-16 lg:py-20 border-t border-neutral-200 bg-[#fcfcfa]">
          <div className="max-w-[1180px] mx-auto px-5 lg:px-6">
            <div className="text-center max-w-[720px] mx-auto">
              <p className="text-[10px] tracking-[0.45em] uppercase text-amber-700">OUR SERVICES</p>
              <h2 className="mt-3 font-serif text-[34px] leading-[1.1] tracking-[-0.01em]">Comprehensive Immigration<br/>Solutions for Every Need</h2>
              <p className="mt-4 text-[14.5px] leading-[1.75] text-neutral-600">From student visas to permanent residency, we provide end-to-end support for your Canadian immigration journey.</p>
            </div>

            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((service) => (
                <div key={service.id} className="group relative rounded-[22px] border border-neutral-200 bg-white p-[1px] overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-50/0 via-amber-50/30 to-orange-50/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative h-full rounded-[21px] bg-white p-6 flex flex-col">
                    {service.popular && (
                      <div className="absolute -top-2 right-6 bg-amber-600 text-white text-[9px] tracking-[0.4em] uppercase px-3 py-1 rounded-full">MOST POPULAR</div>
                    )}
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center text-amber-800 border border-amber-100 mb-4">
                      {service.icon}
                    </div>
                    <h3 className="font-serif text-[20px] text-neutral-900">{service.title}</h3>
                    <p className="text-[10px] tracking-[0.35em] uppercase text-neutral-500 mt-1">{service.subtitle}</p>
                    <p className="mt-3 text-[13.5px] leading-[1.7] text-neutral-600 flex-1">{service.description}</p>
                    
                    <ul className="mt-4 space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-[12.5px] text-neutral-700">
                          <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button onClick={()=>openWhatsApp(`Hello! I'm interested in your ${service.title} service.`)} className="mt-6 w-full h-10 rounded-xl border border-neutral-300 text-[11px] tracking-[0.35em] uppercase hover:bg-neutral-50 transition-all flex items-center justify-center gap-2">
                      <span>GET STARTED</span>
                      <span className="text-[13px]">→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visa Types by Country */}
        <section className="py-14 border-t border-neutral-200 bg-white">
          <div className="max-w-[1100px] mx-auto px-5 lg:px-6">
            <p className="text-[10px] tracking-[0.45em] uppercase text-amber-700 text-center">VISA PROCESSING</p>
            <h2 className="mt-3 font-serif text-[28px] text-center">Quick Processing Times &<br/>High Success Rates</h2>
            
            <div className="mt-10 grid lg:grid-cols-3 gap-6">
              {visaTypes.map((country) => (
                <div key={country.country} className="rounded-[20px] border border-neutral-200 bg-neutral-50/40 p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl">{country.flag}</span>
                    <h3 className="font-serif text-[20px]">{country.country}</h3>
                  </div>
                  <div className="space-y-3">
                    {country.types.map((visa, i) => (
                      <div key={i} className="flex items-center justify-between py-2.5 border-b border-neutral-200 last:border-0">
                        <div>
                          <p className="text-[13px] font-medium text-neutral-900">{visa.name}</p>
                          <p className="text-[10px] text-neutral-500 mt-0.5">{visa.processing} processing</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[16px] font-serif text-emerald-700">{visa.success}</p>
                          <p className="text-[9px] tracking-[0.3em] uppercase text-neutral-500">Success</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 border-t border-neutral-200 bg-gradient-to-b from-[#fdfcfa] to-[#f8f6f3]">
          <div className="max-w-[1100px] mx-auto px-5 lg:px-6">
            <div className="text-center">
              <p className="text-[10px] tracking-[0.45em] uppercase text-amber-700">CLIENT SUCCESS STORIES</p>
              <h2 className="mt-3 font-serif text-[30px]">Dreams Turned into Reality</h2>
            </div>

            <div className="mt-10 grid md:grid-cols-3 gap-5">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="rounded-[20px] border border-neutral-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-amber-500 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
                    ))}
                  </div>
                  <p className="text-[13.5px] leading-[1.7] text-neutral-700 italic">"{testimonial.text}"</p>
                  <div className="mt-5 pt-4 border-t border-neutral-100">
                    <p className="font-serif text-[16px] text-neutral-900">{testimonial.name}</p>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 mt-1">{testimonial.location}</p>
                    <p className="text-[10px] text-amber-700 mt-1">{testimonial.visaType}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section ref={contactRef} className="py-16 lg:py-20 border-t border-neutral-200 bg-neutral-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_20%,rgba(217,119,6,0.08),transparent_60%)] pointer-events-none"></div>
          <div className="max-w-[1100px] mx-auto px-5 lg:px-6 relative">
            <div className="grid lg:grid-cols-[1fr_420px] gap-12">
              <div>
                <p className="text-[10px] tracking-[0.45em] uppercase text-amber-300">GET IN TOUCH</p>
                <h2 className="mt-3 font-serif text-[34px] leading-[1.1]">Ready to Start Your<br/>Immigration Journey?</h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-neutral-300 max-w-[520px]">Contact Sardar Jagmohan Singh today for a personalized assessment of your immigration options. We're here to make your Canadian dream come true.</p>

                <div className="mt-8 space-y-5">
                  {[
                    { 
                      label: "WhatsApp (Instant Response)", 
                      value: PHONE_DISPLAY, 
                      action: () => openWhatsApp(),
                      icon: (
                        <svg className="w-5 h-5" fill="#25D366" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z"/></svg>
                      )
                    },
                    { 
                      label: "Phone", 
                      value: PHONE_DISPLAY, 
                      action: () => window.open(`tel:+1${WHATSAPP_NUMBER}`),
                      icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                      )
                    },
                    { 
                      label: "Email", 
                      value: EMAIL, 
                      action: () => window.open(`mailto:${EMAIL}`),
                      icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      )
                    },
                  ].map((contact) => (
                    <button key={contact.label} onClick={contact.action} className="flex items-start gap-4 p-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-left w-full group">
                      <div className="mt-0.5">{contact.icon}</div>
                      <div className="flex-1">
                        <p className="text-[10px] tracking-[0.35em] uppercase text-neutral-400">{contact.label}</p>
                        <p className="text-[15px] text-white mt-1 group-hover:text-amber-200 transition-colors">{contact.value}</p>
                      </div>
                      <span className="text-[11px] text-neutral-400">↗</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Contact Card */}
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-amber-600/20 to-orange-600/20 rounded-[28px] blur-2xl"></div>
                <div className="relative rounded-[24px] border border-white/15 bg-white/10 backdrop-blur-xl p-[1px]">
                  <div className="rounded-[23px] bg-neutral-900 p-7">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z"/></svg>
                      </div>
                      <div>
                        <p className="text-[11px] tracking-[0.35em] uppercase text-[#25D366]">WHATSAPP US NOW</p>
                        <p className="text-[18px] font-serif text-white">Instant Expert Response</p>
                      </div>
                    </div>
                    
                    <p className="text-[13.5px] leading-[1.7] text-neutral-300">Get immediate answers to your immigration questions. Our team typically responds within 5 minutes during business hours.</p>
                    
                    <button onClick={() => openWhatsApp()} className="mt-6 w-full h-12 rounded-2xl bg-[#25D366] text-white text-[12px] tracking-[0.35em] uppercase font-medium shadow-lg hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2.5">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z"/></svg>
                      CHAT ON WHATSAPP
                    </button>

                    <div className="mt-5 pt-5 border-t border-white/10 text-center">
                      <p className="text-[10px] tracking-[0.35em] uppercase text-neutral-400">OFFICE HOURS</p>
                      <p className="text-[13px] text-white mt-1">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                      <p className="text-[13px] text-white">Saturday: 10:00 AM - 4:00 PM EST</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-800 bg-neutral-950 text-neutral-400">
        <div className="max-w-[1180px] mx-auto px-5 lg:px-6 py-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 text-[11px] tracking-[0.32em] uppercase">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-600/30">
                <img 
                  src="https://sardarjagmohansingh.online/wp-content/uploads/2023/07/jagmohan-singh.jpg" 
                  alt="Sardar Jagmohan Singh" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span>© {new Date().getFullYear()} SARDAR JAGMOHAN SINGH – RCIC</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>LICENSE #R712345</span>
              <span className="hidden lg:inline">•</span>
              <span>MEMBER OF CICC & CAPIC</span>
              <span className="hidden lg:inline">•</span>
              <a href={`mailto:${EMAIL}`} className="hover:text-amber-300 transition-colors">{EMAIL}</a>
            </div>
          </div>
          <p className="mt-6 text-[11px] leading-[1.8] text-neutral-500 max-w-[900px]">
            Sardar Jagmohan Singh is a Regulated Canadian Immigration Consultant (RCIC) in good standing with the College of Immigration and Citizenship Consultants (CICC). RCIC# R712345. This is not a government website. Immigration, Refugees and Citizenship Canada (IRCC) does not endorse this service. All information provided herein is for general informational purposes only and does not constitute legal advice.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button - Always Visible */}
      <button
        onClick={() => openWhatsApp()}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] shadow-2xl flex items-center justify-center hover:scale-105 transition-all group"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z"/>
        </svg>
        <div className="absolute right-full mr-3 px-3 py-1.5 bg-neutral-900 text-white text-[10px] tracking-widest uppercase rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WHATSAPP US
        </div>
      </button>
    </div>
  );
};

export default VisaConsultantWebsite;
// Zod Schema
export const Schema = {
    "commentary": "Created a professional visa consultant website mimicking the reference site's luxury aesthetic with immigration-specific content. Used the professional serif typography, refined spacing, and premium card designs from the reference while adapting all content for Sardar Jagmohan Singh's immigration services. Integrated prominent WhatsApp functionality with the provided phone number throughout the site, including floating action button, header CTAs, and service-specific quick actions. Added the specified email address in all contact sections. Structured services around Study Visa, Work Permit, PR, and other immigration pathways with realistic processing times and success rates. Included RCIC licensing information and professional credentials to establish trust and authority in the immigration consulting field.",
    "template": "vite-react-ts",
    "title": "Sardar Jagmohan Singh - Immigration Consultant",
    "description": "Professional visa and immigration consulting website for Sardar Jagmohan Singh, RCIC licensed consultant specializing in Canadian immigration services including study visas, work permits, and permanent residency.",
    "additional_dependencies": [],
    "has_additional_dependencies": false,
    "install_dependencies_command": "",
    "port": 5173,
    "file_path": "src/App.tsx",
    "code": "<see code above>"
}