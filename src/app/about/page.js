import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Roofing Experts" 
              className="w-full h-full object-cover brightness-[0.4]" 
              data-alt="A professional roofing team in high-visibility safety vests working on a modern residential roof under a bright blue Texas sky." 
              src="/about_hero_premium.png"
            />
          </div>
          <div className="relative z-10 w-full px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
            <div className="max-w-2xl">
              <span className="inline-block bg-secondary px-3 py-1 text-surface-white text-label-sm rounded-sm mb-6">ESTABLISHED 2012</span>
              <h1 className="font-display-lg max-md:text-display-lg-mobile md:text-display-lg text-surface-white mb-6 leading-tight">Serving Austin with Over 25 Years of Excellence</h1>
              <p className="text-body-lg font-body-lg text-surface-white/90 mb-8">Drawing on over two decades of combined experience, we provide superior roofing and restoration services built on trust, integrity, and structural precision.</p>
              <Link href="/contact" className="inline-block px-8 py-4 bg-secondary text-surface-white font-bold rounded-lg hover:brightness-110 transition-all">Get a Free Inspection</Link>
            </div>
          </div>
        </section>

        {/* The Expertise Bento */}
        <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
          <div className="mb-16">
            <h2 className="text-headline-md font-headline-md text-primary mb-4">Mastery Across Every Layer</h2>
            <p className="text-body-md font-body-md text-on-surface-variant max-w-2xl">Our dual-specialization in advanced roofing systems and water damage restoration ensures your property is protected from the foundation to the peak.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Roofing Mastery */}
            <div className="md:col-span-8 bg-surface-white p-10 rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border-l-4 border-primary flex flex-col h-full">
              <div className="flex items-start gap-6">
                <div className="bg-primary-container/10 p-4 rounded-lg hidden sm:block">
                  <span className="material-symbols-outlined text-primary text-4xl">roofing</span>
                </div>
                <div>
                  <h3 className="text-headline-sm font-headline-sm text-primary mb-4">Precision Roofing</h3>
                  <p className="text-body-md font-body-md text-on-surface-variant mb-6">From residential shingle replacement to complex commercial flat roofs, our team utilizes blueprint-accurate techniques for maximum durability and weather resistance.</p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-label-md font-label-md text-on-surface">
                      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span> GAF Master Elite Certified Installers
                    </li>
                    <li className="flex items-center gap-3 text-label-md font-label-md text-on-surface">
                      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span> Advanced Thermal Imaging Inspections
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Restoration Specialists */}
            <div className="md:col-span-4 bg-primary text-surface-white p-10 rounded-xl shadow-[0px_8px_30px_rgba(0,0,0,0.12)] flex flex-col h-full">
              <span className="material-symbols-outlined text-surface-white text-4xl mb-6">water_damage</span>
              <h3 className="text-headline-sm font-headline-sm mb-4">Water Damage Mitigation</h3>
              <p className="text-body-md font-body-md text-surface-white/80">Rapid response and expert restoration to protect your home's integrity after Austin's unpredictable storms.</p>
            </div>

            {/* Growth Stats */}
            <div className="md:col-span-5 bg-surface-container-low p-10 rounded-xl border border-outline-variant flex flex-col justify-center text-center h-full">
              <span className="text-6xl font-bold text-secondary mb-2">#1</span>
              <h4 className="text-headline-sm font-headline-sm text-primary">Austin's Growth Leader</h4>
              <p className="text-label-md font-label-md text-on-surface-variant mt-2">Named among the Top 50 Fastest-Growing Companies in Central Texas for three consecutive years.</p>
            </div>

            {/* Quality Materials */}
            <div className="md:col-span-7 relative rounded-xl overflow-hidden min-h-[300px]">
              <img 
                alt="GAF Materials" 
                className="absolute inset-0 w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGdXsg73wFOCEsXm_xW9z7kbQt7mfkWz3TWmsFutXMK4S4JJ_xJNb4MVn9Xy1ztxbPPmIuDAndtNGULIXjkQTWv42i9fgGCMWuduIxbRY5ETOHH2PNjarC2WQnrii5M_ZdNRDNQFQdgrbxmSllsp5QvRvW-XasoXhpSheTINbtNdLAMPhylZsrtUQwF3oWJRw9fsLsh4cFuV-MLwAZHgXj0fHpQPa6V9OxaAqX0Mj5Y_x5I-Ab18uqtXT3s1nCJR3SwZXAF_EkG-cE"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent p-10 flex flex-col justify-end">
                <h3 className="text-headline-sm font-headline-sm text-surface-white">Certified GAF Quality</h3>
                <p className="text-body-md font-body-md text-surface-white/80">We exclusively use the world's most trusted roofing materials to ensure your peace of mind.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="bg-inverse-surface py-24">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-headline-md font-headline-md text-surface-white mb-8">A Decade of Growth and Grit</h2>
              <div className="space-y-6">
                <p className="text-body-md font-body-md text-surface-variant">Founded in 2012 by a team of veterans in the construction industry, The Pflugerville Roofing Company was born from a simple mission: provide the Austin area with accountability that matches the strength of the roofs we build.</p>
                <p className="text-body-md font-body-md text-surface-variant">Our growth from a local family-owned outfit to a regional leader is a testament to our 'client-first' philosophy. We don't just repair leaks; we build structural legacies that protect families for generations.</p>
                
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-outline-variant/30">
                  <div>
                    <div className="text-headline-sm font-headline-sm text-secondary">2,500+</div>
                    <div className="text-label-sm font-label-sm text-surface-variant uppercase tracking-wider">Projects Completed</div>
                  </div>
                  <div>
                    <div className="text-headline-sm font-headline-sm text-secondary">25+ Yrs</div>
                    <div className="text-label-sm font-label-sm text-surface-variant uppercase tracking-wider">Combined Experience</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-xl transition-all group-hover:inset-0 hidden md:block"></div>
              <img 
                alt="The Team" 
                className="relative rounded-xl shadow-2xl w-full" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4vS7nPZ1JnBm14kkNksxTHq6JDEln2Ll3mNWCbKvYrwMEX-X24fZBeL3qYnYOcdjr0yeydqW700UuyUKfAU25fmwQMEWCawj5Ff9DVPDxrEOtP7VKyJaM2PyQ-gFA5l15p3WWVD2qPGe2wfCro8tLYT3D2KDTfsHyUTozLdnuVUUhXE-aRMgasEcwf2vCk7EyqGojU1GBrpZOau518WaI3PZFjCdxw0fyDXKYnHgDiDgETY4Y3qXaVbYF7kiXw4Ht1XUcr9Bfdr0e"
              />
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-32 bg-background">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto text-center animate-fade-in-up">
            <h2 className="text-display-lg font-display-lg text-primary mb-6">Ready for a Lifetime Roof?</h2>
            <p className="text-body-lg font-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">Contact the experts who have been setting the standard in Pflugerville and Austin for over a decade.</p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <Link href="/contact" className="px-10 py-5 bg-secondary text-surface-white font-bold rounded-lg shadow-lg hover:scale-105 transition-transform inline-block">
                Get Your Free Quote
              </Link>
              <a href="tel:5128206505" className="px-10 py-5 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/5 transition-colors inline-block">
                Emergency Repair
              </a>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
}
