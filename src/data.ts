/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  TrackerItem,
  HouseholdProfile,
  ScoreReport,
  CategoryScore,
  DiagnosticResult,
  TailoredAlert,
  OutageCategory
} from './types';

export const CIRCUMSTANCE_OPTIONS = [
  'I rely on powered medical equipment',
  'I care for someone who relies on powered medical equipment',
  'I am over 65',
  'I live alone',
  'I have limited mobility',
  'I own a vehicle',
  'I have pets',
  'I have children in the household',
  'I live in a flood-risk area',
  'I live in a rural location',
  'I live on a ground floor / have a basement',
  'None of the above'
];

export const CATEGORY_METADATA: Record<OutageCategory, { label: string; icon: string; color: string }> = {
  aware: { label: 'Aware', icon: 'Eye', color: 'text-sky-600 border-sky-400 bg-sky-50' },
  prepare: { label: 'Prepare', icon: 'Shield', color: 'text-amber-600 border-amber-400 bg-amber-50' },
  care: { label: 'Care', icon: 'Heart', color: 'text-emerald-600 border-emerald-400 bg-emerald-50' }
};

export const RAW_TRACKER_ITEMS: TrackerItem[] = [
  // ================= DAY 1: FLOOD ALERT (Water is rising) =================
  // Aware
  {
    id: 'signed_flood_alerts',
    day: 1,
    category: 'aware',
    categoryLabel: 'Aware',
    title: 'Signed up for flood warnings',
    whyItMatters: 'Free flood warnings from the Met Office give you early notice by phone, text, or email so you have time to act before water reaches your home.',
    priority: 'Critical',
    cost: 'Free',
    points: 4
  },
  {
    id: 'flood_risk_address',
    day: 1,
    category: 'aware',
    categoryLabel: 'Aware',
    title: 'Knowledge of my home’s flood risk',
    whyItMatters: 'Knowing whether water is likely to arrive from surface runoff, overflowing roadside drains, or rivers helps you take the right precautions.',
    priority: 'Critical',
    cost: 'Free',
    points: 4
  },
  {
    id: 'flood_warnings',
    day: 1,
    category: 'aware',
    categoryLabel: 'Aware',
    title: 'Knowledge of where to check flood warnings',
    whyItMatters: 'Checking Met Office alerts early gives you the earliest window to prepare calmly before roads flood and drains back up.',
    priority: 'Critical',
    cost: 'Free',
    points: 4
  },

  // Prepare
  {
    id: 'deflated_ball_bought',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'A deflated football and waterproof aluminium tape ready',
    whyItMatters: 'Having a deflated ball ready allows you to block ground-floor toilets to stop foul sewage backflow, while waterproof aluminium tape seals door frames and airbrick gaps.',
    priority: 'High',
    cost: 'Low £',
    points: 3
  },
  {
    id: 'mains_power_shutoff',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Knowledge of how to turn off electricity, gas and water',
    whyItMatters: 'Knowing where your main stopcock, gas valve, and fuse box are lets you isolate utilities quickly in the dark before floodwater enters.',
    priority: 'Critical',
    cost: 'Free',
    points: 4
  },
  {
    id: 'home_photographed',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Photos of your home and belongings for insurance',
    whyItMatters: 'Clear photos of your rooms, furniture, and valuables taken before any flood damage make insurance claims much faster and easier to settle.',
    priority: 'High',
    cost: 'Free',
    points: 3
  },
  {
    id: 'important_docs_copied',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Copies of important documents in a waterproof bag',
    whyItMatters: 'Passports, insurance papers, birth certificates, and medical lists stay safe and dry in a waterproof pouch if you need to leave quickly.',
    priority: 'Critical',
    cost: 'Free',
    points: 4
  },
  {
    id: 'water_packed',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Bottled drinking water packed — 6 litres for 2',
    whyItMatters: 'Floods can cut tap water or contaminate pipes with sewage; at least 3 litres per person per day is vital for drinking and basic hygiene.',
    priority: 'Critical',
    cost: 'Low £',
    points: 5,
    priorityHouseholdNeed: true
  },
  {
    id: 'long_life_food',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Non-perishable food packed',
    whyItMatters: 'Ready-to-eat food keeps your household fed if cooking appliances are cut off and local shops are closed or flooded.',
    priority: 'High',
    cost: 'Mod ££',
    points: 4
  },
  {
    id: 'phone_powerbank',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Phone and portable power bank charged and packed',
    whyItMatters: 'Keeps you connected to family, weather warnings, and emergency responders even if mains electricity fails for days.',
    priority: 'Critical',
    cost: 'Low–mod £',
    points: 4
  },
  {
    id: 'first_aid_kit',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'First aid kit packed',
    whyItMatters: 'Treats cuts, scratches, and minor injuries when emergency responders and local pharmacies cannot easily reach you.',
    priority: 'Critical',
    cost: 'Low £',
    points: 4
  },
  {
    id: 'medication_packed',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Essential medicines packed',
    whyItMatters: 'Flooding cuts off road access to chemists and GP surgeries; having several days of repeat prescriptions ready is vital.',
    priority: 'Critical',
    cost: 'Free',
    points: 5,
    priorityHouseholdNeed: true
  },
  {
    id: 'torch_packed',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Torch and spare batteries packed',
    whyItMatters: 'Provides safe lighting during power cuts without the fire and gas explosion risks of using candles.',
    priority: 'Critical',
    cost: 'Low £',
    points: 4
  },
  {
    id: 'radio_packed',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Battery or wind-up radio packed',
    whyItMatters: 'Local radio stations broadcast critical emergency advice, shelter locations, and road closures when mobile networks fail.',
    priority: 'Critical',
    cost: 'Mod ££',
    points: 4
  },
  {
    id: 'warm_clothing',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Warm clothes, blankets and waterproofs packed',
    whyItMatters: 'Floodwater is freezing cold; warm dry layers, waterproof jackets, and blankets protect against hypothermia if you must evacuate.',
    priority: 'High',
    cost: 'Low £',
    points: 3
  },
  {
    id: 'lighter_packed',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Waterproof lighter or matches packed',
    whyItMatters: 'Gives you a reliable, safe way to light outdoor camping stoves or emergency gear once in a safe, ventilated location.',
    priority: 'Recommended',
    cost: 'Low £',
    points: 2
  },
  {
    id: 'camping_stove',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Camping stove and fuel ready',
    whyItMatters: 'Allows you to boil water and heat meals outdoors if household gas and electric supplies are switched off or interrupted.',
    priority: 'Recommended',
    cost: 'Mod ££',
    points: 2
  },
  {
    id: 'keys_cash',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Spare keys and emergency cash packed',
    whyItMatters: 'Card readers and cash machines stop working during power cuts, and spare keys ensure everyone can get back in.',
    priority: 'Critical',
    cost: 'Free',
    points: 4
  },
  {
    id: 'sanitiser_packed',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Hand sanitiser and wet wipes packed',
    whyItMatters: 'Floodwater carries harmful bacteria and raw sewage; clean hands prevent stomach bugs and wound infections.',
    priority: 'Recommended',
    cost: 'Low £',
    points: 2
  },
  {
    id: 'whistle_packed',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Whistle to signal for help packed',
    whyItMatters: 'A whistle carries much further than your voice and saves your energy if you ever need to signal for rescue in bad weather.',
    priority: 'Recommended',
    cost: 'Low £',
    points: 2
  },
  {
    id: 'personal_choice_item',
    day: 1,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Comfort items for children or pets packed',
    whyItMatters: 'A favourite toy, puzzle, or pet blanket brings reassurance and helps reduce anxiety during a stressful emergency.',
    priority: 'Recommended',
    cost: 'Free',
    points: 2
  },

  // Care
  {
    id: 'neighbours_warned',
    day: 1,
    category: 'care',
    categoryLabel: 'Care',
    title: 'A plan to check on neighbours at risk',
    whyItMatters: 'Checking on older neighbours or those living alone ensures they receive warnings and have help preparing in time.',
    priority: 'High',
    cost: 'Free',
    points: 4
  },

  // ================= DAY 2: FLOOD WARNING (Flooding is expected) =================
  // Aware
  {
    id: 'flood_protection_identified',
    day: 2,
    category: 'aware',
    categoryLabel: 'Aware',
    title: 'Keep monitoring flood warnings and local water levels',
    whyItMatters: 'Flash flooding can escalate in minutes; staying updated tells you whether water is heading for your street so you can act before routes close.',
    priority: 'High',
    cost: 'Free',
    points: 4
  },

  // Prepare
  {
    id: 'home_protection_deployed',
    day: 2,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Flood barriers, sandbags, or airbrick covers fitted in place',
    whyItMatters: 'Fitting barriers and covering low airbricks before water reaches your threshold stops dirty runoff seeping into floor voids and cavity walls.',
    priority: 'High',
    cost: 'Varies',
    points: 4
  },
  {
    id: 'deflated_ball_toilets',
    day: 2,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Deflated football placed in ground-floor toilet and pumped up',
    whyItMatters: 'Flooding forces dirty sewage backwards through ground-floor waste pipes. Pumping up a ball inside the toilet bend blocks toxic backflow into your home.',
    priority: 'Recommended',
    cost: 'Low £',
    points: 3
  },
  {
    id: 'aluminium_tape_doors',
    day: 2,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Waterproof aluminium tape sealed around doorframes and gaps',
    whyItMatters: 'Heavy-duty waterproof aluminium tape seals the small gaps around low door frames and masonry where floodwater seeps through.',
    priority: 'High',
    cost: 'Low £',
    points: 3
  },
  {
    id: 'belongings_upstairs',
    day: 2,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Valuables, electronics and sentimental items moved upstairs',
    whyItMatters: 'Carrying photos, documents, rugs, and electricals upstairs or raising them off the floor protects irreplaceable items from muddy floodwater.',
    priority: 'High',
    cost: 'Free',
    points: 4
  },
  {
    id: 'vehicles_moved',
    day: 2,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Vehicles moved to higher ground',
    whyItMatters: 'Just 30cm of moving water can float a car. Parking on higher ground away from dipped kerbs prevents your vehicle from being written off.',
    priority: 'High',
    cost: 'Free',
    points: 4
  },
  {
    id: 'emergency_numbers_accessible',
    day: 2,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Emergency contacts and insurance details kept to hand',
    whyItMatters: 'Having policy numbers and local emergency helplines written down saves crucial time if you have to leave quickly.',
    priority: 'High',
    cost: 'Free',
    points: 4
  },
  {
    id: 'evacuation_prepared',
    day: 2,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Agreed evacuation plan and place to stay',
    whyItMatters: 'Knowing where you will go (friends, relatives, or council shelter) prevents panic and delays if emergency services advise leaving.',
    priority: 'Critical',
    cost: 'Free',
    points: 5,
    priorityHouseholdNeed: true
  },
  {
    id: 'council_housing_contact',
    day: 2,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Council emergency housing contact details noted',
    whyItMatters: 'Your local council arranges emergency shelter, transport, and temporary accommodation if your home becomes uninhabitable.',
    priority: 'Recommended',
    cost: 'Free',
    points: 3
  },

  // Care
  {
    id: 'at_risk_safety',
    day: 2,
    category: 'care',
    categoryLabel: 'Care',
    title: 'Safety plan for household members at risk and pets',
    whyItMatters: 'Ensures transport, repeat medicines, pet carriers, and mobility aids are ready well before floodwater blocks local pavements.',
    priority: 'Critical',
    cost: 'Free',
    points: 5,
    priorityHouseholdNeed: true
  },
  {
    id: 'neighbours_check_list',
    day: 2,
    category: 'care',
    categoryLabel: 'Care',
    title: 'List of neighbours who might need extra help',
    whyItMatters: 'A quick phone call or knock on the door ensures neighbours at risk have emergency supplies and a safe way out.',
    priority: 'Critical',
    cost: 'Free',
    points: 4
  },

  // ================= DAY 3: SEVERE FLOOD WARNING (There is danger to life) =================
  // Aware
  {
    id: 'emergency_advice_followed',
    day: 3,
    category: 'aware',
    categoryLabel: 'Aware',
    title: 'Follow emergency service instructions immediately',
    whyItMatters: 'First responders have real-time information on flooded roads, safe exits, and hazards; following their directions saves lives.',
    priority: 'Critical',
    cost: 'Free',
    points: 5,
    priorityHouseholdNeed: true
  },

  // Prepare
  {
    id: 'utilities_switched_off',
    day: 3,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Electricity, gas and water switched off, if safe to do so',
    whyItMatters: 'Turning off mains supplies prevents electrical fires, explosions, and dirty water entering domestic plumbing. Never touch switches if standing in water.',
    priority: 'Critical',
    cost: 'Free',
    points: 5
  },
  {
    id: 'route_higher_ground',
    day: 3,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Safe route to higher ground or upper floors identified',
    whyItMatters: 'Fast-rising flash floods can trap you downstairs in moments; moving upstairs with your grab bag keeps you safe while waiting for help.',
    priority: 'Critical',
    cost: 'Free',
    points: 5
  },
  {
    id: 'floodwater_avoided',
    day: 3,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Strict rule to stay out of all floodwater (never walk or drive through)',
    whyItMatters: 'Just 15cm of fast-flowing water can knock an adult off their feet, and 30cm moves a car. Floodwater conceals missing manhole covers, sharp debris, and live electricity.',
    priority: 'Critical',
    cost: 'Free',
    points: 5
  },
  {
    id: 'children_kept_away',
    day: 3,
    category: 'prepare',
    categoryLabel: 'Prepare',
    title: 'Children and pets kept strictly away from floodwater',
    whyItMatters: 'Floodwater carries raw sewage, rat urine (Weil’s disease), sharp rubbish, and hidden currents that pose severe health and drowning hazards.',
    priority: 'Critical',
    cost: 'Free',
    points: 5
  },

  // Care
  {
    id: 'call_999',
    day: 3,
    category: 'care',
    categoryLabel: 'Care',
    title: '999 called immediately if anyone is in danger',
    whyItMatters: 'If someone is trapped, injured, or in immediate life-threatening danger, call 999 for fire and rescue teams.',
    priority: 'Critical',
    cost: 'Free',
    points: 5
  },
  {
    id: 'food_touched_disposed',
    day: 3,
    category: 'care',
    categoryLabel: 'Care',
    title: 'Throw away any food or medicine touched by floodwater',
    whyItMatters: 'Floodwater carries toxic sewage that penetrates cardboard, screw tops, and tin cans; consuming contaminated items causes severe illness.',
    priority: 'Critical',
    cost: 'Free',
    points: 4
  },
  {
    id: 'safe_water_used',
    day: 3,
    category: 'care',
    categoryLabel: 'Care',
    title: 'Only bottled or confirmed-safe water used for drinking and cooking',
    whyItMatters: 'Mains tap water may be contaminated by broken water mains or sewage; drink only sealed bottled water until declared safe.',
    priority: 'Critical',
    cost: 'Low £',
    points: 5
  },
  {
    id: 'post_flood_wellbeing',
    day: 3,
    category: 'care',
    categoryLabel: 'Care',
    title: 'Knowledge of where to get emotional support (e.g. NHS 111 / Red Cross)',
    whyItMatters: 'Flooding is a traumatic experience; reaching out to NHS 111 or British Red Cross community teams provides vital wellbeing support during recovery.',
    priority: 'Recommended',
    cost: 'Free',
    points: 3
  },
  {
    id: 'info_shared',
    day: 3,
    category: 'care',
    categoryLabel: 'Care',
    title: 'Sharing this flood plan with family and friends',
    whyItMatters: 'Letting relatives know you are safe prevents worry and helps other households in the community prepare for rising water.',
    priority: 'Recommended',
    cost: 'Free',
    points: 3
  }
];

export function getActiveTrackerItems(profile?: HouseholdProfile): TrackerItem[] {
  const householdSize = profile?.size || 2;
  const litres = householdSize * 3; // 3L per person benchmark for 72hr evacuation / flood pack
  const isRural = profile?.circumstances?.some(c => c.toLowerCase().includes('rural')) || false;

  const items = RAW_TRACKER_ITEMS.map(item => {
    if (item.id === 'water_packed') {
      return {
        ...item,
        title: `Bottled drinking water packed — ${litres} litres for ${householdSize}`
      };
    }
    return item;
  });

  if (isRural) {
    items.push({
      id: 'rural_isolation_supplies',
      day: 2,
      category: 'prepare',
      categoryLabel: 'Prepare',
      title: 'Alternative rural route and extra supplies ready',
      whyItMatters: 'Sunken country lanes, ditches, and small bridges flood early; knowing secondary routes keeps you from being stranded without supplies.',
      priority: 'Critical',
      cost: 'Free',
      points: 5,
      priorityHouseholdNeed: true
    });
  }

  return items;
}

export const DAY_NARRATIVES = {
  1: {
    badge: 'DAY 1',
    alertLevel: 'Flood alert',
    alertTagline: 'Flooding is possible. Be prepared.',
    timeframe: 'Hour 0 – 24',
    title: 'Water is rising',
    situation: "It has been raining heavily without a break for hours. Puddles are turning into pools on the street, and water is starting to back up over pavements and driveways because the roadside drains can't cope. You don't need to live near a river for this to happen — sudden flash flooding can hit any neighbourhood. The Met Office has issued a Flood alert. Flooding is possible: keep an eye on updates, pack a grab bag with essentials, clear any leaves off outside drains, and make sure everyone in your home knows what to do if water creeps closer.",
    instruction: 'If this was your household, what would you do or have in place?'
  },
  2: {
    badge: 'DAY 2',
    alertLevel: 'Flood warning',
    alertTagline: 'Flooding is expected. Act now.',
    timeframe: 'Hour 24 – 48',
    title: 'Flooding is expected',
    situation: "The heavy rain kept going through the night, and now it is getting serious. Street drains are overflowing, and muddy water is creeping up garden paths right towards front doors. Inside, downstairs toilets are beginning to gurgle and bubble — a warning that dirty sewage could back up through the pipes. Driving is dangerous, with deep water hiding kerbs and blocking local junctions. The Met Office and emergency services have escalated to a Flood warning. Flooding is expected: act now to block doorways and toilets, move sentimental items upstairs, look after pets, and be ready to leave if told to.",
    instruction: 'If this was your household, what would you do or have in place?'
  },
  3: {
    badge: 'DAY 3',
    alertLevel: 'Severe flood warning',
    alertTagline: 'Danger to life. Act immediately.',
    timeframe: 'Hour 48 – 72+',
    title: 'There is danger to life',
    situation: "The flooding is now fast, deep, and dangerous. Murky water is rushing down the street, popping heavy manhole covers and washing away bins and debris. Floodwater has started coming inside downstairs, and both the power and tap water have cut out. Emergency services have declared a Severe flood warning: there is an immediate danger to life. Stop trying to protect property now — personal safety comes first. Never try to walk or drive through floodwater (just 30cm of moving water can float a car). Head upstairs or to higher ground with your grab bag, and call 999 if anyone is in danger.",
    instruction: 'If this was your household, what would you do or have in place?'
  }
};

export function getDayNarrative(day: 1 | 2 | 3, profile?: HouseholdProfile) {
  const base = DAY_NARRATIVES[day];
  const isRural = profile?.circumstances?.some(c => c.toLowerCase().includes('rural'));

  if (!isRural) return base;

  if (day === 1) {
    return {
      ...base,
      situation: `${base.situation} If you live out in the countryside, remember that unlit country lanes and roadside ditches fill up fast, so getting into town or to the shops might get cut off much earlier than you think.`
    };
  }
  if (day === 2) {
    return {
      ...base,
      situation: `${base.situation} In rural areas, quiet lanes quickly turn into rushing streams and small bridges become impassable. You could be cut off for hours, so check your backup supplies and make sure you know an alternative way out.`
    };
  }
  if (day === 3) {
    return {
      ...base,
      situation: `${base.situation} Rural roads may be completely blocked by deep water or fallen branches, and it will take emergency responders much longer to reach you. Stay put on higher ground, look after each other, and save your phone battery in case you need to call 999.`
    };
  }
  return base;
}

export function calculateScore(checkedIds: string[], profile?: HouseholdProfile): ScoreReport {
  const activeItems = getActiveTrackerItems(profile);
  const strengths = activeItems.filter(item => checkedIds.includes(item.id));
  const gaps = activeItems.filter(item => !checkedIds.includes(item.id));

  const totalPoints = strengths.reduce((sum, item) => sum + item.points, 0);
  const maxPoints = activeItems.reduce((sum, item) => sum + item.points, 0);
  const score = maxPoints > 0 ? Math.min(100, Math.round((totalPoints / maxPoints) * 100)) : 0;

  // Estimated Coping Capacity in Days (0 to 3.0 Days)
  let daysResilience = 0;
  let daysLabel = '< 1 Day';
  let daysSummary = 'High risk from rising water and flood hazards';

  if (checkedIds.length === 0) {
    daysResilience = 0;
    daysLabel = '0 Days';
    daysSummary = 'No measures selected yet. Tick what you have ready to assess flood preparedness.';
  } else if (score >= 90) {
    daysResilience = 3.0;
    daysLabel = '3+ Days';
    daysSummary = 'Strong household flood plan across alerts, protection, evacuation, and safety.';
  } else if (score >= 70) {
    daysResilience = Math.round((2.0 + ((score - 70) / 20) * 0.9) * 10) / 10;
    daysLabel = `${daysResilience} Days`;
    daysSummary = 'Good multi-stage readiness; minor gaps in flood barriers, backup supplies, or route planning.';
  } else if (score >= 40) {
    daysResilience = Math.round((1.0 + ((score - 40) / 30) * 0.9) * 10) / 10;
    daysLabel = `${daysResilience} Days`;
    daysSummary = 'Copes with early alerts; faces severe strain as floodwater rises and evacuation becomes necessary.';
  } else {
    daysResilience = Math.max(0.5, Math.round(((score / 40) * 0.9) * 10) / 10);
    daysLabel = `${daysResilience} Day`;
    daysSummary = 'Initial emergency buffer only; critical gaps in safe water, power shutoff, or evacuation readying.';
  }

  // Category breakdown: Aware, Prepare, Care
  const categoryKeys: OutageCategory[] = ['aware', 'prepare', 'care'];

  const categories: CategoryScore[] = categoryKeys.map(cat => {
    const items = activeItems.filter(i => i.category === cat);
    const checkedCount = items.filter(i => checkedIds.includes(i.id)).length;
    const total = items.length;
    return {
      category: cat,
      label: CATEGORY_METADATA[cat].label,
      checked: checkedCount,
      total,
      percentage: total > 0 ? Math.round((checkedCount / total) * 100) : 0
    };
  });

  // Diagnostic Messaging in sentence case
  let diagnostic: DiagnosticResult;
  if (totalPoints >= 120) {
    diagnostic = {
      title: 'Strong household resilience',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      description: 'Your household is well prepared across alerts, home barriers, emergency packing, and community care. A few targeted steps will complete your plan.',
      level: 'strong'
    };
  } else if (totalPoints >= 60) {
    diagnostic = {
      title: 'Moderate preparedness — clear opportunities',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
      description: 'You have important initial steps ready, but rising water or sudden evacuation would test your household. A few simple actions will improve your safety.',
      level: 'moderate'
    };
  } else {
    diagnostic = {
      title: 'Significant preparedness gaps',
      badgeColor: 'bg-red-100 text-[#EE2A24] border-red-300',
      description: 'Your household currently lacks vital preparations for flood alerts and rising water. Starting with simple, free actions will quickly improve your safety.',
      level: 'action_needed'
    };
  }

  // Tailored alerts based on household profile
  const tailoredAlerts: TailoredAlert[] = [];
  if (profile) {
    const circs = profile.circumstances || [];

    if (circs.some(c => c.includes('powered medical equipment'))) {
      tailoredAlerts.push({
        type: 'Medical equipment',
        message: 'Flooding frequently cuts mains electricity. Ensure backup power supplies and register with utility priority service registers.',
        actionText: 'Keep backup power ready and notify local emergency services early if an evacuation warning is issued.',
        actionId: 'mains_power_shutoff'
      });
    }

    if (circs.some(c => c.includes('care for someone'))) {
      tailoredAlerts.push({
        type: 'Carer support',
        message: 'Floods can cut off road access without warning. Ensure care recipients have extra medications, supplies, and an early departure plan.',
        actionText: 'Review prescription reserves, emergency transport, and secondary care contacts.',
        actionId: 'medication_packed'
      });
    }

    if (circs.some(c => c.includes('live alone') || c.includes('over 65'))) {
      tailoredAlerts.push({
        type: 'Neighbour connection',
        message: 'Establish a buddy contact with a neighbour so someone knows to check on you if flood warnings are announced.',
        actionText: 'Exchange phone numbers with a nearby neighbour or local flood warden.',
        actionId: 'neighbours_warned'
      });
    }

    if (circs.some(c => c.includes('limited mobility'))) {
      tailoredAlerts.push({
        type: 'Mobility and evacuation',
        message: 'Leaving a flooded area takes longer with limited mobility. Plan your exit route early before roads or pavements become flooded.',
        actionText: 'Identify accessible routes to higher ground and register with your council for emergency assistance.',
        actionId: 'route_higher_ground'
      });
    }

    if (circs.some(c => c.includes('own a vehicle'))) {
      tailoredAlerts.push({
        type: 'Vehicle safety',
        message: 'Just 30cm of flowing floodwater can float a car. Move your vehicle to higher ground before water enters your street.',
        actionText: 'Never drive through floodwater. Relocate your vehicle to higher ground during the flood alert stage.',
        actionId: 'floodwater_avoided'
      });
    }

    if (circs.some(c => c.includes('pets'))) {
      tailoredAlerts.push({
        type: 'Pet safety',
        message: 'Pet carriers, leads, food, and medication must be ready to go in your emergency grab bag.',
        actionText: 'Ensure pets are microchipped and transport crates are easily accessible.',
        actionId: 'at_risk_safety'
      });
    }

    if (circs.some(c => c.includes('children in the household'))) {
      tailoredAlerts.push({
        type: 'Child safety',
        message: 'Floodwater contains hidden hazards, open manholes, and sewage contamination. Keep children strictly away from all floodwater.',
        actionText: 'Pack warm clothes, games, and comfort items in children’s grab bags.',
        actionId: 'children_kept_away'
      });
    }

    if (circs.some(c => c.includes('ground floor') || c.includes('basement'))) {
      tailoredAlerts.push({
        type: 'Ground floor and basement risk',
        message: 'Ground floor and basement properties face rapid water ingress and toilet backflow. Move valuables and electricals upstairs early.',
        actionText: 'Deploy toilet bungs or deflated balls and move essentials to higher levels.',
        actionId: 'deflated_ball_toilets'
      });
    }

    if (circs.some(c => c.includes('flood-risk area'))) {
      tailoredAlerts.push({
        type: 'Flood-risk area',
        message: 'Living in an identified flood zone requires regular monitoring of river levels and signed-up flood warnings.',
        actionText: 'Check current flood warnings regularly and prepare flood barriers.',
        actionId: 'signed_flood_alerts'
      });
    }

    if (circs.some(c => c.toLowerCase().includes('rural'))) {
      tailoredAlerts.push({
        type: 'Rural location risk',
        message: 'Rural homes face higher risks of road cut-offs, blocked country lanes, delayed emergency response, and private water/power supply disruptions.',
        actionText: 'Plan evacuation routes well in advance, keep extra supplies, and identify secondary access roads.',
        actionId: 'rural_isolation_supplies'
      });
    }
  }

  // Highest Impact Next Step:
  let highestImpactGap: TrackerItem | undefined;
  const criticalGaps = gaps.filter(i => i.priority === 'Critical');
  if (criticalGaps.length > 0) {
    highestImpactGap = criticalGaps[0];
  } else {
    highestImpactGap = gaps[0];
  }

  return {
    score,
    totalPoints,
    maxPoints,
    daysResilience,
    daysLabel,
    daysSummary,
    diagnostic,
    categories,
    strengths,
    gaps,
    highestImpactGap,
    tailoredAlerts
  };
}

export const OFFICIAL_RESOURCES = [
  {
    title: 'Aware, prepare, care: flood micro-learning',
    description: 'Interactive British Red Cross bite-sized learning exploring the flood warning system, preparing a grab bag, and getting your home ready.',
    url: 'https://share.articulate.com/726txvzhj_PeDcT5MGF5W',
    tag: 'Interactive learning'
  },
  {
    title: 'British Red Cross educator hub: flood resilience course',
    description: 'Access in-depth flood resilience training, educator resources, and workshop modules from the British Red Cross.',
    url: 'https://learning.brceducatorhub.org/course/view.php?id=93#',
    tag: 'Educator hub'
  },
  {
    title: 'How to prepare for floods and flooding',
    description: 'Official British Red Cross guidance on preparing your home, staying safe during rising water, and what to do before, during, and after a flood.',
    url: 'https://www.redcross.org.uk/get-help/prepare-for-emergencies/how-to-prepare-for-floods-and-flooding',
    tag: 'British Red Cross guide'
  },
  {
    title: 'Prepare an emergency kit',
    description: 'Practical British Red Cross checklist for assembling a grab bag with food, water, torch, medical items, and essentials.',
    url: 'https://www.redcross.org.uk/get-help/prepare-for-emergencies/prepare-an-emergency-kit',
    tag: 'British Red Cross checklist'
  }
];

export const ONWARD_SHARE_URL = 'https://ready-set-prepare-flooding.ai.studio';
