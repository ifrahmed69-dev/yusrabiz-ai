// Starter data for a hypothetical small retail business, so the
// dashboard has something to show — and to analyze — on first load.

export const sampleSales = [
  { id: 's_001', product: 'Sugar (1kg)', unitsSold: 125, prevUnitsSold: 90, revenue: 312.5, date: '2026-08-14' },
  { id: 's_002', product: 'Cooking Oil (2L)', unitsSold: 64, prevUnitsSold: 71, revenue: 448.0, date: '2026-08-15' },
  { id: 's_003', product: 'Rice (5kg)', unitsSold: 210, prevUnitsSold: 150, revenue: 1050.0, date: '2026-08-16' },
  { id: 's_004', product: 'Bottled Water (12pk)', unitsSold: 88, prevUnitsSold: 96, revenue: 264.0, date: '2026-08-17' },
  { id: 's_005', product: 'Instant Noodles (box)', unitsSold: 40, prevUnitsSold: 38, revenue: 120.0, date: '2026-08-18' }
];

export const sampleExpenses = [
  { id: 'e_001', category: 'Inventory Restock', amount: 620.0, prevAmount: 540.0, date: '2026-08-12' },
  { id: 'e_002', category: 'Utilities', amount: 145.0, prevAmount: 138.0, date: '2026-08-13' },
  { id: 'e_003', category: 'Staff Wages', amount: 900.0, prevAmount: 900.0, date: '2026-08-15' },
  { id: 'e_004', category: 'Delivery & Logistics', amount: 210.0, prevAmount: 150.0, date: '2026-08-17' },
  { id: 'e_005', category: 'Packaging', amount: 78.0, prevAmount: 60.0, date: '2026-08-18' }
];

export const sampleInventory = [
  { id: 'i_001', product: 'Sugar (1kg)', currentStock: 20, reorderLevel: 40, avgWeeklyDemand: 110 },
  { id: 'i_002', product: 'Cooking Oil (2L)', currentStock: 55, reorderLevel: 30, avgWeeklyDemand: 65 },
  { id: 'i_003', product: 'Rice (5kg)', currentStock: 18, reorderLevel: 50, avgWeeklyDemand: 190 },
  { id: 'i_004', product: 'Bottled Water (12pk)', currentStock: 70, reorderLevel: 40, avgWeeklyDemand: 90 },
  { id: 'i_005', product: 'Instant Noodles (box)', currentStock: 46, reorderLevel: 25, avgWeeklyDemand: 38 }
];
