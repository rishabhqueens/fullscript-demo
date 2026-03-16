export const careGraphProducts = [
  { id: 1, name: 'Magnesium Bis-Glycinate 200', short: 'Mag 200', adoption: 82, outcome: 78, popularity: 90, tag: 'sleep' },
  { id: 2, name: 'KSM-66 Ashwagandha 600mg', short: 'KSM-66', adoption: 68, outcome: 72, popularity: 75, tag: 'stress' },
  { id: 3, name: 'ProOmega 2000 EPA/DHA', short: 'ProOmega', adoption: 75, outcome: 85, popularity: 88, tag: 'inflammation' },
  { id: 4, name: 'Ther-Biotic Complete', short: 'Ther-Bio', adoption: 60, outcome: 65, popularity: 70, tag: 'gut' },
  { id: 5, name: 'Vitamin D3/K2 Liquid', short: 'D3/K2', adoption: 88, outcome: 80, popularity: 92, tag: 'energy' },
  { id: 6, name: 'Melatonin 0.5mg CR', short: 'Melatonin', adoption: 55, outcome: 60, popularity: 65, tag: 'sleep' },
  { id: 7, name: 'Meriva Curcumin Phytosome', short: 'Meriva', adoption: 45, outcome: 70, popularity: 60, tag: 'inflammation' },
  { id: 8, name: 'Iron Bisglycinate 25mg', short: 'Iron BiGly', adoption: 50, outcome: 55, popularity: 50, tag: 'energy' },
  { id: 9, name: 'B-Complex Plus', short: 'B-Complex+', adoption: 72, outcome: 68, popularity: 78, tag: 'energy' },
  { id: 10, name: 'Zinc Carnosine 75mg', short: 'Zinc Carn.', adoption: 38, outcome: 48, popularity: 42, tag: 'gut' },
]

export const careGraphDatasets = {
  'All patients': careGraphProducts,
  'Pregnant patients': [
    { id: 1, name: 'Magnesium Bis-Glycinate 200', short: 'Mag 200', adoption: 90, outcome: 85, popularity: 90, tag: 'sleep' },
    { id: 3, name: 'ProOmega 2000 EPA/DHA', short: 'ProOmega', adoption: 80, outcome: 88, popularity: 88, tag: 'inflammation' },
    { id: 8, name: 'Iron Bisglycinate 25mg', short: 'Iron BiGly', adoption: 75, outcome: 70, popularity: 50, tag: 'energy' },
    { id: 5, name: 'Vitamin D3/K2 Liquid', short: 'D3/K2', adoption: 85, outcome: 82, popularity: 92, tag: 'energy' },
    { id: 4, name: 'Ther-Biotic Complete', short: 'Ther-Bio', adoption: 65, outcome: 68, popularity: 70, tag: 'gut' },
  ],
  'Sleep support patients': [
    { id: 1, name: 'Magnesium Bis-Glycinate 200', short: 'Mag 200', adoption: 92, outcome: 88, popularity: 90, tag: 'sleep' },
    { id: 6, name: 'Melatonin 0.5mg CR', short: 'Melatonin', adoption: 78, outcome: 72, popularity: 65, tag: 'sleep' },
    { id: 2, name: 'KSM-66 Ashwagandha 600mg', short: 'KSM-66', adoption: 70, outcome: 75, popularity: 75, tag: 'stress' },
    { id: 9, name: 'B-Complex Plus', short: 'B-Complex+', adoption: 55, outcome: 60, popularity: 78, tag: 'energy' },
  ],
  'High stress patients': [
    { id: 2, name: 'KSM-66 Ashwagandha 600mg', short: 'KSM-66', adoption: 85, outcome: 80, popularity: 75, tag: 'stress' },
    { id: 1, name: 'Magnesium Bis-Glycinate 200', short: 'Mag 200', adoption: 78, outcome: 75, popularity: 90, tag: 'sleep' },
    { id: 9, name: 'B-Complex Plus', short: 'B-Complex+', adoption: 72, outcome: 68, popularity: 78, tag: 'energy' },
    { id: 5, name: 'Vitamin D3/K2 Liquid', short: 'D3/K2', adoption: 65, outcome: 62, popularity: 92, tag: 'energy' },
  ],
  'Digestive care patients': [
    { id: 4, name: 'Ther-Biotic Complete', short: 'Ther-Bio', adoption: 88, outcome: 82, popularity: 70, tag: 'gut' },
    { id: 7, name: 'Meriva Curcumin Phytosome', short: 'Meriva', adoption: 60, outcome: 75, popularity: 60, tag: 'inflammation' },
    { id: 10, name: 'Zinc Carnosine 75mg', short: 'Zinc Carn.', adoption: 55, outcome: 58, popularity: 42, tag: 'gut' },
    { id: 3, name: 'ProOmega 2000 EPA/DHA', short: 'ProOmega', adoption: 65, outcome: 70, popularity: 88, tag: 'inflammation' },
  ],
}

export const adherencePatients = [
  { id: 1, name: 'Susan Booker', initials: 'SB', plan: 'Sleep Reset', score: 92, openedPlan: true, ordered: true, refilled: true, checkIns: 4, risk: 'low' },
  { id: 2, name: 'Marcus Webb', initials: 'MW', plan: 'Gut Repair Basics', score: 38, openedPlan: false, ordered: false, refilled: false, checkIns: 0, risk: 'high' },
  { id: 3, name: 'Priya Nair', initials: 'PN', plan: 'Stress Support', score: 76, openedPlan: true, ordered: true, refilled: false, checkIns: 2, risk: 'medium' },
  { id: 4, name: 'James Cho', initials: 'JC', plan: 'Inflammation Control', score: 85, openedPlan: true, ordered: true, refilled: true, checkIns: 3, risk: 'low' },
  { id: 5, name: 'Amelia Torres', initials: 'AT', plan: 'Sleep Reset', score: 62, openedPlan: true, ordered: true, refilled: false, checkIns: 1, risk: 'medium' },
  { id: 6, name: 'David Kim', initials: 'DK', plan: 'Prenatal Essentials', score: 91, openedPlan: true, ordered: true, refilled: true, checkIns: 5, risk: 'low' },
  { id: 7, name: 'Fatima Hassan', initials: 'FH', plan: 'Gut Repair Basics', score: 28, openedPlan: true, ordered: false, refilled: false, checkIns: 0, risk: 'high' },
  { id: 8, name: 'Lena Fischer', initials: 'LF', plan: 'Energy & Vitality', score: 70, openedPlan: true, ordered: true, refilled: false, checkIns: 2, risk: 'medium' },
  { id: 9, name: 'Omar Shaikh', initials: 'OS', plan: 'Stress Support', score: 55, openedPlan: true, ordered: true, refilled: false, checkIns: 1, risk: 'medium' },
  { id: 10, name: 'Rachel Green', initials: 'RG', plan: 'Sleep Reset', score: 88, openedPlan: true, ordered: true, refilled: true, checkIns: 4, risk: 'low' },
  { id: 11, name: 'Tom Bradley', initials: 'TB', plan: 'Inflammation Control', score: 44, openedPlan: false, ordered: false, refilled: false, checkIns: 0, risk: 'high' },
  { id: 12, name: 'Yasmin Patel', initials: 'YP', plan: 'Energy & Vitality', score: 79, openedPlan: true, ordered: true, refilled: true, checkIns: 3, risk: 'low' },
]

export const configuredAlerts = [
  {
    id: 1,
    name: 'Community plan engagement alert',
    condition: 'If more than 50% of patients do not open the plan within 5 days',
    action: 'Notify practitioner',
    scope: 'Community-level',
    trigger: 'Plan not opened',
    active: true,
  },
  {
    id: 2,
    name: 'Order drop-off alert',
    condition: 'If more than 5 patients in a community plan do not place their orders',
    action: 'Flag in CareMode',
    scope: 'Plan-level',
    trigger: 'Order not placed',
    active: true,
  },
  {
    id: 3,
    name: 'Sleep change alert',
    condition: 'If a patient reports worse sleep after week 2',
    action: 'Notify practitioner',
    scope: 'Patient-level',
    trigger: 'Sleep score changed',
    active: true,
  },
  {
    id: 4,
    name: 'Refill gap alert',
    condition: 'If a patient has not reordered within expected refill window',
    action: 'Flag as adherence risk',
    scope: 'Patient-level',
    trigger: 'Refill missed',
    active: false,
  },
  {
    id: 5,
    name: 'High stress cohort alert',
    condition: 'If stress score worsens for more than 3 patients in the same week',
    action: 'Flag in dashboard',
    scope: 'Community-level',
    trigger: 'Stress score changed',
    active: true,
  },
]
