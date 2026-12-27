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
    <section id="industries" className="relative py-20 sm:py-28 bg-white border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4-Card Industries Served Grid */}
        <div className="mb-16">
          <div data-reveal="mask">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-[#B91C1C] font-semibold mb-3">
              <Layers className="w-4 h-4" />
              Industries Served
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight mb-8">
              Engineered for Critical{' '}
              <span className="text-[#B91C1C]">Global Sectors</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES_SERVED.map((ind, idx) => {
              const Icon = ind.icon;
              const isSelected = activeSector === ind.filterKey;
              return (
                <button
                  key={ind.title}
                  onClick={() => setActiveSector(isSelected ? 'All Sectors' : ind.filterKey)}
                  data-reveal="wave"
                  style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
                  className={`luxury-card text-left p-5 rounded-2xl transition-all cursor-pointer group ${
                    isSelected
                      ? '!border-[#B91C1C] !bg-[#F3F4F6] ring-1 ring-[#B91C1C]/25'
                      : 'bg-white'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#B91C1C]/10 border border-[#B91C1C]/20 flex items-center justify-center text-[#B91C1C] mb-4 group-hover:bg-[#B91C1C] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111827] group-hover:text-[#B91C1C] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] mt-2 leading-relaxed">{ind.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Heading for Products */}
        <div id="products" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8" data-reveal="mask">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
              Flagship Component &amp; System Catalog
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#4B5563]">
            <SlidersHorizontal className="w-4 h-4 text-[#B91C1C]" />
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
                  ? 'bg-[#B91C1C] text-white border-[#B91C1C] shadow-sm'
                  : 'bg-[#F3F4F6] text-[#111827] border-[#D1D5DB] hover:border-[#B91C1C]'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, idx) => (
            <div
              key={product.id}
              data-reveal="wave"
              style={{ '--reveal-delay': `${(idx % 3) * 70}ms` } as React.CSSProperties}
              className="rounded-2xl bg-white border border-[#D1D5DB] hover:border-[#B91C1C] shadow-sm hover:shadow-xl overflow-hidden flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                {/* Image Thumbnail */}
                <div className="relative h-48 overflow-hidden border-b border-[#E5E7EB]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#B91C1C] text-[10px] font-mono-tech font-semibold text-white uppercase shadow">
                    {product.sector}
                  </span>
                  <span className="absolute bottom-3 left-3 text-[11px] font-mono-tech text-white bg-[#111827]/80 px-2 py-0.5 rounded">
                    {product.division}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 space-y-3">
                  <h3 className="font-display text-xl font-bold text-[#111827] group-hover:text-[#B91C1C] transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">{product.summary}</p>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="p-2.5 rounded-lg bg-[#F3F4F6] border border-[#E5E7EB]">
                      <div className="text-[10px] font-mono-tech text-[#4B5563]">MATERIAL</div>
                      <div className="text-[11px] font-semibold text-[#111827] mt-0.5 truncate">{product.material}</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#F3F4F6] border border-[#E5E7EB]">
                      <div className="text-[10px] font-mono-tech text-[#4B5563]">RANGE / SPEC</div>
                      <div className="text-[11px] font-semibold text-[#B91C1C] mt-0.5 truncate">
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
                  className="text-xs font-semibold text-[#111827] hover:text-[#B91C1C] underline underline-offset-4 cursor-pointer"
                >
                  Engineering Specs
                </button>
                <button
                  onClick={() => onOpenRfq(product.division, product.name)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B91C1C]/10 hover:bg-[#B91C1C] text-[#B91C1C] hover:text-white border border-[#B91C1C]/35 text-xs font-bold transition-all cursor-pointer"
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
          className="fixed inset-0 z-50 bg-[#111827]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="max-w-2xl w-full rounded-3xl bg-white border border-[#D1D5DB] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/30 to-transparent" />
              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-white text-[#111827] hover:bg-[#B91C1C] hover:text-white shadow transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="px-2.5 py-1 rounded bg-[#B91C1C] text-white text-[10px] font-mono-tech font-bold uppercase">
                  {selectedProduct.sector}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-2">{selectedProduct.name}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm text-[#4B5563] leading-relaxed">{selectedProduct.summary}</p>

              <div className="grid sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-[#F3F4F6] border border-[#D1D5DB]">
                  <div className="text-[10px] font-mono-tech text-[#4B5563]">DIVISION</div>
                  <div className="text-xs font-bold text-[#111827] mt-1">{selectedProduct.division}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F3F4F6] border border-[#D1D5DB]">
                  <div className="text-[10px] font-mono-tech text-[#4B5563]">METALLURGY</div>
                  <div className="text-xs font-bold text-[#111827] mt-1">{selectedProduct.material}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F3F4F6] border border-[#D1D5DB]">
                  <div className="text-[10px] font-mono-tech text-[#4B5563]">CAPACITY / SIZE</div>
                  <div className="text-xs font-bold text-[#B91C1C] mt-1">{selectedProduct.weightOrSize}</div>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono-tech uppercase tracking-wider text-[#4B5563] font-semibold mb-3">
                  Technical Highlights
                </div>
                <div className="space-y-2">
                  {selectedProduct.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm text-[#111827]">
                      <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex justify-end gap-3">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 rounded-xl border border-[#D1D5DB] text-xs font-semibold text-[#4B5563] hover:text-[#111827] cursor-pointer"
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
                  className="btn-brass inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer"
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
