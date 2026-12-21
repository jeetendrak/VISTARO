import React from 'react';
import { Check } from 'lucide-react';
import { CounterBlocksState, CounterStandState, StandTemplate } from '../../../types/vistaro';
import { DESTINATIONS } from '../../../data/destinations';

interface StepWordsProps {
  state: CounterStandState;
  template: StandTemplate;
  onUpdate: (patch: Partial<CounterStandState>) => void;
  onUpdateBlocks: (patch: Partial<CounterBlocksState>) => void;
}

export const StepWords: React.FC<StepWordsProps> = ({
  state,
  template,
  onUpdate,
  onUpdateBlocks,
}) => {
  const destLabel = DESTINATIONS.find((d) => d.id === state.destination)?.label || 'Smart QR';

  const blockItems: Array<{ key: keyof CounterBlocksState; label: string; enabled: boolean }> = [
    { key: 'showBrand', label: 'Brand logo / name', enabled: template.supports.brand },
    { key: 'showRating', label: 'Rating / badge', enabled: template.supports.rating },
    { key: 'showShortLink', label: 'Short link', enabled: template.supports.shortLink },
    { key: 'showContacts', label: 'Contact rows', enabled: template.supports.contacts },
    { key: 'showNfc', label: 'NFC tap mark', enabled: template.supports.nfc },
  ];

  return (
    <div className="vistaro-card rounded-[22px] p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#101815]">QR + Text Set Blocks</h1>
          <p className="text-[13px] text-[#5C6E67] mt-1">
            Toggle blocks &amp; edit the stand copy.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#F1F5F3] text-[#4B5E56] text-[11.5px] font-semibold">
          Modular set
        </span>
      </div>

      {/* Block Toggles */}
      <div className="flex flex-wrap gap-2">
        {blockItems.map((item) => {
          const checked = state.blocks[item.key];
          return (
            <button
              key={item.key}
              type="button"
              disabled={!item.enabled}
              onClick={() => onUpdateBlocks({ [item.key]: !checked })}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] font-semibold transition-colors ${
                !item.enabled
                  ? 'bg-[#F6F8F7] border-[#E6ECE9] text-[#A4B2AC] cursor-not-allowed'
                  : checked
                    ? 'bg-[#EAF6F1] border-[#00685A] text-[#00685A] cursor-pointer'
                    : 'bg-white border-[#DCE6E0] text-[#394A43] hover:bg-[#F4F9F6] cursor-pointer'
              }`}
            >
              <span
                className={`w-4 h-4 rounded flex items-center justify-center border ${
                  !item.enabled
                    ? 'border-[#D5DDD9] bg-[#EAEEEC] text-white'
                    : checked
                      ? 'bg-[#00685A] border-[#00685A] text-white'
                      : 'border-[#B8C7C0] bg-white'
                }`}
              >
                {checked && <Check size={11} strokeWidth={3} />}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Editable Stand Copy */}
      <div className="flex flex-col gap-4 pt-1">
        <label className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">Standee headline</span>
            {state.headline !== template.defaultHeadline && (
              <button
                type="button"
                onClick={() => onUpdate({ headline: template.defaultHeadline })}
                className="text-[11px] font-semibold text-[#00685A] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
          <input
            type="text"
            maxLength={140}
            value={state.headline}
            onChange={(e) => onUpdate({ headline: e.target.value })}
            placeholder={template.defaultHeadline}
            className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A] transition-colors"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">Subtext / instruction</span>
            {state.subtext !== template.defaultSubtext && (
              <button
                type="button"
                onClick={() => onUpdate({ subtext: template.defaultSubtext })}
                className="text-[11px] font-semibold text-[#00685A] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
          <input
            type="text"
            maxLength={220}
            value={state.subtext}
            onChange={(e) => onUpdate({ subtext: e.target.value })}
            placeholder={template.defaultSubtext}
            className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A] transition-colors"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">Footer line</span>
            {template.supports.footer && state.footer !== template.defaultFooter && (
              <button
                type="button"
                onClick={() => onUpdate({ footer: template.defaultFooter })}
                className="text-[11px] font-semibold text-[#00685A] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
          <input
            type="text"
            maxLength={140}
            disabled={!template.supports.footer}
            value={state.footer}
            onChange={(e) => onUpdate({ footer: e.target.value })}
            placeholder={template.defaultFooter}
            className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          />
          {!template.supports.footer && (
            <span className="text-[11.5px] text-[#73847C]">Not shown in this template.</span>
          )}
        </label>

        <label className="flex flex-col gap-1.5 max-w-xs">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#1E2E28]">Label · {destLabel}</span>
            {state.labelText !== template.defaultLabel && (
              <button
                type="button"
                onClick={() => onUpdate({ labelText: template.defaultLabel })}
                className="text-[11px] font-semibold text-[#00685A] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
          <input
            type="text"
            maxLength={40}
            value={state.labelText}
            onChange={(e) => onUpdate({ labelText: e.target.value })}
            placeholder={template.defaultLabel}
            className="w-full rounded-xl bg-[#F2F6F4] border border-[#E0E8E3] px-3.5 py-2.5 text-[13.5px] text-[#101815] focus:bg-white focus:border-[#00685A] transition-colors"
          />
          <span className="text-[11px] text-[#73847C]">
            Shown on the card badge or QR tag. Use Move on the preview to reposition.
          </span>
        </label>
      </div>
    </div>
  );
};
