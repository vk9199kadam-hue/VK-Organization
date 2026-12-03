import React from 'react';
import { BookOpen, Code2, Sparkles } from 'lucide-react';
import { LEARNING_RESOURCES } from '../data/learning';

export const LearningPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="border-b border-[#E1E5EC] pb-8">
        <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-1 text-xs font-bold text-[#171923]">
          Beginner-Friendly Learning
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#171923] sm:text-4xl">
          Learning &amp; Resources
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#687080] sm:text-base">
          Simple, practical guides and engineering tracks designed to help beginners learn by building real software.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {LEARNING_RESOURCES.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#E1E5EC] bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-0.5 text-xs font-bold text-[#171923]">
                <BookOpen className="h-3.5 w-3.5" /> {item.level}
              </span>
              <span className="text-xs font-semibold text-[#687080]">{item.topic}</span>
            </div>

            <h2 className="mt-4 text-xl font-extrabold text-[#171923]">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#687080]">{item.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.topicsCovered.map((topic) => (
                <span
                  key={topic}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E1E5EC] bg-[#F5F6FA] px-3 py-1 text-xs font-semibold text-[#171923]"
                >
                  <Code2 className="h-3 w-3 text-[#E5B800]" />
                  {topic}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-3 rounded-2xl border border-[#FFE500] bg-[#FFF9D6] p-6">
        <Sparkles className="h-6 w-6 shrink-0 text-[#171923]" />
        <p className="text-sm font-semibold text-[#171923]">
          New tutorials, code walkthroughs, and project documentation will be added here regularly as VK Organization releases new tools.
        </p>
      </div>
    </div>
  );
};
