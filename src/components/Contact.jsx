import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from 'lucide-react';

const visaTypes = ['Tourist Visa', 'Student Visa', 'Work Visa', 'Business Visa', 'Visitor Visa', 'PR/Residency', 'Dependent Visa', 'Other'];
const countries = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'New Zealand', 'UAE', 'Singapore', 'Schengen', 'Other'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '', visa: '', date: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Get In Touch</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-navy-950 mb-4">
            Book Your Free Consultation
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            Fill in your details and our visa expert will call you back within 2 hours during business hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-gradient-to-br from-navy-950 to-navy-800 rounded-3xl p-8 text-white">
              <h3 className="font-display font-bold text-xl mb-6">Contact Information</h3>
              {[
                { icon: Phone, title: 'Phone / WhatsApp', val: '+91 98765 43210' },
                { icon: Mail, title: 'Email', val: 'info@globalvisapro.com' },
                { icon: MapPin, title: 'Office', val: '12, Business Tower, Connaught Place, New Delhi - 110001' },
                { icon: Clock, title: 'Working Hours', val: 'Mon–Sat: 9AM–7PM IST' },
              ].map(({ icon: Icon, title, val }) => (
                <div key={title} className="flex gap-4 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white/60 text-xs uppercase tracking-wider mb-0.5">{title}</div>
                    <div className="text-white text-sm font-medium">{val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Offer banner */}
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 rounded-3xl p-6 text-white relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/10 blur-xl" />
              <div className="text-2xl mb-2">🎁</div>
              <h4 className="font-display font-bold text-lg mb-2">Free Profile Assessment</h4>
              <p className="text-white/90 text-sm mb-3">Get a detailed evaluation of your visa profile — absolutely free, no strings attached.</p>
              <div className="text-white/80 text-xs font-semibold uppercase tracking-wider">Limited Time Offer</div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-xl border border-gray-100 p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center h-full py-16 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-500" />
                </div>
                <h3 className="font-display font-bold text-2xl text-navy-950 mb-3">Consultation Booked!</h3>
                <p className="text-gray-600 max-w-sm">Thank you, <strong>{form.name}</strong>! Our visa expert will contact you at <strong>{form.email}</strong> within 2 hours.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-amber-600 font-semibold text-sm hover:underline">Submit another enquiry</button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                    <input
                      type="text" required value={form.name} onChange={(e) => set('name', e.target.value)}
                      placeholder="Your full name"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                    <input
                      type="email" required value={form.email} onChange={(e) => set('email', e.target.value)}
                      placeholder="you@email.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone / WhatsApp</label>
                    <input
                      type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Destination Country</label>
                    <select value={form.country} onChange={(e) => set('country', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                    >
                      <option value="">Select country</option>
                      {countries.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Visa Type</label>
                    <select value={form.visa} onChange={(e) => set('visa', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                    >
                      <option value="">Select visa type</option>
                      {visaTypes.map((v) => <option key={v}>{v}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Preferred Date</label>
                    <input
                      type="date" value={form.date} onChange={(e) => set('date', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Additional Message</label>
                  <textarea
                    value={form.message} onChange={(e) => set('message', e.target.value)}
                    placeholder="Tell us about your specific requirements..."
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-gray-50 resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-amber-300/40 hover:shadow-xl transition-all"
                >
                  <Send className="w-4 h-4" />
                  Book Free Consultation
                </motion.button>
                <p className="text-xs text-gray-400 text-center">By submitting, you agree to our privacy policy. We never share your data.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
