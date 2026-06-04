export default function Credentials() {
  return (
    <div className="bg-surface-container-high py-8 border-y border-outline-variant/30 animate-fade-in-up">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-wrap justify-between items-center gap-8 opacity-70">
          <div className="flex items-center gap-2">
            <span className="font-headline-sm font-bold text-primary">#1</span> 
            <span className="text-label-md">Fastest Growing Roofing Company</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">verified_user</span> 
            <span className="text-label-md uppercase tracking-wider">Licensed & Insured</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">verified</span> 
            <span className="text-label-md uppercase tracking-wider">A+ Rated Service</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">group</span> 
            <span className="text-label-md uppercase tracking-wider">Local Experts</span>
          </div>
        </div>
      </div>
    </div>
  );
}
