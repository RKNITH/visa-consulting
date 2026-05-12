import { motion } from 'framer-motion';
import { Globe, Phone, Mail, MapPin, ArrowRight, Send, Share2, MessageCircle, Link2, PlayCircle, Camera } from 'lucide-react';
import { useState } from 'react';

function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-navy-950 via-navy-800 to-navy-900 py-20 px-4">
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #f59e0b 0%, transparent 50%), radial-gradient(circle at 70% 50%, #3d42f0 0%, transparent 50%)' }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto text-center"
      >
        <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
          🎉 Limited Time: Free Profile Assessment
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-5">
          Your Dream Destination<br />is One Step Away
        </h2>
        <p className="text-white/75 text-lg mb-8 max-w-2xl mx-auto">
          Join 15,000+ clients who achieved their immigration goals with GlobalVisa Pro. Expert guidance, transparent process, guaranteed support.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(245,158,11,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold px-8 py-4 rounded-full shadow-lg"
          >
            Start Your Application <ArrowRight className="w-5 h-5" />
          </motion.button>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="tel:+911234567890"
            className="flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all"
          >
            <Phone className="w-5 h-5 text-amber-400" /> Call Now
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

const quickLinks = {
  'Visa Services': ['Tourist Visa', 'Student Visa', 'Work Visa', 'Business Visa', 'PR Assistance', 'Dependent Visa'],
  'Destinations': ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'UAE'],
  'Company': ['About Us', 'Our Team', 'Careers', 'Blog', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subbed, setSubbed] = useState(false);

  return (
    <>
      <CTABanner />
      <footer className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-navy-700 to-navy-900 flex items-center justify-center border border-amber-500/30">
                  <Globe className="w-5 h-5 text-amber-400" />
                </div>
                <span className="font-display font-bold text-xl">GlobalVisa<span className="text-amber-400">Pro</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-xs">
                India's most trusted visa and immigration consulting firm. Expert guidance for 50+ countries since 2012.
              </p>
              <div className="space-y-2">
                {[
                  { icon: MapPin, text: '12, Business Tower, Connaught Place, New Delhi - 110001' },
                  { icon: Phone, text: '+91 98765 43210' },
                  { icon: Mail, text: 'info@globalvisapro.com' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-2.5">
                    <Icon className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400 text-sm">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            {Object.entries(quickLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{title}</h4>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-gray-400 text-sm hover:text-amber-400 transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="border-t border-gray-800 pt-8 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h4 className="font-semibold text-white mb-1">Stay Updated on Visa News</h4>
                <p className="text-gray-500 text-sm">Get the latest policy changes, processing updates, and tips — free.</p>
              </div>
              {subbed ? (
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                  ✓ You're subscribed! Thank you.
                </div>
              ) : (
                <div className="flex gap-2 w-full md:w-auto">
                  <input
                    type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 md:w-64 bg-gray-800 border border-gray-700 text-white text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    onClick={() => email && setSubbed(true)}
                    className="bg-amber-500 text-white px-4 py-2.5 rounded-xl hover:bg-amber-600 transition-colors flex items-center gap-1 text-sm font-semibold"
                  >
                    <Send className="w-4 h-4" /> Subscribe
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">© 2024 GlobalVisa Pro. All rights reserved. Immigration consulting services.</p>
            <div className="flex items-center gap-3">
              {[
                { icon: Share2, label: 'Facebook' },
                { icon: Camera, label: 'Instagram' },
                { icon: MessageCircle, label: 'Twitter' },
                { icon: Link2, label: 'LinkedIn' },
                { icon: PlayCircle, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <a key={label} href="#" aria-label={label}
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
