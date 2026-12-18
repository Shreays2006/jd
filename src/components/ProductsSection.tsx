import React, { useState } from 'react';
import { Layers, ArrowUpRight, CheckCircle2, X, SlidersHorizontal, Tractor, HardHat, ArrowUpDown, Cog } from 'lucide-react';
import { PRODUCTS_CATALOG, ProductItem } from '../data/companyData';

const INDUSTRIES_SERVED = [
  {
    title: 'Agriculture & Farm',
    desc: 'Innovative machinery castings & powertrain housings for leading tractor OEMs including TAFE.',
    filterKey: 'Agriculture & Tractors',
    icon: Tractor,
  },
  {
    title: 'Construction & Mining',
    desc: 'Heavy-duty, wear-resistant ductile iron components for earthmoving equipment (Tata Hitachi, Kobelco).',
    filterKey: 'Earthmoving & Mining',
    icon: HardHat,
  },
  {
    title: 'Elevator & Escalator',
    desc: 'Precision traction drives, pulleys & gearless systems for vertical transportation (OTIS, Schindler, TKE).',
    filterKey: 'Elevators & Escalators',
    icon: ArrowUpDown,
  },
  {
    title: 'Automobile & Motors',
    desc: 'Reliable cast and precision-machined industrial motor & transmission assemblies built to tight tolerances.',
    filterKey: 'Motors & Transmissions',
    icon: Cog,
  },
] as const;

interface ProductsSectionProps {
  onOpenRfq: (presetDivision?: string, presetProduct?: string) => void;
}

const SECTORS = [
  'All Sectors',
  'Elevators & Escalators',
  'Earthmoving & Mining',
  'Agriculture & Tractors',
  'Motors & Transmissions',
] as const;

export const ProductsSection: React.FC<ProductsSectionProps> = ({ onOpenRfq }) => {
  const [activeSector, setActiveSector] = useState<string>('All Sectors');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filtered =
    activeSector === 'All Sectors'
      ? PRODUCTS_CATALOG
      : PRODUCTS_CATALOG.filter((p) => p.sector === activeSector);

  return (
    <section id="industries" className="relative py-20 sm:py-28 bg-[#0B0D12] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4-Card Industries Served Grid */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-amber-400 mb-3">
            <Layers className="w-4 h-4" />
            Industries Served
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-8">
            Engineered for Critical{' '}
            <span className="text-amber-400">Global Sectors</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES_SERVED.map((ind) => {
              const Icon = ind.icon;
              const isSelected = activeSector === ind.filterKey;
              return (
                <button
                  key={ind.title}
                  onClick={() => setActiveSector(isSelected ? 'All Sectors' : ind.filterKey)}
                  className={`text-left p-5 rounded-2xl border transition-all cursor-pointer group ${
                    isSelected
                      ? 'bg-[#12151B] border-amber-500/60 shadow-lg shadow-amber-500/10'
                      : 'bg-[#12151B]/80 border-[#232830] hover:border-amber-500/40'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">{ind.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Heading for Products */}
        <div id="products" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Flagship Component &amp; System Catalog
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-tech text-slate-400">
            <SlidersHorizontal className="w-4 h-4 text-amber-400" />
            Filter by Industry Vertical
          </div>
        </div>

        {/* Sector Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-10">
          {SECTORS.map((sec) => (
            <button
              key={sec}
              onClick={() => setActiveSector(sec)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                activeSector === sec
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                  : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl glass-panel border border-white/10 hover:border-amber-500/50 overflow-hidden flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                {/* Image Thumbnail */}
                <div className="relative h-48 overflow-hidden border-b border-white/10">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/25 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono-tech text-amber-300 uppercase">
                    {product.sector}
                  </span>
                  <span className="absolute bottom-3 left-3 text-[11px] font-mono-tech text-slate-200 bg-black/60 px-2 py-0.5 rounded">
                    {product.division}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 space-y-3">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{product.summary}</p>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-[10px] font-mono-tech text-slate-500">MATERIAL</div>
                      <div className="text-[11px] font-medium text-slate-200 mt-0.5 truncate">{product.material}</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-[10px] font-mono-tech text-slate-500">RANGE / SPEC</div>
                      <div className="text-[11px] font-medium text-amber-300 mt-0.5 truncate">
                        {product.weightOrSize}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="text-xs font-semibold text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Engineering Specs
                </button>
                <button
                  onClick={() => onOpenRfq(product.division, product.name)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 text-xs font-bold transition-all cursor-pointer"
                >
                  Request Quote
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Technical Spec Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="max-w-2xl w-full rounded-3xl glass-panel border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1016] via-[#0D1016]/30 to-transparent" />
              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="px-2.5 py-1 rounded bg-amber-500 text-slate-950 text-[10px] font-mono-tech font-bold uppercase">
                  {selectedProduct.sector}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-2">{selectedProduct.name}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm text-slate-300 leading-relaxed">{selectedProduct.summary}</p>

              <div className="grid sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-[10px] font-mono-tech text-slate-400">DIVISION</div>
                  <div className="text-xs font-semibold text-white mt-1">{selectedProduct.division}</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-[10px] font-mono-tech text-slate-400">METALLURGY</div>
                  <div className="text-xs font-semibold text-white mt-1">{selectedProduct.material}</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-[10px] font-mono-tech text-slate-400">CAPACITY / SIZE</div>
                  <div className="text-xs font-semibold text-amber-400 mt-1">{selectedProduct.weightOrSize}</div>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 mb-3">
                  Technical Highlights
                </div>
                <div className="space-y-2">
                  {selectedProduct.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const div = selectedProduct.division;
                    const prod = selectedProduct.name;
                    setSelectedProduct(null);
                    onOpenRfq(div, prod);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Request Engineering Quote
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
