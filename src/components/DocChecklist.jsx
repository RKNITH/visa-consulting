import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Square, FileText } from 'lucide-react';

const checklists = {
  'Tourist Visa': [
    'Valid passport (6+ months validity)', 'Recent passport-size photographs (white background)',
    'Completed visa application form', 'Travel insurance (min. €30,000 for Schengen)',
    'Confirmed return flight ticket', 'Hotel booking / accommodation proof',
    'Bank statements (last 3–6 months)', 'Income proof / salary slips',
    'Leave approval letter (if employed)', 'Detailed travel itinerary',
  ],
  'Student Visa': [
    'University/college acceptance letter', 'Valid passport (6+ months)',
    'Academic transcripts & certificates', 'IELTS/TOEFL/PTE score card',
    'Statement of Purpose (SOP)', 'Financial proof (sponsor\'s bank statements)',
    'Scholarship letters (if applicable)', 'Medical fitness certificate',
    'Police clearance certificate', 'Visa application form & fee receipt',
  ],
  'Work Visa': [
    'Employment contract / job offer letter', 'Valid passport',
    'Educational qualifications & certificates', 'Professional experience letters',
    'Skills assessment (country-specific)', 'IELTS/language test scores',
    'Employer sponsorship documents', 'Police clearance certificate',
    'Medical examination report', 'Professional registration (if applicable)',
  ],
};

export default function DocChecklist() {
  const [active, setActive] = useState('Tourist Visa');
  const [checked, setChecked] = useState({});

  const toggle = (item) => setChecked((c) => ({ ...c, [item]: !c[item] }));
  const list = checklists[active] || [];
  const done = list.filter((i) => checked[i]).length;

  return (
    <section className="section-padding bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Document Checklist</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-950 mb-3">
            Know Exactly What You Need
          </h2>
          <p className="text-gray-600">Interactive checklist to prepare your documents. Tick off as you gather them.</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {Object.keys(checklists).map((v) => (
            <button
              key={v}
              onClick={() => { setActive(v); setChecked({}); }}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                active === v
                  ? 'bg-navy-900 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Progress */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-6 border border-gray-100">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold text-gray-700">Documents Collected</span>
            <span className="text-amber-600 font-bold">{done} / {list.length}</span>
          </div>
          <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${(done / list.length) * 100}%` }}
              transition={{ duration: 0.4 }}
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
            />
          </div>
        </div>

        {/* List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {list.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => toggle(item)}
              className={`flex items-start gap-3 p-3.5 rounded-xl cursor-pointer border transition-all ${
                checked[item]
                  ? 'bg-emerald-50 border-emerald-200 opacity-75'
                  : 'bg-gray-50 border-gray-100 hover:border-amber-200 hover:bg-amber-50/30'
              }`}
            >
              {checked[item]
                ? <CheckSquare className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                : <Square className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              }
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className={`text-sm ${checked[item] ? 'line-through text-gray-400' : 'text-gray-700'}`}>{item}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {done === list.length && list.length > 0 && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center"
          >
            <span className="text-2xl">🎉</span>
            <h4 className="font-bold text-emerald-800 mt-2">All Documents Collected!</h4>
            <p className="text-emerald-700 text-sm mt-1">You're ready to apply. Book a consultation to submit your application.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
