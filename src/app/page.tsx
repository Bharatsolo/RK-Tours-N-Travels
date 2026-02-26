'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, HeartHandshake, Map, Award, Users, Clock, Star } from 'lucide-react';
import PackageCard from '@/components/PackageCard';
import { packages } from '@/data/packages';
import { testimonials } from '@/data/testimonials';
import { faqs } from '@/data/faq';
import FAQ from '@/components/FAQ';
import TripQuiz from '@/components/TripQuiz';
import DestinationGallery from '@/components/DestinationGallery';
import { useState } from 'react';

export default function Home() {
  const featuredPackages = packages.filter(p => p.isBestSeller).slice(0, 6);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-105"
            style={{ backgroundImage: "url('/images/photo-1548013146-72479768bada.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40" />
        </div>

        <div className="container-custom relative z-10 text-center text-white pt-20">
          <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            🚀 Best Travel Agency in India
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif mb-6 leading-tight drop-shadow-lg">
            Discover the World <br />
            <span className="text-accent">With RK Tours N Travels</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-md">
            Handcrafted international and domestic tour packages designed for the Indian family.
            Experience luxury, comfort, and best-in-class service.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/packages" className="btn-action shadow-xl hover:scale-105 transition-transform">
              Explore Packages
            </Link>
            <button onClick={() => setIsQuizOpen(true)} className="bg-white text-primary-dark font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors shadow-lg">
              Plan My Trip
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 leading-none">
          <svg className="w-full h-12 md:h-24 text-cream" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="currentColor" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="bg-cream py-8 border-b border-amber-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-primary/10 p-3 rounded-full"><Users size={28} className="text-primary" /></div>
              <p className="font-bold text-lg text-primary-dark">500+</p>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Happy Travellers</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-accent/10 p-3 rounded-full"><Award size={28} className="text-accent" /></div>
              <p className="font-bold text-lg text-primary-dark">IATA</p>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Certified Agency</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-saffron/10 p-3 rounded-full"><Clock size={28} className="text-saffron" /></div>
              <p className="font-bold text-lg text-primary-dark">24/7</p>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Customer Support</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-green-100 p-3 rounded-full"><ShieldCheck size={28} className="text-green-600" /></div>
              <p className="font-bold text-lg text-primary-dark">100%</p>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Secure Planning</p>
            </div>
          </div>
        </div>
      </section>

      {/* BEST SELLING PACKAGES */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Top Rated</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Best Selling Packages</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/packages" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-light transition-colors group">
              View All Packages <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* DESTINATION GALLERY */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Explore</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Top Destinations</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-4 rounded-full" />
          </div>
          <DestinationGallery />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/photo-1596422846543-75c6fc197f07.jpg"
                alt="Travel Experience"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>

            <div>
              <span className="text-accent font-bold uppercase tracking-widest text-sm">Why RK Tours N Travels?</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">We Make Your Travel <br />Hassle-Free & Memorable</h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg text-primary h-fit"><ShieldCheck size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">100% Trusted Brand</h3>
                    <p className="text-slate-600 text-sm">We provide authentic experiences with no hidden charges.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-amber-100 p-3 rounded-lg text-accent-dark h-fit"><HeartHandshake size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">24/7 Support</h3>
                    <p className="text-slate-600 text-sm">Our team is available round the clock to assist you.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg text-saffron h-fit"><Map size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Customized Itineraries</h3>
                    <p className="text-slate-600 text-sm">Tailor-made packages to suit your budget and preferences.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Real Reviews</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">What Our Travellers Say</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-primary-dark">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.location} • {t.packageName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Got Questions?</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Frequently Asked Questions</h2>
            <div className="w-20 h-1 bg-accent mx-auto mt-4 rounded-full" />
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('/images/cubes.png')" }}></div>
        <div className="container-custom relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">Planning a Trip? Let Us Help!</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Get the best quotes for your dream destination. Talk to our travel experts today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+919999999999" className="bg-white text-primary-dark font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
              Call Now
            </a>
            <a href="https://wa.me/919999999999" className="bg-[#25D366] text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 transition-colors shadow-lg flex items-center gap-2">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
      {/* QUIZ MODAL */}
      <TripQuiz isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
    </>
  );
}

