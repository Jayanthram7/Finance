import type { ChapterItem } from '../types/cms';

/**
 * Module 2: Stocks and Mutual Funds — Chapters 6–10.
 * Rich, warm, beginner-first lessons including typical returns of Mutual Funds vs Gold vs FDs.
 */
export const MODULE_2_PART_2: ChapterItem[] = [
  {
    id: 'm2-ch-06',
    slug: 'm2-06-index-funds-etfs-and-active-funds',
    moduleId: 'module-2',
    number: 6,
    title: 'Index Funds, ETFs & Active Funds',
    summary:
      'Should you pay a human fund manager to try beating the market, or quietly own the whole Nifty 50 at a tiny cost? Here is the honest, friendly breakdown.',
    readingTime: '9 min read',
    quizSlug: 'm2-06-index-funds-etfs-and-active-funds',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'One of the liveliest debates in investing is super easy to understand: **Active vs Passive investing**. In an **active fund**, a smart fund manager and research team study companies every day trying to *beat* the Nifty 50. In a **passive index fund (or ETF)**, nobody tries to guess winners — the fund simply buys the exact same 50 companies in the exact same weights at a fraction of the fee!',
      },
      {
        type: 'illustration',
        key: 'm2-6',
        caption: 'Passive Index/ETF funds charge tiny fees (~0.1%–0.3%) and match the index; Active funds charge more (~0.7%–2%) aiming to outperform.',
      },
      { type: 'heading', level: 2, text: 'Why even a 1% yearly fee gap matters hugely over 20 years' },
      {
        type: 'callout',
        variant: 'example',
        title: 'Example: Rs. 10,000/month over 20 years (12% gross return)',
        body: 'Put **Rs. 10,000/month** (Rs. 24 lakh of your cash) for 20 years at a 12% market return: at a **0.2% fee** (net 11.8%), it grows to roughly **Rs. 97.1 lakh**. At a **1.8% fee** (net 10.2%), it grows to roughly **Rs. 78.6 lakh**! That quiet 1.6% annual fee difference costs **~Rs. 18.5 lakh** if the higher-fee fund fails to beat the index!',
      },
      { type: 'heading', level: 2, text: 'Index Fund vs ETF — which should a beginner pick?' },
      {
        type: 'table',
        caption: 'Comparing Index Mutual Funds and ETFs (Exchange Traded Funds)',
        headers: ['Feature', 'Index Mutual Fund', 'ETF (Exchange Traded Fund)'],
        rows: [
          ['Where you buy it', 'Mutual fund platform (no Demat strictly needed)', 'On NSE/BSE during market hours (Demat required)'],
          ['Automated SIP', 'Super effortless auto-debit every month!', 'Requires manual buy or broker stock-SIP tool'],
          ['Price you pay', 'End-of-day exact NAV', 'Live fluctuating market price (watch bid-ask spread!)'],
          ['Expense Ratio', 'Very low (~0.15% – 0.30%)', 'Ultra low (~0.04% – 0.20%)'],
        ],
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'Tracking Error (how closely a fund hugs the index)',
        body: '**Tracking error** measures tiny gaps between an index fund’s returns and the real index (caused by fees, small cash buffers, or rebalancing timing). Lower tracking error means a cleaner, tighter mirror!',
      },
      { type: 'heading', level: 2, text: 'So… are active funds useless?' },
      {
        type: 'list',
        items: [
          'In **Large-Cap India**: Over long 5–10 year windows, many active large-cap funds struggle to consistently beat the Nifty 50 after fees — making **low-cost Nifty 50 Index funds** a beloved core!',
          'In **Mid-Cap & Small-Cap India**: Skilled active managers sometimes uncover lesser-known gems and avoid weak balance sheets, so combining a **passive Nifty 50 core + a thoughtful active Flexi-cap/Mid-cap fund** is a super popular balanced approach.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Friendly shortcut for calm beginners',
        body: 'If you just want a stress-free monthly SIP without checking live bid-ask spreads, an **Index Mutual Fund (Direct · Growth)** is even simpler to automate than an ETF — and costs only tiny paisa per Rs. 100!',
      },
    ],
    keyTakeaways: [
      'Active funds charge higher fees trying to beat the benchmark; passive index funds simply mirror the benchmark cheaply.',
      'Small annual fee gaps compound heavily — a 1.6% fee drag on Rs. 10,000/month over 20 years can exceed Rs. 18 lakh.',
      'Index Mutual Funds are easiest for automated SIPs; ETFs trade live on NSE/BSE and need a Demat account.',
      'Lower tracking error indicates a cleaner, more faithful index fund.',
      'Blending a low-cost Nifty 50 core with selective active funds gives simplicity and flexibility.',
    ],
  },
  {
    id: 'm2-ch-07',
    slug: 'm2-07-sip-vs-lump-sum',
    moduleId: 'module-2',
    number: 7,
    title: 'SIP vs Lump Sum & Rupee Cost Averaging',
    summary:
      'Should you invest Rs. 1 lakh all at once, or Rs. 10,000 every month calmly? See why SIPs turn scary market dips into quiet discounts automatically.',
    readingTime: '9 min read',
    quizSlug: 'm2-07-sip-vs-lump-sum',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Most salaried Indians receive income once a month — not as one giant bag of cash in January! A **Systematic Investment Plan (SIP)** simply automates investing a fixed amount (say Rs. 5,000 or Rs. 10,000) on the same date every month, turning wealth building into an effortless background habit just like paying your mobile bill.',
      },
      {
        type: 'illustration',
        key: 'm2-7',
        caption: 'Consistent monthly SIPs quietly remove timing stress — and Step-Up SIPs accelerate compounding as your salary grows.',
      },
      { type: 'heading', level: 2, text: 'The magic of Rupee Cost Averaging (worked example!)' },
      {
        type: 'table',
        caption: 'Investing Rs. 10,000/month across a bumpy 5-month market',
        headers: ['Month', 'Monthly SIP', 'NAV That Month', 'Units Bought'],
        rows: [
          ['Month 1', 'Rs. 10,000', 'Rs. 100', '100.0 units'],
          ['Month 2 (dip!)', 'Rs. 10,000', 'Rs. 80', '125.0 units (more!)'],
          ['Month 3 (low)', 'Rs. 10,000', 'Rs. 75', '133.3 units (even more!)'],
          ['Month 4 (rebound)', 'Rs. 10,000', 'Rs. 90', '111.1 units'],
          ['Month 5 (back!)', 'Rs. 10,000', 'Rs. 100', '100.0 units'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Look what just happened!',
        body: 'You invested **Rs. 50,000** total. The market started at Rs. 100, dipped painfully to Rs. 75, and simply returned to Rs. 100. Yet you now hold **569.4 units** worth **Rs. 56,940** — a clean **+Rs. 6,940 gain (+13.9%)** even though the index finished flat! Why? Because your fixed Rs. 10,000 automatically bought **more units when prices were on sale**!',
      },
      { type: 'heading', level: 2, text: 'SIP vs Lump Sum vs Step-Up SIP' },
      {
        type: 'table',
        caption: 'Which style fits different cash situations?',
        headers: ['Approach', 'Best When…', 'Key Advantage'],
        rows: [
          ['Regular SIP', 'You earn a steady monthly salary', 'Zero timing stress + automatic dip buying'],
          ['Step-Up SIP', 'Your salary rises ~8%–10% yearly', 'Boosts Rs. 10k/mo @ 12% (20 yrs) from ~Rs. 1 Cr to ~Rs. 1.8 Cr!'],
          ['Lump Sum', 'You receive a bonus/inheritance & hold 7–10+ yrs', 'More time invested (often staggered via STP if nervous)'],
        ],
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'STP & SWP (handy companion siblings)',
        body: '**STP (Systematic Transfer Plan)** parks a big Rs. 5 lakh bonus inside a safe Liquid Fund and automatically moves Rs. 50,000/month into an Equity Fund over 10 months. **SWP (Systematic Withdrawal Plan)** works in reverse later in life — withdrawing calm monthly cash from your corpus for retirement expenses!',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Will my bank penalize me if I pause my SIP during an emergency?" — You can calmly pause or cancel mutual fund SIPs anytime without AMC penalty (just pause a few days before debit date so your bank doesn’t bounce an auto-pay).',
          '"Is there a magical best date of the month for SIP?" — Over 10–20 years, picking the 1st, 5th, or 15th barely changes outcomes! Simply pick a day 2–3 days after your salary arrives.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Secret superpower: never stop a SIP during a market dip',
        body: 'That scary red month when everyone stops investing is the *exact* month your SIP quietly collects the cheapest units of the year!',
      },
    ],
    keyTakeaways: [
      'A SIP automates fixed monthly investing, removing the stress of trying to predict market highs or lows.',
      'Rupee cost averaging buys more units when NAVs dip and fewer when high — turning volatility into an ally.',
      'A 10% yearly Step-Up SIP can dramatically boost long-term wealth compared to a flat monthly SIP.',
      'Use an STP to stagger large lump sums (like bonuses) calmly from Debt into Equity.',
      'Pause SIPs before debit dates if needed, and stay steady during normal market dips.',
    ],
  },
  {
    id: 'm2-ch-08',
    slug: 'm2-08-mutual-funds-vs-gold-typical-returns',
    moduleId: 'module-2',
    number: 8,
    title: 'Mutual Funds vs Gold vs Fixed Deposits: Typical Returns',
    summary:
      'Gold feels deeply comforting in every Indian home — while equity mutual funds aim to build wealth faster. Compare realistic historical return ranges, volatility, and 20-year rupee math.',
    readingTime: '11 min read',
    quizSlug: 'm2-08-mutual-funds-vs-gold-typical-returns',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Ask any Indian family dinner table *"What’s the best investment?"* and you will hear three passionate answers within ten seconds: **"Put it in an FD — it’s safe!"**, **"Buy Gold — it never lets you down!"**, and **"Start an Equity Mutual Fund SIP!"** The calm truth? **All three are genuinely useful — they just run at completely different speeds and handle bumps differently.**',
      },
      {
        type: 'illustration',
        key: 'm2-8',
        caption: 'Illustrative long-term Indian CAGR ranges: FDs bring predictability (~6–7%), Gold hedges uncertainty (~8–10%), Equity MFs drive growth (~11–13%).',
      },
      { type: 'heading', level: 2, text: 'Typical long-term return ranges in India (honest view!)' },
      {
        type: 'table',
        caption: 'Illustrative historical long-term Indian asset behaviour (pre-tax, not guaranteed)',
        headers: ['Asset', 'Typical Long-Term CAGR', 'Beating 6% Inflation?', 'Biggest Bad-Year Drop'],
        rows: [
          ['Savings Account', '~3.0% – 3.5%', 'No (loses ~2.5% real/yr)', '0% (steady)'],
          ['Bank FD / Debt Funds', '~6.0% – 7.5%', 'Barely (near 0%–1% after tax)', 'Very tiny'],
          ['Gold (ETF / SGB / Physical)', '~8.0% – 10.0%', 'Modest (+2%–4% real)', '~15%–25% (can stay flat for years)'],
          ['Large-Cap Equity MF / Nifty 50', '~11.0% – 13.0%', 'Strong (+5%–7% real)', '~25%–50% in major crashes'],
          ['Mid / Small-Cap Equity MF', '~13.0% – 16.0%', 'Very strong (with patience)', '~40%–65% in sharp crashes'],
        ],
      },
      { type: 'heading', level: 2, text: '20-Year Rupee Comparison: Rs. 10,000/month side by side!' },
      {
        type: 'table',
        caption: 'Investing Rs. 10,000 every month (Rs. 24 lakh put in over 20 yrs — illustrative pre-tax)',
        headers: ['Asset & Assumed Return', '10 Years', '15 Years', '20 Years'],
        rows: [
          ['Fixed Deposit (~6.5%)', 'Rs. 16.9 lakh', 'Rs. 30.6 lakh', 'Rs. 49.0 lakh'],
          ['Gold (~9.0%)', 'Rs. 19.5 lakh', 'Rs. 38.2 lakh', 'Rs. 67.3 lakh'],
          ['Equity Mutual Fund (~12.0%)', 'Rs. 23.2 lakh', 'Rs. 50.5 lakh', 'Rs. 99.9 lakh'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Wait — why does Gold STILL shine even though Equity grows faster?',
        body: 'Notice a fascinating pattern in Indian history! During scary global crises, wars, or falling rupee years — when equity mutual funds temporarily dip 20% — **Gold often rises sharply in the opposite direction!** Gold does NOT invent new products or pay dividends like a business, yet holding **10%–15% Gold** acts like a trusty shock absorber smoothing out your whole portfolio’s ride.',
      },
      { type: 'heading', level: 2, text: 'Jewellery vs Gold ETF vs Sovereign Gold Bond (SGB)' },
      {
        type: 'table',
        caption: 'Smart ways to hold Gold as an investment (vs wedding jewellery)',
        headers: ['Gold Form', 'Making Charges / Purity', 'Ease of Selling'],
        rows: [
          ['Jewellery', '10%–25% making charges lost on resale!', 'Lower resale value'],
          ['Gold ETF / Mutual Fund', '0% making charge, 99.5%+ pure, tiny expense fee', 'Instant liquidity on NSE/BSE'],
          ['Digital / Bars / Coins', '3% GST + small making/dealer spread', 'Moderate (store safely)'],
        ],
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Can gold stay flat for 5–7 years?" — Yes! Between 2012 and 2018, Indian gold prices barely moved while equities rallied. That is why putting *everything* in gold can disappoint just as much as ignoring it completely.',
          '"Are 12% equity MF returns guaranteed every year?" — Never! One year might deliver +28%, the next −12%, the next +14%. The 11%–13% range is an **average over long 10+ year stretches**.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'The winning mindset: "And", not "Or"',
        body: 'You do not have to declare war between FDs, Gold, and Mutual Funds! Let **FDs/Liquid funds** guard your sleep & emergencies, let **Gold (10%–15%)** guard against surprises & currency weakness, and let **Equity Mutual Funds** power long-term wealth creation!',
      },
    ],
    keyTakeaways: [
      'Over long 10–20 year spans, illustrative pre-tax returns average roughly ~6–7% (FD), ~8–10% (Gold), and ~11–13% (Large-cap Equity MFs) — none guaranteed.',
      'Rs. 10,000/month over 20 yrs grows to roughly Rs. 49L (FD 6.5%), Rs. 67L (Gold 9%), or ~Rs. 1 Cr (Equity MF 12%).',
      'Gold doesn’t earn profits or dividends, yet often rallies when stocks wobble — making 10%–15% a calm shock absorber.',
      'For investing in gold, Gold ETFs/Funds avoid the 10%–25% making charges lost on jewellery.',
      'Combine FDs, Gold, and Equity Mutual Funds together by goal timeline rather than betting everything on one.',
    ],
  },
  {
    id: 'm2-ch-09',
    slug: 'm2-09-taxes-exit-loads-and-costs',
    moduleId: 'module-2',
    number: 9,
    title: 'Taxes, Exit Loads & Hidden Costs',
    summary:
      'What really matters is not what you earn on paper — it is what lands safely in your pocket after fees, exit loads, and capital gains taxes.',
    readingTime: '8 min read',
    quizSlug: 'm2-09-taxes-exit-loads-and-costs',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Ever celebrated a Rs. 20,000 profit only to wonder why a small slice vanished into fees or taxes? Understanding costs does not have to feel like reading a law textbook — knowing just four simple checkpoints keeps more of your compounding rupees right inside your pocket!',
      },
      {
        type: 'illustration',
        key: 'm2-9',
        caption: 'Always peek at three simple items before buying or selling: Holding Period (STCG/LTCG), Expense Ratio, and Exit Load.',
      },
      { type: 'heading', level: 2, text: 'The 4 quiet costs every investor should spot' },
      {
        type: 'table',
        caption: 'Quick map of fees, loads & taxes on stocks and mutual funds',
        headers: ['Cost / Tax', 'When It Applies', 'Calm Tip to Keep Costs Low'],
        rows: [
          ['Expense Ratio', 'Daily sliver deducted from mutual fund NAV', 'Choose Direct Plans & low-cost Index funds'],
          ['Exit Load', 'Often 1% if you redeem equity MF units within 1 year', 'Hold equity funds for 1+ year (ideally 5+ years)'],
          ['Brokerage & STT', 'When buying/selling stocks or ETFs', 'Avoid overtrading; long-term delivery keeps charges tiny'],
          ['Capital Gains Tax', 'ONLY when you actually sell at a profit (realised gain)', 'Longer holding periods generally receive friendlier rules'],
        ],
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'STCG vs LTCG (Short-Term vs Long-Term Capital Gains)',
        body: 'In India, profits earned from selling stocks or equity mutual funds held **under 12 months** are **STCG (Short-Term)**; held **over 12 months** are **LTCG (Long-Term)**. Tax rates and yearly LTCG exemption limits are updated periodically in the **Union Budget** — so always verify the current financial year’s exact rates before filing!',
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Example: Holding 13 months vs 10 months + dodging exit load',
        body: 'Suppose Ravi puts **Rs. 1,00,000** into an equity mutual fund with a **1% exit load for 1 year**. Selling at month 10 at **Rs. 1,20,000** triggers an immediate **Rs. 1,200 exit load** *plus* higher short-term tax! Simply waiting past 12 months eliminates the exit load entirely and moves the gain to friendlier long-term treatment.',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Do I pay capital gains tax every year even if I DON’T sell my shares?" — **No!** Paper (unrealised) profits grow completely undisturbed inside your holdings until you actually sell (though cash dividends are taxed in the year received).',
          '"Is Expense Ratio charged on top of my return as a separate invoice?" — No — NAV displayed each evening is already **net** of the daily expense ratio slice.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Always verify current Budget rates',
        body: 'Tax slabs and holding-period rules evolve with Indian Union Budgets. Your broker’s yearly **Capital Gains Statement** calculates exact numbers cleanly — and checking with a CA helps once your portfolio grows larger!',
      },
    ],
    keyTakeaways: [
      'Your real profit is what stays after Expense Ratio, Exit Load, Brokerage/STT, and Capital Gains Tax.',
      'Direct Plans cut out distributor commissions inside Expense Ratios automatically.',
      'Exit loads (commonly ~1% within 1 year on equity MFs) gently discourage hasty early redemptions.',
      'Capital gains tax applies ONLY when you sell at a profit — unrealised holdings compound undisturbed.',
      'Verify latest STCG/LTCG rates and exemptions in the current Union Budget before selling large gains.',
    ],
  },
  {
    id: 'm2-ch-10',
    slug: 'm2-10-building-your-first-calm-portfolio',
    moduleId: 'module-2',
    number: 10,
    title: 'Building Your First Calm Portfolio',
    summary:
      'Put everything from Modules 1 and 2 together — simple starter allocations, diversification rules, peaceful annual rebalancing, and red flags to ignore forever.',
    readingTime: '10 min read',
    quizSlug: 'm2-10-building-your-first-calm-portfolio',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'You now understand inflation, SEBI, IPOs, P/E & P/B ratios, Book Value, Face Value, YoY growth, mutual fund types, SIPs, fees, and Gold vs Equity returns! Putting it all together does **not** require a complicated 18-fund spreadsheet. In fact, the calmest, most successful beginner portfolios are astonishingly simple.',
      },
      {
        type: 'illustration',
        key: 'm2-10',
        caption: 'A simple diversified mix (Equity MF + Debt/FD + a dash of Gold) lets each asset do its own job calmly.',
      },
      { type: 'heading', level: 2, text: 'Three simple illustrative starter mixes (educational examples)' },
      {
        type: 'table',
        caption: 'Sample educational allocations after your 6-month emergency fund is set',
        headers: ['Profile', 'Equity / Index MFs', 'Debt / FD', 'Gold ETF / Fund'],
        rows: [
          ['Cautious Beginner (3–5 yrs)', '40%', '45%', '15%'],
          ['Balanced Growth (5–10 yrs)', '60%', '25%', '15%'],
          ['Long-Horizon Young Investor (10+ yrs)', '75%', '15%', '10%'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Example: Investing Rs. 20,000/month with the Balanced mix',
        body: 'With **Rs. 20,000/month** (after keeping Rs. 1.5–3 lakh emergency cash aside): **Rs. 12,000 (60%)** goes into 1 Nifty 50 Index Fund + 1 Flexi-cap Fund (Direct · Growth); **Rs. 5,000 (25%)** builds steady Debt/FD goals; **Rs. 3,000 (15%)** buys a clean Gold ETF/Fund. Only 3–4 simple lines to check — zero headaches!',
      },
      { type: 'heading', level: 2, text: 'Rebalancing: the once-a-year tidy-up' },
      {
        type: 'callout',
        variant: 'definition',
        title: 'What rebalancing does',
        body: 'Suppose a great bull year pushes your **60% Equity / 25% Debt / 15% Gold** portfolio to **72% Equity / 18% Debt / 10% Gold**. Once a year, simply direct fresh monthly SIPs (or trim a sliver) back toward **60 / 25 / 15**. You naturally **sell high and buy low** with zero emotional guessing!',
      },
      { type: 'heading', level: 2, text: 'Golden red flags to skip forever' },
      {
        type: 'list',
        items: [
          'Never invest **emergency funds, wedding money, or tuition fees needed within 2–3 years** into equities.',
          'Never borrow money or take personal loans to invest in stocks or chase IPO allotment.',
          'Keep single experimental direct stock bets small (e.g. under 5%–10% each) while you are still learning fundamental analysis!',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'You’ve completed Module 2: Stocks and Mutual Funds!',
        body: 'Well done — passing Chapter 10’s quiz marks all **10 chapters** of Module 2 complete! You now hold a genuine, calm, lifelong toolkit for personal investing in India. Up next on the Investo roadmap: **Technical Analysis** and **Fundamental Analysis**!',
      },
    ],
    keyTakeaways: [
      'A calm, well-diversified portfolio only needs a few clean building blocks: Equity MFs, Debt/FD, and 10%–15% Gold.',
      'Adjust your mix honestly to your goal timeline and sleep comfort — never copy someone else’s risk.',
      'Rebalancing once a year naturally trims soaring winners and tops up calmer assets.',
      'Keep emergency cash and short-term goals strictly out of volatile equities.',
      'Passing all 10 quizzes completes Module 2 — keep learning steadily without rushing.',
    ],
  },
];
