import React from 'react';
import { SITE_CONFIG } from '../config/site';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#E1E5EC] bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-1 text-xs font-bold text-[#171923]">
          Legal
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#171923]">Privacy Policy</h1>
        <p className="mt-2 text-xs font-semibold text-[#687080]">Last updated: December 2026</p>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#687080]">
          <section>
            <h2 className="text-base font-extrabold text-[#171923]">1. Information We Collect</h2>
            <p className="mt-1">
              When you create an account in ClipSnap AI or contact {SITE_CONFIG.name}, we collect your name, email address, securely hashed password, and in-app credit balance so your account works across sessions.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">2. Video &amp; Media Processing</h2>
            <p className="mt-1">
              ClipSnap AI processes video downloads and 9:16 exports locally on your Android device. Only video transcript text and metadata required for AI viral moment detection are sent to our backend AI service.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">3. Advertising (Unity Ads)</h2>
            <p className="mt-1">
              ClipSnap AI uses Unity Ads to display Banner, Interstitial, and optional Rewarded Video ads in exchange for free export credits. Unity Ads may collect device advertising identifiers in accordance with Unity&apos;s Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">4. Data Security &amp; Contact</h2>
            <p className="mt-1">
              Passwords are stored using salted PBKDF2-SHA256 hashes and never stored in plain text. To request account deletion or ask privacy questions, email{' '}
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
