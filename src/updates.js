/* What changed: the dated log behind the hero's "What changed" box, the
 * /updates page and /updates.xml. Hand-written, newest first. build.sh runs
 * tools/build-updates.mjs over this file and writes all three from it, so
 * updating the hero box means adding an entry here, never editing hero copy.
 *
 * Two kinds of entry, and the tag says which:
 *   world   a law, a ruling or a dataset the site rests on moved
 *   site    a number, a source or a piece of copy here changed, and why
 *
 * Every entry: id (a stable slug; it is the permalink and the RSS guid), date
 * (ISO), kind, title (one sentence, inline markup allowed), body (a short
 * paragraph). An entry that shows in the hero box also needs head: a short
 * headline, no more than 48 characters, that the pop-out and the moving line
 * show beside its date (the owner: "people are not going to read all these
 * words"); the build refuses a box entry without one. A world entry must carry its primary source over https. `see`
 * points at the methodology section that explains the number. `pin: true`
 * keeps an entry in the hero box regardless of age (at most three pins; the
 * box shows the pins plus the newest entries to fill six). The suite checks
 * all of this, and that no entry carries an em or en dash. */
var UPDATES = [
  {
    id: 'kff-enrollment-decline-2026', date: '2026-12-10', kind: 'world',
    head: 'KFF: enrollment down 21% in a year',
    title: 'KFF estimates individual market enrollment fell 21%, about 5.2 million people, from September 2025 to September 2026.',
    body: 'KFF&rsquo;s tracking analysis, published 10 December 2026, estimates enrollment in the individual health insurance market fell from 25.2 million to 20.0 million between the third quarters of 2025 and 2026, a drop of about 5.2 million people, or 21%. About nine in ten people with individual market coverage buy it through the ACA Marketplaces this calculator prices. KFF ties the decline to the expiration of the enhanced premium tax credits and other policy changes, without isolating how much each factor accounts for: a KFF survey found about one in six returning enrollees were not confident they could afford a full year of premiums in 2026, and CMS separately cancelled coverage for 760,000 people it said were fraudulently enrolled.',
    source: { title: 'KFF, Individual Insurance Market Enrollment Declined by 21% Through September 2026', url: 'https://www.kff.org/affordable-care-act/individual-insurance-market-enrollment-declined-by-21-through-september-2026/' },
    see: { id: 'credit', text: 'The premium tax credit' }
  },
  {
    id: 'hr3069-cosponsors-2026-12-09', date: '2026-12-09', kind: 'world',
    head: 'H.R. 3069 gains two cosponsors',
    title: 'H.R. 3069 gained two cosponsors: Rep. Brittany Pettersen of Colorado on 1 December and Rep. Sarah McBride of Delaware on 8 December, bringing the House bill to 120.',
    body: 'Govinfo&rsquo;s BILLSTATUS record for H.R. 3069, updated 9 December, lists 120 cosponsors alongside the sponsor, up from 118. The bill has not moved out of committee; its latest action is still the 29 April 2025 referral.',
    source: { title: 'govinfo BILLSTATUS, H.R. 3069, 119th Congress', url: 'https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr3069.xml' },
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 's1506-cosponsors-2026-12-09', date: '2026-12-09', kind: 'world',
    head: 'S. 1506 gains two cosponsors',
    title: 'S. 1506 gained two cosponsors: Sen. Tammy Duckworth of Illinois on 19 November and Sen. Andy Kim of New Jersey on 8 December, bringing the Senate bill to 20.',
    body: 'Govinfo&rsquo;s BILLSTATUS record for S. 1506, updated 9 December, lists 20 cosponsors alongside the sponsor, Sen. Bernie Sanders, up from 18. The bill is still with the Finance Committee, where it was referred on 29 April 2025.',
    source: { title: 'govinfo BILLSTATUS, S. 1506, 119th Congress', url: 'https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1506.xml' },
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 'who-pays-the-rest', date: '2026-11-14', kind: 'site',
    head: 'New: who pays the rest',
    title: 'New explainer under universal coverage: who pays the part of the bill your household no longer pays.',
    body: 'Under universal coverage the bar drops far below the whole bill, and the first question is where the difference went. Most of it does not disappear: it is paid by everyone else. A tax credit is public money already, an employer&rsquo;s premium share is replaced by the payroll tax counted in your figure, and what Medicare and Medicaid spend today goes into one national plan, with taxes that rise with income. The studies disagree on whether total spending would go up or down. The explainer adds no new figure, and it says plainly that leaving out the Medicare tax you pay today flatters universal coverage.',
    see: { id: 'universal', text: 'Universal coverage' }
  },
  {
    id: 'one-bar-at-a-time', date: '2026-11-12', kind: 'site',
    head: 'The page, rebuilt around one bar',
    title: 'The page is rebuilt around one bar. The same figures now arrive one at a time, and every chart opens from the step it supports.',
    body: 'No figure changed and nothing was removed. The page used to show every chart at once, about fifteen screens of them. It now opens on four steps beside a single bar drawn to scale: what a paystub shows, the part it never shows, the whole bill, and the same care under universal coverage. The calculator inputs, the waterfall, how premiums have risen, the cliff and the side by side comparison each open over the page from the step they belong to. On a phone the steps are cards to swipe or tap through. Each objection shows its question and a one line answer, with the full answer and its footnote one click below. The letter section now starts with your representative and both senators.',
    see: { id: 'kinds', text: 'Three kinds of number' }
  },
  {
    id: 'who-paid-the-rise', date: '2026-11-12', kind: 'site',
    head: 'New chart: how premiums have risen',
    title: 'New figure: how premiums have risen. The same household&rsquo;s premium in 2025, 2026 and 2027 on one scale, split by who pays it.',
    body: 'It sits under the reveal and follows the route you pick. On the marketplace it prices your household on each year&rsquo;s own benchmark and credit schedule, from new 2025 and 2026 tables built entirely from CMS&rsquo;s files. For the example family of four in Dallas at $95,000, their share went from $5,807 in 2025 to $9,332 in 2026, when the enhanced credits expired, and to $9,350 in 2027, when the credit absorbed nearly all of a $2,963 rise in the premium. At work it uses KFF&rsquo;s averages, so 2027 stays empty until KFF&rsquo;s survey next October. Nothing in it is modeled.',
    see: { id: 'rise', text: 'How premiums have risen' }
  },
  {
    id: 'plan-year-2027', date: '2026-11-11', kind: 'site', pin: true,
    head: 'Plan year 2027 in 41 states and DC',
    title: 'The calculator now uses plan year 2027 in 41 states and DC: the 2027 credit schedule, the 2026 poverty guidelines and 2027 benchmark premiums. Nine states stay on 2026 for now.',
    body: 'Open enrollment for 2027 began on 1 November, so every dated figure moved together. The share of income a household is expected to pay toward the benchmark plan rises in every band of the IRS schedule (Rev. Proc. 2026-26): 2.15% at the bottom, up from 2.10%, and 10.22% from 300% to 400% of the poverty line, up from 9.96%. The credit is now measured against the 2026 poverty guidelines, $33,000 for a family of four in the 48 states and DC, up from $32,150, so for that family the 400% cliff falls at $132,000 instead of $128,600. The statutory out-of-pocket maximum is $12,000 for one person and $24,000 for a family, up from $10,600 and $21,200. Benchmark premiums are every county&rsquo;s second-lowest-cost silver plan for 2027: from CMS&rsquo;s plan files for the 29 HealthCare.gov states, and, because CMS posts the state exchanges&rsquo; files only next May, from the published rates of 12 state exchanges and the District&rsquo;s own, every source listed on the methodology page. For the default family of four in Dallas the benchmark rises 11.5%, from $25,788 a year to $28,752; across the counties priced in both years the median rise is 11.7%, in line with KFF&rsquo;s national 12%. California&rsquo;s rates are still labeled preliminary by Covered California, and the page says so for a household there. Colorado, Kentucky, Maine, Maryland, Massachusetts, New Jersey and Virginia had published nothing usable yet, and Illinois and Pennsylvania published figures that contradict each other, so those nine stay wholly on plan year 2026 (benchmark, poverty line and credit schedule) and the page says that too; each moves when its rates can be used. The Sanders exemption uses the 2027 standard deduction, $33,200 for a joint return and $16,600 for a single filer (IRS Rev. Proc. 2026-35), which lowers every model&rsquo;s figure for the default family by $40. Last year&rsquo;s tables stay on the methodology page.',
    see: { id: 'credit', text: 'The premium tax credit' }
  },
  {
    id: 'kff-benchmark-2027', date: '2026-11-06', kind: 'world',
    head: 'KFF: 2027 benchmark premiums up 12%',
    title: 'KFF&rsquo;s benchmark premium indicator, corrected 6 November 2026, puts the national average 2027 benchmark silver premium at $703 a month, up from $625 in 2026.',
    body: 'KFF&rsquo;s &ldquo;Marketplace Average Monthly Benchmark Premiums&rdquo; indicator, updated 6 November 2026 to fix its Oregon and California figures, tracks the same thing this calculator prices by county: the second lowest cost silver, or benchmark, premium for a 40 year old before any tax credit. Its national average rises from $625 a month in 2026 to $703 in 2027, about 12 percent. The calculator&rsquo;s own benchmark table still runs on CMS&rsquo;s 2026 plan year files; the annual rebuild onto 2027&rsquo;s files is due this fall.',
    source: { title: 'KFF, Marketplace Average Monthly Benchmark Premiums', url: 'https://www.kff.org/affordable-care-act/state-indicator/marketplace-average-benchmark-premiums/' },
    see: { id: 'benchmark', text: 'The benchmark premium' }
  },
  {
    id: 'employer-2026-survey', date: '2026-10-28', kind: 'site',
    head: 'Employer figures move to KFF&rsquo;s 2026 survey',
    title: 'Employer figures now use KFF&rsquo;s 2026 survey: the example family&rsquo;s whole bill rises from $32,171 to $33,481 a year.',
    body: 'The calculator&rsquo;s employer premiums moved from KFF&rsquo;s 2025 averages to its 2026 ones: family $28,303 (worker $7,471, employer $20,832) and single $9,804 (worker $1,672, employer $8,132). For the household the page opens with (a family of four in Dallas on $95,000 with employer coverage), the share on the paystub rises from $8,228 to $8,849, the share that never appears on it from $23,943 to $24,632, and the difference from the Sanders financing model from $22,534 to $23,844 a year. The one model that would cost this household more than today at a high enough income now crosses over at about $248,000, up from $238,000. Marketplace and universal figures do not use the survey and are unchanged. A reader who types their own premium into the drawer is unaffected.',
    see: { id: 'employer', text: 'Employer coverage' }
  },
  {
    id: 'reps-2026-10-28', date: '2026-10-28', kind: 'site',
    head: 'Who backs the bills, refreshed',
    title: 'The representatives snapshot is refreshed as of 28 October: 117 House members and 19 senators now marked as sponsor or cosponsor.',
    body: 'Rebuilt after the weekly watcher found H.R. 3069&rsquo;s cosponsor list had moved, so the rep card now shows Rep. Jason Crow as a cosponsor. Membership is unchanged: Florida&rsquo;s 20th and Texas&rsquo;s 23rd are still vacant. S. 1506 is unchanged. Every cosponsor claim on the card carries the new as-of date.',
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 'hr3069-cosponsors-2026-10-23', date: '2026-10-23', kind: 'world',
    title: 'H.R. 3069 gained a cosponsor: Rep. Jason Crow of Colorado signed on 22 October, bringing the House bill to 118.',
    body: 'Govinfo&rsquo;s BILLSTATUS record for H.R. 3069, updated 23 October, lists 118 cosponsors alongside the sponsor, up from 117. The bill has not moved out of committee; its latest action is still the 29 April 2025 referral.',
    source: { title: 'govinfo BILLSTATUS, H.R. 3069, 119th Congress', url: 'https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr3069.xml' },
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 'kff-ehbs-2026-10-22', date: '2026-10-22', kind: 'world',
    title: 'KFF&rsquo;s 2026 Employer Health Benefits Survey, published 22 October, puts the average family premium at $28,303, with workers paying $7,471 of it.',
    body: 'The average family premium rose 5 percent from last year&rsquo;s $26,993, to $28,303: workers pay $7,471 and employers $20,832. The worker&rsquo;s share rose faster than the total, 9 percent or $621. Single coverage averaged $9,804 (worker $1,672, employer $8,132), up from $9,325 (worker $1,440).',
    source: { title: 'KFF, 2026 Employer Health Benefits Survey', url: 'https://www.kff.org/health-costs/2026-employer-health-benefits-survey/' },
    see: { id: 'employer', text: 'Employer coverage' }
  },
  {
    id: 'newsroom-type-2026-10-09', date: '2026-10-09', kind: 'site',
    title: 'New type: headlines now in a newspaper serif, figures in a plainer sans, and a cleaner read on phones.',
    body: 'No number, source or method changed. Headlines move from condensed capitals to Newsreader, the face the page already used for reading, with their emphasis in its italic; figures, labels and buttons move to Hanken Grotesk, whose figures still line up in columns. The header and footer links are lowercase. On phones, the ZIP button no longer breaks onto two lines, five digits fit the ZIP field even on the narrowest screens, the methodology tables stack instead of squeezing their text into a sliver, and labels no longer end on a single stranded word.',
    see: { id: 'kinds', text: 'How every figure is computed' }
  },
  {
    id: 'letter-cosponsors-2026-10-09', date: '2026-10-09', kind: 'site',
    title: 'The letter now tells your member of Congress where their colleagues stand, and pastes into contact forms with its paragraphs intact.',
    body: 'Its opening paragraph gains one dated sentence from the same snapshot as the rep card: how many House members or senators have signed on to the bill, and, writing to a senator, whether the other senator from your state has. It says &ldquo;signed on&rdquo; because the data does not separate a bill&rsquo;s sponsor from its cosponsors. Copied letters used to paste into contact forms as one block; paragraphs are now separated by a blank line. With the new sentence the default letter is too long for a mail link, so Mail app copies it and opens a message for you to paste into.',
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 'redesign-2026-10-09', date: '2026-10-09', kind: 'site',
    title: 'The site has a new look: bolder headlines, two live stat bands, and figures that move when your numbers do.',
    body: 'No number, source or method changed; every figure is computed exactly as before, and the letter is untouched. Headlines are set in a condensed face, the type is down from three families to two and from about 300 KB of fonts to about 140 KB, and two bands now carry the figures that matter most for your household: what never reaches your paystub, and what universal coverage would leave you. Bars and figures animate as you change your inputs, and stay still if your device asks for reduced motion. It also fixes the financing-model buttons, which had been showing in your browser&rsquo;s default font.',
    see: { id: 'kinds', text: 'How every figure is computed' }
  },
  {
    id: 'review-fixes-2026-10-06', date: '2026-10-06', kind: 'site',
    title: 'Fixed: the plan-number fields now accept a zero, and a household with no tax credit is told the real reason.',
    body: 'An outside code review found four defects, all now fixed. A zero typed as your deductible or premium deduction was ignored and the survey average used instead, and a minus sign in two fields was dropped, so a negative number became a positive one. A total premium below the survey average deduction was outvoted by that deduction without a word; the drawer now says so. And on the marketplace route, every household without a credit was told it was past the 400% cliff, including households under the poverty line, in Medicaid&rsquo;s range, or whose credit simply works out to $0. Each now gets its own reason, matching the eligibility box.',
    see: { id: 'credit-floor', text: 'Who gets no credit, and why' }
  },
  {
    id: 'reps-2026-09-28', date: '2026-09-28', kind: 'site',
    title: 'The representatives snapshot is refreshed as of 28 September: 116 House members and 19 senators now marked as sponsor or cosponsor.',
    body: 'Rebuilt after the weekly watcher found both bills&rsquo; cosponsor lists had moved, so the rep card now shows Rep. Aisha Wahab and Sen. Ron Wyden as cosponsors. Membership is unchanged: Florida&rsquo;s 20th and Texas&rsquo;s 23rd are still vacant. Every cosponsor claim on the card carries the new as-of date.',
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 's1506-cosponsors-2026-09-26', date: '2026-09-26', kind: 'world',
    title: 'S. 1506 gained a cosponsor: Sen. Ron Wyden of Oregon signed on 24 September, bringing the Senate bill to 18.',
    body: 'Govinfo&rsquo;s BILLSTATUS record for S. 1506, updated 26 September, lists 18 cosponsors alongside the sponsor, Sen. Bernie Sanders, up from 17. The bill is still with the Finance Committee, where it was referred on 29 April 2025.',
    source: { title: 'govinfo BILLSTATUS, S. 1506, 119th Congress', url: 'https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1506.xml' },
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 'hr3069-cosponsors-2026-09-25', date: '2026-09-25', kind: 'world',
    title: 'H.R. 3069 gained a cosponsor: Rep. Aisha Wahab of California signed on 24 September, bringing the House bill to 117.',
    body: 'Govinfo&rsquo;s BILLSTATUS record for H.R. 3069, updated 25 September, lists 117 cosponsors alongside the sponsor, up from 116. The bill has not moved out of committee; its latest action is still the 29 April 2025 referral. Corrected 28 September: this entry first said the bill gained two cosponsors and that S. 1506 was unchanged. It had compared govinfo&rsquo;s count with the members marked on this site, a number that includes the sponsor and leaves out members who have since left office. S. 1506 now has its own entry.',
    source: { title: 'govinfo BILLSTATUS, H.R. 3069, 119th Congress', url: 'https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr3069.xml' },
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 'reps-2026-09-21', date: '2026-09-21', kind: 'site',
    title: 'The representatives snapshot is refreshed as of 21 September: 115 House members now marked as sponsor or cosponsor of H.R. 3069, up from 113.',
    body: 'The weekly watcher noticed the bill&rsquo;s status had moved after the 1 September snapshot, so the lookup was rebuilt from the same public sources. Two seats have new members since then (Georgia&rsquo;s 13th and California&rsquo;s 14th), Texas&rsquo;s 23rd is vacant alongside Florida&rsquo;s 20th, and one sitting member added her name to the bill. Senate cosponsors are unchanged. Every cosponsor claim on the card carries this new as-of date.',
    see: { id: 'src-congress', text: 'Members and cosponsors' }
  },
  {
    id: 'search-and-assistants', date: '2026-09-18', kind: 'site',
    title: 'The site now introduces itself to search engines and assistants: titles that say what it is, structured data, a plain-text methodology.',
    body: 'Nothing a reader sees changed. Each page&rsquo;s title now carries the words people search for (healthcare cost, Medicare for All, the premium tax credit), the objections section is marked up as questions and answers, the methodology is also served as markdown at /methodology.md, an llms.txt describes the site for assistants, and robots.txt names the search and AI crawlers it welcomes, which is all of them. A cite-this line joined the Sources.',
    see: { id: 'sources', text: 'Sources' }
  },
  {
    id: 'early-retirees', date: '2026-09-18', kind: 'site',
    title: 'Early retirees: the letter can speak as one, the cliff explains age rating, and the chart follows a household past 550% of the poverty line.',
    body: 'A reader who retired before Medicare found the generated letter speaking as a sole proprietor. There is now a fourth persona for the letter (retired before Medicare, buying on the exchange), with the retirement figures cited to EBRI. Under the cliff, a household with an adult of 55 to 64 sees how far up the state&rsquo;s age curve it sits, read from the same curve the benchmark uses, and is told that retirement income counts toward the line. And the cliff chart, which stopped at 550% of the poverty line and so dropped a couple at $131,000 off its right edge, now widens to keep the household on it. The letter&rsquo;s emphasis list is two lists now, who is writing (one choice) and what else to mention, so no story has to grey another out.',
    see: { id: 'benchmark', text: 'The benchmark premium' }
  },
  {
    id: 'census-uninsured-2025', date: '2026-09-15', kind: 'world',
    title: 'The Census Bureau counted <b>26.7 million</b> people, <b>7.9%</b> of the country, uninsured for all of 2025, not statistically different from 2024.',
    body: 'The Bureau&rsquo;s Current Population Survey Annual Social and Economic Supplement, released 15 September 2026, put the national uninsured rate at 7.9% for calendar year 2025, unchanged from 2024 within the survey&rsquo;s margin of error. Employment-based coverage remained the most common source, covering 53.5% of the population, ahead of Medicare at 20.1% and Medicaid at 17.1%. The survey window ends before plan year 2026, so it does not yet capture the enhanced credits&rsquo; expiry or this year&rsquo;s marketplace enrollment drop; those will show up in next September&rsquo;s edition.',
    source: { title: 'U.S. Census Bureau, Health Insurance Coverage in the United States: 2025 (P60-291)', url: 'https://www.census.gov/library/publications/2026/demo/p60-291.html' },
    see: { id: 'bad-year', text: 'What a bad year costs without coverage' }
  },
  {
    id: 'tricare-medicare-va', date: '2026-09-04', kind: 'site',
    title: 'Households on TRICARE, Medicare or VA care are now told the calculator does not price them, with the numbers behind that.',
    body: 'A note under the coverage control, a fifth objection (the three programs are the existence proof that government-run coverage already works here, for tens of millions of people) and a methodology row with the Military Health System&rsquo;s headcount, budget and fee schedule, each sourced. A full TRICARE route is under consideration. The honest result would be that many military families pay more under every financing model, and that needs its own copy before it ships.',
    see: { id: 'other-coverage', text: 'Households the calculator does not price' }
  },
  {
    id: 'source-links', date: '2026-09-04', kind: 'site',
    title: 'Every source now links to its primary document, and key terms link to the methodology section that explains them.',
    body: 'Reader feedback after launch. Seventeen phrases on the calculator carry a dotted link into the methodology, chosen because a reader needs them to trust the number in front of them. Every row of the Sources table links to the document itself, not a summary of it; the links were retrieved on 4 September 2026.',
    see: { id: 'sources', text: 'Sources' }
  },
  {
    id: 'floor-and-repayment', date: '2026-09-02', kind: 'site',
    title: 'Correction: the credit&rsquo;s income floor and the repayment rule under Public Law 119-21.',
    body: 'Before this the methodology described the pre-2026 exception that let lawfully present immigrants below the poverty line claim the credit, and did not say that the cap on repaying excess advance credit is gone. Both are now stated where the credit is explained. No calculated figure changed; the copy did.',
    see: { id: 'credit-floor', text: 'The credit&rsquo;s floor' }
  },
  {
    id: 'public', date: '2026-09-02', kind: 'site',
    title: 'The site is public.',
    body: 'Until now it sat behind a login while reviewers checked it. Every number had been through six review passes and every finding is closed. The site keeps no analytics script and sets no cookies; traffic is read as edge request counts.',
    see: { id: 'kinds', text: 'Three kinds of number' }
  },
  {
    id: 'benchmarks-cms', date: '2026-08-31', kind: 'site',
    title: 'Benchmark premiums are now the real second-lowest-cost silver plan for every county, from CMS&rsquo;s plan-year 2026 files.',
    body: 'Until this the benchmark premium was modeled from a handful of metros and labelled as such. It is now built per county from the CMS public use files (3,288 county entries, per-state age curves, family tiers in New York and Vermont) and validated to the cent against the published landscape file and against New York&rsquo;s and California&rsquo;s own figures on every rebuild. Its basis tag moved from modeled to statutory.',
    see: { id: 'benchmark', text: 'The benchmark premium' }
  },
  {
    id: 'six-models', date: '2026-08-31', kind: 'site',
    title: 'Six financing models replace one.',
    body: 'The universal figure is shown under six published models spanning the spectrum: the bill&rsquo;s own financing list, the Lancet 2020 study, RAND, CBO, the Mercatus (Blahous) alternative and Urban&rsquo;s most expensive scenario. Where a study published no household figure, the allocation is shown and labelled modeled. The mixed vintages are disclosed.',
    see: { id: 'universal', text: 'Universal coverage, six models' }
  },
  {
    id: 'kff-2027-rates', date: '2026-08-03', kind: 'world',
    title: 'Insurers propose a median <b>15%</b> premium increase for 2027, the second double-digit year in a row.',
    body: 'KFF&rsquo;s read of preliminary rate filings across all 50 states and DC: a median proposed increase of 15% for 2027, after 2026 finalized at 20%. Insurers cite rising prices for care, inflation and labor shortages, and two things specific to this market: the enhanced credits&rsquo; expiry and the sicker risk pool it left behind. Final 2027 rates arrive in the fall, when the benchmark table on this site is rebuilt from CMS&rsquo;s files.',
    source: { title: 'KFF, How much and why ACA Marketplace premiums are going up in 2027', url: 'https://www.kff.org/affordable-care-act/how-much-and-why-aca-marketplace-premiums-are-going-up-in-2027/' },
    see: { id: 'benchmark', text: 'The benchmark premium' }
  },
  {
    id: 'irs-2027-schedule', date: '2026-07-21', kind: 'world',
    title: 'The IRS set the 2027 credit schedule: the expected contribution rises in every band, and the top band goes from 9.96% to 10.22%.',
    body: 'Rev. Proc. 2026-26 gives the applicable percentage table for taxable years beginning in 2027: 2.15% of income below 133% of the poverty line, rising through the bands to 10.22% from 300% to 400%, against 2.10% to 9.96% in 2026. The required contribution percentage, which decides whether an employer offer counts as affordable, is also 10.22%. The calculator uses the 2026 table until open enrollment for 2027 begins on 1 November; the 2027 table is on this site&rsquo;s list.',
    source: { title: 'IRS Rev. Proc. 2026-26, applicable percentage table for 2027 (Internal Revenue Bulletin 2026-31)', url: 'https://www.irs.gov/pub/irs-drop/rp-26-26.pdf' },
    see: { id: 'credit', text: 'The premium tax credit' }
  },
  {
    id: 'kff-2026-marketplace', date: '2026-05-19', kind: 'world',
    title: 'KFF measured the first plan year without the enhanced credits: net premiums up <b>58%</b>, a record <b>$3,786</b> average deductible, and roughly <b>five million fewer enrollees</b>.',
    body: 'The average premium a marketplace enrollee pays after the credit rose 58%, from $113 to $178 a month. The average deductible reached $3,786. KFF projects average monthly enrollment falling from 22.3 million in 2025 to about 17.5 million in 2026; early CMS effectuated-enrollment data already count nearly three million gone.',
    source: { title: 'KFF, What we know so far about 2026 ACA Marketplace enrollment, premiums and deductibles', url: 'https://www.kff.org/affordable-care-act/what-we-know-so-far-about-2026-aca-marketplace-enrollment-premiums-and-deductibles/' },
    see: { id: 'credit', text: 'The premium tax credit' }
  },
  {
    id: 'poverty-guidelines-2026', date: '2026-01-15', kind: 'world',
    title: 'HHS published the 2026 poverty guidelines: $33,000 for a family of four in the 48 contiguous states, up from $32,150.',
    body: 'The guidelines took effect on 13 January 2026 and reflect a 2.63% price increase. The credit for a plan year uses the guidelines in force when its open enrollment began, so plan year 2026 still runs on the 2025 figures the calculator uses today; these are the figures the 2027 credit will use.',
    source: { title: 'Federal Register, Annual Update of the HHS Poverty Guidelines, 15 January 2026', url: 'https://www.federalregister.gov/documents/2026/01/15/2026-00755/annual-update-of-the-hhs-poverty-guidelines' },
    see: { id: 'poverty', text: 'Poverty guidelines' }
  },
  {
    id: 'enhanced-credits-expired', date: '2025-12-31', kind: 'world',
    title: 'The enhanced premium tax credits expired. The 400% subsidy cliff is back for plan year 2026.',
    body: 'The 2021 enhancements (no income ceiling, a lower expected contribution at every income) ran through 2025 and were not renewed. From 1 January 2026 the schedule in IRS Rev. Proc. 2025-25 applies, and a household above 400% of the poverty line gets no credit at all. Every figure on this site uses the 2026 schedule.',
    source: { title: 'IRS Rev. Proc. 2025-25, the applicable percentage table for 2026', url: 'https://www.irs.gov/pub/irs-drop/rp-25-25.pdf' },
    see: { id: 'credit', text: 'The premium tax credit' }
  },
  {
    id: 'public-law-119-21', date: '2025-07-04', kind: 'world',
    title: 'Public Law 119-21 tightened the credit from 2026: no cap on repayment, and lawfully present immigrants below the poverty line lose it.',
    body: 'The July 2025 reconciliation law removed the exception that let lawfully present immigrants below 100% of the poverty line claim the credit, for plan years from 2026; from 2027 refugees, asylees and people with temporary protected status are excluded too. It also ended the cap on repaying excess advance credit from tax year 2026, so a household that earns more than it projected repays the whole difference at filing. The calculator reflects both.',
    source: { title: 'H.R. 1, 119th Congress, enacted as Public Law 119-21', url: 'https://www.congress.gov/bill/119th-congress/house-bill/1' },
    see: { id: 'credit-floor', text: 'The credit&rsquo;s floor' }
  }
];
if (typeof module !== 'undefined') module.exports = UPDATES;
