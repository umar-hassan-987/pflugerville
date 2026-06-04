import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[50vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover brightness-50" 
              data-alt="A professional close-up of a perfectly installed asphalt shingle roof." 
              src="/services_hero_premium.png"
            />
          </div>
          <div className="relative z-10 w-full px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto text-surface-white">
            <h1 className="font-display-lg max-md:text-display-lg-mobile md:text-display-lg mb-4">Professional Roofing & Restoration Services</h1>
            <p className="font-body-lg text-body-lg max-w-2xl text-surface-bright">Expert craftsmanship and uncompromising durability for residential and commercial properties in Central Texas.</p>
          </div>
        </section>

        {/* Services Overview (Bento Grid Style) */}
        <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
          <div className="mb-12 animate-fade-in-up">
            <span className="text-label-sm font-label-sm uppercase text-secondary tracking-widest bg-secondary-fixed/30 px-3 py-1 rounded">Our Expertise</span>
            <h2 className="font-headline-md text-headline-md mt-4 text-text-onyx">Comprehensive Solutions for Every Roof</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Roof Inspection */}
            <div className="md:col-span-8 bg-surface-white p-8 rounded border border-surface-variant shadow-sm hover:shadow-md transition-all group">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="w-16 h-16 bg-primary-container rounded flex items-center justify-center shrink-0 hidden sm:flex">
                  <span className="material-symbols-outlined text-surface-white text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>search_check</span>
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-primary mb-4">Roof Inspection</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">Our thorough professional assessment covers every inch of your roofing system. We identify hidden leaks, structural vulnerabilities, and ventilation issues before they become costly disasters. Detailed reports provided for insurance claims and long-term maintenance planning.</p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center font-label-md text-label-md text-on-surface">
                      <span className="material-symbols-outlined text-primary mr-2">check_circle</span> Drone and Manual Inspection
                    </li>
                    <li className="flex items-center font-label-md text-label-md text-on-surface">
                      <span className="material-symbols-outlined text-primary mr-2">check_circle</span> Structural Integrity Checks
                    </li>
                    <li className="flex items-center font-label-md text-label-md text-on-surface">
                      <span className="material-symbols-outlined text-primary mr-2">check_circle</span> Detailed Documentation for Claims
                    </li>
                  </ul>
                  <Link href="/contact" className="border-2 border-primary text-primary px-6 py-2 rounded font-label-md text-label-md hover:bg-primary hover:text-surface-white transition-all inline-block">Schedule Assessment</Link>
                </div>
              </div>
            </div>

            {/* Water Damage Restoration (High Urgency) */}
            <div className="md:col-span-4 bg-inverse-surface text-surface-white p-8 rounded shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-secondary-container text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>emergency_home</span>
                  <span className="text-label-sm font-label-sm text-secondary-container uppercase tracking-tighter">24/7 Emergency</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4 text-secondary-fixed">Water Damage Restoration</h3>
                <p className="font-body-md text-body-md text-surface-variant opacity-90 mb-6">Immediate response for leaks and flooding. We handle professional drying, deep cleaning, and full structural restoration to prevent mold growth and further degradation.</p>
              </div>
              <a href="tel:5128206505" className="bg-secondary text-surface-white w-full py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">call</span> Call Dispatch Now
              </a>
            </div>

            {/* Roof Installation */}
            <div className="md:col-span-6 bg-surface-white p-8 rounded border border-surface-variant shadow-sm hover:shadow-md transition-all flex flex-col h-full">
              <img 
                className="w-full h-48 object-cover rounded mb-6 shrink-0" 
                data-alt="A clean, high-angle architectural shot of a modern residential home." 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpfMOSEjodyjEvHS0zOBM8Xbfp7MlPvuVL_5CtAqkoBk-0Jo_bfxZVBMFcJMUlRjl8wigvre-2Mcqn-wCeY10X3N3LHvUG2UqXmy0gn312lHUB6q-PY2hHqEbleE5qtorZWz1TVuEGndw6obaMVBo6uthDh6zxJVBUEZ9ap0ZsupbBBIkapVjhuY28avpvh22Qs1M_R_wwkKNnZyrAKrd8u9Z_rfmdHK_8g-FjDwxxBgGc31hB8g0jn0YtEZirNBdQBDGfRt66klnS"
              />
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4">Roof Installation</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Specializing in Asphalt Shingles, Italian Tile, and Architectural Metal. Our certified crews ensure precision fitment and industry-leading warranties on every new install.</p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-surface-container text-center py-3 rounded">
                  <p className="font-label-sm text-label-sm text-primary">ASPHALT</p>
                </div>
                <div className="bg-surface-container text-center py-3 rounded">
                  <p className="font-label-sm text-label-sm text-primary">TILE</p>
                </div>
                <div className="bg-surface-container text-center py-3 rounded">
                  <p className="font-label-sm text-label-sm text-primary">METAL</p>
                </div>
              </div>
              <Link href="/contact" className="w-full bg-primary text-surface-white py-3 rounded font-label-md text-label-md hover:opacity-90 transition-all inline-block text-center mt-auto">Get a Free Quote</Link>
            </div>

            {/* Roof Repair */}
            <div className="md:col-span-6 bg-surface-white p-8 rounded border border-surface-variant shadow-sm hover:shadow-md transition-all flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <span className="material-symbols-outlined text-primary text-4xl">construction</span>
                <h3 className="font-headline-sm text-headline-sm text-primary">Roof Repair</h3>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">From minor leaks to major storm damage, we restore your roof's integrity. We specialize in shingle replacement, flashing repair, and sealing structural penetrations to stop water intrusion instantly.</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded">
                  <span className="material-symbols-outlined text-secondary">bolt</span>
                  <div>
                    <p className="font-label-md text-label-md font-bold">Storm Damage Recovery</p>
                    <p className="font-body-md text-sm text-on-surface-variant">Rapid response following high winds or hail events.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded">
                  <span className="material-symbols-outlined text-secondary">water_drop</span>
                  <div>
                    <p className="font-label-md text-label-md font-bold">Leak Detection & Stop</p>
                    <p className="font-body-md text-sm text-on-surface-variant">Precision tracking and permanent sealing solutions.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/contact" className="w-full border-2 border-primary text-primary py-3 rounded font-label-md text-label-md hover:bg-surface-container-low transition-all inline-block text-center mt-auto">Request Repair Service</Link>
            </div>
          </div>
        </section>

        {/* Trust Indicators Section */}
        <section className="bg-surface-container-high py-16">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-center md:text-left">
              <h2 className="font-headline-md text-headline-md text-primary">The Pflugerville Promise</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">Serving our community with integrity and expert craftsmanship since 2004.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-12">
              <div className="text-center">
                <span className="font-headline-sm text-headline-sm text-primary block">20+ Years</span>
                <span className="font-label-sm text-label-sm text-outline uppercase">Experience</span>
              </div>
              <div className="text-center">
                <span className="font-headline-sm text-headline-sm text-primary block">5,000+</span>
                <span className="font-label-sm text-label-sm text-outline uppercase">Roofs Installed</span>
              </div>
              <div className="text-center">
                <span className="font-headline-sm text-headline-sm text-primary block">24/7</span>
                <span className="font-label-sm text-label-sm text-outline uppercase">Availability</span>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 bg-surface-white px-margin-mobile md:px-margin-desktop text-center">
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="font-display-lg text-display-lg text-text-onyx mb-6">Ready for a Secure Roof?</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10">Whether it's a routine inspection or an emergency leak, our team of experts is ready to protect your home or business.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact" className="bg-primary text-surface-white px-10 py-4 rounded font-label-md text-label-md shadow-md hover:shadow-xl hover:-translate-y-1 transition-all inline-block">Book Online Inspection</Link>
              <a href="tel:5128206505" className="bg-secondary text-surface-white px-10 py-4 rounded font-label-md text-label-md shadow-md hover:shadow-xl hover:-translate-y-1 transition-all inline-block">Get Emergency Help</a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
