export default function Process() {
  return (
    <section className="py-24 bg-surface-container-lowest animate-fade-in-up">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16">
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
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">check</span> 
                <span>Industrial Dehumidification</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">check</span> 
                <span>High-Speed Air Movers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">check</span> 
                <span>Sub-Floor Drying Specialists</span>
              </li>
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
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">check</span> 
                <span>Advanced HEPA Air Scrubbing</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">check</span> 
                <span>Certified Mold Remediation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">check</span> 
                <span>EPA-Approved Sanitization</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
