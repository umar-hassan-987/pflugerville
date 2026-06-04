"use client";

import { useState } from "react";

export default function Services() {
  const [activeTab, setActiveTab] = useState("residential");

  const servicesData = {
    residential: [
      {
        title: "Roof Inspection",
        icon: "fact_check",
        desc: "A thorough assessment of your roof's current state. We use advanced diagnostics to find weaknesses."
      },
      {
        title: "Roof Installation",
        icon: "construction",
        desc: "Top-tier materials and rigorous engineering standards to ensure your new roof lasts for decades."
      },
      {
        title: "Roof Repair",
        icon: "build",
        desc: "Comprehensive restoration for storm damage or aging structures. We reinforce structural integrity."
      },
      {
        title: "Water Damage",
        icon: "water_damage",
        desc: "Emergency moisture mitigation and restoration to protect your interior from catastrophic failures."
      }
    ],
    commercial: [
      {
        title: "Flat Roof Systems",
        icon: "domain",
        desc: "Expert installation and maintenance of TPO, EPDM, and modified bitumen roofing systems for businesses."
      },
      {
        title: "Preventative Maintenance",
        icon: "engineering",
        desc: "Scheduled inspections and proactive maintenance to extend the lifespan of your commercial roof."
      },
      {
        title: "Emergency Leak Repair",
        icon: "warning",
        desc: "Rapid response to commercial roof leaks to minimize business downtime and protect inventory."
      },
      {
        title: "Energy Efficient Coatings",
        icon: "eco",
        desc: "Reflective roof coatings to lower HVAC costs and improve overall building energy efficiency."
      }
    ]
  };

  return (
    <section id="services" className="py-24 bg-surface-container-lowest animate-fade-in-up">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-headline-md text-headline-md text-primary mb-4">Our Roofing Services</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-body-md text-on-surface-variant">
            We provide specialized solutions designed to withstand the unique weather patterns of Central Texas.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-surface-container-high p-1 rounded-xl shadow-inner border border-surface-variant">
            <button 
              onClick={() => setActiveTab("residential")}
              className={`px-8 py-3 rounded-lg font-bold text-label-md transition-all ${activeTab === 'residential' ? 'bg-surface-white text-primary shadow-md' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Residential
            </button>
            <button 
              onClick={() => setActiveTab("commercial")}
              className={`px-8 py-3 rounded-lg font-bold text-label-md transition-all ${activeTab === 'commercial' ? 'bg-surface-white text-primary shadow-md' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Commercial
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter animate-fade-in-up key={activeTab}">
          {servicesData[activeTab].map((service, idx) => (
            <div key={idx} className="bg-surface-white rounded-xl overflow-hidden shadow-md border border-surface-variant hover:shadow-xl hover:border-primary/30 transition-all group flex flex-col h-full">
              <div className="p-8 flex-grow flex flex-col items-start bg-gradient-to-br from-surface-white to-surface-container-low/50">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl">{service.icon}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed mb-6">
                  {service.desc}
                </p>
                <div className="mt-auto">
                  <a href="#" className="inline-flex items-center text-secondary font-bold text-label-md group-hover:underline">
                    Learn more <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
