import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, [auto]);

  const prev = () => { setAuto(false); setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length); };
  const next = () => { setAuto(false); setCurrent((c) => (c + 1) % testimonials.length); };

  return (
    <section id="success-stories" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-navy-100 text-navy-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Success Stories</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-navy-950 mb-4">
            Real Clients, <span className="text-gradient">Real Dreams</span> Fulfilled
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Over 15,000 clients have trusted us with their immigration journeys. Here are some of their stories.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Featured large testimonial */}
          <div className="relative h-80 md:h-72">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 bg-gradient-to-br from-navy-950 to-navy-800 rounded-3xl p-8 flex flex-col"
              >
                <Quote className="w-10 h-10 text-amber-400 mb-4" />
                <p className="text-white/90 text-lg leading-relaxed flex-1 italic font-body">
                  "{testimonials[current].text}"
                </p>
                <div className="flex items-center gap-4 mt-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonials[current].name}</div>
                    <div className="text-white/60 text-sm">{testimonials[current].role}</div>
                    <div className="text-amber-400 text-sm font-medium mt-0.5">{testimonials[current].flag} {testimonials[current].country}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Grid of mini testimonials */}
          <div className="grid grid-cols-1 gap-4">
            {testimonials.filter((_, i) => i !== current).slice(0, 3).map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-2xl p-4 border border-gray-100 cursor-pointer hover:border-amber-200 hover:bg-amber-50/50 transition-all"
                onClick={() => { setCurrent(testimonials.indexOf(t)); setAuto(false); }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy-600 to-navy-800 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-navy-900 text-sm">{t.name}</span>
                      <span className="text-xs text-gray-500">{t.flag} {t.country}</span>
                    </div>
                    <p className="text-gray-600 text-xs line-clamp-2">{t.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={prev} className="w-10 h-10 rounded-full border-2 border-navy-200 flex items-center justify-center text-navy-700 hover:border-amber-400 hover:text-amber-500 transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); setAuto(false); }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-amber-500 w-6' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <button onClick={next} className="w-10 h-10 rounded-full border-2 border-navy-200 flex items-center justify-center text-navy-700 hover:border-amber-400 hover:text-amber-500 transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
