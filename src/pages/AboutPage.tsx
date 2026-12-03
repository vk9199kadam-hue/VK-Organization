import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HeartHandshake, Lightbulb, Rocket, Wrench } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const VALUES = [
  { title: 'Innovation', desc: 'Building practical AI and software tools that solve everyday problems.', icon: Lightbulb },
  { title: 'Practical Engineering', desc: 'Real-world architecture, clean code, and working systems over buzzwords.', icon: Wrench },
  { title: 'Beginner-Friendly Learning', desc: 'Making engineering approachable for students and newcomers.', icon: HeartHandshake },
  { title: 'Accessible Technology', desc: 'One centralized platform where anyone can discover and use our tools.', icon: Compass },
  { title: 'Continuous Improvement', desc: 'Shipping, testing with real users, and improving with every release.', icon: Rocket },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-[#E1E5EC] bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-1 text-xs font-bold text-[#171923]">
          About {SITE_CONFIG.name}
        </span>
        <h1 className="mt-4 text-3xl font-black text-[#171923] sm:text-4xl">
          One Organization. One Platform.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#687080] sm:text-lg">
          {SITE_CONFIG.vision}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/apps"
            className="inline-flex items-center gap-2 rounded-full bg-[#FFE500] px-5 py-2.5 text-sm font-extrabold text-[#171923]"
          >
            Explore Apps &amp; Tools <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/founder"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E5EC] bg-white px-5 py-2.5 text-sm font-bold text-[#171923] hover:bg-[#F5F6FA]"
          >
            Meet the Founder
          </Link>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-black text-[#171923]">Core Values</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {VALUES.map(({ title, desc, icon: Icon }) => (
          <div key={title} className="rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF9D6] text-[#171923]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-extrabold text-[#171923]">{title}</h3>
            <p className="mt-1.5 text-sm text-[#687080]">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
