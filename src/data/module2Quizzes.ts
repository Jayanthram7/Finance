import type { OptionKey, QuizQuestionItem } from '../types/cms';

/**
 * 50 tailored MCQs (5 per chapter) for Module 2: Stocks and Mutual Funds.
 */
const M2_TOPICS: Array<{
  slug: string;
  num: number;
  items: Array<[string, string, string, string, string, OptionKey, string]>;
}> = [
  {
    slug: 'm2-01-what-owning-a-stock-really-means',
    num: 1,
    items: [
      ['What does buying one equity share of a company make you?', 'A tiny part-owner of the business', 'A bank lender guaranteed fixed interest', 'An employee receiving monthly salary', 'A government tax officer', 'A', 'Equity shares give genuine partial ownership of a real business.'],
      ['What are the two main ways shareholders earn returns from stocks?', 'Capital appreciation and cash dividends', 'Fixed FD interest and cashback vouchers', 'Guaranteed bonus doubling and lottery payouts', 'Rent and GST refunds', 'A', 'Returns come from rising share value over time and cash dividends when shared.'],
      ['What does "limited liability" protect you from as a shareholder?', 'Losing more than the amount you invested in those shares', 'Any normal stock price decline', 'Paying brokerage fees', 'Reading quarterly results', 'A', 'Your personal assets are protected — worst case loss is capped at what you invested.'],
      ['Unlike a bank FD, returns from owning a stock are:', 'Variable and tied to the business’s future performance', 'Guaranteed every quarter by RBI', 'Locked at exactly 7% per year', 'Paid regardless of profits or losses', 'A', 'Equity carries no fixed promise — rewards rise or dip with business earnings.'],
      ['Which question best reflects a calm business-owner mindset before buying a stock?', 'Would I happily own this business for years?', 'Is everyone shouting about it on social media today?', 'Can it double by Friday afternoon?', 'Is the share price under Rs. 20?', 'A', 'Viewing stocks as real businesses filters out hype and short-term noise.'],
    ],
  },
  {
    slug: 'm2-02-types-of-stocks',
    num: 2,
    items: [
      ['Under SEBI classification, which companies fall under Large-Cap?', 'The Top 100 companies by market capitalisation', 'Only companies priced above Rs. 5,000', 'Ranks 101 to 250', 'Every company younger than 5 years', 'A', 'SEBI defines Top 100 by market cap as Large-cap, 101–250 as Mid-cap, and 251+ as Small-cap.'],
      ['Which market-cap group typically faces the sharpest short-term ups and downs?', 'Small-Cap stocks', 'Large-Cap blue-chips', 'Liquid debt instruments', 'Government treasury bills', 'A', 'Small-caps offer high growth potential alongside sharper downturn swings.'],
      ['What characterizes a "Defensive" sector such as FMCG or Pharma?', 'Steady everyday demand even during slower economic cycles', 'Extreme dependence on booming luxury spending', 'Prices never move on NSE/BSE', 'Only institutions may buy them', 'A', 'People keep buying essentials like toothpaste and medicines even when economies slow.'],
      ['Which stocks are best known for returning steady profits as cash to shareholders?', 'Dividend stocks', 'Early pre-profit startups', 'Penny stocks under Rs. 5', 'Zero-revenue speculative firms', 'A', 'Mature, cash-rich companies often share steady yearly dividends.'],
      ['What does "Value investing" generally look for?', 'Solid businesses temporarily trading below their estimated fair worth', 'The highest-priced hype stock each week', 'Buying only companies with heavy debt', 'Randomly picking tickers starting with A', 'A', 'Value investors aim to buy healthy businesses at sensible discounts.'],
    ],
  },
  {
    slug: 'm2-03-essential-stock-fundamentals',
    num: 3,
    items: [
      ['If a stock trades at Rs. 200 and its EPS is Rs. 10, what is its P/E Ratio?', '20x', '2,000x', '0.05x', '10x', 'A', 'P/E Ratio = Share Price ÷ EPS = 200 ÷ 10 = 20x.'],
      ['A company declares a "100% dividend" on a stock whose Face Value is Rs. 2 and market price is Rs. 1,000. How much cash per share do you get?', 'Rs. 2', 'Rs. 1,000', 'Rs. 500', 'Rs. 100', 'A', 'Dividend percentages are always calculated on Face Value, NOT live market price!'],
      ['What does Book Value per share represent?', 'Net worth (Assets minus Liabilities) divided by total shares', 'The price of the company’s printed annual report', 'The highest price reached last week', 'Yesterday’s intraday volume', 'A', 'Book value captures accounting net worth belonging to each share.'],
      ['Why is YoY (Year-over-Year) growth preferred over comparing adjacent quarters?', 'It removes seasonal distortions like festivals or summers', 'It hides slow quarters automatically', 'It doubles the reported profit', 'Exchanges require it only for banks', 'A', 'Comparing Q1 this year vs Q1 last year ensures a fair apples-to-apples check.'],
      ['Which sectors is the P/B (Price-to-Book) ratio especially popular for?', 'Banks, NBFCs, and asset-heavy businesses', 'Unprofitable idea-stage apps only', 'Mobile ringtone shops', 'Day-trading signals', 'A', 'Banks’ core value sits in balance-sheet loans and cash, making P/B very useful.'],
    ],
  },
  {
    slug: 'm2-04-how-mutual-funds-work',
    num: 4,
    items: [
      ['If Fund A (NAV Rs. 15) and Fund B (NAV Rs. 400) hold the exact same portfolio and rise 10%, which earns more on Rs. 15,000 invested?', 'Both earn the exact same Rs. 1,500', 'Fund A earns 20x more', 'Fund B earns 10x more', 'Neither earns anything', 'A', 'Percentage returns apply identically — a lower NAV is NOT "cheaper"!'],
      ['Why do Direct Plans of a mutual fund generally give higher long-term returns than Regular Plans?', 'No ongoing distributor commission is deducted from the Expense Ratio', 'They invest in completely secret stocks', 'They skip SEBI regulation', 'They guarantee zero market dips', 'A', 'Same exact portfolio and manager, lower annual fee inside Direct Plans.'],
      ['Which plan option keeps gains reinvested inside the fund for maximum compounding?', 'Growth option', 'IDCW (Dividend payout) option', 'Cash-only withdrawal option', 'Short-term lock option', 'A', 'Growth leaves earnings invested continuously to compound smoothly.'],
      ['What is the Expense Ratio of a mutual fund?', 'A small yearly fee deducted to manage and administer the fund', 'A one-time penalty paid to RBI', 'Your income tax slab rate', 'The company’s share face value', 'A', 'The AMC deducts a tiny daily slice of the Expense Ratio reflected in the NAV.'],
      ['Why do beginners appreciate mutual funds even when investing just Rs. 500/month?', 'Instant diversification across dozens of companies managed professionally', 'Guaranteed fixed 15% profit monthly', 'Zero exposure to economic news', 'No KYC required', 'A', 'Pooling lets small monthly amounts access broad, professionally tracked baskets.'],
    ],
  },
  {
    slug: 'm2-05-types-of-mutual-funds',
    num: 5,
    items: [
      ['Which mutual fund type is best suited for an emergency fund needed at short notice?', 'Liquid Fund (debt)', 'Small-Cap Equity Fund', 'Sectoral Defence Fund', 'International Tech Fund', 'A', 'Liquid funds invest in very short-term safe instruments with calm stability.'],
      ['What makes a Flexi-Cap equity fund a popular beginner core holding?', 'It can invest freely across Large, Mid, and Small-cap stocks', 'It guarantees positive returns every Friday', 'It charges 0% taxes forever', 'It holds only cash in a bank locker', 'A', 'Flexi-cap gives managers flexibility to balance opportunity across market sizes.'],
      ['Which equity mutual fund category comes with a mandatory 3-year lock-in period?', 'ELSS (Equity Linked Savings Scheme)', 'Nifty 50 Index Fund', 'Liquid Fund', 'Aggressive Hybrid Fund', 'A', 'ELSS tax-saving equity funds carry a 3-year lock-in per installment.'],
      ['What happens if you buy 10 different overlapping large-cap equity funds?', 'Clutter with repeated stocks instead of meaningful extra safety', 'Guaranteed 10x lower risk', 'Zero expense ratios', 'Automatic tax-free gains', 'A', 'Overlapping funds often own the same top companies repeatedly; 2–3 distinct funds suffice.'],
      ['Which fund family blends both Equity and Debt automatically inside one scheme?', 'Hybrid Funds', 'Liquid Funds', 'Sectoral Funds', 'Pure Small-Cap Funds', 'A', 'Hybrid funds mix growth-oriented equity with stabilizing debt automatically.'],
    ],
  },
  {
    slug: 'm2-06-index-funds-etfs-and-active-funds',
    num: 6,
    items: [
      ['What is the core difference between an active fund and a passive index fund?', 'Active tries to beat the benchmark; passive simply mirrors it cheaply', 'Passive invests only in gold bars', 'Active funds never charge fees', 'There is zero difference', 'A', 'Index funds skip stock-picking fees and replicate the benchmark weights faithfully.'],
      ['What does "Tracking Error" measure in an index fund?', 'How tightly the fund’s returns hug its underlying index', 'How many stocks crashed last week', 'Your personal bank OTP delay', 'The brokerage fee on intraday trades', 'A', 'Lower tracking error means a cleaner, tighter match to the index.'],
      ['Which option generally makes automated monthly SIPs easiest without watching live bid-ask prices?', 'Index Mutual Fund', 'Intraday Equity Future', 'Thinly traded small-cap ETF', 'Single unlisted startup share', 'A', 'Index mutual funds transact at end-of-day NAV and automate SIPs seamlessly.'],
      ['What does an ETF require that a regular mutual fund platform may not?', 'A Demat and trading account on NSE/BSE', 'Rs. 10 lakh minimum deposit', 'A foreign passport', 'A physical safe deposit box', 'A', 'ETFs trade live on stock exchanges like shares, requiring a Demat account.'],
      ['Why does a 1.5% yearly Expense Ratio gap matter so much over 20 years?', 'Compounding applies to the fee drag too, shrinking final corpus significantly', 'It only deducts once in year 20', 'It gets refunded with interest', 'Fees never affect net NAV', 'A', 'Small annual fee savings compound into many lakhs kept in your pocket.'],
    ],
  },
  {
    slug: 'm2-07-sip-vs-lump-sum',
    num: 7,
    items: [
      ['How does Rupee Cost Averaging help during a temporary market dip?', 'Your fixed SIP buys more units when prices are lower', 'It pauses your bank account automatically', 'It guarantees the NAV returns tomorrow', 'It removes inflation forever', 'A', 'Fixed monthly amounts automatically scoop up more units when markets are on sale.'],
      ['What is a "Step-Up SIP"?', 'Automatically increasing your monthly SIP by a fixed % (e.g. 10%) each year', 'Investing only on stock market holidays', 'Switching out of stocks every week', 'Borrowing extra cash for IPO lots', 'A', 'Stepping up SIPs alongside salary hikes powerfully accelerates compounding.'],
      ['Which plan helps you calmly move a large Rs. 5 lakh bonus from a Liquid Fund into Equity over 10 months?', 'STP (Systematic Transfer Plan)', 'SWP (Systematic Withdrawal Plan)', 'MIS (Intraday margin)', 'ASBA (IPO block)', 'A', 'An STP gradually shifts lump-sum funds across market swings automatically.'],
      ['Which plan works well in retirement to draw steady monthly income from a mutual fund corpus?', 'SWP (Systematic Withdrawal Plan)', 'STP (Systematic Transfer Plan)', 'DRHP', 'Upper circuit', 'A', 'SWP systematically redeems small monthly cash amounts while the rest stays invested.'],
      ['If you need to pause your SIP during a surprise personal expense, what is best practice?', 'Pause/modify it a few days before the auto-debit date', 'Ignore it and let the bank bounce the debit', 'Close your Demat account permanently', 'Sell everything at a loss immediately', 'A', 'Pausing cleanly beforehand avoids bank bounce fees without any AMC penalty.'],
    ],
  },
  {
    slug: 'm2-08-mutual-funds-vs-gold-typical-returns',
    num: 8,
    items: [
      ['Across long 10–20 year Indian periods, how do typical pre-tax return ranges usually rank?', 'Equity MFs > Gold > Bank FDs (with higher ups & downs for Equity)', 'Savings Account > Equity MFs > Gold', 'FDs always beat Equity MFs over 20 years', 'All three return identically', 'A', 'Historically, illustrative averages run ~6–7% (FD), ~8–10% (Gold), and ~11–13% (Large-cap Equity).'],
      ['Why do investors still hold 10%–15% Gold even if Equity MFs often grow faster?', 'Gold often cushions portfolios during crises or currency weakness', 'Gold pays large quarterly dividends', 'Gold never drops in price for even a week', 'SEBI forces everyone to own gold', 'A', 'Gold behaves differently from stocks in stressful years, smoothing portfolio rides.'],
      ['Why is a Gold ETF / Fund usually better for *investing* than physical gold jewellery?', 'It avoids 10%–25% making charges lost during resale', 'Jewellery earns double dividends', 'Gold ETFs are guaranteed to double yearly', 'Making charges are refunded by banks', 'A', 'Jewellery carries heavy making fees; ETFs give clean, liquid, near-pure gold exposure.'],
      ['What is a realistic truth about 12% equity mutual fund returns?', 'It is a long-term average — individual years bounce widely up and down', 'You earn exactly +1% every single month', 'It is legally guaranteed by the government', 'Losses never happen in any year', 'A', 'Equity returns are bumpy year-to-year and smooth out over longer horizons.'],
      ['In our Rs. 10,000/month 20-year illustrative example (Rs. 24 lakh invested), roughly what does Gold @ 9% reach?', 'About Rs. 67 lakh', 'Exactly Rs. 24 lakh', 'About Rs. 4 lakh', 'About Rs. 10 crore', 'A', 'At 9% compounded over 20 yrs, Rs. 10,000/month illustrates ~Rs. 67.3 lakh (vs ~Rs. 49L FD @ 6.5% and ~Rs. 1Cr MF @ 12%).'],
    ],
  },
  {
    slug: 'm2-09-taxes-exit-loads-and-costs',
    num: 9,
    items: [
      ['When is capital gains tax actually triggered on stocks or mutual funds?', 'Only when you sell (redeem) units at a profit', 'Every Sunday automatically', 'Whenever a stock hits a 52-week high', 'Before you even invest', 'A', 'Unrealised profits grow undisturbed until realised upon selling.'],
      ['What is an "Exit Load" in a mutual fund?', 'A small fee (commonly ~1%) if you sell units before a set period like 1 year', 'A bonus paid for joining early', 'An electricity charge on exchanges', 'The price of opening a bank account', 'A', 'Exit loads discourage hasty short-term exits from long-term schemes.'],
      ['Which equity holding period typically separates STCG from LTCG in India?', '12 months', '10 days', '10 years', '30 minutes', 'A', 'Equity held up to 12 months is short-term; beyond 12 months is long-term (verify latest Budget rates).'],
      ['How do investors notice a mutual fund’s Expense Ratio?', 'Already deducted quietly from the daily published NAV', 'Mailed as a separate courier cheque', 'Charged only at age 60', 'Never deducted anywhere', 'A', 'Published NAVs are always net of the fund’s daily expense ratio slice.'],
      ['Where should you verify exact current STCG / LTCG tax rates before selling big gains?', 'Latest Union Budget rules & your broker’s Capital Gains Statement', 'Random anonymous social media comments', 'Old 1995 newspaper clippings', 'Never check — just guess', 'A', 'Capital gains tax slabs can change in Union Budgets; always verify current-year rules.'],
    ],
  },
  {
    slug: 'm2-10-building-your-first-calm-portfolio',
    num: 10,
    items: [
      ['What should be in place BEFORE putting core savings into an Equity/Gold portfolio?', 'An emergency fund (6 months of expenses) & high-interest debt cleared', 'Zero bank savings', 'A personal loan to invest bigger', 'Predictions for next week’s Nifty level', 'A', 'A steady emergency floor ensures you never sell long-term investments during surprises.'],
      ['What does annual "rebalancing" calmly achieve?', 'It trims overgrown assets back to target weights — naturally selling high and buying low', 'It sells everything into cash every Diwali', 'It doubles your expense ratio', 'It guarantees zero negative months', 'A', 'Periodic rebalancing restores your chosen risk balance without emotional guessing.'],
      ['For a money goal needed strictly in 18 months (like a wedding deposit), where does it belong?', 'Safe FD / Liquid or Short-Duration Debt', '100% Small-Cap Equity Fund', 'Unlisted startup bets', 'Intraday MIS trades', 'A', 'Short-term goals must stay protected from sudden equity market drops.'],
      ['Why is a 3–4 fund diversified mix often stronger than holding 20 random funds?', 'Simpler to track, lower overlap, and easier to rebalance consistently', '20 funds are illegal in India', '3 funds skip all market risk', 'Fewer funds pay double dividends', 'A', 'Clarity and consistency beat noisy, overlapping portfolios every time.'],
      ['Which habit protects beginners best against hype and panic?', 'Sticking to a written goal-based allocation rather than borrowing or chasing tips', 'Checking NAV every 10 minutes', 'Taking personal loans for IPO lots', 'Switching funds every single month', 'A', 'Calm written plans beat emotional chasing over every long investing journey.'],
    ],
  },
];

export const MODULE_2_QUIZZES: QuizQuestionItem[] = [];

for (const topic of M2_TOPICS) {
  topic.items.forEach(([q, a, b, c, d, correct, exp], idx) => {
    MODULE_2_QUIZZES.push({
      id: `m2-q${topic.num}-${idx + 1}`,
      chapterSlug: topic.slug,
      chapterNumber: topic.num,
      question: q,
      optionA: a,
      optionB: b,
      optionC: c,
      optionD: d,
      correctOption: correct,
      explanation: exp,
    });
  });
}
