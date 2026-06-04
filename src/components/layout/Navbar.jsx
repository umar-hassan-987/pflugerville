"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 bg-surface-white transition-all duration-300 ${isScrolled ? 'shadow-md h-16 py-2' : 'h-20 shadow-sm'}`}>
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto h-full">
          <Link href="/" className="text-[18px] leading-tight md:text-headline-sm font-headline-sm font-bold text-primary max-w-[200px] md:max-w-none">
            The Pflugerville Roofing Company
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-label-md font-label-md transition-colors duration-200 py-1 ${
                    isActive
                      ? "text-primary border-b-2 border-primary font-bold"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link href="/contact" className="bg-primary text-surface-white px-6 py-3 rounded text-label-md font-label-md hover:opacity-90 transition-all active:scale-95 inline-block">
              Call Now
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-on-surface"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className={`fixed inset-0 z-40 bg-surface-white pt-24 px-6 md:hidden transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-headline-sm font-headline-sm ${isActive ? "text-primary font-bold" : "text-on-surface"}`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-primary text-center text-surface-white w-full py-4 rounded-lg font-bold text-lg mt-4">
            Call Now
          </Link>
        </div>
      </div>
    </>
  );
}
