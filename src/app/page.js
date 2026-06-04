import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActionButton from "@/components/layout/FloatingActionButton";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-background text-on-surface font-body-md antialiased min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden min-h-[calc(100vh-80px)] flex items-center">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover brightness-[0.4]" 
              data-alt="A wide-angle, cinematic view of a newly installed asphalt shingle roof on a contemporary Texas home during the golden hour." 
              src="/hero_bg_premium.png"
            />
          </div>
          <div className="relative z-10 max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop w-full text-surface-white">
            <div className="max-w-2xl animate-fade-in-up">
              <span className="inline-block px-3 py-1 mb-6 bg-secondary text-surface-white font-label-sm uppercase tracking-widest rounded-sm">Pflugerville's Premier Roofers</span>
              <h1 className="font-display-lg max-md:text-display-lg-mobile md:text-display-lg mb-6 leading-[1.1]">Built to Last. Crafted for Protection.</h1>
              <p className="text-body-lg mb-10 text-surface-variant">The leading authority in Central Texas roofing, offering uncompromising structural integrity and professional accountability for homeowners and commercial managers.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="bg-secondary text-surface-white px-8 py-4 rounded-lg font-label-md text-center hover:bg-on-secondary-fixed-variant transition-colors shadow-lg">Free Roof Inspection</Link>
                <a href="tel:5128206505" className="border-2 border-surface-white text-surface-white px-8 py-4 rounded-lg font-label-md text-center hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">call</span>
                  (512) 820-6505
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Yelp Recommendation Section */}
        <section className="py-12 bg-surface-container-lowest border-b border-outline-variant/20">
          <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center">
            <div className="flex flex-col items-center gap-4 mb-6">
              <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md border border-surface-variant">
                <span className="material-symbols-outlined text-[#FF1A1A]">verified</span>
                <span className="font-bold text-primary tracking-tight text-label-md md:text-body-md uppercase">The Pflugerville Roofing Company is recommended on Yelp!</span>
              </div>
              <div className="flex items-center gap-1 text-secondary">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="ml-2 font-bold text-on-surface">Over 1406 Reviews</span>
              </div>
            </div>
            <p className="text-body-lg text-on-surface-variant max-w-4xl mx-auto">
              As the premier Central Texas contractor, we have earned our reputation through unwavering quality and community trust. Whether it's a minor repair or a full installation, our Yelp-recommended service ensures your home is in the best hands.
            </p>
          </div>
        </section>

        {/* Credentials Bar */}
        <div className="bg-surface-container-high py-8 border-y border-outline-variant/30">
          <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-wrap justify-between items-center gap-8 opacity-70">
              <div className="flex items-center gap-2"><span className="font-headline-sm font-bold text-primary">#1</span> <span className="text-label-md">Fastest Growing Roofing Company</span></div>
              <div className="flex items-center gap-2"><span className="material-symbols-outlined text-primary">verified_user</span> <span className="text-label-md uppercase tracking-wider">Licensed & Insured</span></div>
              <div className="flex items-center gap-2"><span className="material-symbols-outlined text-primary">verified</span> <span className="text-label-md uppercase tracking-wider">A+ Rated Service</span></div>
              <div className="flex items-center gap-2"><span className="material-symbols-outlined text-primary">group</span> <span className="text-label-md uppercase tracking-wider">Local Experts</span></div>
            </div>
          </div>
        </div>

        {/* Our Roofing Services */}
        <section className="py-24 bg-surface-container-lowest">
          <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in-up">
              <h2 className="font-headline-md text-headline-md text-primary mb-4">Our Roofing Services</h2>
              <div className="w-20 h-1 bg-secondary mx-auto mb-6"></div>
              <p className="text-body-md text-on-surface-variant">We provide specialized solutions designed to withstand the unique weather patterns of Central Texas, ensuring long-term durability for every structure we touch.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {/* Inspection */}
              <Link href="/services" className="bg-surface-white rounded-lg overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-surface-variant hover:shadow-[0px_8px_30px_rgba(0,0,0,0.12)] transition-all group flex flex-col h-full">
                <div className="h-48 overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A professional roofing inspector examing a roof." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxOdFYx99w1KmsXVGFWy_DPMZDgODT9TN4i3-NAJGPezn3g2ohiRIJWtMVHaBUoL7CI58SwkjpljPEVQq37gqjm7J9KL7M2lY5X-xJTTwcyJnkTjCvdPb3cBlOyfDT5VjfXy0h5yskPvK1ehPnKwITIZy2Tm7ICZJNZbDqMhBh_XKxJY5EQbfc1VsgJUC9smh9fCc8SvdbAyrlbXYKY4sLn6sO7CReOVeP9ZTKch8aRJx0DV9_P6FY2912zKeO9XN9icoxlDyPzZBb"/>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-secondary mb-3"><span className="material-symbols-outlined">fact_check</span></div>
                  <h3 className="font-headline-sm text-headline-sm mb-3">Roof Inspection</h3>
                  <p className="text-label-md text-on-surface-variant mb-4 flex-grow">A thorough and precise assessment of your roof's current state. Our experts use advanced diagnostics to find every weakness before it becomes a costly repair.</p>
                </div>
              </Link>
              
              {/* Installation */}
              <Link href="/services" className="bg-surface-white rounded-lg overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-surface-variant hover:shadow-[0px_8px_30px_rgba(0,0,0,0.12)] transition-all group flex flex-col h-full">
                <div className="h-48 overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Roof installation in progress." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxbKKP8pZmYXcfHlvtP1PXbbMHC7Rnpt_W6-pwO8f2bCH6GtLwOZx-cDeEXBO2Ndwd2UXeT9YZYTDLmevw0Sq_hvuzLRPGcebNYSDHFkxmJpbhTIUUSLcRoHmLNFsNH3ZPF0Zv5uzBg9PZnj6mYfZUsh0KrnoSxJ3wxCZ7nCmSoxUFGPFSsXNopNeW-q43OGUJRGKyD3n6SQUGXJdEJ4TyyZzhqP5R6SMYb1BsL_mp4ZkqnF5HmnZtyAyo8axQaG0lzKqwRjiWEgrF"/>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-secondary mb-3"><span className="material-symbols-outlined">construction</span></div>
                  <h3 className="font-headline-sm text-headline-sm mb-3">Roof Installation</h3>
                  <p className="text-label-md text-on-surface-variant mb-4 flex-grow">The art of installing a roof with perfection. We utilize top-tier materials and rigorous engineering standards to ensure your new roof lasts for decades.</p>
                </div>
              </Link>
              
              {/* Repair */}
              <Link href="/services" className="bg-surface-white rounded-lg overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-surface-variant hover:shadow-[0px_8px_30px_rgba(0,0,0,0.12)] transition-all group flex flex-col h-full">
                <div className="h-48 overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Roofing repair specialist." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcu8E_70v25W_SM1-ryB8oTELBFcqa-WQpTM08dAdT-I8m4DB3c-SZSTOJs2j61hEqh5wQpvWdFHu35ANTRkLlAqyoGfKEOR4WLwoEC5X3PCHP7W_zEWzGA7QiQb811RrVXope9NPg3XBHwTwvzC8kxrIeTpippT9jJGvSUfcscAiMK_Xz3dhNyqThnViw8E8rgGFlSRN4vv3wTrbbhbB9qlisvgLKwXZezIoj_mbqiZ63eQ092vqmIkMTnxyiMPju39nIEOY0CQk1"/>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-secondary mb-3"><span className="material-symbols-outlined">build</span></div>
                  <h3 className="font-headline-sm text-headline-sm mb-3">Roof Repair</h3>
                  <p className="text-label-md text-on-surface-variant mb-4 flex-grow">Comprehensive restoration for storm damage or aging structures. We don't just patch; we reinforce your roof to restore its original structural integrity.</p>
                </div>
              </Link>
              
              {/* Water Damage */}
              <Link href="/services" className="bg-surface-white rounded-lg overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-surface-variant hover:shadow-[0px_8px_30px_rgba(0,0,0,0.12)] transition-all group flex flex-col h-full">
                <div className="h-48 overflow-hidden shrink-0">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Water damage restoration scene." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7hUde03xZUfYxSZ5olw9wwrin9Ot2GSHnWqzCku2zQVMZPn8Vl7vVRN_hySnsFCvpK9aQBxUkccgF3UNXZ73ek72agBjjLFpHRT-KqJH7Fk4fD68NxobzQcTX0s52l1dvwUnd9mO6QHQdMLVntggppBWmUIc6Af8aWOnOryVKs2Mj20FwX18d88Mo5BIO_SuSZ1AQAQUQSRUNPH-nFZIXTJHzzoBybu0zr1GdjdCEtvNrkpcWQzN06GwbFdwDzzQq-Hfwn8Q-feyI"/>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-secondary mb-3"><span className="material-symbols-outlined">water_damage</span></div>
                  <h3 className="font-headline-sm text-headline-sm mb-3">Water Damage</h3>
                  <p className="text-label-md text-on-surface-variant mb-4 flex-grow">Emergency moisture mitigation and restoration to protect your interior from catastrophic failures.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-24 bg-surface">
          <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2 animate-fade-in-up">
                <h2 className="font-headline-md text-headline-md text-primary mb-6">Our Knowledgeable Team</h2>
                <p className="text-body-lg text-on-surface-variant mb-6">
                  Our team of experienced roofers and technicians are knowledgeable in every facet of water damage and roof repairs. We pride ourselves on having the skills and expertise required to complete every job to the highest of standards.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-surface-white rounded-lg border border-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-3xl mb-4">engineering</span>
                    <h4 className="font-bold mb-2">Technical Mastery</h4>
                    <p className="text-label-md text-on-surface-variant">Ongoing training in the latest roofing technologies and Texas building codes.</p>
                  </div>
                  <div className="p-6 bg-surface-white rounded-lg border border-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-3xl mb-4">health_and_safety</span>
                    <h4 className="font-bold mb-2">Safety First</h4>
                    <p className="text-label-md text-on-surface-variant">Rigorous safety protocols for every job site, protecting both our crew and your home.</p>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2">
                <div className="rounded-xl overflow-hidden shadow-2xl">
                  <img className="w-full h-auto object-cover" data-alt="A team of roofing professionals." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxbKKP8pZmYXcfHlvtP1PXbbMHC7Rnpt_W6-pwO8f2bCH6GtLwOZx-cDeEXBO2Ndwd2UXeT9YZYTDLmevw0Sq_hvuzLRPGcebNYSDHFkxmJpbhTIUUSLcRoHmLNFsNH3ZPF0Zv5uzBg9PZnj6mYfZUsh0KrnoSxJ3wxCZ7nCmSoxUFGPFSsXNopNeW-q43OGUJRGKyD3n6SQUGXJdEJ4TyyZzhqP5R6SMYb1BsL_mp4ZkqnF5HmnZtyAyo8axQaG0lzKqwRjiWEgrF"/>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Process Section */}
        <section className="py-24 bg-surface-container-lowest">
          <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-16 animate-fade-in-up">
              <h2 className="font-headline-md text-headline-md text-primary">Precision Recovery Process</h2>
              <div className="w-20 h-1 bg-secondary mx-auto mt-4"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-surface-container-low p-10 rounded-xl">
                <div className="w-16 h-16 bg-primary text-surface-white rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">dry</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4">Process For Roof Repair</h3>
                <p className="text-body-md text-on-surface-variant mb-6">
                  Our drying and equipment phase is essential to ensure that your home is safe and structural integrity is maintained. We use professional-grade moisture detection and evaporation tools to ensure every layer is perfectly dry before restoration begins.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-secondary">check</span> <span>Industrial Dehumidification</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-secondary">check</span> <span>High-Speed Air Movers</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-secondary">check</span> <span>Sub-Floor Drying Specialists</span></li>
                </ul>
              </div>
              <div className="bg-surface-container-low p-10 rounded-xl">
                <div className="w-16 h-16 bg-primary text-surface-white rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl">cleaning_services</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4">Cleaning After Repair</h3>
                <p className="text-body-md text-on-surface-variant mb-6">
                  Safety doesn't end with the repair. Our remediation phase includes professional cleaning and mold remediation to remove any spores that may have developed. We employ HEPA air scrubbing to ensure the air you breathe is clean and safe.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-secondary">check</span> <span>Advanced HEPA Air Scrubbing</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-secondary">check</span> <span>Certified Mold Remediation</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-secondary">check</span> <span>EPA-Approved Sanitization</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Our Work Section */}
        <section className="py-24 bg-trust-blue-dark text-surface-white relative">
          <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2 relative order-2 lg:order-1">
                <img className="rounded-xl shadow-2xl border-4 border-surface-white/10" data-alt="High quality roofing work." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAufbBvv_yTZKRqO95_3EiifB7_5YPDwy5OFOS3x3jd8cGg2zaWMdXZCkBCMWSZmUKSSho4g2gCy_zSZmHx8oTsfQKcwEYFNdgFcPvWioryWxz4clC-YwW2DFtloWCXseR8BDwH2WVtELpIpAEvh3hKwiM4creSWwvuXoe6v-vkSe4f16F3S1q0NVdmxKzxOyhO7TqT0WKHg7RqSrz_NPB_ux2Klh5wXllFVEQW3WZzo99dB7jN6JoHfVh9Nnd7YuZza_L7ic84MS2z"/>
                <div className="absolute -bottom-6 -right-6 bg-secondary p-6 rounded-lg shadow-xl">
                  <p className="text-label-sm uppercase tracking-widest font-bold">Fastest-Growing</p>
                  <p className="text-headline-sm font-bold">TOP 50</p>
                  <p className="text-label-sm">Texas Companies</p>
                </div>
              </div>
              <div className="lg:w-1/2 order-1 lg:order-2 animate-fade-in-up">
                <h2 className="font-headline-md text-headline-md mb-6">Aesthetics & Durability</h2>
                <p className="text-body-lg text-primary-fixed mb-8">
                  Your home is one of the most significant assets that you will ever purchase, so it is necessary to ensure that it remains in its best condition for as long as possible. A huge part of this is ensuring that you have a roof that is sturdy and safe. At The Pflugerville Roofing Company, we combine blueprint precision with aesthetic excellence.
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex-1 p-6 border border-white/20 rounded-lg bg-white/5">
                    <p className="text-secondary-fixed text-headline-sm font-bold mb-1">Blueprint Precision</p>
                    <p className="text-label-md">Professional attention to every structural detail.</p>
                  </div>
                  <div className="flex-1 p-6 border border-white/20 rounded-lg bg-white/5">
                    <p className="text-secondary-fixed text-headline-sm font-bold mb-1">Visual Excellence</p>
                    <p className="text-label-md">Enhancing your home's curb appeal and value.</p>
                  </div>
                </div>
                <div className="mt-12 p-8 bg-surface-white rounded-xl text-on-surface">
                  <h4 className="font-bold mb-2">Speak to a Professional Now</h4>
                  <p className="text-on-surface-variant mb-6">Get your expert assessment from the highest-rated roofing professionals in Pflugerville.</p>
                  <a href="tel:5128206505" className="inline-flex items-center gap-3 bg-secondary text-surface-white px-8 py-4 rounded-lg font-bold hover:bg-on-secondary-fixed-variant transition-colors">
                    <span className="material-symbols-outlined">call</span>
                    (512) 820-6505
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Capture Section */}
        <section className="py-24 bg-surface" id="quote">
          <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-col lg:flex-row gap-16">
              <div className="lg:w-1/2 animate-fade-in-up">
                <h2 className="font-display-lg max-md:text-display-lg-mobile md:text-display-lg mb-8 leading-tight text-primary">Secure Your Foundation Today</h2>
                <p className="text-body-lg text-on-surface-variant mb-12">Don't wait for a minor leak to become a structural failure. Join our thousands of satisfied customers in Pflugerville.</p>
                <ul className="space-y-6">
                  <li className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-secondary text-2xl">check_circle</span>
                    <span className="text-body-lg">Instant response for emergency repairs</span>
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-secondary text-2xl">check_circle</span>
                    <span className="text-body-lg">Documentation provided for insurance claims</span>
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-secondary text-2xl">check_circle</span>
                    <span className="text-body-lg">Direct access to master roofing specialists</span>
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2">
                <div className="bg-surface-white p-8 md:p-12 rounded-xl shadow-2xl border border-surface-variant">
                  <h3 className="font-headline-md text-headline-md text-primary mb-8">Get a Detailed Quote</h3>
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-1">
                      <label className="block text-label-md text-on-surface-variant mb-2 font-semibold">Full Name</label>
                      <input className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="John Doe" type="text"/>
                    </div>
                    <div className="col-span-1">
                      <label className="block text-label-md text-on-surface-variant mb-2 font-semibold">Phone Number</label>
                      <input className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="(512) 000-0000" type="tel"/>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-label-md text-on-surface-variant mb-2 font-semibold">Address</label>
                      <input className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="Street, City, ZIP" type="text"/>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-label-md text-on-surface-variant mb-2 font-semibold">Service Needed</label>
                      <select className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all">
                        <option>Full Roof Inspection</option>
                        <option>New Roof Installation</option>
                        <option>Storm Damage Repair</option>
                        <option>Emergency Tarping</option>
                      </select>
                    </div>
                    <div className="col-span-2 pt-4">
                      <button className="w-full bg-secondary text-surface-white font-headline-sm py-4 rounded-lg hover:bg-on-secondary-fixed-variant transition-all shadow-md active:scale-[0.98]" type="submit">
                        Request Inspection Now
                      </button>
                      <p className="text-center text-label-sm text-on-surface-variant mt-4">We respect your privacy. No spam, only solutions.</p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-24 bg-surface-white">
          <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary mb-4">Our Austin HQ</h2>
                <p className="text-body-md text-on-surface-variant">Centrally located to serve the entire Austin metroplex with rapid response times.</p>
              </div>
              <div className="flex gap-4">
                <div className="bg-surface-container p-4 rounded-lg">
                  <p className="text-label-sm text-on-surface-variant uppercase">Emergency Dispatch</p>
                  <p className="text-headline-sm text-primary font-bold">24/7 Available</p>
                </div>
              </div>
            </div>
            <div className="h-[450px] w-full rounded-xl overflow-hidden shadow-inner border border-surface-variant relative grayscale hover:grayscale-0 transition-all duration-700">
              <img className="w-full h-full object-cover" data-location="Austin, Texas" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpsrPmyP7nRuhdrwaWe22LvG0y3QsLB1i09HLga9Bxo-6n3YF_Ua9h3CNSD1yAV29objkIhEVsGuNHYDikptCR6968dGvQTBrKHGMBL9nEHzMLfQJePrax_4GZlqlzmvMhOylCezQzVMdBmMQ_SbhD3dYfsOVNhYYJ3LJ-oUlTfbaTr4ER6LoQX3kfxaKaDQXxNFXuCHLV9kF0vOqXa7sO8CmrJA8258BKhDSXW27tpQuET-rR5L2nGzZ6Vd4LJx21LipyNIuFe9a0"/>
              <div className="absolute inset-0 bg-primary/10 pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-12 h-12 bg-secondary rounded-full animate-ping absolute inset-0 opacity-40"></div>
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center relative z-10 shadow-lg">
                    <span className="material-symbols-outlined text-surface-white">location_on</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <FloatingActionButton />
    </div>
  );
}
