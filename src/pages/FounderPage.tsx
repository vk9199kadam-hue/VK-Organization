import React from 'react';
import { Container, ExternalLink, Github, GraduationCap, Instagram, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { VKLogo } from '../components/VKLogo';

export const FounderPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#E1E5EC] bg-white p-8 shadow-sm">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-[#171923] ring-4 ring-[#FFE500]/50 shadow-md">
            <VKLogo size="lg" lightV />
          </div>
          <div>
            <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-0.5 text-xs font-bold text-[#171923]">
              Founder
            </span>
            <h1 className="mt-2 text-3xl font-black text-[#171923]">{SITE_CONFIG.founder.fullName}</h1>
            <p className="mt-1 text-sm font-bold text-[#687080]">{SITE_CONFIG.founder.role}</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#687080]">
              <GraduationCap className="h-4 w-4 text-[#E5B800]" />
              {SITE_CONFIG.founder.education}
            </p>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-[#687080]">
          {SITE_CONFIG.founder.bio}
        </p>

        <div className="mt-6 rounded-2xl border border-[#E1E5EC] bg-[#F5F6FA] p-5">
          <h2 className="text-sm font-extrabold text-[#171923]">Vision Behind VK Organization</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#687080]">
            {SITE_CONFIG.vision}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={SITE_CONFIG.founder.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#FFE500] px-5 py-2.5 text-sm font-extrabold text-[#171923] shadow-sm transition hover:brightness-95"
          >
            Personal Portfolio <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-white px-4 py-2.5 text-sm font-bold text-[#171923] hover:bg-[#F5F6FA]"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-white px-4 py-2.5 text-sm font-bold text-[#171923] hover:bg-[#F5F6FA]"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a
            href={SITE_CONFIG.socials.docker}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-white px-4 py-2.5 text-sm font-bold text-[#171923] hover:bg-[#F5F6FA]"
          >
            <Container className="h-4 w-4" /> Docker Hub
          </a>
          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-white px-4 py-2.5 text-sm font-bold text-[#171923] hover:bg-[#F5F6FA]"
          >
            <Instagram className="h-4 w-4" /> {SITE_CONFIG.socials.instagramHandle}
          </a>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-white px-4 py-2.5 text-sm font-bold text-[#171923] hover:bg-[#F5F6FA]"
          >
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      </div>
    </div>
  );
};
