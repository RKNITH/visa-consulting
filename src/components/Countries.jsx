import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, TrendingUp, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { countries } from '../data';

function CountryCard({ country, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 5) * 0.1 }}
      className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow"
    >
      {/* Header */}
      <div className={`bg-gradient-to-br ${country.bg} p-6 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-8 translate-x-8" />
        <div className="flex items-start justify-between relative z-10">
          <div>
            <span className="text-5xl">{country.flag}</span>
            <h3 className="font-display font-bold text-white text-xl mt-2">{country.name}</h3>
          </div>
          <div className="text-right">
            <div className="bg-white/20 rounded-xl px-3 py-1.5">
              <div className="text-white font-bold text-xl">{country.successRate}</div>
              <div className="text-white/80 text-xs">Success</div>
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-4 flex-wrap">
          <div className="flex items-center gap-1 text-white/90 text-xs bg-black/20 rounded-full px-2.5 py-1">
            <Clock className="w-3 h-3" /> {country.processing}
          </div>
          <div className="flex items-center gap-1 text-white/90 text-xs bg-black/20 rounded-full px-2.5 py-1">
            <TrendingUp className="w-3 h-3" /> {country.approved.toLocaleString()}+ approved
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="mb-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Visa Types</p>
          <div className="flex flex-wrap gap-1.5">
            {country.visaTypes.map((v) => (
              <span key={v} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 rounded-full px-2.5 py-0.5 font-medium">
                {v}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Highlights</p>
          <ul className="space-y-1">
            {country.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm text-gray-700">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" /> {h}
              </li>
            ))}
          </ul>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-3"
            >
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Key Requirements</p>
              <ul className="space-y-1">
                {country.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-amber-500 font-bold mt-0.5">•</span> {r}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-1 text-navy-700 font-semibold text-sm hover:text-amber-600 transition-colors"
        >
          {open ? 'Hide Requirements' : 'View Requirements'}
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
    </motion.div>
  );
}

export default function Countries() {
  return (
    <section id="countries" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-navy-100 text-navy-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Destinations</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-navy-950 mb-4">
            Popular Visa Destinations
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We specialize in visa applications for the world's most sought-after countries. Click any destination to explore requirements and success metrics.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {countries.map((c, i) => (
            <CountryCard key={c.code} country={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
