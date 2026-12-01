// Links into the other study apps. Link, never copy (Decision 22 and the topic homes in claude/study-apps-index.md).
// Each address must be checked in that app's repo before it is added here (Measured, with the date and commit).
// build.js refuses a lesson or sim link whose key is not here.
'use strict';
const DR = 'https://claude.ai/artifact/1kZMmGtxwBPidFEo3Uwfea',   // Dry Run
  GC = 'https://claude.ai/artifact/FA9wJXoytrZgYyirLzyhtC',        // Going Concern
  RR = 'https://claude.ai/artifact/KykV6ysX5EGn7ayaYZt6xy',        // Run Rate
  NS = 'https://claude.ai/artifact/1FgmjeWp3ourKLbQcoEDVA',        // North Star
  DD = 'https://claude.ai/artifact/9C4aqQE9MdSVUc8s8tY6gh',        // Due Diligence
  BS = 'https://claude.ai/artifact/NcnNXDQ9Q86Lppapc1VSUW',        // Bench Strength
  TP = 'https://claude.ai/artifact/GrsGQNfo6gq52VaAbfGViN',        // Throughput
  BR = 'https://claude.ai/artifact/QbeJDU4G7k8QAM4pEM5DJw';        // Blast Radius
module.exports = {
  // Chair-specific first-90-days packets (ids Read Nov 30: Bench Strength main 76c1ee9, Due Diligence f72be1f, North Star
  // 9cc48d7; route #packet-<id>, as each app's router builds it).
  'bs-bn-1': ['Bench Strength: First 90 days as Chief Human Resources Officer (BN-1)', BS + '#packet-bn-1'],
  'dd-dg-1': ['Due Diligence: First 90 days as Chief Risk Officer (DG-1)', DD + '#packet-dg-1'],
  'ns-ns-1': ['North Star: First 90 days as Chief Product Officer (NS-1)', NS + '#packet-ns-1'],
  // Bench Strength lessons (ids Read at 76c1ee9, Nov 30; router accepts #lesson-<id>).
  'bs-bcc1-4': ['Bench Strength: CEO and executive succession (bcc1-4)', BS + '#lesson-bcc1-4'],
  'bs-chr1-2': ['Bench Strength: Reporting lines and the partnership with the CEO and the Chief Financial Officer (chr1-2)', BS + '#lesson-chr1-2'],
  // Blast Radius lessons (ids Read at ac9e11a, Nov 30; route #lesson-<id>).
  'br-bd-1': ['Blast Radius: Oversight and management: what the board needs from you (bd-1)', BR + '#lesson-bd-1'],
  'br-bd-2': ['Blast Radius: The strategy one-pager (bd-2)', BR + '#lesson-bd-2'],
  'br-bd-3': ['Blast Radius: The quarterly board update (bd-3)', BR + '#lesson-bd-3'],
  // Throughput lessons (ids Read at bb7e826, Nov 30; route #lesson-<id>).
  'tp-coo1-1': ['Throughput: The operating rhythm: day, week, month, quarter (coo1-1)', TP + '#lesson-coo1-1'],
  // Run Rate lessons (ids Read at 9130d4e, Nov 30; route #lesson-<id>).
  'rr-ar1-1': ['Run Rate: From the board target to bookings (ar1-1)', RR + '#lesson-ar1-1'],
  'rr-ar1-5': ['Run Rate: Sign-off with finance, and what the board sees (ar1-5)', RR + '#lesson-ar1-5'],
  // Going Concern decks (ids Read in its published-ids.json at bfb56d7, Nov 30; route #deck-<id>).
  // Phase 2 additions (ids Read Nov 30 at the same commits: Bench Strength 76c1ee9, Blast Radius ac9e11a, Due Diligence f72be1f,
  // Throughput bb7e826; Going Concern deck ids in its published-ids.json at bfb56d7).
  'bs-bcc1-1': ['Bench Strength: The compensation committee: charter, independence, advisers (bcc1-1)', BS + '#lesson-bcc1-1'],
  'bs-bcc1-2': ['Bench Strength: Executive pay design at the decision level (bcc1-2)', BS + '#lesson-bcc1-2'],
  'bs-bcc1-3': ['Bench Strength: Say on pay, disclosure and proxy advisers (bcc1-3)', BS + '#lesson-bcc1-3'],
  'bs-ogd1-4': ['Bench Strength: Decision rights: RACI and its alternatives, RAPID and DARE (ogd1-4)', BS + '#lesson-ogd1-4'],
  'br-bd-4': ['Blast Radius: Briefing the board on an outage or incident (bd-4)', BR + '#lesson-bd-4'],
  'br-bd-5': ['Blast Radius: Budget defense (bd-5)', BR + '#lesson-bd-5'],
  'br-bd-6': ['Blast Radius: Hard board questions (bd-6)', BR + '#lesson-bd-6'],
  'dd-crc1-2': ['Due Diligence: The board risk committee, and how sectors differ (crc1-2)', DD + '#lesson-crc1-2'],
  'dd-orr1-2': ['Due Diligence: Business continuity and crisis management at the decision level (orr1-2)', DD + '#lesson-orr1-2'],
  'dd-orr1-5': ['Due Diligence: Who owns what during a disruption (orr1-5)', DD + '#lesson-orr1-5'],
  'tp-coo1-3': ['Throughput: Reading the monthly review: volume and cost variances (coo1-3)', TP + '#lesson-coo1-3'],
  'gc-ma': ['Going Concern: Management accounting deck (budgeting and variances)', GC + '#deck-ma'],
  'gc-strategy': ['Going Concern: Strategy deck', GC + '#deck-strategy'],
  'gc-deals': ['Going Concern: Deals deck (valuation and M&A)', GC + '#deck-deals'],
  // Phase 3a additions (ids Read Nov 30: Run Rate 9130d4e, Due Diligence f72be1f, Bench Strength 76c1ee9; Going Concern
  // deck id in its published-ids.json, local clone).
  'gc-micro': ['Going Concern: Microeconomics deck', GC + '#deck-micro'],
  'rr-gm1-1': ['Run Rate: Three motions: sales-led, product-led and partner-led (gm1-1)', RR + '#lesson-gm1-1'],
  'rr-gm1-3': ['Run Rate: Which motion fits: price, buyer, complexity and time to value (gm1-3)', RR + '#lesson-gm1-3'],
  'dd-sst1-1': ['Due Diligence: Building scenarios that matter to the strategy (sst1-1)', DD + '#lesson-sst1-1'],
  'dd-sst1-4': ['Due Diligence: Using scenarios to test appetite and capital (sst1-4)', DD + '#lesson-sst1-4'],
  'bs-mar1-1': ['Bench Strength: People due diligence (mar1-1)', BS + '#lesson-mar1-1'],
  'bs-mar1-3': ['Bench Strength: Integrating cultures, pay and benefits (mar1-3)', BS + '#lesson-mar1-3'],
  // Phase 3b additions (ids Read Nov 30: Bench Strength 76c1ee9, North Star 9cc48d7, Throughput bb7e826).
  'bs-chm1-2': ['Bench Strength: Sponsorship and change networks (chm1-2)', BS + '#lesson-chm1-2'],
  'bs-chm1-3': ['Bench Strength: Change saturation and sequencing across a portfolio (chm1-3)', BS + '#lesson-chm1-3'],
  'bs-chm1-5': ['Bench Strength: Measuring adoption (chm1-5)', BS + '#lesson-chm1-5'],
  'bs-ogd1-3': ['Bench Strength: Spans of control and layers, and what drives the right span (ogd1-3)', BS + '#lesson-ogd1-3'],
  'bs-ogd1-5': ['Bench Strength: Running a redesign: diagnosis, options, transition and measures (ogd1-5)', BS + '#lesson-ogd1-5'],
  'bs-mar1-4': ['Bench Strength: Restructuring and reductions in force: selection criteria and notice laws (mar1-4)', BS + '#lesson-mar1-4'],
  'ns-dtp1-2': ['North Star: Why programs stall (dtp1-2)', NS + '#lesson-dtp1-2'],
  'ns-dtp1-5': ['North Star: Funding and governance (dtp1-5)', NS + '#lesson-dtp1-5'],
  'tp-cpo1-3': ['Throughput: Savings finance will believe (cpo1-3)', TP + '#lesson-cpo1-3'],
  // Phase 4c additions, the capstone's event cards (ids Read Dec 1: Run Rate 9130d4e, Throughput bb7e826, North Star
  // 9cc48d7, Bench Strength 76c1ee9, Due Diligence f72be1f; route #lesson-<id> in each).
  'rr-rn1-1': ['Run Rate: Start the renewal early (rn1-1)', RR + '#lesson-rn1-1'],
  'tp-coo3-3': ['Throughput: Closing the gap: options and their cost (coo3-3)', TP + '#lesson-coo3-3'],
  'ns-prm1-4': ['North Star: Communicating change and delay (prm1-4)', NS + '#lesson-prm1-4'],
  'bs-eng1-3': ['Bench Strength: Retention levers (eng1-3)', BS + '#lesson-eng1-3'],
  'dd-inv1-3': ['Due Diligence: Running an investigation: scope, independence and privilege (inv1-3)', DD + '#lesson-inv1-3']
};
Object.defineProperty(module.exports, 'BASES', { value: { DR, GC, RR, NS, DD, BS, TP, BR }, enumerable: false });
