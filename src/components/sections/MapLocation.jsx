export default function MapLocation() {
  return (
    <section className="py-24 bg-surface-white animate-fade-in-up">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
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
          <img 
            className="w-full h-full object-cover" 
            alt="Map location in Austin, Texas" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpsrPmyP7nRuhdrwaWe22LvG0y3QsLB1i09HLga9Bxo-6n3YF_Ua9h3CNSD1yAV29objkIhEVsGuNHYDikptCR6968dGvQTBrKHGMBL9nEHzMLfQJePrax_4GZlqlzmvMhOylCezQzVMdBmMQ_SbhD3dYfsOVNhYYJ3LJ-oUlTfbaTr4ER6LoQX3kfxaKaDQXxNFXuCHLV9kF0vOqXa7sO8CmrJA8258BKhDSXW27tpQuET-rR5L2nGzZ6Vd4LJx21LipyNIuFe9a0"
          />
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
  );
}
