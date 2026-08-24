// insightEngine.js
//
// This is the "AI" of the MVP: a deterministic, explainable rules engine
// that reads sales / expense / inventory records and produces a short,
// plain-language narrative plus one concrete recommendation.
//
// Academic note (per the AIML-515 brief): the goal here is that AI
// *assists* the owner's decision-making rather than making the decision
// for them — every insight ends in a suggestion to "review" or "consider",
// never an instruction to act unilaterally.

function pctChange(current, previous) {
  if (!previous) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

function describeTrend(delta) {
  if (delta > 15) return 'increased sharply';
  if (delta > 3) return 'increased';
  if (delta < -15) return 'dropped sharply';
  if (delta < -3) return 'declined';
  return 'stayed roughly flat';
}

export function analyzeSales(sales) {
  if (!sales.length) return null;
  const totalUnits = sales.reduce((sum, s) => sum + Number(s.unitsSold || 0), 0);
  const totalPrev = sales.reduce((sum, s) => sum + Number(s.prevUnitsSold || 0), 0);
  const totalRevenue = sales.reduce((sum, s) => sum + Number(s.revenue || 0), 0);
  const delta = pctChange(totalUnits, totalPrev);

  const ranked = [...sales].sort(
    (a, b) => pctChange(b.unitsSold, b.prevUnitsSold) - pctChange(a.unitsSold, a.prevUnitsSold)
  );
  const bestPerformer = ranked[0];
  const weakestPerformer = ranked[ranked.length - 1];

  return { totalUnits, totalPrev, totalRevenue, delta, bestPerformer, weakestPerformer };
}

export function analyzeExpenses(expenses) {
  if (!expenses.length) return null;
  const total = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const totalPrev = expenses.reduce((sum, e) => sum + Number(e.prevAmount || 0), 0);
  const delta = pctChange(total, totalPrev);

  const ranked = [...expenses].sort(
    (a, b) => pctChange(b.amount, b.prevAmount) - pctChange(a.amount, a.prevAmount)
  );
  const fastestGrowing = ranked[0];

  return { total, totalPrev, delta, fastestGrowing };
}

export function analyzeInventory(inventory) {
  if (!inventory.length) return { items: [], lowStockCount: 0 };
  const items = inventory.map((item) => {
    const weeksOfCover = item.avgWeeklyDemand > 0 ? item.currentStock / item.avgWeeklyDemand : Infinity;
    let status = 'healthy';
    if (item.currentStock <= item.reorderLevel * 0.6 || weeksOfCover < 0.5) status = 'low';
    else if (item.currentStock <= item.reorderLevel) status = 'watch';
    return { ...item, weeksOfCover, status };
  });
  const lowStockCount = items.filter((i) => i.status === 'low').length;
  const watchCount = items.filter((i) => i.status === 'watch').length;
  return { items, lowStockCount, watchCount };
}

/**
 * Builds the plain-language narrative + one recommendation, mirroring the
 * "Sugar" walkthrough from the project brief: it names what happened,
 * compares it to the prior period, flags inventory risk, and closes with
 * a suggestion — never a directive.
 */
export function buildInsightReport({ sales, expenses, inventory }) {
  const salesA = analyzeSales(sales);
  const expenseA = analyzeExpenses(expenses);
  const invA = analyzeInventory(inventory);

  const sentences = [];
  let headlineTrend = 'flat';
  let recommendation = 'Review this week\'s numbers again once a few more transactions come in.';

  if (salesA) {
    const trendWord = describeTrend(salesA.delta);
    headlineTrend = salesA.delta >= 3 ? 'up' : salesA.delta <= -3 ? 'down' : 'flat';
    sentences.push(
      `Overall unit sales ${trendWord} compared with the previous period (${salesA.delta >= 0 ? '+' : ''}${salesA.delta.toFixed(1)}%), led by **${salesA.bestPerformer.product}**.`
    );
  }

  if (expenseA) {
    const trendWord = describeTrend(expenseA.delta);
    sentences.push(
      `Expenses ${trendWord} over the same period, with **${expenseA.fastestGrowing.category}** rising the fastest.`
    );
  }

  if (invA.items.length) {
    const lowItems = invA.items.filter((i) => i.status === 'low');
    if (lowItems.length) {
      const names = lowItems.map((i) => i.product).join(', ');
      sentences.push(
        `Current inventory is relatively low for **${names}** compared with recent demand.`
      );
      recommendation = `Consider reviewing the reorder level for ${lowItems[0].product} — at the current pace it has roughly ${lowItems[0].weeksOfCover === Infinity ? 'an unclear' : lowItems[0].weeksOfCover.toFixed(1)} week(s) of cover left.`;
    } else if (invA.watchCount) {
      sentences.push(`A few items are approaching their reorder point and are worth keeping an eye on.`);
      recommendation = 'Consider scheduling a stock check this week before any item runs critically low.';
    } else {
      sentences.push('Inventory levels look healthy across tracked products.');
    }
  }

  if (!sentences.length) {
    sentences.push('There isn\'t enough recorded data yet to generate a meaningful insight.');
    recommendation = 'Add a few sales, expense, or inventory entries to get your first analysis.';
  }

  return {
    narrative: sentences.join(' '),
    recommendation,
    headlineTrend,
    stats: { salesA, expenseA, invA }
  };
}
