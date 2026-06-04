export default function Showcase() {
  return (
    <section className="py-24 bg-trust-blue-dark text-surface-white relative animate-fade-in-up">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 relative order-2 lg:order-1">
            <img 
              className="rounded-xl shadow-2xl border-4 border-surface-white/10" 
              alt="High quality roofing work." 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAufbBvv_yTZKRqO95_3EiifB7_5YPDwy5OFOS3x3jd8cGg2zaWMdXZCkBCMWSZmUKSSho4g2gCy_zSZmHx8oTsfQKcwEYFNdgFcPvWioryWxz4clC-YwW2DFtloWCXseR8BDwH2WVtELpIpAEvh3hKwiM4creSWwvuXoe6v-vkSe4f16F3S1q0NVdmxKzxOyhO7TqT0WKHg7RqSrz_NPB_ux2Klh5wXllFVEQW3WZzo99dB7jN6JoHfVh9Nnd7YuZza_L7ic84MS2z"
            />
            <div className="absolute -bottom-6 -right-6 bg-secondary p-6 rounded-lg shadow-xl">
              <p className="text-label-sm uppercase tracking-widest font-bold">Fastest-Growing</p>
              <p className="text-headline-sm font-bold">TOP 50</p>
              <p className="text-label-sm">Texas Companies</p>
            </div>
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2">
            <h2 className="font-headline-md text-headline-md mb-6">Aesthetics & Durability</h2>
            <p className="text-body-lg text-primary-fixed mb-8">
              Your home is one of the most significant assets that you will ever purchase, so it is necessary to ensure that it remains in its best possible condition for as long as possible. A huge part of this is ensuring that you have a roof that is sturdy and safe. At The Pflugerville Roofing Company, we combine blueprint precision with aesthetic excellence.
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
              <a className="inline-flex items-center gap-3 bg-secondary text-surface-white px-8 py-4 rounded-lg font-bold hover:bg-on-secondary-fixed-variant transition-colors" href="tel:5128206505">
                <span className="material-symbols-outlined">call</span>
                (512) 820-6505
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
