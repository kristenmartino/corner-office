// cmk1 numbers: the market sizing example in "Competitive and market analysis for executives" (cmk1-3) at Larkfield
// Industrial (fictional). Inputs, then everything derived. Python twin: cmk1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Top-down: yearly automation spend by mid-size food plants in the region, times the share that goes to sensors
  const industrySpend = 900000000, sensorShare = 0.24, topDown = industrySpend * sensorShare;
  // Bottom-up: plants, lines per plant, sensor spend per line per year
  const plants = 3200, linesPerPlant = 4, spendPerLine = 18000, bottomUp = plants * linesPerPlant * spendPerLine;
  const gapPct = (bottomUp - topDown) / topDown;
  // Serviceable and obtainable markets, built on the bottom-up figure
  const servedShare = 0.45, sam = bottomUp * servedShare, obtainShare = 0.10, som = sam * obtainShare;
  // A business case's year-five revenue, as a share of each figure
  const planRev = 40000000, planShareSam = planRev / sam, planShareTam = planRev / bottomUp, planShareTop = planRev / topDown;
  const planOverSom = planRev / som;
  return { industrySpend, sensorShare, topDown, plants, linesPerPlant, spendPerLine, bottomUp, gapPct,
    servedShare, sam, obtainShare, som, planRev, planShareSam, planShareTam, planShareTop, planOverSom };
} };
