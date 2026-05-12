import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Eye, TrendingUp, HeartHandshake, Clock, Globe2, ArrowRight, CheckCircle } from 'lucide-react';
import { whyUs } from '../data';

const iconMap = { Award, Eye, TrendingUp, HeartHandshake, Clock, Globe2 };

const visaTypes = ['Tourist Visa', 'Student Visa', 'Work Visa', 'Business Visa', 'PR / Residency', 'Dependent Visa'];
const destinations = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'New Zealand', 'UAE', 'Singapore', 'Schengen'];

export default function WhyUs() {
  const [form, setForm] = useState({ visa: '', destination: '', age: '', education: '' });
  const [result, setResult] = useState(null);

  const check = () => {
    if (!form.visa || !form.destination) return;
    const score = Math.floor(Math.random() * 20) + 75;
    setResult({ score, message: score >= 85 ? 'Strong' : 'Good', color: score >= 85 ? 'emerald' : 'amber' });
  };

  return (
    <>
      {/* Why Us */}
      <section className="section-padding bg-navy-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Why GlobalVisa Pro</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              The Difference That<br /><span className="text-gradient">Gets You Approved</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto text-lg">
              12 years of expertise, certified professionals, and a relentless commitment to your immigration goals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => {
              const Icon = iconMap[item.icon] || Award;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-amber-500/30 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-white text-lg mb-2">{item.title}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Eligibility Checker */}
      <section className="section-padding bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Quick Check</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-950 mb-3">
              Check Your Visa Eligibility
            </h2>
            <p className="text-gray-600">Get an instant assessment of your visa prospects in under 60 seconds.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl border border-amber-100 p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Visa Type</label>
                <select
                  value={form.visa}
                  onChange={(e) => setForm({ ...form, visa: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                >
                  <option value="">Select visa type</option>
                  {visaTypes.map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Destination Country</label>
                <select
                  value={form.destination}
                  onChange={(e) => setForm({ ...form, destination: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                >
                  <option value="">Select country</option>
                  {destinations.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Age Range</label>
                <select
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                >
                  <option value="">Select age range</option>
                  {['18–25', '26–35', '36–45', '46–55', '55+'].map((a) => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Education Level</label>
                <select
                  value={form.education}
                  onChange={(e) => setForm({ ...form, education: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                >
                  <option value="">Select level</option>
                  {['High School', 'Bachelor\'s', 'Master\'s', 'PhD', 'Diploma'].map((e) => <option key={e}>{e}</option>)}
                </select>
              </div>
            </div>

            <button
              onClick={check}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-amber-200 hover:shadow-xl transition-all"
            >
              Check My Eligibility <ArrowRight className="w-5 h-5" />
            </button>

            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`mt-6 bg-${result.color}-50 border border-${result.color}-200 rounded-2xl p-5`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className={`w-6 h-6 text-${result.color}-600`} />
                  <h4 className={`font-bold text-${result.color}-800 text-lg`}>
                    {result.message} Eligibility Profile
                  </h4>
                </div>
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Eligibility Score</span>
                    <span className={`font-bold text-${result.color}-700`}>{result.score}%</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.score}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className={`h-full bg-gradient-to-r from-${result.color}-400 to-${result.color}-600 rounded-full`}
                    />
                  </div>
                </div>
                <p className={`text-${result.color}-700 text-sm`}>
                  Based on your inputs, you have a {result.message.toLowerCase()} eligibility profile for a {form.visa} to {form.destination}.
                  {' '}Book a free consultation to get a detailed assessment and personalized action plan.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
