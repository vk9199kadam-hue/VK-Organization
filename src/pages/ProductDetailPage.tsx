import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  HelpCircle,
  Layers,
  Smartphone,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../config/site';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-black text-[#171923]">Product Not Found</h1>
        <p className="mt-2 text-sm text-[#687080]">The requested app or tool does not exist.</p>
        <Link
          to="/apps"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFE500] px-5 py-2.5 text-sm font-bold text-[#171923]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Apps &amp; Tools
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        to="/apps"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#687080] hover:text-[#171923]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Apps &amp; Tools
      </Link>

      {/* Product Header Card */}
      <div className="mt-6 rounded-3xl border border-[#E1E5EC] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-5">
            {product.iconImage ? (
              <img
                src={product.iconImage}
                alt={product.name}
                className="h-20 w-20 rounded-2xl object-cover shadow-md"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FFF9D6] border border-[#FFE500] text-2xl font-black text-[#171923]">
                VK
              </div>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-0.5 text-xs font-bold text-[#171923]">
                  {product.badge}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F6FA] px-3 py-0.5 text-xs font-semibold text-[#687080]">
                  <Smartphone className="h-3.5 w-3.5" /> {product.platform}
                </span>
                <span className="rounded-full bg-[#F5F6FA] px-3 py-0.5 text-xs font-semibold text-[#687080]">
                  Version: {product.version}
                </span>
              </div>
              <h1 className="mt-2 text-3xl font-black text-[#171923]">{product.name}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#687080] sm:text-base">
                {product.fullDescription}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            {product.downloadUrl ? (
              <a
                href={product.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFE500] px-6 py-3.5 text-sm font-extrabold text-[#171923] shadow-sm transition hover:brightness-95"
              >
                <Download className="h-4 w-4" />
                {product.downloadLabel || 'Download'}
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-[#F5F6FA] px-5 py-3 text-xs font-bold text-[#687080]">
                <Clock className="h-4 w-4" />
                {product.status === 'live' ? 'APK Upload Coming Soon' : 'In Development (Coming Soon)'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Workflow / Highlights */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {product.highlights.map((h) => (
          <div key={h.title} className="rounded-2xl border border-[#E1E5EC] bg-white p-5 shadow-sm">
            <h3 className="text-sm font-extrabold text-[#171923]">{h.title}</h3>
            <p className="mt-1.5 text-sm text-[#687080]">{h.detail}</p>
          </div>
        ))}
      </div>

      {/* Features & Technology */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-extrabold text-[#171923]">Key Features</h2>
          <ul className="mt-4 space-y-3">
            {product.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm text-[#171923]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B800]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#171923]">
              <Layers className="h-4 w-4 text-[#E5B800]" /> Technology
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E1E5EC] bg-[#F5F6FA] px-3 py-1 text-xs font-semibold text-[#171923]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E1E5EC] bg-[#FFF9D6] p-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#171923]">
              <HelpCircle className="h-4 w-4" /> Support &amp; Docs
            </h2>
            <p className="mt-2 text-sm text-[#687080]">
              Need help installing or using {product.name}? Reach out directly to VK Organization support.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(`${product.name} Support`)}`}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#171923] px-4 py-2 text-xs font-bold text-white hover:opacity-90"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
