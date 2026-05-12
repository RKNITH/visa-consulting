import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Star, Shield, TrendingUp } from 'lucide-react';

const badges = [
  { icon: Shield, text: 'ICCRC Certified' },
  { icon: TrendingUp, text: '92% Success Rate' },
  { icon: Star, text: '15,000+ Visas' },
];

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-mesh" />
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-blue-600/20 blur-3xl" />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Offer Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-amber-300 text-sm font-medium">🎉 Free Profile Assessment — Limited Time Offer</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
            >
              Your Trusted Partner for{' '}
              <span className="text-gradient">Global Visa</span>{' '}
              Success
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-white/75 text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
            >
              Expert immigration consultants guiding you from application to approval — for every visa type, every country, every dream.
            </motion.p>

            {/* Trust Points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              {['No hidden fees', 'Expert certified consultants', '15,000+ success stories'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span className="text-white/80 text-sm">{item}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(245,158,11,0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold px-7 py-4 rounded-full shadow-lg text-sm md:text-base"
              >
                Check Eligibility <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-7 py-4 rounded-full backdrop-blur-sm hover:bg-white/20 transition-all text-sm md:text-base"
              >
                Book Consultation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('visa-services')}
                className="flex items-center gap-2 bg-navy-800/50 border border-navy-600/50 text-white font-semibold px-7 py-4 rounded-full backdrop-blur-sm hover:bg-navy-700/60 transition-all text-sm md:text-base"
              >
                Start Application
              </motion.button>
            </motion.div>
          </div>

          {/* Right: Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
                {/* Passport visual */}
                <div className="bg-gradient-to-br from-navy-900 to-navy-700 rounded-2xl p-6 mb-6 relative overflow-hidden">
                  <div className="absolute top-3 right-3 w-16 h-16 rounded-full bg-amber-500/20 blur-xl" />
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/60 text-xs uppercase tracking-widest font-body">Passport</span>
                    <span className="text-amber-400 font-bold text-lg">✈</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-white/20 rounded-full w-3/4" />
                    <div className="h-3 bg-white/20 rounded-full w-1/2" />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {['🇺🇸', '🇨🇦', '🇬🇧', '🇦🇺', '🇩🇪', '🇯🇵'].map((flag, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                        className="bg-white/10 rounded-lg p-2 text-center text-lg"
                      >
                        {flag}
                      </motion.div>
                    ))}
                  </div>
                </div>
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { val: '15K+', label: 'Approvals' },
                    { val: '50+', label: 'Countries' },
                    { val: '92%', label: 'Success' }
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="text-white font-bold text-xl font-display">{s.val}</div>
                      <div className="text-white/60 text-xs font-body">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge cards */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2"
              >
                <span className="text-2xl">🎉</span>
                <div>
                  <div className="text-navy-900 font-bold text-sm">Visa Approved!</div>
                  <div className="text-gray-500 text-xs">Canada PR — 8 months</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -bottom-4 -left-6 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl shadow-xl px-4 py-3"
              >
                <div className="text-white font-bold text-sm">Free Assessment</div>
                <div className="text-white/80 text-xs">No commitment required</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-6"
        >
          {badges.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5">
              <Icon className="w-4 h-4 text-amber-400" />
              <span className="text-white/90 text-sm font-medium">{text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
