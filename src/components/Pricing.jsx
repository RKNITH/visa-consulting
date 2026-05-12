import { motion } from 'framer-motion';
import { CheckCircle, Star } from 'lucide-react';
import { packages } from '../data';

export default function Pricing() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Pricing</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-navy-950 mb-4">
            Transparent Pricing, Zero Surprises
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            Choose a package that matches your needs. Government visa fees are additional and vary by country.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-3xl overflow-hidden flex flex-col ${
                pkg.popular
                  ? 'bg-gradient-to-br from-navy-950 to-navy-800 shadow-2xl ring-2 ring-amber-400 scale-105'
                  : 'bg-white shadow-lg border border-gray-100'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4">
                  <span className="flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-white" /> Most Popular
                  </span>
                </div>
              )}
              <div className={`p-8 ${pkg.popular ? '' : ''}`}>
                <h3 className={`font-display font-bold text-2xl mb-1 ${pkg.popular ? 'text-white' : 'text-navy-950'}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-5 ${pkg.popular ? 'text-white/65' : 'text-gray-500'}`}>{pkg.desc}</p>
                <div className="mb-6">
                  <span className={`font-display font-bold text-4xl ${pkg.popular ? 'text-white' : 'text-navy-950'}`}>{pkg.price}</span>
                  <span className={`text-sm ml-1 ${pkg.popular ? 'text-white/60' : 'text-gray-400'}`}>+ govt fees</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pkg.popular ? 'text-amber-400' : 'text-emerald-500'}`} />
                      <span className={`text-sm ${pkg.popular ? 'text-white/85' : 'text-gray-700'}`}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-8 pb-8 mt-auto">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg hover:shadow-amber-400/30 hover:shadow-xl'
                      : 'bg-navy-950 text-white hover:bg-navy-800'
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          All packages include a free initial profile assessment. Custom enterprise packages available for businesses and groups.
        </motion.p>
      </div>
    </section>
  );
}
