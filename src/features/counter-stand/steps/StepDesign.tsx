import React, { useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  Sparkles,
  IndianRupee,
  Star,
  Instagram,
  MapPin,
  MessageCircle,
  Wifi,
  Link2,
  LayoutGrid,
  Coffee,
  UtensilsCrossed,
  Croissant,
  Scissors,
  Sparkle,
  Stethoscope,
  Dumbbell,
  ShoppingBag,
  Gem,
  Store,
  BedDouble,
  Lamp,
  Wrench,
  Gift,
} from 'lucide-react';
import {
  CounterStandState,
  DestinationType,
  ShopCategoryId,
  StandTemplate,
  StyleFamily,
} from '../../../types/vistaro';
import { DESTINATIONS, SHOP_CATEGORIES, STYLE_FILTERS } from '../../../data/destinations';
import {
  getDestinationCount,
  getTemplatesForDestination,
  TOTAL_TEMPLATE_COUNT,
} from '../../../data/templates';
import { getThemeById } from '../../../data/themes';
import { StandPreviewCard } from '../../../components/templates/StandPreviewCard';

interface StepDesignProps {
  state: CounterStandState;
  qrPayload: string;
  isSample: boolean;
  onSelectDestination: (dest: DestinationType) => void;
  onSelectCategory: (cat: ShopCategoryId) => void;
  onSelectStyle: (style: StyleFamily) => void;
  onSelectTemplate: (template: StandTemplate) => void;
}

function renderDestIcon(dest: DestinationType) {
  switch (dest) {
    case 'smart': return <Sparkles size={14} />;
    case 'upi': return <IndianRupee size={14} />;
    case 'review': return <Star size={14} />;
    case 'instagram': return <Instagram size={14} />;
    case 'maps': return <MapPin size={14} />;
    case 'whatsapp': return <MessageCircle size={14} />;
    case 'wifi': return <Wifi size={14} />;
    case 'website': return <Link2 size={14} />;
  }
}

function renderCatIcon(cat: ShopCategoryId) {
  switch (cat) {
    case 'all': return <LayoutGrid size={13} />;
    case 'cafe': return <Coffee size={13} />;
    case 'restaurant': return <UtensilsCrossed size={13} />;
    case 'bakery': return <Croissant size={13} />;
    case 'salon': return <Scissors size={13} />;
    case 'nail': return <Sparkle size={13} />;
    case 'clinic': return <Stethoscope size={13} />;
    case 'gym': return <Dumbbell size={13} />;
    case 'boutique': return <ShoppingBag size={13} />;
    case 'jeweller': return <Gem size={13} />;
    case 'kirana': return <Store size={13} />;
    case 'hotel': return <BedDouble size={13} />;
    case 'interior': return <Lamp size={13} />;
    case 'repairs': return <Wrench size={13} />;
    case 'kids': return <Gift size={13} />;
  }
}

export const StepDesign: React.FC<StepDesignProps> = ({
  state,
  qrPayload,
  isSample,
  onSelectDestination,
  onSelectCategory,
  onSelectStyle,
  onSelectTemplate,
}) => {
  const destRailRef = useRef<HTMLDivElement>(null);
  const catRailRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const scrollRail = (ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1) => {
    ref.current?.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  const destMeta = DESTINATIONS.find((d) => d.id === state.destination)!;
  const allForDest = useMemo(() => getTemplatesForDestination(state.destination), [state.destination]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingQuery = useMemo(() => {
    if (!normalizedQuery) return allForDest;
    return allForDest.filter((t) => {
      const hay = [
        t.name,
        t.style,
        t.description,
        t.bestForText,
        t.defaultHeadline,
        t.categories.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [allForDest, normalizedQuery]);

  const styleCounts = useMemo(() => {
    const counts: Record<StyleFamily, number> = {
      all: matchingQuery.length,
      cute: 0,
      premium: 0,
      modern: 0,
      minimal: 0,
      bold: 0,
    };
    for (const t of matchingQuery) {
      counts[t.style]++;
    }
    return counts;
  }, [matchingQuery]);

  const filtered = useMemo(() => {
    if (state.styleFilter === 'all') return matchingQuery;
    return matchingQuery.filter((t) => t.style === state.styleFilter);
  }, [matchingQuery, state.styleFilter]);

  const bestForCategory = useMemo(() => {
    if (state.category === 'all') return filtered;
    return filtered.filter((t) => t.categories.includes(state.category as Exclude<ShopCategoryId, 'all'>));
  }, [filtered, state.category]);

  const moreDesigns = useMemo(() => {
    if (state.category === 'all') return [];
    const bestIds = new Set(bestForCategory.map((t) => t.id));
    return filtered.filter((t) => !bestIds.has(t.id));
  }, [filtered, bestForCategory, state.category]);

  const activeCategoryLabel = SHOP_CATEGORIES.find((c) => c.id === state.category)?.label || 'All shops';

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#101815] leading-tight">
            Pick your stand design
          </h1>
          <p className="text-[13px] text-[#5C6E67] mt-1">
            Choose what the scan does and your kind of shop, then a design you like. Your name, logo and details go in next.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#F1F5F3] text-[#2C3E37] text-[12px] font-semibold whitespace-nowrap tabular-nums">
          {TOTAL_TEMPLATE_COUNT} designs in all
        </span>
      </div>

      {/* A. QR Destination Selector Rail */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12.5px] font-semibold text-[#1E2E28]">What should the scan do?</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Scroll destinations left"
              onClick={() => scrollRail(destRailRef, -1)}
              className="w-7 h-7 rounded-full border border-[#DCE6E0] bg-white flex items-center justify-center text-[#394A43] hover:bg-[#F4F9F6] cursor-pointer"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              aria-label="Scroll destinations right"
              onClick={() => scrollRail(destRailRef, 1)}
              className="w-7 h-7 rounded-full border border-[#DCE6E0] bg-white flex items-center justify-center text-[#394A43] hover:bg-[#F4F9F6] cursor-pointer"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div ref={destRailRef} className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {DESTINATIONS.map((dest) => {
            const isSelected = state.destination === dest.id;
            const count = getDestinationCount(dest.id);
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#00685A] border-[#00685A] text-white shadow-xs'
                    : 'bg-white border-[#DCE6E0] text-[#1E2E28] hover:border-[#00685A]/50 hover:bg-[#F7FBF9]'
                }`}
              >
                <span className={isSelected ? 'text-white' : 'text-[#00685A]'}>{renderDestIcon(dest.id)}</span>
                <span>{dest.label}</span>
                {dest.badge ? (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-[#E6F4EE] text-[#00685A]'
                    }`}
                  >
                    {dest.badge}
                  </span>
                ) : (
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected ? 'text-white/80' : 'text-[#73847C]'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* B. Business Category Selector Rail */}
      <div className="flex items-center gap-2">
        <div ref={catRailRef} className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {SHOP_CATEGORIES.map((cat) => {
            const isSelected = state.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#101815] border-[#101815] text-white'
                    : 'bg-[#F6F9F7] border-[#E0E8E3] text-[#2E3F38] hover:bg-[#EBF3EF]'
                }`}
              >
                {renderCatIcon(cat.id)}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
        <div className="hidden sm:flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label="Scroll categories left"
            onClick={() => scrollRail(catRailRef, -1)}
            className="w-7 h-7 rounded-full border border-[#DCE6E0] bg-white flex items-center justify-center text-[#394A43] hover:bg-[#F4F9F6] cursor-pointer"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            aria-label="Scroll categories right"
            onClick={() => scrollRail(catRailRef, 1)}
            className="w-7 h-7 rounded-full border border-[#DCE6E0] bg-white flex items-center justify-center text-[#394A43] hover:bg-[#F4F9F6] cursor-pointer"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* C. Section Title + Style Filter Tabs */}
      <div className="flex flex-col gap-3 pt-1 border-t border-[#EDF3EF]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[14.5px] font-bold text-[#101815]">Designs for {destMeta.label}</h2>
            <p className="text-[12px] text-[#5C6E67]">
              Made-for-{destMeta.label} designs come first, then designs that suit any QR. Picking one applies its colours.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#E6F4EE] text-[#00685A] text-[11.5px] font-semibold tabular-nums whitespace-nowrap">
            {allForDest.length} {destMeta.shortLabel} designs
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {STYLE_FILTERS.map((sf) => {
              const isActive = state.styleFilter === sf.id;
              return (
                <button
                  key={sf.id}
                  type="button"
                  onClick={() => onSelectStyle(sf.id)}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer tabular-nums ${
                    isActive
                      ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A]'
                      : 'bg-white border-[#DCE6E0] text-[#394A43] hover:bg-[#F4F9F6]'
                  }`}
                >
                  {sf.label} <span className="opacity-70 font-mono text-[11px] ml-0.5">{styleCounts[sf.id]}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-[220px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7E76] pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              aria-label="Search templates"
              className="w-full h-8 pl-8 pr-7 rounded-full border border-[#DCE6E0] bg-white text-[12px] text-[#101815] placeholder:text-[#7D8F87] focus:outline-none focus:border-[#00685A] focus:ring-2 focus:ring-[#00685A]/15"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7E76] hover:text-[#101815] cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* D. Template Gallery Grids */}
      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#CBD8D1] bg-[#F8FBF9] p-8 text-center flex flex-col items-center gap-2">
          <p className="text-[13.5px] font-semibold text-[#1E2E28]">No designs match your search</p>
          <p className="text-[12px] text-[#5C6E67]">
            Try another keyword, style, or clear your filter to see all {allForDest.length} {destMeta.shortLabel} designs.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onSelectStyle('all');
            }}
            className="mt-1 px-3.5 py-1.5 rounded-full bg-[#00685A] text-white text-[12px] font-semibold hover:bg-[#005549] cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}
      {bestForCategory.length > 0 && (
        <div className="flex flex-col gap-3">
          {state.category !== 'all' && (
            <div className="flex items-center justify-between text-[12.5px] font-semibold text-[#2E3F38]">
              <span>Best for {activeCategoryLabel}</span>
              <span className="font-mono text-[#5C6E67] tabular-nums">{bestForCategory.length}</span>
            </div>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {bestForCategory.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                selected={state.templateId === tpl.id}
                state={state}
                qrPayload={qrPayload}
                isSample={isSample}
                onClick={() => onSelectTemplate(tpl)}
              />
            ))}
          </div>
        </div>
      )}

      {moreDesigns.length > 0 && (
        <div className="flex flex-col gap-3 pt-2 border-t border-[#EDF3EF]">
          <div className="flex items-center justify-between text-[12.5px] font-semibold text-[#2E3F38]">
            <span>More designs</span>
            <span className="font-mono text-[#5C6E67] tabular-nums">{moreDesigns.length}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {moreDesigns.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                selected={state.templateId === tpl.id}
                state={state}
                qrPayload={qrPayload}
                isSample={isSample}
                onClick={() => onSelectTemplate(tpl)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface TemplateCardProps {
  template: StandTemplate;
  selected: boolean;
  state: CounterStandState;
  qrPayload: string;
  isSample: boolean;
  onClick: () => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  selected,
  state,
  qrPayload,
  isSample,
  onClick,
}) => {
  const previewTheme = getThemeById(selected ? state.themeId : template.defaultThemeId);
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group text-left rounded-2xl border p-2.5 flex flex-col gap-2.5 transition-all cursor-pointer ${
        selected
          ? 'border-[#00685A] ring-2 ring-[#00685A]/20 bg-[#F4FBF8]'
          : 'border-[#E0E8E3] bg-white hover:border-[#00685A]/50 hover:shadow-sm'
      }`}
    >
      <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-[#EEF2F0] p-2.5 flex items-center justify-center">
        {template.madeForPrimary && (
          <span className="absolute top-1.5 left-1.5 z-20 px-2 py-0.5 rounded-full bg-[#222826] text-white text-[9.5px] font-semibold tracking-tight leading-none shadow-xs">
            Made for this QR
          </span>
        )}
        <div className="w-full h-full shadow-[0_3px_12px_rgba(16,24,21,0.08)] overflow-hidden rounded-[2px] bg-white">
          <StandPreviewCard
          template={template}
          theme={previewTheme}
          destination={state.destination}
          qrPayload={qrPayload}
          isSample={isSample}
          brand={state.brand}
          destDetails={state.destDetails}
          blocks={state.blocks}
          headline={template.defaultHeadline}
          subtext={template.defaultSubtext}
          footer={template.defaultFooter}
          labelText={template.defaultLabel}
          qrPattern="rounded"
          qrCenter="none"
          qrInkMode="auto"
          qrFrame="auto"
          compact
        />
        </div>
      </div>

      <div className="flex flex-col gap-0.5 px-0.5">
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-[12.5px] font-bold text-[#101815] truncate">{template.name}</span>
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#F1F5F3] text-[#4C5E57] capitalize shrink-0">
            {template.style}
          </span>
        </div>
        <p className="text-[10.5px] text-[#5C6E67] leading-snug line-clamp-2">{template.description}</p>
        <p className="text-[10px] font-medium text-[#00685A] truncate mt-0.5">{template.bestForText}</p>
      </div>
    </button>
  );
};
