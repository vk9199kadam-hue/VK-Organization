import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  Headphones,
  Heart,
  Info,
  Rocket,
  Users,
  Zap,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { PRODUCTS } from '../data/products';
import { HeroEcosystemGraphic } from '../components/HeroEcosystemGraphic';
import { ProductCard } from '../components/ProductCard';
import { VKLogo } from '../components/VKLogo';

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E1E5EC] bg-gradient-to-br from-white via-[#FFFDF2] to-[#FFF9D6]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-[#171923] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              {SITE_CONFIG.heroHeadlinePrefix}
              <br />
              <span className="relative inline-block text-[#E5B800]">
                {SITE_CONFIG.heroHeadlineHighlight}
                <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-[#FFE500]" />
              </span>{' '}
              Grow.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#687080] sm:text-lg">
              {SITE_CONFIG.heroDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/apps"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFE500] px-6 py-3 text-sm font-extrabold text-[#171923] shadow-sm transition hover:brightness-95"
              >
                <Rocket className="h-4 w-4" /> Explore All Tools <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-white px-6 py-3 text-sm font-bold text-[#171923] transition hover:bg-[#F5F6FA]"
              >
                <Info className="h-4 w-4" /> About VK Organization
              </Link>
            </div>
          </div>

          <HeroEcosystemGraphic />
        </div>

        {/* 3-Pillar Strip */}
        <div className="mx-auto max-w-5xl px-4 pb-8 sm:px-6">
          <div className="grid gap-3 rounded-2xl border border-[#E1E5EC] bg-white px-6 py-3.5 text-center text-sm font-semibold text-[#171923] shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-[#E1E5EC]">
            <div className="flex items-center justify-center gap-2">
              <Users className="h-4 w-4 text-[#171923]" /> Made for beginners
            </div>
            <div className="flex items-center justify-center gap-2">
              <Zap className="h-4 w-4 text-[#E5B800]" /> Built through engineering
            </div>
            <div className="flex items-center justify-center gap-2">
              <Heart className="h-4 w-4 text-[#E5B800]" /> Growing with every release
            </div>
          </div>
        </div>
      </section>

      {/* Explore the VK Ecosystem */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-black tracking-tight text-[#171923] sm:text-3xl">
            Explore the <span className="text-[#E5B800]">VK</span> ecosystem
          </h2>
          <p className="mt-2 text-sm text-[#687080] sm:text-base">
            One Organization. One Platform. All Applications, Tools &amp; Services in One Place.
          </p>
        </div>

        <div className="mx-auto mt-9 grid max-w-3xl gap-6 sm:grid-cols-2">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* What you can do here */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-black tracking-tight text-[#171923] sm:text-3xl">
            What you can <span className="text-[#E5B800]">do</span> here
          </h2>
          <p className="mt-2 text-sm text-[#687080]">Everything you need, in one place.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Link
            to="/apps"
            className="flex items-start gap-4 rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF9D6] text-[#E5B800]">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#171923]">Discover Apps</h3>
              <p className="mt-1 text-sm text-[#687080]">
                Find and download our latest tools for editing, productivity, and more.
              </p>
            </div>
          </Link>

          <Link
            to="/learning"
            className="flex items-start gap-4 rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF9D6] text-[#171923]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#171923]">Learn by Building</h3>
              <p className="mt-1 text-sm text-[#687080]">
                Explore beginner-friendly guides, tips, and resources to grow your skills.
              </p>
            </div>
          </Link>

          <Link
            to="/services"
            className="flex items-start gap-4 rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF9D6] text-[#E5B800]">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#171923]">Access Services</h3>
              <p className="mt-1 text-sm text-[#687080]">
                Get support and explore custom engineering &amp; AI development services.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Founded by Viraj Kadam Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#FFE500]/60 bg-gradient-to-r from-[#FFF9D6] via-white to-[#FFF3B0] p-6 shadow-sm sm:flex-row sm:p-8">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#171923] ring-4 ring-[#FFE500]/50 shadow-md">
              <VKLogo size="lg" lightV />
            </div>
            <div>
              <h3 className="text-xl font-black text-[#171923] sm:text-2xl">
                Founded by <span className="text-[#D4A800]">{SITE_CONFIG.founder.name}</span>
              </h3>
              <p className="mt-1 max-w-xl text-sm text-[#687080]">
                Our mission is to make engineering and technology easier for beginners, and help everyone grow in the digital world.
              </p>
            </div>
          </div>

          <Link
            to="/founder"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FFE500] px-6 py-3 text-sm font-extrabold text-[#171923] shadow-sm transition hover:brightness-95"
          >
            Learn More <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

