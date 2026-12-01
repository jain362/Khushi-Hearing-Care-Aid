"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Stethoscope, Phone, MapPin, ChevronRight, ChevronDown } from "lucide-react";

interface NavItem {
  name: string;
  href: string;
  children?: {
    name: string;
    href: string;
    description?: string;
  }[];
}

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    {
      name: "Hearing Aids",
      href: "/hearing-aids",
      children: [
        { name: "Hearing Aids Types", href: "/hearing-aids?tab=Types", description: "BTE, RIC, CIC, and more" },
        { name: "Hearing Aids Models", href: "/hearing-aids?tab=Models", description: "Specific models like Styletto, Pure, and Silk" },
      ]
    },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const handleMouseEnter = (name: string) => {
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl">
      {/* Top info bar */}
      <div className="bg-gradient-to-r from-[var(--khushi-teal)] to-[var(--khushi-indigo)] py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-white text-[0.75rem]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Indore, Madhya Pradesh</span>
              <span className="sm:hidden">Indore, MP</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              <a href="tel:9300017002" className="hover:underline">
                9300017002
              </a>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[0.7rem] uppercase tracking-wider">
            <span className="hidden sm:inline">15+ Years • Journalist-Led Trust</span>
            <span className="sm:hidden">15+ Years Trust</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="border-b border-[var(--khushi-outline)] bg-[var(--khushi-surface)]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-[var(--khushi-teal)] opacity-20 blur-sm group-hover:opacity-30 transition-opacity" />
                <div className="relative h-11 w-11 rounded-2xl bg-gradient-to-br from-[rgba(210,238,241,0.9)] to-[rgba(210,238,241,0.6)] border border-[rgba(42,156,169,0.5)] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <Stethoscope className="h-5 w-5 text-[var(--khushi-teal)]" />
                </div>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-[0.7rem] sm:text-[0.75rem] uppercase tracking-[0.24em] text-[var(--khushi-muted)] font-medium">
                  Khushi Enterprises
                </span>
                <span className="text-[1.1rem] sm:text-[1.3rem] font-bold text-[var(--khushi-text)] tracking-tight">
                  Khushi Hearing Aid
                </span>
              </div>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => handleMouseEnter(item.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={item.href}
                    className="group relative px-4 py-2 text-[0.85rem] font-medium text-[var(--khushi-muted)] hover:text-[var(--khushi-text)] transition-colors duration-300 flex items-center gap-1"
                  >
                    <span className="relative z-10">{item.name}</span>
                    {item.children && <ChevronDown className="w-3 h-3 mt-0.5 opacity-50 group-hover:opacity-100" />}

                    <span className="absolute inset-0 rounded-lg bg-[var(--khushi-teal)] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                    <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-[var(--khushi-teal)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-calm origin-left" />
                  </Link>

                  {/* Desktop Dropdown */}
                  {item.children && (
                    <div className={`absolute top-full left-0 w-64 pt-2 transition-all duration-200 origin-top-left ${activeDropdown === item.name ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95'}`}>
                      <div className="bg-white rounded-xl shadow-xl border border-[var(--khushi-outline)] overflow-hidden p-2">
                        {item.children.map((child, idx) => (
                          <Link
                            key={idx}
                            href={child.href}
                            className="block px-4 py-3 rounded-lg hover:bg-[var(--khushi-teal)]/5 transition-colors group/item"
                          >
                            <div className="text-sm font-semibold text-gray-800 group-hover/item:text-[var(--khushi-teal)]">{child.name}</div>
                            {child.description && (
                              <div className="text-xs text-gray-500 mt-0.5">{child.description}</div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA & Mobile toggle */}
            <div className="flex items-center gap-3">
             <a
  href="https://calendly.com/hearing1aid/10min"
  target="_blank"
  rel="noopener noreferrer"
  className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[var(--khushi-teal)] to-[var(--khushi-indigo)] text-white text-[0.85rem] font-medium shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
>
  <span className="hidden lg:inline">Book Free Appointment</span>
  <ChevronRight className="h-3.5 w-3.5" />
</a>

              <button
                type="button"
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--khushi-outline)] bg-white/80 backdrop-blur-sm text-[var(--khushi-text)] hover:bg-white transition-colors shadow-sm"
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-label="Toggle navigation"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-b border-[var(--khushi-outline)] bg-white/98 backdrop-blur-md shadow-lg max-h-[85vh] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <div key={item.name}>
                  {item.children ? (
                    <div className="space-y-1">
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                        className="flex items-center justify-between w-full px-4 py-3 text-[0.9rem] font-medium text-[var(--khushi-text)] hover:bg-[var(--khushi-teal)]/5 rounded-lg transition-colors"
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={`h-4 w-4 text-[var(--khushi-muted)] transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Mobile Submenu */}
                      {activeDropdown === item.name && (
                        <div className="bg-gray-50/50 rounded-lg ml-2 border-l-2 border-[var(--khushi-teal)]/20 pl-2">
                          {item.children.map((child, idx) => (
                            <Link
                              key={idx}
                              href={child.href}
                              className="block px-4 py-2.5 text-sm text-gray-600 hover:text-[var(--khushi-teal)] font-medium"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center justify-between px-4 py-3 text-[0.9rem] font-medium text-[var(--khushi-text)] hover:bg-[var(--khushi-teal)]/5 rounded-lg transition-colors border-b border-[rgba(204,193,173,0.2)] last:border-b-0"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span>{item.name}</span>
                      <ChevronRight className="h-4 w-4 text-[var(--khushi-muted)]" />
                    </Link>
                  )}
                </div>
              ))}

              <div className="mt-2 pt-3 border-t border-[var(--khushi-outline)]">
                <a
                  href="tel:9300017002"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full bg-gradient-to-r from-[var(--khushi-teal)] to-[var(--khushi-indigo)] text-white text-[0.9rem] font-medium shadow-md"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call 9300017002</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;