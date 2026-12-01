// Director cases, group 2: the board's standing committees (CXB-3, CXB-4). Phase 4b, Draft until Kristen reviews.
// Original cases about Larkfield Industrial (fictional). Nothing is copied from NACD's exam, handbook or syllabus.
// Sources opened Dec 1, 2026. Right answers are written first; the build places them.
'use strict';
module.exports = {
  domain: 'committees',
  title: 'The board\'s standing committees',
  sources: {
    'cxb-com-brt': ['Business Roundtable, Principles of Corporate Governance (2016); ECGI copy', 'https://www.ecgi.global/sites/default/files/codes/documents/Principles-of-Corporate-Governance-2016.pdf', 'Read'],
    'cxb-com-10a3': ['17 CFR 240.10A-3, Listing standards relating to audit committees (Cornell Legal Information Institute)', 'https://www.law.cornell.edu/cfr/text/17/240.10A-3', 'Read'],
    'cxb-com-sec03': ['US Securities and Exchange Commission, Release No. 34-47672, the NYSE\'s proposed corporate governance rules, Section 303A (Apr 11, 2003)', 'https://www.sec.gov/files/rules/sro/34-47672.htm', 'Read'],
    'cxb-com-10d1': ['US Securities and Exchange Commission, Recovery of erroneously awarded compensation, fact sheet for Release No. 33-11126 (Oct 26, 2022)', 'https://www.sec.gov:443/files/33-11126-fact-sheet.pdf', 'Read'],
    'cxb-com-claw': ['G. T. Grogan, J. R. Koslowe and K. H. Kelley (Simpson Thacher), SEC releases final rules regarding clawback policies for public issuers, Harvard Law School Forum on Corporate Governance (posted Nov 19, 2022, date from the page address)', 'https://corpgov.law.harvard.edu/2022/11/19/sec-releases-final-rules-regarding-clawback-policies-for-public-issuers', 'Read'],
    'cxb-com-10c1': ['V. Lewkow (Cleary Gottlieb), Compensation committees and adviser independence under Dodd-Frank, Harvard Law School Forum on Corporate Governance (posted Jul 16, 2012, date from the page address)', 'https://corpgov.law.harvard.edu/2012/07/16/compensation-committees-and-adviser-independence-under-dodd-frank', 'Read']
  },
  cases: [
    { id: 'CXB-3', title: 'The audit committee under strain', level: 'c-level', links: ['bs-bcc1-2'],
      situation: 'Larkfield Industrial is a fictional US-listed industrial company with about $1,600M in revenue and three units: growth (heat pumps and building controls), core (industrial pumps and service) and legacy (gas-fired boilers). Its audit committee has three independent members, and one retires in the spring. The nominating and governance committee proposes Elena Ruiz, a fictional former manufacturing CFO. Since 2025 Larkfield has paid her $180,000 a year to advise the core unit on service pricing, and she wants to keep that work. In October, a core unit accountant reports through the anonymous hotline that some multi-year service contracts are booked as revenue at signing. The same month, the CFO proposes moving next year\'s external audit to a cheaper firm. Executive officers\' bonuses for the last three years paid out on revenue targets.',
      steps: [
        ['Can Elena Ruiz join the audit committee while her advisory work continues?',
          'No: audit members may take no advisory fee from the company',
          ['Yes, since $180,000 is below NYSE\'s $1 million payments threshold', 'Yes, once the board finds her financially literate and expert', 'Yes, if the proxy statement discloses the advisory fee each year'],
          'Rule 10A-3 says an audit committee member may not accept, directly or indirectly, any consulting, advisory or other compensatory fee from the company or a subsidiary, apart from board pay and certain fixed retirement payments. Her pricing work is an advisory fee, so she can join only if it ends. (Read, 17 CFR 240.10A-3) Study material, not legal advice.',
          ['The $1 million test is NYSE\'s general independence test; Rule 10A-3 adds a stricter bar for audit members, with no threshold.', 'Literacy and expertise are separate requirements; meeting them does not cure the fee.', 'Disclosure does not make a barred fee acceptable.'],
          ['cxb-com-10a3'], []],
        ['Who should lead the inquiry into the hotline report on service revenue?',
          'The audit committee, with outside counsel and accountants it hires',
          ['The CFO, who owns the company\'s revenue recognition policy', 'The core unit\'s head, who knows the service contracts best', 'Internal audit, reporting its findings to the CFO and the controller'],
          'Rule 10A-3 makes the audit committee set procedures for the receipt and treatment of complaints about accounting, including confidential, anonymous submissions by employees. It gives the committee authority to engage independent counsel and other advisers, paid for by the company. The CFO and the core unit run the processes in question, so an inquiry led by them would lack independence (Inferred). (Read, 17 CFR 240.10A-3) Study material, not legal advice.',
          ['The CFO\'s team applies the policy under review, so the CFO cannot run an independent inquiry.', 'The unit whose contracts are in question should not investigate itself.', 'Reporting to the CFO puts the findings with the people whose work is being examined.'],
          ['cxb-com-10a3'], []],
        ['Who decides whether to move the external audit to the cheaper firm?',
          'The audit committee, after its own review of both firms',
          ['The CFO, since audit fees sit in the finance budget', 'The full board, voting on the CFO\'s recommended firm', 'Shareholders, through the vote at the next annual meeting'],
          'Rule 10A-3 makes the audit committee directly responsible for the appointment, compensation, retention and oversight of the external auditor, which reports directly to the committee. Business Roundtable\'s principles say the audit committee selects the outside auditor and reviews its qualifications and independence. A switch proposed in the middle of a revenue inquiry deserves extra scrutiny (Inferred). (Read, 17 CFR 240.10A-3; Read, Business Roundtable, 2016) Study material, not legal advice.',
          ['Where the fees sit in the budget does not move the decision; the committee sets the auditor\'s pay.', 'The rule places the decision with the committee, so the full board does not vote on the CFO\'s pick.', 'Many companies ask holders to ratify the choice, and that vote is advisory; the committee appoints.'],
          ['cxb-com-10a3', 'cxb-com-brt'], ['cbd1-1']],
        ['The inquiry finds the error, and Larkfield must restate two years of revenue. What does the clawback rule require for the bonuses?',
          'Recover the excess from executive officers, whether or not they were at fault',
          ['Recover pay only from the officers who caused or knew of the error', 'Let the compensation committee waive recovery for strong performers', 'Recover pay only if the restatement reissues earlier financial statements'],
          'Rule 10D-1, the SEC\'s clawback rule for incentive pay after a restatement, requires a listed company to recover incentive pay that current or former executive officers received in the three completed fiscal years before the restatement date, above what the restated figures would have paid. Simpson Thacher\'s post says this applies without regard to any fault on the officers\' part, allows the company to decline recovery only in very limited cases, and bars indemnifying or insuring officers against the loss. The SEC\'s fact sheet says restatements that correct errors that would be material if left uncorrected in the current period also trigger recovery. (Read, SEC, 2022; Read, Simpson Thacher, Harvard Law School Forum, 2022) Study material, not legal advice.',
          ['Recovery does not depend on fault or knowledge of the error.', 'The rule\'s exceptions are narrow (cost of recovery, home country law, tax-qualified plans); performance is not one of them.', 'Smaller restatements, which correct errors without reissuing past statements, also trigger recovery.'],
          ['cxb-com-10d1', 'cxb-com-claw'], ['cbd1-4']]
      ] },
    { id: 'CXB-4', title: 'Advisers, seats and refreshment', level: 'c-level', links: ['bs-bcc1-1'],
      situation: 'Larkfield Industrial (fictional) is a US-listed industrial company with about $1,600M in revenue and three units: growth (heat pumps and building controls), core (industrial pumps and service) and legacy (gas-fired boilers). The growth unit is now 30% of revenue. The compensation committee pays Ashby Partners, a fictional pay consultant, about $300,000 a year. Ashby\'s parent firm also runs Larkfield\'s benefits administration and pension actuarial work for about $2.4M a year, a contract the head of human resources chose. The nominating and governance committee\'s skills matrix shows that eight of the nine directors come from manufacturing or finance; none has run a building-technology business or overseen cyber risk. Two directors reach the board\'s retirement age of 75 next year. One director has missed four of this year\'s eight meetings.',
      steps: [
        ['Before it re-engages Ashby Partners, what must the compensation committee do?',
          'Weigh the six independence factors, including the parent\'s other fees',
          ['Drop Ashby, since a consultant whose firm does other work for Larkfield is barred', 'Let the head of human resources decide, as the parent firm\'s client', 'Accept a letter from Ashby confirming that it is independent'],
          'Under the SEC\'s 2012 rules, the compensation committee must consider six factors before it selects an adviser, among them other services the adviser\'s firm provides to the company and the fees from the company as a share of the firm\'s revenue. Cleary\'s post says the adviser need not be independent, the factors set no bright lines, and the committee has sole authority to retain advisers, with company funding. (Read, Cleary Gottlieb, Harvard Law School Forum, 2012) Where a consultant that advises on executive pay also earns more than $120,000 in a year for other services, Item 407(e)(3)(iii) of Regulation S-K asks the proxy to disclose the fees and whether management made or recommended the decision to hire it for that other work. (Read, 17 CFR 229.407, Cornell LII, 2026) Study material, not legal advice.',
          ['No rule bars an adviser whose firm does other work; the committee must weigh that work.', 'The committee retains its own advisers in its sole discretion; management does not choose them.', 'The committee must do the assessment itself; the adviser\'s own statement is one input at most.'],
          ['cxb-com-10c1'], ['cbd1-4']],
        ['What should the nominating and governance committee look for in the two open seats?',
          'Directors who have run building-technology businesses or overseen cyber risk',
          ['Re-nominate both retiring directors so the board keeps its experience', 'Ask the CEO to put forward two candidates from his own network', 'Two more finance experts, to strengthen the audit committee bench'],
          'NYSE\'s rules give the nominating and governance committee the job of identifying individuals qualified to become directors. Business Roundtable\'s principles ask it to review the board\'s mix of skills and experience each year and to plan board succession with the board. Matching the gaps in the matrix to the growth unit\'s rise is Inferred. (Read, SEC, 2003; Read, Business Roundtable, 2016) Study material, not legal advice.',
          ['Re-nominating both directors would override the board\'s own retirement age and leave the gaps open.', 'The committee identifies candidates; a CEO-led slate weakens the board\'s independence from management.', 'The matrix already shows strong finance coverage; the gaps are building technology and cyber.'],
          ['cxb-com-sec03', 'cxb-com-brt'], ['cbd1-2']],
        ['How should the board deal with the director who missed four of eight meetings?',
          'The chair raises it with him, and the committee weighs it at renomination',
          ['Ask the CEO to raise it with him, since the CEO drafts the board\'s agendas', 'Leave it to shareholders to vote him off at the annual meeting', 'Leave it alone, since attendance is a matter for each director'],
          'NYSE\'s rules give the nominating and governance committee oversight of the evaluation of the board. Business Roundtable\'s principles say a meaningful evaluation covers the full board, and ask the committee to review the board\'s composition each year. The cbd1 deck reports PwC\'s view that a chair coaches directors who underperform. Who speaks to him and when is Inferred. (Read, SEC, 2003; Read, Business Roundtable, 2016) Item 407(b)(1) of Regulation S-K requires the proxy to name each director who attended fewer than 75 percent of the board and committee meetings held while he served; four of eight is 50%, so the proxy names him. (Read, 17 CFR 229.407, Cornell LII, 2026) Study material, not legal advice.',
          ['Directors\' performance is the board\'s own matter; the CEO answers to the board.', 'Holders vote on the slate the committee proposes, so the committee has to act first.', 'Attendance bears directly on whether a director does the job the committee is asked to evaluate.'],
          ['cxb-com-sec03', 'cxb-com-brt'], ['cbd1-2']],
        ['After a weak say on pay vote (the shareholder vote on executive pay), holders ask for a new compensation committee chair, who has held the post for twelve years. What should the board do?',
          'Rotate the chair at its yearly review, weighing tenure and holder views',
          ['Keep the chair, since a change would concede that holders were right', 'Let the compensation committee members pick their own chair each year by vote', 'Move the chair to the audit committee so the board keeps his skills'],
          'Business Roundtable\'s principles ask the nominating and governance committee to consider whether refreshing committee memberships and chairs would help. Twelve years in the chair and a weak vote both point to a change, made through the yearly review of committee leadership; that weighing is Inferred. (Read, Business Roundtable, 2016)',
          ['Refusing to look at the question for the sake of appearances ignores the review the principles ask for.', 'The principles give committee refreshment to the nominating and governance committee and the board.', 'Moving him without a review skips the question of what each committee needs.'],
          ['cxb-com-brt'], []]
      ] }
  ]
};
