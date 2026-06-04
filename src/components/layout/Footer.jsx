import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-surface-white py-20 px-margin-mobile md:px-margin-desktop">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter w-full max-w-container-max-width mx-auto">
        <div className="col-span-1 md:col-span-1">
          <div className="text-headline-sm font-headline-sm font-bold text-surface-white mb-6">
            The Pflugerville Roofing Company
          </div>
          <p className="text-body-md text-surface-variant mb-6 opacity-80">Built on trust, durability, and expert roofing solutions for the Texas community.</p>
        </div>
        <div>
          <h4 className="font-label-sm text-label-sm uppercase tracking-widest text-outline-variant mb-6">Services</h4>
          <ul className="space-y-3">
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="/services">Inspection</Link></li>
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="/services">Repair</Link></li>
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="/services">Installation</Link></li>
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="/services">Water Damage</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-sm text-label-sm uppercase tracking-widest text-outline-variant mb-6">Locations</h4>
          <ul className="space-y-3">
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="/about">Austin</Link></li>
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="/about">Pflugerville</Link></li>
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="/about">Round Rock</Link></li>
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="/about">Cedar Park</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-sm text-label-sm uppercase tracking-widest text-outline-variant mb-6">Company</h4>
          <ul className="space-y-3">
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="#">Privacy Policy</Link></li>
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all" href="#">Terms of Service</Link></li>
            <li><Link className="text-body-md text-surface-variant hover:text-surface-white transition-all font-bold text-secondary-fixed" href="/contact">Emergency Services</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-container-max-width mx-auto mt-20 pt-10 border-t border-on-surface-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-label-sm text-surface-variant">© {new Date().getFullYear()} The Pflugerville Roofing Company. All Rights Reserved.</p>
        <div className="flex gap-6 font-label-sm text-label-sm text-surface-variant">
          <span>Certified Roofing Contractor</span>
          <span>Fully Insured & Bonded</span>
        </div>
      </div>
    </footer>
  );
}
