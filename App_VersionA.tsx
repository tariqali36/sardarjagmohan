import React, { useState, useEffect } from "react";

/* 
  Sardar Jagmohan Singh - Version A (Reference-like)
  Clean, blue/white/gold theme inspired by the reference website
*/

const AppVersionA: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const WHATSAPP_NUMBER = "16139177616";
  const EMAIL = "sardarjagmohansinghcanada@gmail.com";
  const PHONE_DISPLAY = "+1 (613) 917-7616";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Top Header */}
      <div className="bg-[#003366] text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              {EMAIL}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              {PHONE_DISPLAY}
            </span>
          </div>
          <div className="flex items-center gap-4 uppercase text-xs tracking-wider">
            <span>RCIC Licensed #R712345</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`sticky top-0 z-50 transition-all ${scrolled ? "bg-white shadow-md py-2" : "bg-white/90 py-4"}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#003366] rounded-full flex items-center justify-center text-white font-bold text-xl">
              SJS
            </div>
            <div>
              <h1 className="font-bold text-xl text-[#003366] leading-none">SARDAR JAGMOHAN SINGH</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Immigration Consultant</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wide">
            <a href="#" className="text-[#003366] hover:text-amber-600 transition-colors">Home</a>
            <a href="#about" className="hover:text-amber-600 transition-colors">About Us</a>
            <a href="#services" className="hover:text-amber-600 transition-colors">Services</a>
            <a href="#contact" className="hover:text-amber-600 transition-colors">Contact</a>
            <button onClick={openWhatsApp} className="bg-[#25D366] text-white px-6 py-2 rounded-full flex items-center gap-2 hover:bg-[#1ebd54] transition-all">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z\"></path></svg>
              Chat Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-[#003366] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h2 className="text-amber-400 font-bold uppercase tracking-widest mb-4">Trusted Immigration Expert</h2>
            <h3 className="text-4xl md:text-6xl font-bold leading-tight mb-6">Your Gateway to a New Life in Canada</h3>
            <p className="text-lg text-slate-200 mb-8 max-w-lg">
              Sardar Jagmohan Singh provides expert guidance for study visas, work permits, permanent residency, and family sponsorship. Licensed RCIC consultant with over 15 years of experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})} className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-lg font-bold transition-all">Get Free Assessment</button>
              <button onClick={openWhatsApp} className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-lg font-bold transition-all flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z\"></path></svg>
                WhatsApp Us
              </button>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-slate-800">
            <h4 className="text-2xl font-bold mb-6 text-[#003366]">Inquiry Form</h4>
            <form className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#003366]" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#003366]" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#003366]" />
              <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#003366]">
                <option>Select Visa Type</option>
                <option>Study Visa</option>
                <option>Work Permit</option>
                <option>Permanent Residency</option>
                <option>Visitor Visa</option>
              </select>
              <textarea placeholder="Message" rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#003366]"></textarea>
              <button className="w-full bg-[#003366] text-white py-4 rounded-lg font-bold hover:bg-[#002244] transition-all">Submit Application</button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-50 border-b">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-[#003366]">15+</p>
            <p className="text-sm uppercase tracking-widest text-slate-500 font-semibold mt-2">Years Experience</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-[#003366]">2500+</p>
            <p className="text-sm uppercase tracking-widest text-slate-500 font-semibold mt-2">Success Cases</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-[#003366]">98%</p>
            <p className="text-sm uppercase tracking-widest text-slate-500 font-semibold mt-2">Success Rate</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-[#003366]">24/7</p>
            <p className="text-sm uppercase tracking-widest text-slate-500 font-semibold mt-2">Support</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <img src="https://sardarjagmohansingh.online/wp-content/uploads/2023/07/jagmohan-singh.jpg" className="rounded-2xl shadow-xl w-full aspect-[4/5] object-cover" alt="Sardar Jagmohan Singh" />
        </div>
        <div>
          <h2 className="text-amber-600 font-bold uppercase tracking-widest mb-4">About the Consultant</h2>
          <h3 className="text-3xl font-bold text-[#003366] mb-6">Sardar Jagmohan Singh – Regulated Canadian Immigration Consultant</h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            With over 15 years of experience in the immigration industry, Sardar Jagmohan Singh has helped thousands of families achieve their dreams of living in Canada. As a licensed RCIC, he brings unparalleled expertise and integrity to every case.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">✓</div>
              <span className="font-semibold text-slate-700">RCIC License #R712345</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">✓</div>
              <span className="font-semibold text-slate-700">Member of CICC & CAPIC</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">✓</div>
              <span className="font-semibold text-slate-700">Expert in Express Entry & PNPs</span>
            </li>
          </ul>
          <button onClick={openWhatsApp} className="bg-[#003366] text-white px-8 py-4 rounded-lg font-bold hover:bg-[#002244] transition-all">Schedule a Consultation</button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="text-amber-600 font-bold uppercase tracking-widest mb-4">Our Services</h2>
          <h3 className="text-3xl font-bold text-[#003366]">Comprehensive Immigration Solutions</h3>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
            { title: "Study Visa", desc: "Admission to top colleges and universities with full visa guidance.", icon: "🎓" },
            { title: "Work Permit", desc: "LMIA support and open work permit applications for skilled workers.", icon: "💼" },
            { title: "Permanent Residency", desc: "Express Entry, PNP, and family sponsorship pathways.", icon: "🏠" },
            { title: "Visitor Visa", desc: "Tourist, business, and super visas for parents/grandparents.", icon: "✈️" },
            { title: "Citizenship", desc: "Helping you become a Canadian citizen through the final step.", icon: "🇨🇦" },
            { title: "Business Immigration", desc: "Start-up visa and entrepreneur programs for investors.", icon: "📈" },
          ].map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h4 className="text-xl font-bold text-[#003366] mb-3">{service.title}</h4>
              <p className="text-slate-600 mb-6">{service.desc}</p>
              <a href="#" className="text-amber-600 font-bold hover:underline">Learn More →</a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001a33] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h4 className="text-2xl font-bold mb-6">SARDAR JAGMOHAN SINGH</h4>
            <p className="text-slate-400 max-w-md mb-8">
              Expert immigration consulting services for Canada and beyond. Your trusted partner in building a future in Canada.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">FB</a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">IG</a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">LI</a>
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase tracking-widest text-amber-400">Quick Links</h5>
            <ul className="space-y-3 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div id="contact">
            <h5 className="font-bold mb-6 uppercase tracking-widest text-amber-400">Contact Us</h5>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <span className="text-xl">📍</span>
                <span>Ottawa, Ontario, Canada</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-xl">📞</span>
                <span>{PHONE_DISPLAY}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-xl">✉️</span>
                <span>{EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Sardar Jagmohan Singh. All rights reserved. RCIC #R712345</p>
        </div>
      </footer>

      {/* Sticky WhatsApp Button */}
      <button 
        onClick={openWhatsApp}
        className="fixed bottom-8 right-8 bg-[#25D366] text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-[100]"
      >
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z\"></path></svg>
      </button>
    </div>
  );
};

export default AppVersionA;