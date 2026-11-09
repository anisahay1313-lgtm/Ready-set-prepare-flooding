/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  ShieldAlert,
  RotateCcw
} from 'lucide-react';
import { HouseholdProfile, OutageCategory } from '../types';
import { getActiveTrackerItems, getDayNarrative, CATEGORY_METADATA } from '../data';
import { FloodAlertTriangle } from './FloodAlertTriangle';

interface DaySimulationProps {
  day: 1 | 2 | 3;
  householdProfile: HouseholdProfile;
  checkedItemIds: string[];
  onToggleItem: (id: string) => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
}

export const DaySimulation: React.FC<DaySimulationProps> = ({
  day,
  householdProfile,
  checkedItemIds,
  onToggleItem,
  onNext,
  onPrev,
  onReset
}) => {
  const narrative = getDayNarrative(day, householdProfile);
  const activeItems = getActiveTrackerItems(householdProfile);
  const dayItems = activeItems.filter(item => item.day === day);
  const checkedInDayCount = dayItems.filter(item => checkedItemIds.includes(item.id)).length;
  const remainingCount = dayItems.length - checkedInDayCount;

  // Ensure page strictly starts at the top for every day/scenario transition
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    scrollToTop();
    const frameId = requestAnimationFrame(scrollToTop);
    const timer = setTimeout(scrollToTop, 25);
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timer);
    };
  }, [day]);

  // Track expanded "Why it matters" items
  const [expandedWhy, setExpandedWhy] = useState<Record<string, boolean>>({});

  const toggleWhy = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedWhy(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handlePrevClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    onPrev();
  };

  const handleNextClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    onNext();
  };

  // Group items by category: aware, prepare, care
  const availableCategories: OutageCategory[] = ['aware', 'prepare', 'care'];
  const categoriesInDay = availableCategories.filter(cat =>
    dayItems.some(i => i.category === cat)
  );

  return (
    <div className="flex flex-col pb-28 max-w-md mx-auto px-4 pt-2">
      {/* Top Navigation & Status Bar */}
      <div className="flex items-center justify-between mb-3 gap-2">
        <button
          onClick={handlePrevClick}
          className="text-xs font-black text-zinc-950 hover:text-[#BA1510] flex items-center gap-1 cursor-pointer py-2 px-2.5 min-h-[44px] rounded-lg hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          type="button"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-zinc-950" />
          <span>{day === 1 ? 'Profile' : `Day ${day - 1}`}</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs font-black text-zinc-950 uppercase tracking-wider bg-white px-3 py-1.5 rounded-full border border-zinc-200 shadow-2xs" aria-live="polite">
          <span>DAY {day} OF 3</span>
          <span className="text-zinc-400">•</span>
          <span className="text-[#BA1510]">{checkedInDayCount}/{dayItems.length} READY</span>
        </div>

        <button
          onClick={onReset}
          className="text-xs font-black text-zinc-900 hover:text-[#BA1510] flex items-center gap-1 cursor-pointer py-2 px-3 min-h-[44px] rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 transition-colors shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          type="button"
          title="Reset assessment and start over"
          aria-label="Reset assessment and start over"
        >
          <RotateCcw className="w-3.5 h-3.5 text-zinc-900" />
          <span>Reset</span>
        </button>
      </div>

      {/* Scenario Narrative Container matching Outages layout with Alert Icon */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        key={`day-narrative-${day}`}
        className="bg-[#EAF7EE] rounded-3xl border-2 border-[#B7E7C4] p-5 shadow-xs mb-5 overflow-hidden"
      >
        <div className="flex items-center justify-between mb-3 gap-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#0B461E] text-white font-black text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-2xs">
              <ShieldAlert className="w-3.5 h-3.5" />
              {narrative.badge}
            </span>

            {/* Official UK Flood Warning Alert Icon & Level */}
            <span className="px-2.5 py-1 rounded-full bg-white border border-[#B7E7C4] text-zinc-950 font-black text-xs tracking-wide uppercase flex items-center gap-1.5 shadow-2xs">
              <FloodAlertTriangle level={day} className="w-4 h-4 shrink-0" />
              <span>{narrative.alertLevel}</span>
            </span>
          </div>

          <span className="text-xs font-black text-zinc-950 flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-full border border-[#B7E7C4] shadow-2xs shrink-0">
            <Clock className="w-3.5 h-3.5 text-[#0B461E]" />
            {narrative.timeframe}
          </span>
        </div>

        <div className="mb-2.5">
          <h2 className="font-display font-black text-xl text-zinc-950 tracking-tight leading-snug">
            {narrative.title}
          </h2>
          <div className="flex items-center gap-1.5 mt-0.5 text-xs font-extrabold text-[#0B461E]">
            <span className={`w-2.5 h-2.5 rounded-full ${day === 1 ? 'bg-amber-600' : day === 2 ? 'bg-amber-700' : 'bg-red-700'}`} />
            <span>{narrative.alertTagline}</span>
          </div>
        </div>

        <p className="text-xs sm:text-[13px] text-zinc-950 leading-relaxed mb-4 font-semibold">
          {narrative.situation}
        </p>

        <div className="pt-3 border-t border-[#B7E7C4] text-xs font-black text-zinc-950">
          <span>{narrative.instruction}</span>
        </div>
      </motion.div>

      {/* Checklist Sections Grouped by AWARE, PREPARE, CARE */}
      <div className="space-y-6">
        {categoriesInDay.map(categoryKey => {
          const categoryMeta = CATEGORY_METADATA[categoryKey];
          const itemsInCategory = dayItems.filter(i => i.category === categoryKey);

          // Category Header Color Styles (WCAG AAA Contrast > 7:1)
          const lineTheme =
            categoryKey === 'aware'
              ? { text: 'text-[#075985]', border: 'border-sky-500', bar: 'bg-sky-600' }
              : categoryKey === 'prepare'
              ? { text: 'text-[#78350F]', border: 'border-amber-500', bar: 'bg-amber-600' }
              : { text: 'text-[#064E3B]', border: 'border-emerald-500', bar: 'bg-emerald-600' };

          return (
            <div key={categoryKey} className="space-y-2.5">
              {/* Category Divider Header */}
              <div className="flex items-center gap-2 pt-1">
                <span className={`text-xs font-black uppercase tracking-widest ${lineTheme.text}`}>
                  {categoryMeta.label}
                </span>
                <div className={`h-[2px] flex-1 ${lineTheme.bar} opacity-40 rounded-full`} />
                <span className="text-xs font-bold text-zinc-900">
                  {itemsInCategory.filter(i => checkedItemIds.includes(i.id)).length}/{itemsInCategory.length}
                </span>
              </div>

              {/* Items in Category */}
              <div className="space-y-2" role="group" aria-label={`${categoryMeta.label} stage items`}>
                {itemsInCategory.map(item => {
                  const isChecked = checkedItemIds.includes(item.id);
                  const isWhyExpanded = expandedWhy[item.id] || false;

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      role="checkbox"
                      aria-checked={isChecked}
                      tabIndex={0}
                      onClick={() => onToggleItem(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault();
                          onToggleItem(item.id);
                        }
                      }}
                      className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer relative min-h-[48px] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-black ${
                        isChecked
                          ? 'bg-[#EAF7EE] border-[#0B461E] shadow-xs'
                          : 'bg-white border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50/70'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Checkbox */}
                        <div
                          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isChecked
                              ? 'bg-[#0B461E] border-[#0B461E] text-white shadow-xs'
                              : 'border-zinc-400 bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                        </div>

                        {/* Item Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-display font-black text-xs sm:text-[13px] text-zinc-950 leading-snug">
                              {item.title}
                            </h4>

                            {/* Dropdown Chevron to view why it matters with 44px touch target */}
                            <div className="flex items-center shrink-0 -mr-1">
                              <button
                                onClick={(e) => toggleWhy(item.id, e)}
                                className="min-w-[44px] min-h-[44px] p-2 text-zinc-800 hover:text-black cursor-pointer rounded-lg hover:bg-zinc-100 transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                                type="button"
                                aria-expanded={isWhyExpanded}
                                aria-controls={`why-desc-${item.id}`}
                                aria-label={`Toggle explanation: why ${item.title} matters`}
                              >
                                {isWhyExpanded ? (
                                  <ChevronUp className="w-4 h-4 text-zinc-950" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 text-zinc-950" />
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Expandable Why It Matters Box with ARIA region */}
                          <AnimatePresence>
                            {isWhyExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.18 }}
                                className="overflow-hidden"
                              >
                                <div
                                  id={`why-desc-${item.id}`}
                                  role="region"
                                  aria-label={`Why ${item.title} matters`}
                                  className="p-3 bg-zinc-50 border border-zinc-200 rounded-xl mt-2 text-xs text-zinc-950 leading-relaxed font-medium"
                                >
                                  <span className="font-black text-zinc-950 uppercase tracking-wider block text-[10px] mb-1">
                                    Why it matters
                                  </span>
                                  {item.whyItMatters}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Navigation matching user design */}
      <div className="mt-8 pt-4 border-t border-zinc-200">
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrevClick}
            className="min-h-[48px] py-3.5 px-6 rounded-2xl bg-white border-2 border-zinc-300 hover:border-zinc-400 text-zinc-950 font-black text-sm hover:bg-zinc-50 shadow-2xs cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-black"
            type="button"
          >
            Back
          </button>

          <button
            onClick={handleNextClick}
            className="flex-1 min-h-[48px] py-3.5 px-6 rounded-2xl bg-[#BA1510] hover:bg-[#9B110C] text-white font-black text-sm sm:text-base shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-black"
            type="button"
          >
            <span>
              {day === 1
                ? 'Continue to Day 2'
                : day === 2
                ? 'Continue to Day 3'
                : 'View Results & Resilience Plan'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
