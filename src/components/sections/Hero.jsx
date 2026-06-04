export default function Hero() {
  return (
    <section className="relative pt-20 overflow-hidden min-h-[921px] flex items-center animate-fade-in-up">
      <div className="absolute inset-0 z-0 bg-trust-blue-dark">
        <img 
          className="w-full h-full object-cover brightness-[0.3] mix-blend-overlay" 
          alt="A wide-angle, cinematic view of a newly installed asphalt shingle roof on a contemporary Texas home during the golden hour." 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlCccoEhycTfyyHCPdX6vY-XObmZORwu5vAANsFVIYjmJdT__sgI5MBx7BXJrquw-ObHfwaCTZ34gu4ja2arsICZaLAIdPzezRgzlgTCzrSEFWRs4K4gTpJU5WVG5qOgYQt_Q9u6LWpQIre_tqshct0h8JWzbIpom-4lCmge12TiFHR7UJn432HAiTalZuooCi9f-U9Pwgh5rd_SCv1Rvatvzjxg1H_P8yfgh6Viq4AuBktwTRxa4LztFilOQNxEuWTUYP0iLTUU0a"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-trust-blue-dark/90 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop w-full text-surface-white">
        <div className="max-w-2xl bg-surface-white/10 backdrop-blur-lg p-10 rounded-2xl border border-surface-white/20 shadow-2xl">
          <span className="inline-block px-3 py-1 mb-6 bg-secondary text-surface-white font-label-sm uppercase tracking-widest rounded-sm shadow-md">
            Pflugerville's Premier Roofers
          </span>
          <h1 className="font-display-lg text-display-lg mb-6 leading-[1.1]">
            Built to Last. Crafted for Protection.
          </h1>
          <p className="text-body-lg mb-10 text-surface-variant font-light">
            The leading authority in Central Texas roofing, offering uncompromising structural integrity and professional accountability for homeowners and commercial managers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a className="bg-secondary text-surface-white px-8 py-4 rounded-lg font-label-md text-center hover:bg-on-secondary-fixed-variant transition-colors shadow-lg flex items-center justify-center" href="/contact">
              Free Roof Inspection
            </a>
            <a className="bg-surface-white/20 hover:bg-surface-white/30 backdrop-blur-md border border-surface-white/30 text-surface-white px-8 py-4 rounded-lg font-label-md text-center transition-colors flex items-center justify-center gap-3 shadow-lg" href="#video-tour">
              <span className="material-symbols-outlined fill-1">play_circle</span>
              Watch Our Process
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative Blob */}
      <div className="absolute bottom-0 right-0 w-2/3 h-1/2 bg-gradient-to-tl from-primary to-transparent opacity-40 blur-3xl rounded-tl-full pointer-events-none"></div>
    </section>
  );
}
