import React from 'react';
import { Container, Github, Instagram, Linkedin, Mail, MessageSquare, Wrench } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export const ContactPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="border-b border-[#E1E5EC] pb-8">
        <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-1 text-xs font-bold text-[#171923]">
          Support &amp; Enquiries
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#171923] sm:text-4xl">Contact &amp; Support</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#687080] sm:text-base">
          Reach out for app support, custom engineering enquiries, or feedback on any VK Organization product.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF9D6] text-[#171923]">
            <Mail className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-extrabold text-[#171923]">Product Support</h2>
          <p className="mt-1.5 text-sm text-[#687080]">
            Help with ClipSnap AI installation, exports, or bug reports.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}?subject=Product%20Support`}
            className="mt-4 inline-block text-sm font-bold text-[#171923] underline decoration-[#FFE500] decoration-2 underline-offset-4"
          >
            {SITE_CONFIG.contact.email}
          </a>
        </div>

        <div className="rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF9D6] text-[#171923]">
            <Wrench className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-extrabold text-[#171923]">Service Enquiries</h2>
          <p className="mt-1.5 text-sm text-[#687080]">
            Discuss full-stack web, mobile app, or AI automation projects.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}?subject=Service%20Enquiry`}
            className="mt-4 inline-block text-sm font-bold text-[#171923] underline decoration-[#FFE500] decoration-2 underline-offset-4"
          >
            Send Service Enquiry →
          </a>
        </div>

        <div className="rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF9D6] text-[#171923]">
            <MessageSquare className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-extrabold text-[#171923]">Feedback</h2>
          <p className="mt-1.5 text-sm text-[#687080]">
            Suggest new features or tools you want VK Organization to build next.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}?subject=VK%20Organization%20Feedback`}
            className="mt-4 inline-block text-sm font-bold text-[#171923] underline decoration-[#FFE500] decoration-2 underline-offset-4"
          >
            Share Feedback →
          </a>
        </div>
      </div>

      <div className="mt-10 rounded-3xl border border-[#E1E5EC] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-extrabold text-[#171923]">Connect With Viraj Kadam</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-[#F5F6FA] px-4 py-2 text-sm font-bold text-[#171923] hover:bg-[#FFF9D6]"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-[#F5F6FA] px-4 py-2 text-sm font-bold text-[#171923] hover:bg-[#FFF9D6]"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a
            href={SITE_CONFIG.socials.docker}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-[#F5F6FA] px-4 py-2 text-sm font-bold text-[#171923] hover:bg-[#FFF9D6]"
          >
            <Container className="h-4 w-4" /> Docker Hub
          </a>
          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-[#F5F6FA] px-4 py-2 text-sm font-bold text-[#171923] hover:bg-[#FFF9D6]"
          >
            <Instagram className="h-4 w-4" /> Instagram ({SITE_CONFIG.socials.instagramHandle})
          </a>
        </div>
      </div>
    </div>
  );
};
