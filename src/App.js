import React, { useState, useEffect } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    { name: "Sarah Johnson", role: "Weight Loss Journey", text: "Lost 30 pounds in 4 months! The trainers are incredibly supportive.", rating: 5 },
    { name: "Mike Chen", role: "Strength Training", text: "Increased my bench press by 50% in 6 months. Highly recommended!", rating: 5 },
    { name: "Emily Rodriguez", role: "Marathon Runner", text: "From couch to marathon in one year. Best gym community ever!", rating: 5 }
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for subscribing with ${email}!`);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-lg shadow-xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-red-600 to-red-800 p-2.5 rounded-xl shadow-lg">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </div>
              <span className="text-2xl font-bold"><span className="text-red-600">IRON</span>FIT</span>
            </div>
            
            <div className="hidden lg:flex items-center space-x-8">
              {['Home', 'Programs', 'Pricing', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-red-600 transition font-medium">{item}</a>
              ))}
              <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-6 py-2.5 rounded-xl font-semibold transition shadow-lg hover:shadow-red-900/50 transform hover:scale-105">
                Join Now
              </button>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-black/98 backdrop-blur-lg border-t border-red-600/30 animate-slideDown">
            <div className="px-4 pt-4 pb-6 space-y-3">
              {['Home', 'Programs', 'Pricing', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="block hover:text-red-600 py-2.5 font-medium transition" onClick={() => setIsMenuOpen(false)}>{item}</a>
              ))}
              <button className="w-full bg-gradient-to-r from-red-600 to-red-700 px-6 py-3 rounded-xl font-semibold mt-4">Join Now</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 -left-20 w-96 h-96 bg-red-600 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-red-800 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fadeIn">
              <div className="inline-flex items-center gap-2 bg-red-600/20 text-red-400 px-4 py-2 rounded-full border border-red-600/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="font-semibold text-sm">1000+ Members Joined This Month</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight">
                Transform Your
                <span className="block bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent animate-gradient">
                  Dream Physique
                </span>
                Starts Here
              </h1>
              
              <p className="text-gray-400 text-lg sm:text-xl leading-relaxed max-w-xl">
                Join 5,000+ members who've transformed their lives. World-class equipment, expert coaching, and an unbeatable community atmosphere.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-2xl shadow-red-900/50 hover:shadow-red-900/80 transform hover:scale-105 flex items-center justify-center">
                  Start Free Trial
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button className="group border-2 border-red-600 hover:bg-red-600/10 px-8 py-4 rounded-xl font-bold text-lg transition-all backdrop-blur-sm flex items-center justify-center">
                  <svg className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                  </svg>
                  Watch Video
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-6">
                <div className="flex -space-x-3">
                  {['A','M','J','S'].map((letter, i) => (
                    <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-red-800 border-4 border-black flex items-center justify-center font-bold text-lg shadow-lg">
                      {letter}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-gray-400"><span className="font-bold text-white">4.9/5</span> from 2,500+ reviews</p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block animate-fadeIn" style={{animationDelay: '0.2s'}}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "💪", title: "500+", subtitle: "Equipment", color: "from-red-600 to-red-700" },
                  { icon: "🔥", title: "100+", subtitle: "Classes", color: "from-orange-600 to-red-600" },
                  { icon: "⚡", title: "24/7", subtitle: "Access", color: "from-yellow-600 to-orange-600" },
                  { icon: "🏆", title: "50+", subtitle: "Trainers", color: "from-red-700 to-red-800" }
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className={`bg-gradient-to-br ${item.color} rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all transform hover:scale-105 hover:-translate-y-2 shadow-2xl`}>
                      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                      <div className="text-3xl font-bold mb-1">{item.title}</div>
                      <div className="text-white/80 font-medium">{item.subtitle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-gradient-to-r from-red-600 via-red-700 to-red-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255,255,255,0.1) 50px, rgba(255,255,255,0.1) 100px)'}}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: "5000+", label: "Active Members" },
              { num: "50+", label: "Expert Trainers" },
              { num: "100+", label: "Weekly Classes" },
              { num: "24/7", label: "Gym Access" }
            ].map((stat, i) => (
              <div key={i} className="text-center transform hover:scale-110 transition-transform">
                <div className="text-4xl md:text-5xl font-extrabold mb-2 drop-shadow-lg">{stat.num}</div>
                <div className="text-red-100 font-semibold tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 bg-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-red-600/20 text-red-500 px-4 py-2 rounded-full text-sm font-bold tracking-wider uppercase border border-red-600/30 mb-4">
              What We Offer
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
              Discover Our <span className="text-red-600">Programs</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              From beginners to elite athletes, we have specialized programs designed for every fitness level and goal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Strength Training", icon: "🏋️", desc: "Build muscle and power with personalized strength programs", features: ["Olympic Lifting", "Powerlifting", "Bodybuilding", "Functional Strength"] },
              { title: "Cardio & HIIT", icon: "🔥", desc: "Burn fat and boost endurance with high-intensity training", features: ["HIIT Classes", "Boxing Cardio", "Spin Classes", "Boot Camps"] },
              { title: "Yoga & Wellness", icon: "🧘", desc: "Improve flexibility and mental wellness", features: ["Vinyasa Yoga", "Hot Yoga", "Meditation", "Stretching"] },
              { title: "CrossFit", icon: "⚡", desc: "Functional training combining strength, cardio, and gymnastics", features: ["WOD Sessions", "Olympic Lifts", "Gymnastics", "Metcons"] },
              { title: "Sports Performance", icon: "⚽", desc: "Sport-specific training for competitive athletes", features: ["Agility Training", "Speed Work", "Plyometrics", "Recovery"] },
              { title: "Nutrition Coaching", icon: "🥗", desc: "Personalized nutrition plans to fuel your goals", features: ["Meal Planning", "Macro Coaching", "Supplements", "Check-ins"] }
            ].map((program, idx) => (
              <div key={idx} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent rounded-3xl transform group-hover:scale-105 transition-transform"></div>
                <div className="relative bg-black rounded-3xl p-8 border border-red-600/20 group-hover:border-red-600/60 transition-all h-full flex flex-col">
                  <div className="text-6xl mb-5 group-hover:scale-110 transition-transform">{program.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-red-500 transition-colors">{program.title}</h3>
                  <p className="text-gray-400 mb-6 flex-grow leading-relaxed">{program.desc}</p>
                  <ul className="space-y-2.5 mb-6">
                    {program.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-300">
                        <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-red-600/10 hover:bg-red-600 border border-red-600/50 hover:border-red-600 px-6 py-3 rounded-xl font-bold transition-all group-hover:shadow-lg group-hover:shadow-red-900/50 group-hover:scale-105">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-red-600/20 text-red-500 px-4 py-2 rounded-full text-sm font-bold tracking-wider uppercase border border-red-600/30 mb-4">
              Flexible Plans
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
              Choose Your <span className="text-red-600">Plan</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Start with a 7-day free trial. No credit card required. Cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Basic", price: "29", features: ["Gym equipment access", "Locker facilities", "2 group classes/week", "Mobile app"], notIncluded: ["Personal training", "Nutrition plans"], popular: false },
              { name: "Pro", price: "59", features: ["24/7 unlimited access", "All group classes", "4 PT sessions/month", "Nutrition consultation", "Guest passes", "Sauna access"], notIncluded: [], popular: true },
              { name: "Elite", price: "99", features: ["Everything in Pro", "12 PT sessions/month", "Custom meal plans", "Body analysis", "Unlimited guests", "Massage therapy", "Private locker"], notIncluded: [], popular: false }
            ].map((plan, idx) => (
              <div key={idx} className={`relative ${plan.popular ? 'md:scale-105 md:z-10' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-0 right-0 flex justify-center z-20">
                    <span className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-2 rounded-full text-sm font-bold shadow-xl animate-pulse">
                      ⭐ MOST POPULAR
                    </span>
                  </div>
                )}
                <div className={`${plan.popular ? 'bg-gradient-to-br from-red-600 to-red-800 shadow-2xl shadow-red-900/50' : 'bg-black'} rounded-3xl p-8 border ${plan.popular ? 'border-red-500' : 'border-red-600/20'} hover:border-red-600 transition-all h-full flex flex-col`}>
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                    <div className="flex items-baseline mb-2">
                      <span className="text-5xl font-black">${plan.price}</span>
                      <span className={`${plan.popular ? 'text-red-100' : 'text-gray-400'} ml-2 font-semibold`}>/month</span>
                    </div>
                  </div>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className={`w-6 h-6 ${plan.popular ? 'text-white' : 'text-red-600'} flex-shrink-0 mt-0.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className={plan.popular ? 'text-white' : 'text-gray-300'}>{feature}</span>
                      </li>
                    ))}
                    {plan.notIncluded.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 opacity-50">
                        <svg className="w-6 h-6 text-gray-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-gray-500">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full ${plan.popular ? 'bg-white text-red-600 hover:bg-gray-100' : 'bg-red-600 hover:bg-red-700'} px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105`}>
                    {plan.popular ? 'Get Started' : 'Choose Plan'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-red-600/20 text-red-500 px-4 py-2 rounded-full text-sm font-bold tracking-wider uppercase border border-red-600/30 mb-4">
              Success Stories
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
              What Our <span className="text-red-600">Members Say</span>
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 md:p-12 border border-red-600/20">
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className={`${activeTestimonial === idx ? 'block' : 'hidden'} animate-fadeIn`}>
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center font-bold text-xl">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-bold text-lg">{testimonial.name}</div>
                      <div className="text-red-500 font-semibold">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${activeTestimonial === idx ? 'bg-red-600 w-8' : 'bg-gray-600 hover:bg-gray-500'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-red-600 via-red-700 to-red-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 0%, transparent 50%)'}}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-red-50 leading-relaxed">
            Join thousands of members who've already started their journey. Get your first week absolutely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="bg-white text-red-600 hover:bg-gray-100 px-10 py-5 rounded-xl font-bold text-lg transition-all shadow-2xl hover:shadow-3xl transform hover:scale-105">
              Start Free Trial
            </button>
            <button className="bg-black/30 backdrop-blur-sm hover:bg-black/50 border-2 border-white/50 hover:border-white px-10 py-5 rounded-xl font-bold text-lg transition-all">
              Schedule Tour
            </button>
          </div>
          <p className="text-red-100 text-sm">No credit card required • Cancel anytime • 7-day money-back guarantee</p>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h3>
          <p className="text-gray-400 text-lg mb-8">Get fitness tips, exclusive offers, and gym updates delivered to your inbox</p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-4 rounded-xl bg-black border border-red-600/30 focus:border-red-600 focus:outline-none text-white placeholder-gray-500 transition"
            />
            <button type="submit" className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl transform hover:scale-105 whitespace-nowrap">
              Subscribe Now
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-red-600/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-br from-red-600 to-red-800 p-2.5 rounded-xl">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold"><span className="text-red-600">IRON</span>FIT</span>
              </div>
              <p className="text-gray-400 leading-relaxed">Transform your body, transform your life. Join the best fitness community today.</p>
              <div className="flex gap-4 mt-6">
                {['facebook', 'instagram', 'twitter', 'youtube'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-red-600/20 hover:bg-red-600 flex items-center justify-center transition border border-red-600/30 hover:border-red-600">
                    <span className="text-xl">#</span>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 text-red-500">Quick Links</h4>
              <ul className="space-y-3">
                {['About Us', 'Programs', 'Trainers', 'Pricing', 'Contact', 'Blog'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-red-600 transition">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 text-red-500">Services</h4>
              <ul className="space-y-3">
                {['Personal Training', 'Group Classes', 'Nutrition Plans', 'Online Coaching', 'Corporate Wellness'].map((service) => (
                  <li key={service}>
                    <a href="#" className="text-gray-400 hover:text-red-600 transition">{service}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 text-red-500">Contact Info</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>123 Fitness Street, New York, NY 10001</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>contact@ironfit.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>(555) 123-4567</span>
                </li>
              </ul>
              <div className="mt-6 bg-red-600/20 border border-red-600/30 rounded-xl p-4">
                <p className="text-sm font-bold text-red-500 mb-1">Open 24/7</p>
                <p className="text-xs text-gray-400">We never close!</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-red-600/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm text-center md:text-left">
                © 2024 IronFit Gym. All rights reserved. Built with passion for fitness.
              </p>
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-red-600 transition">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-red-600 transition">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-red-600 transition">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;