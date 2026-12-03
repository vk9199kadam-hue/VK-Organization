import React from 'react';
import { SITE_CONFIG } from '../config/site';

export const TermsPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#E1E5EC] bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-1 text-xs font-bold text-[#171923]">
          Legal
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#171923]">Terms of Service</h1>
        <p className="mt-2 text-xs font-semibold text-[#687080]">Last updated: December 2026</p>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#687080]">
          <section>
            <h2 className="text-base font-extrabold text-[#171923]">1. Acceptance of Terms</h2>
            <p className="mt-1">
              By accessing {SITE_CONFIG.name} or downloading and using ClipSnap AI, you agree to these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">2. Responsible Content Use</h2>
            <p className="mt-1">
              You are responsible for ensuring you have the necessary rights or permissions to clip, edit, and publish any third-party videos or audio processed with our tools.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">3. Accounts &amp; Credits</h2>
            <p className="mt-1">
              Free credits provided at signup or via rewarded ads are for personal use inside ClipSnap AI and have no cash value. Abuse or automated scraping of backend AI endpoints may result in account suspension.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">4. Contact</h2>
            <p className="mt-1">
              Questions regarding these terms can be sent to{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-bold text-[#171923] underline decoration-[#FFE500] decoration-2"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
