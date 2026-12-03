import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { VKLogo } from './VKLogo';
import { SITE_CONFIG } from '../config/site';

export const Footer: React.FC = () => {
  const socialLinks = [
    { href: SITE_CONFIG.socials.github, label: 'GitHub', icon: Github },
    { href: SITE_CONFIG.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: SITE_CONFIG.socials.docker, label: 'Docker Hub', icon: Container },
    { href: SITE_CONFIG.socials.instagram, label: `Instagram (${SITE_CONFIG.socials.instagramHandle})`, icon: Instagram },
    { href: `mailto:${SITE_CONFIG.contact.email}`, label: `Email ${SITE_CONFIG.contact.email}`, icon: Mail },
  ];

  return (
    <footer className="bg-[#171923] text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <VKLogo size="md" lightV />
            <div>
              <div className="text-lg font-extrabold">{SITE_CONFIG.name}</div>
              <div className="text-xs text-slate-400">{SITE_CONFIG.tagline}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-300">
            <Link to="/apps" className="hover:text-[#FFE500]">Apps</Link>
            <Link to="/services" className="hover:text-[#FFE500]">Services</Link>
            <Link to="/learning" className="hover:text-[#FFE500]">Learning</Link>
            <Link to="/about" className="hover:text-[#FFE500]">About</Link>
            <Link to="/contact" className="hover:text-[#FFE500]">Contact</Link>
            <Link to="/privacy" className="hover:text-[#FFE500]">Privacy</Link>
            <Link to="/terms" className="hover:text-[#FFE500]">Terms</Link>
            <Link to="/admin" className="hover:text-[#FFE500]">Admin</Link>
          </div>

          <div className="flex items-center gap-2.5">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={label}
                title={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-[#FFE500] hover:text-[#171923]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

