import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, ChevronDown, Crown, Menu, X } from 'lucide-react';
import { VKLogo } from './VKLogo';
import { SITE_CONFIG } from '../config/site';
import { PRODUCTS } from '../data/products';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-[#FFE500] text-[#171923]'
        : 'text-[#171923] hover:bg-[#FFF9D6]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E1E5EC] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <VKLogo size="sm" />
          <span className="text-lg font-extrabold tracking-tight text-[#171923]">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setAppsOpen(true)}
            onMouseLeave={() => setAppsOpen(false)}
          >
            <NavLink
              to="/apps"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  isActive ? 'bg-[#FFE500] text-[#171923]' : 'text-[#171923] hover:bg-[#FFF9D6]'
                }`
              }
            >
              Apps &amp; Tools <ChevronDown className="h-3.5 w-3.5" />
            </NavLink>

            {appsOpen && (
              <div className="absolute left-0 top-full pt-2 w-64">
                <div className="rounded-2xl border border-[#E1E5EC] bg-white p-2 shadow-xl">
                  {PRODUCTS.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/apps/${p.slug}`}
                      onClick={() => setAppsOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm hover:bg-[#FFF9D6]"
                    >
                      <span className="font-semibold text-[#171923]">{p.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          p.status === 'live'
                            ? 'bg-[#FFE500] text-[#171923]'
                            : 'bg-[#F5F6FA] text-[#687080]'
                        }`}
                      >
                        {p.status === 'live' ? 'Live' : 'Soon'}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/services" className={navClass}>
            Services
          </NavLink>
          <NavLink to="/learning" className={navClass}>
            Learning
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/founder"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#687080] hover:text-[#171923]"
          >
            <Crown className="h-4 w-4 text-[#171923]" />
            Founder
          </Link>
          <Link
            to="/apps"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE500] px-4 py-2 text-sm font-bold text-[#171923] shadow-sm transition hover:brightness-95"
          >
            Explore Tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E1E5EC] p-2 text-[#171923] lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E1E5EC] bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/apps', label: 'Apps & Tools' },
              { to: '/services', label: 'Services' },
              { to: '/learning', label: 'Learning' },
              { to: '/about', label: 'About' },
              { to: '/founder', label: 'Founder' },
              { to: '/contact', label: 'Contact & Support' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={navClass}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/apps"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FFE500] px-4 py-2.5 text-sm font-bold text-[#171923]"
            >
              Explore Tools <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
