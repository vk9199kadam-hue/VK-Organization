import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

type FilterType = 'all' | 'live' | 'coming-soon';

export const AppsPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = PRODUCTS.filter((p) => {
    if (filter === 'all') return true;
    return p.status === filter;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E1E5EC] pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full bg-[#FFF9D6] border border-[#FFE500] px-3 py-1 text-xs font-bold text-[#171923]">
            VK Ecosystem Directory
          </span>
          <h1 className="mt-3 text-3xl font-black text-[#171923] sm:text-4xl">Apps &amp; Tools</h1>
          <p className="mt-2 max-w-2xl text-sm text-[#687080] sm:text-base">
            Centralized directory for all VK Organization applications, utilities, and upcoming releases.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'live', label: 'Available' },
            { id: 'coming-soon', label: 'Coming Soon' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as FilterType)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                filter === tab.id
                  ? 'bg-[#FFE500] text-[#171923]'
                  : 'border border-[#E1E5EC] bg-white text-[#687080] hover:text-[#171923]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
};

