"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import emailjs from "@emailjs/browser";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "Emergency Leak Repair",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const serviceId = (process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "").trim();
      const templateId = (process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "").trim();
      const publicKey = (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "").trim();

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS configuration is missing in environment variables.");
      }

      const templateParams = {
        site_name: "Pflugerville Roofing",
        to_email: (process.env.NEXT_PUBLIC_EMAILJS_TO_EMAIL || "").trim() || "thelakewayroofingcompany@gmail.com",
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        service: formData.service,
        address_or_website: formData.address,
        message: formData.message || "No additional details provided.",
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
        service: "Emergency Leak Repair",
        message: "",
      });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      console.error("EmailJS Error:", err);
      setError(err.message || "Failed to submit form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
          <img 
            className="absolute inset-0 w-full h-full object-cover" 
            data-alt="A high-angle, professional photograph of a pristine, newly installed charcoal shingle roof on a modern suburban home." 
            src="/hero_bg_premium.png"
          />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply"></div>
          <div className="relative z-10 text-center text-surface-white px-margin-mobile">
            <h1 className="font-display-lg text-display-lg mb-4 md:text-display-lg max-md:text-display-lg-mobile">Get In Touch</h1>
            <p className="font-body-lg text-body-lg max-w-2xl mx-auto">Providing 24/7 emergency roofing services and expert inspections across Greater Austin and Pflugerville.</p>
          </div>
        </section>

        {/* Contact & Form Grid */}
        <section className="py-20 bg-background px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            
            {/* Contact Info Panel (Left) */}
            <div className="lg:col-span-5 space-y-12">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary mb-6">Contact Details</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-container p-3 rounded-lg text-on-primary-container">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <p className="font-label-sm text-label-sm text-outline uppercase tracking-wider mb-1">Phone Number</p>
                      <p className="font-headline-sm text-headline-sm text-text-onyx">(512) 820-6505</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-container p-3 rounded-lg text-on-primary-container">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="font-label-sm text-label-sm text-outline uppercase tracking-wider mb-1">Email Address</p>
                      <p className="font-body-lg text-body-lg text-text-onyx font-semibold">info@pflugervilleroofing.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-container p-3 rounded-lg text-on-primary-container">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="font-label-sm text-label-sm text-outline uppercase tracking-wider mb-1">Headquarters</p>
                      <p className="font-body-lg text-body-lg text-text-onyx font-semibold">9711 Beck Cir, Austin, TX 78758</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-surface-white p-8 rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border-l-4 border-secondary">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>schedule</span>
                  <h3 className="font-headline-sm text-headline-sm">Hours of Operation</h3>
                </div>
                <p className="text-body-md text-on-surface-variant mb-4">We understand that roofing emergencies don't wait for business hours. That's why our teams are available around the clock.</p>
                <div className="flex justify-between items-center bg-secondary-fixed p-4 rounded text-on-secondary-fixed font-bold">
                  <span>Open 24/7</span>
                  <span>Emergency Ready</span>
                </div>
              </div>
              
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-4">Our Service Areas</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-surface-container-high px-4 py-2 rounded text-label-md text-on-surface-variant">Pflugerville</span>
                  <span className="bg-surface-container-high px-4 py-2 rounded text-label-md text-on-surface-variant">Austin</span>
                  <span className="bg-surface-container-high px-4 py-2 rounded text-label-md text-on-surface-variant">Round Rock</span>
                  <span className="bg-surface-container-high px-4 py-2 rounded text-label-md text-on-surface-variant">Cedar Park</span>
                  <span className="bg-surface-container-high px-4 py-2 rounded text-label-md text-on-surface-variant">Hutto</span>
                  <span className="bg-surface-container-high px-4 py-2 rounded text-label-md text-on-surface-variant">Georgetown</span>
                </div>
              </div>
            </div>

            {/* Free Inspection Form (Right) */}
            <div className="lg:col-span-7">
              <div className="bg-surface-white p-10 rounded-xl shadow-[0px_8px_30px_rgba(0,0,0,0.12)] animate-fade-in-up">
                <div className="mb-8">
                  <h2 className="font-headline-md text-headline-md text-text-onyx mb-2">Free Roof Inspection</h2>
                  <p className="text-body-md text-on-surface-variant">Fill out the form below and an expert will reach out within 60 minutes to schedule your professional assessment.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="font-label-md text-label-md text-on-surface-variant">Full Name</label>
                      <input 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-white border border-outline rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all" 
                        placeholder="John Doe" 
                        type="text" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-label-md text-label-md text-on-surface-variant">Phone Number</label>
                      <input 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-white border border-outline rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all" 
                        placeholder="(512) 000-0000" 
                        type="tel" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="font-label-md text-label-md text-on-surface-variant">Email Address</label>
                    <input 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-surface-white border border-outline rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all" 
                      placeholder="john@example.com" 
                      type="email" 
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="font-label-md text-label-md text-on-surface-variant">Project Address</label>
                    <input 
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full bg-surface-white border border-outline rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all" 
                      placeholder="123 Street Name, City, TX" 
                      type="text" 
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="font-label-md text-label-md text-on-surface-variant">Service Type</label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-surface-white border border-outline rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    >
                      <option>Emergency Leak Repair</option>
                      <option>Standard Inspection</option>
                      <option>Storm Damage Assessment</option>
                      <option>New Roof Installation</option>
                    </select>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="font-label-md text-label-md text-on-surface-variant">Additional Details</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-surface-white border border-outline rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary transition-all" 
                      placeholder="Briefly describe the issue..." 
                      rows="4"
                    ></textarea>
                  </div>
                  
                  <button 
                    disabled={submitting}
                    className="w-full bg-secondary text-surface-white py-4 rounded-lg font-bold text-lg hover:opacity-95 shadow-lg active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed" 
                    type="submit"
                  >
                    {submitting ? "Sending..." : "Get Your Free Quote Now"}
                  </button>
                  
                  {submitted && (
                    <div className="mt-4 text-center font-bold text-green-600 bg-green-50 py-3 rounded-lg border border-green-200">
                      Thank you! Your free roof inspection request has been sent successfully.
                    </div>
                  )}
                  {error && (
                    <div className="mt-4 text-center font-bold text-red-600 bg-red-50 py-3 rounded-lg border border-red-200">
                      {error}
                    </div>
                  )}

                  <p className="text-center text-label-sm text-outline-variant font-label-sm mt-4">
                    <span className="material-symbols-outlined align-middle mr-1 text-sm">verified_user</span>
                    Your information is secure and never shared with third parties.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="w-full h-[500px] bg-surface-container relative">
          <div className="absolute inset-0 bg-surface-dim">
            <iframe 
              className="grayscale contrast-125 opacity-80 w-full h-full" 
              data-location="Austin, TX" 
              src="https://maps.google.com/maps?q=9711%20Beck%20Cir,%20Austin,%20TX%2078758&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            />
          </div>
          <div className="absolute bottom-10 right-10 bg-surface-white p-6 rounded-xl shadow-xl max-w-sm hidden md:block">
            <h4 className="font-headline-sm text-headline-sm text-primary mb-2">Visit Our Office</h4>
            <p className="text-body-md text-on-surface-variant mb-4">9711 Beck Cir, Austin, TX 78758</p>
            <a className="flex items-center gap-2 text-primary font-bold hover:underline" href="https://maps.google.com/maps?q=9711%20Beck%20Cir,%20Austin,%20TX%2078758" target="_blank" rel="noreferrer">
              Get Directions
              <span className="material-symbols-outlined">directions</span>
            </a>
          </div>
        </section>

        {/* CTA Feature */}
        <section className="py-20 bg-primary text-surface-white text-center">
          <div className="px-margin-mobile md:px-margin-desktop max-w-3xl mx-auto">
            <h2 className="font-display-lg text-display-lg mb-6">Roofing Emergency?</h2>
            <p className="font-body-lg text-body-lg mb-10 opacity-90">Our emergency crews are on standby 24 hours a day, 7 days a week to protect your home from sudden storm damage or leaks.</p>
            <a className="inline-flex items-center gap-4 bg-secondary-container text-on-secondary-container px-10 py-5 rounded-lg font-bold text-xl hover:bg-secondary transition-all" href="tel:5128206505">
              <span className="material-symbols-outlined">phone_in_talk</span>
              (512) 820-6505
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
