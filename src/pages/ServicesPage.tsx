import React from 'react';
import { Mail, Check } from 'lucide-react';
import { SERVICES } from '../data/services';
import { SITE_CONFIG } from '../config/site';

export const ServicesPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="border-b border-[#E1E5EC] pb-8">
        <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-1 text-xs font-bold text-[#171923]">
          Engineering &amp; Development
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#171923] sm:text-4xl">Services</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#687080] sm:text-base">
          Practical software, web, mobile, and AI engineering services offered by VK Organization.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm"
          >
            <div>
              <span className="rounded-full bg-[#F5F6FA] px-3 py-1 text-xs font-bold text-[#687080]">
                {service.category}
              </span>
              <h2 className="mt-4 text-lg font-extrabold text-[#171923]">{service.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#687080]">{service.description}</p>
              <ul className="mt-4 space-y-2">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-xs font-semibold text-[#171923]">
                    <Check className="h-3.5 w-3.5 text-[#D4B800]" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(`Service Enquiry: ${service.title}`)}`}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFE500] px-4 py-2.5 text-xs font-extrabold text-[#171923] transition hover:brightness-95"
            >
              <Mail className="h-3.5 w-3.5" /> Enquire Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
