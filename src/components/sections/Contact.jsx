export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-surface animate-fade-in-up">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg mb-8 leading-tight text-primary">Secure Your Foundation Today</h2>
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
  );
}
