// Lanes, levels and planned topics. Ids are link ids: once published they never change (published-ids.json).
// Lane names use full titles (naming rule, claude/c-suite-series-plan.md); colliding acronyms never appear alone.
// "CEO" stands alone, as in every app. Chief Strategy Officer and Chief Transformation Officer are always written in full
// (CSO and CTO collide with Chief Sales Officer and Chief Technology Officer).
// Lane order is the build order in claude/general-management-app-plan.md (approved Nov 30): CEO, President and General
// Manager; Chief Strategy Officer; Chief Transformation Officer; Boardroom.
'use strict';
module.exports = {
  // Level tags, the same three as the other executive apps. Items in leveled lanes carry one or more.
  levels: [
    { id: 'director', name: 'Director', scope: 'Runs a strategy, planning or transformation program for a business unit' },
    { id: 'vp', name: 'VP', scope: 'Runs a business unit or a corporate function with its own P&L or budget' },
    { id: 'c-level', name: 'C-level', scope: 'Sets the company\'s direction and answers to the board' }
  ],
  lanes: [
    { id: 'chief-executive-officer', name: 'CEO, President and General Manager', short: 'CEO', active: true, leveled: true, color: '--s-coral',
      blurb: 'The first 90 days, setting direction, capital allocation, the executive team, the board, running a P&L, investors and crises.' },
    { id: 'chief-strategy-officer', name: 'Chief Strategy Officer', short: 'Chief Strategy Officer', active: true, leveled: true, color: '--s-aqua',
      blurb: 'The strategy process and annual planning, market analysis, scenarios and options, portfolio and corporate development, execution.' },
    { id: 'chief-transformation-officer', name: 'Chief Transformation Officer', short: 'Chief Transformation Officer', active: true, leveled: true, color: '--s-lime',
      blurb: 'The transformation office, value capture and tracking, cost transformation, turnarounds, change at scale.' },
    { id: 'boardroom', name: 'Boardroom', short: 'Boardroom', active: true, leveled: true, color: '--s-lilac',
      blurb: "The board's view: ten multi-step director cases in the style of a board certification exam, then the capstone, eight quarters as CEO across every function." }
  ],
  // Built sections, by lane. Section ids are link ids (lane-section) and never change once published. Phase 1 outline
  // approved Nov 30 (claude/corner-office-phase1-proposal.md).
  sections: {
    'chief-executive-officer': [
      { id: 'first-90-days', title: 'The first 90 days as CEO', kind: 'Deck', deck: 'fnd1', phase: 1 },
      { id: 'capital-sim', title: 'Capital allocation', kind: 'Simulation', route: '#run-cxn-1', phase: 1 },
      // Phase 2 outline approved Nov 30 (claude/corner-office-phase2-proposal.md).
      { id: 'direction', title: 'Setting direction', kind: 'Deck', deck: 'dir1', phase: 2 },
      { id: 'capital', title: 'Capital allocation as CEO', kind: 'Deck', deck: 'cpa1', phase: 2 },
      { id: 'executive-team', title: 'Building and running the executive team', kind: 'Deck', deck: 'xtm1', phase: 2 },
      { id: 'board', title: 'The CEO and the board', kind: 'Deck', deck: 'cbd1', phase: 2 },
      { id: 'pnl', title: 'Running a P&L as a general manager', kind: 'Deck', deck: 'pnl1', phase: 2 },
      { id: 'investors', title: 'Investors, stakeholders and crises', kind: 'Deck', deck: 'ivc1', phase: 2 },
      // Phase 4a (Phase 4 outline approved Dec 1): this lane's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    'chief-strategy-officer': [
      { id: 'strategy-process', title: 'The strategy process', kind: 'Deck', deck: 'stp1', phase: 1 },
      // Phase 3 outline approved Nov 30 (claude/corner-office-phase3-proposal.md); 3a.
      { id: 'markets', title: 'Competitive and market analysis for executives', kind: 'Deck', deck: 'cmk1', phase: 3 },
      { id: 'scenarios', title: 'Scenarios and strategic options', kind: 'Deck', deck: 'scn1', phase: 3 },
      { id: 'portfolio', title: 'Portfolio strategy and corporate development', kind: 'Deck', deck: 'pcd1', phase: 3 },
      { id: 'execution', title: 'Strategy execution and OKRs', kind: 'Deck', deck: 'exe1', phase: 3 },
      { id: 'chair', title: 'The Chief Strategy Officer chair', kind: 'Deck', deck: 'cso1', phase: 3 },
      // Phase 4a (Phase 4 outline approved Dec 1): this lane's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    'chief-transformation-officer': [
      // Phase 3b (same approved outline).
      { id: 'office', title: 'The transformation office', kind: 'Deck', deck: 'tfo1', phase: 3 },
      { id: 'value', title: 'Value capture and benefit tracking', kind: 'Deck', deck: 'vcp1', phase: 3 },
      { id: 'value-sim', title: 'Transformation value tracking', kind: 'Simulation', route: '#run-cxn-2', phase: 3 },
      { id: 'cost', title: 'Cost transformation', kind: 'Deck', deck: 'ctf1', phase: 3 },
      { id: 'turnaround', title: 'Turnarounds', kind: 'Deck', deck: 'trn1', phase: 3 },
      { id: 'chair', title: 'The Chief Transformation Officer chair', kind: 'Deck', deck: 'xto1', phase: 3 },
      // Phase 4a (Phase 4 outline approved Dec 1): this lane's Craft packets and role-plays.
      { id: 'cases', title: 'Craft packets', kind: 'Craft packets', phase: 4 },
      { id: 'role-plays', title: 'Role-plays', kind: 'Role-plays', phase: 4 }
    ],
    // Phase 4b (Phase 4 outline approved Dec 1, decision 3A): ten original multi-step director cases about Larkfield's board,
    // two per NACD competency group, with untimed practice and a timed run at NACD's pace. Content in content/cases/*.js.
    'boardroom': [
      { id: 'director-cases', title: 'Director cases', kind: 'Director cases', route: '#cases-boardroom', phase: 4 },
      // Phase 4c (outline approved Dec 1, claude/corner-office-phase4c-proposal.md): the capstone sim CXN-3.
      { id: 'capstone-sim', title: 'Boardroom capstone: eight quarters as CEO', kind: 'Simulation', route: '#run-cxn-3', phase: 4 }
    ]
  },
  // Planned topics shown on a lane screen until they are built. Text only: no link ids. From the plan's lanes and phases
  // (Read, claude/general-management-app-plan.md).
  planned: {
  },
  exam: {}
};
