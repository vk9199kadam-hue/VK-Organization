import React from 'react';
import { SITE_CONFIG } from '../config/site';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#E1E5EC] bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-1 text-xs font-bold text-[#171923]">
          Legal &bull; DPDP 2025 Aligned
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#171923]">Privacy Policy</h1>
        <p className="mt-2 text-xs font-semibold text-[#687080]">Last updated: December 2026</p>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#687080]">
          <section>
            <h2 className="text-base font-extrabold text-[#171923]">1. Notice &amp; Information We Collect</h2>
            <p className="mt-1">
              Before or when you create an account in AVer / ClipSnap AI or contact {SITE_CONFIG.name}, we collect only the personal data needed to operate the service:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong className="text-[#171923]">Full Name &amp; Email Address:</strong> Used for account creation, OTP email verification, password recovery, and support.</li>
              <li><strong className="text-[#171923]">Password Hash:</strong> Stored exclusively as a salted PBKDF2-SHA256 cryptographic hash (never in plain text).</li>
              <li><strong className="text-[#171923]">Credits &amp; Usage Records:</strong> Clip generation counts, rewarded ad credit grants, and basic security/audit logs.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">2. Video Processing &amp; Third-Party Processors</h2>
            <p className="mt-1">
              AVer / ClipSnap AI downloads and renders 9:16 vertical videos locally on your Android device. Primary backend data is hosted in India (Oracle Cloud, Mumbai region). Only timestamped transcript text and clip metadata are sent to <strong className="text-[#171923]">Google Gemini AI</strong> for viral moment detection. We also use <strong className="text-[#171923]">Unity Ads</strong> (which may collect device advertising identifiers under Unity&apos;s Privacy Policy) and <strong className="text-[#171923]">Gmail SMTP</strong> for OTP delivery.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">3. Age Requirement (18+ Policy)</h2>
            <p className="mt-1">
              AVer / ClipSnap AI and {SITE_CONFIG.name} services are intended for users aged <strong className="text-[#171923]">18 years and older</strong>. We do not knowingly collect or process personal data from children under 18 without verifiable parental consent. If we learn that a minor&apos;s data was collected without such consent, we will promptly erase it.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">4. Security Safeguards &amp; Breach Notice</h2>
            <p className="mt-1">
              We protect personal data using salted PBKDF2 password hashing, encrypted device token storage (Android Keystore), strict role-based admin controls, rate limiting, and restricted database permissions with daily backups. In the unlikely event of a personal data breach, we will notify affected users without delay and report required details to the Data Protection Board within 72 hours as required by applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">5. Data Retention &amp; Erasure</h2>
            <p className="mt-1">
              Verification OTPs are automatically purged after expiry. When you delete your account (via the app or by emailing us), your profile, sessions, and personal records are erased, except where covered security, traffic, or audit logs must be retained for up to <strong className="text-[#171923]">one (1) year</strong> for security and legal compliance before automatic erasure.
            </p>
          </section>

          <section>
            <h2 className="text-base font-extrabold text-[#171923]">6. Your Rights, Grievance &amp; Privacy Contact</h2>
            <p className="mt-1">
              You have the right to access, correct, update, or request erasure of your personal data, withdraw consent, and raise privacy grievances. For any data request or complaint, contact our Privacy &amp; Grievance Officer at{' '}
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
