/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Plus, Minus, Check, ArrowRight, Shield, Heart, Eye } from 'lucide-react';
import { HouseholdProfile } from '../types';
import { CIRCUMSTANCE_OPTIONS } from '../data';

interface Page1ProfileProps {
  householdProfile: HouseholdProfile;
  onChangeHouseholdProfile: (profile: HouseholdProfile) => void;
  onStartSimulation: () => void;
}

export const Page1Profile: React.FC<Page1ProfileProps> = ({
  householdProfile,
  onChangeHouseholdProfile,
  onStartSimulation
}) => {
  // Always scroll to top when Profile screen is viewed
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const handleSetSize = (newSize: number) => {
    onChangeHouseholdProfile({
      ...householdProfile,
      size: Math.max(1, Math.min(12, newSize))
    });
  };

  const handleToggleCircumstance = (opt: string) => {
    if (opt === 'None of the above') {
      onChangeHouseholdProfile({
        ...householdProfile,
        circumstances: []
      });
      return;
    }

    const current = householdProfile.circumstances.filter(c => c !== 'None of the above');
    const exists = current.includes(opt);
    const updated = exists ? current.filter(c => c !== opt) : [...current, opt];

    onChangeHouseholdProfile({
      ...householdProfile,
      circumstances: updated
    });
  };

  const isNoneSelected = householdProfile.circumstances.length === 0;

  return (
    <div className="flex flex-col pb-24 max-w-md mx-auto px-4 pt-2">
      {/* Hero Badge */}
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-[#EE2A24] font-black text-xs uppercase tracking-wider">
          <Shield className="w-3.5 h-3.5 fill-[#EE2A24]" />
          British Red Cross resilience tracker
        </span>
      </div>

      {/* Hero Image for Flooding Above Title */}
      <div className="w-full h-56 sm:h-64 rounded-2xl bg-zinc-900 border border-zinc-200 overflow-hidden mb-4 relative flex items-center justify-center shadow-xs">
        <div className="w-full h-full overflow-hidden relative">
          <img
            src="/assets/illustrations/flooding.png"
            alt="Household flood preparedness scenario"
            className="w-full h-full object-cover object-top transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/85 backdrop-blur-xs text-white text-xs font-black tracking-wide shadow-xs">
          3-day flood simulation
        </div>
      </div>

      {/* Main Title & Action-Oriented Brief */}
      <div className="mb-4">
        <h1 className="font-display font-black text-2xl sm:text-3xl text-zinc-950 tracking-tight leading-tight">
          Ready, set, prepare: flooding
          <span className="block text-lg sm:text-xl font-extrabold text-zinc-900 mt-1">
            Test your household preparedness
          </span>
        </h1>

        <div className="mt-3 p-4 rounded-2xl bg-red-50/90 border-2 border-red-200">
          <p className="font-black text-base text-[#EE2A24] leading-snug">
            Are you prepared for 3 days?
          </p>
          <p className="font-medium text-xs sm:text-[13px] text-zinc-950 mt-1 leading-relaxed">
            See if your household can manage 3 days with rising floodwater, utility disruptions, or sudden evacuation.
          </p>
        </div>
      </div>

      {/* Flood Resilience Box - Focused on Aware, Prepare, Care */}
      <div className="bg-[#EAF7EE] rounded-2xl border-2 border-[#B7E7C4] p-4 shadow-xs mb-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2.5 py-0.5 rounded-full bg-[#188038] text-white text-[10px] font-black uppercase tracking-wider">
            Flood scenario
          </span>
          <span className="text-xs font-black text-zinc-950">
            Aware, prepare, care
          </span>
        </div>

        <p className="text-xs text-zinc-950 font-bold leading-relaxed mb-3">
          Flood resilience starts with three simple actions:
        </p>

        <div className="space-y-2 mb-3">
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#B7E7C4] text-xs shadow-2xs">
            <Eye className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-zinc-950">Aware:</span>
              <span className="text-zinc-900 font-semibold ml-1">understand your flood risk, know the signs of flooding and stay informed through trusted warnings and alerts.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#B7E7C4] text-xs shadow-2xs">
            <Shield className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-zinc-950">Prepare:</span>
              <span className="text-zinc-900 font-semibold ml-1">take practical steps to protect yourself, your household and the things that matter most.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#B7E7C4] text-xs shadow-2xs">
            <Heart className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-zinc-950">Care:</span>
              <span className="text-zinc-900 font-semibold ml-1">recognise how flooding affects people differently and know how to support yourself and others safely.</span>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#B7E7C4] text-xs text-zinc-950 leading-relaxed font-bold shadow-2xs">
          Together, these actions help build safer, more resilient households and communities.
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-display font-black text-xs text-zinc-950 uppercase tracking-wider mb-1">
          TEST YOUR HOUSEHOLD
        </h3>
        <p className="text-xs text-zinc-900 font-bold">
          How prepared is your household for a flood emergency?
        </p>
      </div>

      {/* Household Size Counter matching image */}
      <div className="bg-white rounded-2xl border-2 border-zinc-200 p-4 shadow-xs mb-4">
        <div className="flex items-center justify-between">
          <div className="pr-3">
            <h4 className="font-display font-black text-xs text-zinc-950 uppercase tracking-wider">
              HOUSEHOLD SIZE
            </h4>
            <p className="text-xs text-zinc-900 font-medium mt-1 leading-snug">
              This calculates your critical water needs (minimum {householdProfile.size * 6} litres for 3 days).
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleSetSize(householdProfile.size - 1)}
              disabled={householdProfile.size <= 1}
              className="w-11 h-11 rounded-full border-2 border-zinc-400 bg-white text-zinc-950 flex items-center justify-center hover:border-[#BA1510] hover:text-[#BA1510] disabled:opacity-30 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              type="button"
              aria-label="Decrease household members by 1"
            >
              <Minus className="w-5 h-5 stroke-[3px]" />
            </button>
            <span
              aria-live="polite"
              aria-atomic="true"
              className="font-display font-black text-xl text-zinc-950 min-w-6 text-center"
            >
              {householdProfile.size}
            </span>
            <button
              onClick={() => handleSetSize(householdProfile.size + 1)}
              disabled={householdProfile.size >= 12}
              className="w-11 h-11 rounded-full border-2 border-zinc-400 bg-white text-zinc-950 flex items-center justify-center hover:border-[#BA1510] hover:text-[#BA1510] disabled:opacity-30 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              type="button"
              aria-label="Increase household members by 1"
            >
              <Plus className="w-5 h-5 stroke-[3px]" />
            </button>
          </div>
        </div>
      </div>

      {/* Household Circumstances Checkboxes matching image */}
      <div className="bg-white rounded-2xl border-2 border-zinc-200 p-4 shadow-xs mb-5">
        <div className="mb-2">
          <h4 className="font-display font-black text-xs text-zinc-950 uppercase tracking-wider mb-1">
            HOUSEHOLD PROFILE
          </h4>
          <p className="text-xs text-zinc-900 font-medium leading-snug">
            Floods affect households differently. Select any circumstances that apply to you to receive tailored guidance:
          </p>
        </div>

        <div className="space-y-2 mt-3" role="group" aria-label="Household circumstances">
          {CIRCUMSTANCE_OPTIONS.map((circ) => {
            const isNone = circ === 'None of the above';
            const isSelected = isNone ? isNoneSelected : householdProfile.circumstances.includes(circ);

            return (
              <div
                key={circ}
                role="checkbox"
                aria-checked={isSelected}
                tabIndex={0}
                onClick={() => handleToggleCircumstance(circ)}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    handleToggleCircumstance(circ);
                  }
                }}
                className={`flex items-start gap-3 p-3.5 rounded-xl border-2 transition-all cursor-pointer min-h-[48px] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-black ${
                  isSelected
                    ? isNone
                      ? 'bg-zinc-100 border-zinc-900 text-zinc-950 font-bold'
                      : 'bg-red-50/90 border-[#BA1510] text-zinc-950 shadow-xs'
                    : 'bg-white border-zinc-300 hover:border-zinc-500 text-zinc-950 font-medium'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isSelected
                      ? isNone
                        ? 'bg-zinc-900 border-zinc-900 text-white'
                        : 'bg-[#BA1510] border-[#BA1510] text-white'
                      : 'border-zinc-500 bg-white'
                  }`}
                  aria-hidden="true"
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                </div>

                <div className="flex-1">
                  <span className="text-xs font-bold leading-tight block text-zinc-950">
                    {circ}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* British Red Cross Guidance Notice */}
      <div className="p-4 bg-red-50/90 rounded-2xl border-2 border-red-300 text-xs text-zinc-950 mb-6 flex items-start gap-3">
        <div className="w-5 h-5 rounded-full bg-[#BA1510] text-white flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
          <Heart className="w-3 h-3 fill-white" />
        </div>
        <p className="text-xs leading-relaxed text-zinc-950 font-semibold">
          <strong className="text-zinc-950 font-black">British Red Cross guidance:</strong> The advice given throughout aligns with British Red Cross emergency preparedness guidelines.
        </p>
      </div>

      {/* Begin Day 1 Button matching image_5385384e.png */}
      <button
        onClick={onStartSimulation}
        className="w-full min-h-[48px] py-4 px-6 bg-[#BA1510] hover:bg-[#9B110C] text-white font-black text-sm sm:text-base rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-black"
        type="button"
      >
        <span>Begin Day 1: Water is rising</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
