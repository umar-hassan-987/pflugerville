"use client";

import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      question: "How do I know if I need a new roof or just a repair?",
      answer: "We offer free, comprehensive inspections. Generally, if your roof is over 20 years old, has widespread shingle damage, or extensive water intrusion, a replacement is recommended. For isolated issues, a repair may be sufficient."
    },
    {
      question: "Do you help with insurance claims for storm damage?",
      answer: "Absolutely. We provide full documentation, photos, and detailed estimates to support your insurance claim and ensure you get the coverage you deserve."
    },
    {
      question: "How long does a typical roof installation take?",
      answer: "Most residential roof replacements take 1 to 2 days. We ensure the site is fully cleaned and secure before we leave."
    },
    {
      question: "Are you licensed and insured?",
      answer: "Yes, we are fully licensed and carry comprehensive liability and worker's compensation insurance to protect you and your property."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-24 bg-surface-white animate-fade-in-up">
      <div className="max-w-[800px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16">
          <h2 className="font-headline-md text-headline-md text-primary mb-4">Frequently Asked Questions</h2>
          <div className="w-20 h-1 bg-secondary mx-auto"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="border border-surface-variant rounded-xl overflow-hidden bg-surface-container-lowest"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none hover:bg-surface-container-low transition-colors"
              >
                <span className="font-bold text-body-lg text-on-surface">{faq.question}</span>
                <span className="material-symbols-outlined text-secondary transition-transform duration-300" style={{ transform: openIndex === idx ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  expand_more
                </span>
              </button>
              <div 
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{ maxHeight: openIndex === idx ? '500px' : '0px' }}
              >
                <div className="px-6 pb-5 pt-2 text-on-surface-variant border-t border-surface-variant/30">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
