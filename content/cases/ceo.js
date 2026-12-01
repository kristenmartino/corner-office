// Director cases, group 3: the board's duty to select the CEO (CXB-5, CXB-6). Phase 4b, Draft until Kristen reviews.
// Original cases about Larkfield Industrial (fictional). Nothing is copied from NACD's exam, handbook or syllabus.
// CEO succession and executive pay are Bench Strength's module (bcc1); these cases link it and keep to the board's decisions.
// Sources opened Dec 1, 2026. Right answers are written first; the build places them.
'use strict';
module.exports = {
  domain: 'ceo',
  title: 'The board\'s duty to select the CEO',
  sources: {
    'cxb-ceo-brt': ['Business Roundtable, Principles of Corporate Governance (2016); ECGI copy', 'https://www.ecgi.global/sites/default/files/codes/documents/Principles-of-Corporate-Governance-2016.pdf', 'Read'],
    'cxb-ceo-emerg': ['J. M. Citrin, C. Frangos and M. Stone (Spencer Stuart), Don\'t wait to prepare for an emergency succession, Harvard Law School Forum on Corporate Governance (Aug 14, 2021)', 'https://corpgov.law.harvard.edu/2021/08/14/dont-wait-to-prepare-for-an-emergency-succession/', 'Read'],
    'cxb-ceo-rra': ['R. O\'Kelley and R. Fields (Russell Reynolds Associates), More and better options: strengthening long-term CEO succession planning, Harvard Law School Forum on Corporate Governance (Jun 2, 2025)', 'https://corpgov.law.harvard.edu/2025/06/02/more-and-better-options-strengthening-long-term-ceo-succession-planning/', 'Read'],
    'cxb-ceo-8k': ['Investor.gov (SEC), How to read an 8-K, investor bulletin (Jan 26, 2021)', 'https://www.investor.gov/news-alerts/investor-bulletins/how-read-8-k', 'Read'],
    'cxb-ceo-fd': ['17 CFR 243.100, Regulation FD: general rule regarding selective disclosure (Cornell Legal Information Institute)', 'https://www.law.cornell.edu/cfr/text/17/243.100', 'Read'],
    'cxb-ceo-sec03': ['US Securities and Exchange Commission, Release No. 34-47672, the NYSE\'s proposed corporate governance rules, Section 303A (Apr 11, 2003)', 'https://www.sec.gov/files/rules/sro/34-47672.htm', 'Read'],
    'cxb-ceo-10c1': ['V. Lewkow (Cleary Gottlieb), Compensation committees and adviser independence under Dodd-Frank, Harvard Law School Forum on Corporate Governance (posted Jul 16, 2012, date from the page address)', 'https://corpgov.law.harvard.edu/2012/07/16/compensation-committees-and-adviser-independence-under-dodd-frank', 'Read'],
    'cxb-ceo-pvp': ['US Securities and Exchange Commission, Pay versus performance, fact sheet for Release No. 34-95607 (Aug 25, 2022)', 'https://www.sec.gov:443/files/34-95607-fact-sheet.pdf', 'Read']
  },
  cases: [
    { id: 'CXB-5', title: 'The CEO is suddenly out', level: 'c-level', links: ['bs-bcc1-4'],
      situation: 'Larkfield Industrial is a fictional US-listed industrial company with about $1,600M in revenue and three units: growth (heat pumps and building controls), core (industrial pumps and service) and legacy (gas-fired boilers). Ruth Calloway is the independent chair. The board\'s governance guidelines call for a yearly review of CEO succession. The last review, eleven months ago, named the CFO as emergency interim CEO and listed two internal candidates for the long term: the core unit\'s president, judged ready in one to two years, and the growth unit\'s president, ready in two to three. On a Sunday the CEO has a serious stroke. His doctors say he cannot work for at least six months. Calloway hears first, from his family. Third-quarter results are due in ten days.',
      steps: [
        ['What should Ruth Calloway do first?',
          'Convene the independent directors within a day and activate the emergency plan',
          ['Name the core unit\'s president permanent CEO before the market opens', 'Wait a week for a clearer medical picture before involving the other directors', 'Take over as executive chair herself until results day, then decide'],
          'Business Roundtable\'s principles ask the board to plan CEO succession for both ordinary and emergency cases. Spencer Stuart\'s post asks for a plan, voted on and reviewed regularly, that names a primary and a secondary emergency successor and sets out who is notified, how the interim is appointed, the required disclosures, communications and how a permanent search starts. Acting within a day is Inferred. (Read, Business Roundtable, 2016; Read, Spencer Stuart, Harvard Law School Forum, 2021)',
          ['A permanent choice made overnight skips the plan and the search the board will need.', 'A week without a leader, ten days before results, leaves the company exposed; the plan exists for this.', 'The plan already names an interim; the chair acting alone sidesteps the board.'],
          ['cxb-ceo-brt', 'cxb-ceo-emerg'], ['cbd1-5']],
        ['The board names the CFO interim CEO on Monday. How should the change be announced?',
          'Form 8-K within four business days, sooner in practice; staff hear as it goes out',
          ['Hold the news until the results release in ten days, to avoid making two separate announcements', 'Call the largest holders first, then announce to the market', 'Tell employees only, since a medical leave is a private matter'],
          'Investor.gov says most Form 8-K disclosures are due within four business days of the event (four days is the deadline; companies usually announce a CEO change sooner, which is Inferred), and that the company must disclose the appointment of a new high-level officer. Regulation FD bars giving material nonpublic information to holders likely to trade before it is public. The cbd1 and ivc1 decks ask that employees hear at the same time as the public. Whether the leave itself must be disclosed is a question for counsel (Inferred). (Read, Investor.gov, 2021; Read, 17 CFR 243.100) Study material, not legal advice.',
          ['Ten days is past the four-business-day deadline for an officer appointment.', 'Telling large holders first is the selective disclosure Regulation FD forbids.', 'An interim CEO appointment is a public event; staff and the market need to hear it together.'],
          ['cxb-ceo-8k', 'cxb-ceo-fd'], ['ivc1-3', 'ivc1-1']],
        ['What mandate should the board give the interim CEO?',
          'A written mandate for continuity, with the CFO\'s own duties covered',
          ['A free hand to start selling the legacy unit, to show investors momentum', 'Both jobs in full, with no change to the finance team\'s roles', 'The permanent role now, to spare the company a second change'],
          'Spencer Stuart\'s post asks the plan to define the interim\'s responsibilities, the support the interim may need and how the interim\'s existing duties will be covered, with a focus on continuity, communications and leadership. It says the interim is usually not the permanent successor unless long-term planning is near its end. (Read, Spencer Stuart, Harvard Law School Forum, 2021)',
          ['A major portfolio move belongs to the board and the next permanent CEO, after a proper review.', 'Doing both jobs with no backfill strains the CFO role during results season.', 'Making the interim permanent at once skips the search the plan calls for.'],
          ['cxb-ceo-emerg'], ['xtm1-5']],
        ['Four months later, the doctors say the CEO will not return. How should the board run the search?',
          'Define the role from the strategy, then assess insiders and outsiders against it',
          ['Appoint the core unit\'s president, who was named first in the last review', 'Hire whichever outside candidate the search firm ranks first on its list', 'Confirm the interim, since the team has settled under the CFO'],
          'Russell Reynolds\' post asks boards to build plausible scenarios, identify the leadership each needs, and use a success profile to compare future needs with current leaders; it says internal candidates must be treated the same as outside ones. Business Roundtable\'s principles ask the board, led by the responsible committee, to identify the qualities the CEO needs. The order of the steps is Inferred. (Read, Russell Reynolds, Harvard Law School Forum, 2025; Read, Business Roundtable, 2016)',
          ['Last year\'s ranking is a starting point; the board still tests the candidate against what the role now needs.', 'The board owns the choice; the search firm\'s ranking is one input.', 'The interim\'s brief was continuity; confirming the CFO skips the comparison the board owes the company.'],
          ['cxb-ceo-rra', 'cxb-ceo-brt'], ['xtm1-5', 'cbd1-5']]
      ] },
    { id: 'CXB-6', title: 'Evaluating and paying the CEO', level: 'c-level', links: ['bs-bcc1-1', 'bs-bcc1-2'],
      situation: 'Larkfield Industrial (fictional) is a US-listed industrial company with about $1,600M in revenue and three units: growth (heat pumps and building controls), core (industrial pumps and service) and legacy (gas-fired boilers). The board\'s strategy is to grow the growth unit and run the legacy unit for cash. The CEO\'s annual bonus pays on company revenue growth and EBITDA (earnings before interest, taxes, depreciation and amortization). Last year revenue grew 6%, mostly from a price rise on legacy boilers. The growth unit missed its plan, and return on invested capital fell. The bonus paid at 140% of target. A large holder has asked the chair why. The compensation committee now meets to review the CEO\'s year and set next year\'s plan.',
      steps: [
        ['Who should carry out the CEO\'s yearly evaluation, and how?',
          'Independent directors on the compensation committee, against preset goals',
          ['The CEO, through a self-review that the full board then discusses and notes', 'The full board with the CEO present, in a regular session of the board', 'The head of human resources, who reports scores and ratings to the chair'],
          'NYSE\'s rules ask a fully independent compensation committee to review and approve the goals that bear on the CEO\'s pay, evaluate the CEO\'s performance against them and set the CEO\'s pay on that basis. Business Roundtable\'s principles ask for a yearly review under an independent committee or the lead director, with the results given to the CEO in executive session by the independent directors. (Read, SEC, 2003; Read, Business Roundtable, 2016) Study material, not legal advice.',
          ['A self-review is one input; the independent directors make the evaluation.', 'The CEO does not sit in the evaluation; results come back in executive session.', 'Management staff can support the work; the independent directors own it.'],
          ['cxb-ceo-sec03', 'cxb-ceo-brt'], ['cbd1-4']],
        ['What change to next year\'s bonus measures fits the board\'s strategy best?',
          'Pay on growth unit progress and return on invested capital',
          ['Keep company revenue growth, since holders find it easy to follow', 'A fixed bonus, to take short-term pressure off the CEO entirely', 'A higher revenue target, with the plan design left as it is'],
          'Last year\'s measures paid 140% of target while the growth unit missed its plan and returns fell, so the measures rewarded the legacy price rise the strategy treats as a cash source. Measures tied to the growth unit and to returns line pay up with the strategy. Business Roundtable\'s point that CEO pay should include performance-based parts at risk is taught in cbd1-4. (Inferred)',
          ['Revenue growth is what paid out for the wrong reasons last year.', 'A fixed bonus removes the pay at risk that ties pay to results.', 'A higher target on the same measure still rewards legacy price rises.'],
          [], ['cbd1-4']],
        ['A competitor approaches the CEO, who then asks for a one-time retention grant of $6M. How should the committee respond?',
          'Test it against the evaluation and the pay plan, with its own adviser',
          ['Approve it at once, since losing the CEO now would cost the company far more', 'Let the CEO\'s lawyer and the CFO agree the terms between them', 'Approve it as a one-off and keep it out of the proxy statement'],
          'NYSE\'s rules give the compensation committee sole authority to set the CEO\'s pay level based on its evaluation. Cleary\'s post says the committee may retain its own advisers in its sole discretion, with company funding, after weighing their independence. A large grant made under pressure, after a disputed bonus, also tests holder support (Inferred). (Read, SEC, 2003; Read, Cleary Gottlieb, Harvard Law School Forum, 2012) Study material, not legal advice.',
          ['Speed under pressure skips the evaluation the committee\'s decision rests on.', 'The CFO reports to the CEO; the committee sets the CEO\'s pay.', 'A grant to the CEO is part of the pay the proxy reports; leaving it out is not a choice the committee has.'],
          ['cxb-ceo-sec03', 'cxb-ceo-10c1'], ['cbd1-4']],
        ['What will the pay versus performance table in next year\'s proxy show investors?',
          'Pay actually paid beside shareholder return, net income and a chosen measure',
          ['Target pay beside the CEO\'s individual goals and ratings', 'Pay actually paid beside the share price on each grant date', 'The ratio of the CEO\'s pay to the median employee\'s, by year'],
          'Item 402(v) of Regulation S-K asks for a table, over five years once phased in, of the CEO\'s total and actually paid compensation and the other named executives\' averages, beside the company\'s total shareholder return, its peer group\'s total shareholder return, net income and a company-selected measure. It also asks for a list of three to seven most important financial measures and a description of how pay relates to them. (Read, SEC, 2022) Study material, not legal advice.',
          ['The table reports results the company achieved; individual goals and ratings are not in it.', 'The table compares pay with shareholder return over the year; grant-date prices are not one of its columns.', 'The pay ratio is a separate disclosure under a different rule.'],
          ['cxb-ceo-pvp'], []]
      ] }
  ]
};
