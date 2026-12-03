import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clapperboard, CloudUpload, Code2, Clock, Plus } from 'lucide-react';
import { ProductItem } from '../data/products';

const BADGE_STYLES: Record<ProductItem['accentColor'], string> = {
  yellow: 'bg-[#FFF9D6] text-[#171923] border border-[#FFE500]',
  blue: 'bg-sky-50 text-sky-700 border border-sky-200',
  purple: 'bg-violet-50 text-violet-700 border border-violet-200',
  neutral: 'bg-[#FFF9D6] text-[#171923] border border-[#FFE500]',
};

const CORNER_ACCENT: Record<ProductItem['accentColor'], string> = {
  yellow: 'bg-[#FFE500]',
  blue: 'bg-sky-400',
  purple: 'bg-violet-500',
  neutral: 'bg-transparent',
};

export const ProductCard: React.FC<{ product: ProductItem }> = ({ product }) => {
  const renderIcon = () => {
    if (product.iconImage) {
      return (
        <img
          src={product.iconImage}
          alt={product.name}
          className="h-16 w-16 rounded-2xl object-cover shadow-md"
        />
      );
    }
    if (product.iconType === 'cloud') {
      return (
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
          <CloudUpload className="h-8 w-8" />
        </div>
      );
    }
    if (product.iconType === 'code') {
      return (
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
          <Code2 className="h-8 w-8" />
        </div>
      );
    }
    if (product.iconType === 'clapper') {
      return (
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF9D6] text-[#171923]">
          <Clapperboard className="h-8 w-8" />
        </div>
      );
    }
    return (
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F6FA] text-[#171923] border border-[#E1E5EC]">
        <Plus className="h-7 w-7" />
      </div>
    );
  };

  return (
    <Link
      to={`/apps/${product.slug}`}
      className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-[#E1E5EC] bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F5F6FA]">
        {renderIcon()}
      </div>

      <span className={`mb-3 rounded-full px-3 py-0.5 text-[11px] font-bold ${BADGE_STYLES[product.accentColor]}`}>
        {product.badge}
      </span>

      <h3 className="text-lg font-extrabold text-[#171923]">{product.name}</h3>
      <p className="mt-1.5 flex-1 text-sm text-[#687080]">{product.shortDescription}</p>

      <div className="mt-5">
        {product.slug === 'upcoming-tools' ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E5EC] bg-[#F5F6FA] px-3 py-1 text-xs font-semibold text-[#687080]">
            <Clock className="h-3.5 w-3.5" /> Coming Soon
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-sm font-bold text-[#171923] group-hover:gap-2 transition-all">
            View app <ArrowRight className="h-4 w-4 text-[#D4B800]" />
          </span>
        )}
      </div>

      <div
        className={`pointer-events-none absolute -bottom-5 -right-5 h-12 w-12 rotate-45 opacity-80 ${CORNER_ACCENT[product.accentColor]}`}
      />
    </Link>
  );
};
