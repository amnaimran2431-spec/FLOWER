import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_INFO } from '../utils/whatsapp';

interface NavbarProps {
  bagCount: number;
  onOpenSearch: () => void;
  onOpenBag: () => void;
  onOpenOrderModal: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  bagCount,
  onOpenSearch,
  onOpenBag,
  onOpenOrderModal,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#173D32]/10">
      {/* Thin Premium Announcement Bar */}
      <div className="h-8 bg-[#173D32] text-[#F8F6F0] flex items-center justify-center px-4">
        <p className="text-[10px] sm:text-[11px] tracking-[0.26em] uppercase font-medium whitespace-nowrap truncate">
          THE ART OF GIFTING, BEAUTIFULLY.
        </p>
      </div>

      {/* Main 3-Zone Luxury Navigation Bar */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="font-editorial text-lg sm:text-xl lg:text-2xl tracking-[0.14em] uppercase font-medium text-[#173D32] whitespace-nowrap shrink-0"
        >
          {BRAND_INFO.name}
        </a>

        {/* Center: Editorial Text Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.12em] uppercase text-[#173D32]/85"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#173D32] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#B69A65] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Search, Shopping Bag, Order Now */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search arrangements"
            className="h-10 w-10 flex items-center justify-center text-[#173D32] hover:text-[#B69A65] transition-colors cursor-pointer"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Shopping bag with ${bagCount} items`}
            className="relative h-10 px-2 flex items-center gap-1.5 text-[#173D32] hover:text-[#B69A65] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
            <span className="text-xs font-medium tabular-nums">({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenOrderModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#173D32] text-[#F8F6F0] text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#0F2B23] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden h-10 w-10 flex items-center justify-center text-[#173D32] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F6F0] border-t border-[#173D32]/10 px-6 py-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="font-editorial text-2xl text-[#173D32] py-1 border-b border-[#173D32]/10"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrderModal();
              }}
              className="mt-2 w-full py-3.5 bg-[#173D32] text-[#F8F6F0] text-xs tracking-[0.18em] uppercase font-medium cursor-pointer"
            >
              Order Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
