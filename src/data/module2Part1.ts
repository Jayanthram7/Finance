import type { ChapterItem } from '../types/cms';

/**
 * Module 2: Stocks and Mutual Funds — Chapters 1–5.
 * Rich, warm, beginner-first lessons matching Module 1 Chapter 1's teaching flow.
 */
export const MODULE_2_PART_1: ChapterItem[] = [
  {
    id: 'm2-ch-01',
    slug: 'm2-01-what-owning-a-stock-really-means',
    moduleId: 'module-2',
    number: 1,
    title: 'What Owning a Stock Really Means',
    summary:
      'Forget flickering tickers for a moment. Buying a stock simply means becoming a tiny part-owner of a real Indian business selling products you probably already use.',
    readingTime: '9 min read',
    quizSlug: 'm2-01-what-owning-a-stock-really-means',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Picture this: you wake up, brush your teeth, brew tea, ride a scooter or take a metro to work, pay a bill on UPI, and order dinner on an app. Almost every rupee you spend travels to a real company employing thousands of people across India. Buying a **stock** (also called an **equity share**) lets you switch sides — instead of only being a customer, you become a **quiet co-owner** of those businesses!',
      },
      {
        type: 'paragraph',
        text: 'Many newcomers treat stocks like cricket scores blinking red and green on a screen. Yet once you pause and remember *"Every share represents a real slice of a business"*, investing suddenly feels far calmer, clearer, and more logical.',
      },
      {
        type: 'illustration',
        key: 'm2-1',
        caption: 'One share gives you a tiny ownership slice — earning through long-term business growth and occasional cash dividends.',
      },
      { type: 'heading', level: 2, text: 'How do you actually earn money from owning a stock?' },
      {
        type: 'paragraph',
        text: 'Shareholders earn in just **two straightforward ways** — no hidden magic at all:',
      },
      {
        type: 'table',
        caption: 'The two ways equity shares reward long-term owners',
        headers: ['Source of Return', 'Plain-English Idea', 'Friendly Rupee Example'],
        rows: [
          ['Capital Appreciation', 'The share price rises as profits grow', 'Buy 10 shares @ Rs. 1,000 (Rs. 10,000) → sell @ Rs. 1,800 (Rs. 18,000)'],
          ['Cash Dividends', 'Company shares part of yearly profit', '10 shares × Rs. 25 dividend = Rs. 250 sent to your bank'],
        ],
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'Common (Equity) Shareholder rights',
        body: 'As an equity shareholder, you own a slice of the company’s profits, receive dividends whenever declared, and can even vote on major board decisions (proportionate to the shares you hold). You also have **limited liability** — meaning even if a company shuts down, the most you can ever lose is the money you invested.',
      },
      { type: 'heading', level: 2, text: 'A quick tea-shop story: owning 10% of "Corner Chai"' },
      {
        type: 'callout',
        variant: 'example',
        title: 'Watching business growth turn into share value',
        body: 'Suppose your friend starts a thriving café valued at **Rs. 50 lakh**, and you buy **10%** (worth **Rs. 5 lakh**). Five years later, the café opens 4 more branches and earns steady profits, pushing its value to **Rs. 2 crore**! Your 10% slice is now worth **Rs. 20 lakh** — plus any yearly profit share paid out. The stock market works the exact same way, just scaled across thousands of crores!',
      },
      { type: 'heading', level: 2, text: 'Stocks vs lending money (bonds / FDs)' },
      {
        type: 'table',
        caption: 'Being an owner (equity) vs being a lender (FD / bond)',
        headers: ['Question', 'FD / Bond (Lender)', 'Stock (Part-Owner)'],
        rows: [
          ['Are returns promised?', 'Yes — fixed interest rate', 'No — tied to business success'],
          ['What if profits jump 5x?', 'Still earn only your fixed 7%', 'Your share value can grow significantly'],
          ['Short-term bumpy ride?', 'Very calm & predictable', 'Can dip 10%–30% in bad years'],
          ['Best suited for', 'Safety & near-term needs', 'Long-term wealth building (5+ years)'],
        ],
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Will owning 1 share make me attend board meetings?" — You can join online AGMs if you like, though most everyday investors simply stay informed through annual summaries and quarterly results.',
          '"Can a company force me to pay extra money if it has losses?" — Never! Because of limited liability, your personal savings and home stay completely protected.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Remember this lens for the rest of Module 2',
        body: 'Whenever you feel tempted to buy a stock because someone shouted its name online, pause and ask: *"Would I gladly own this whole business with my own family savings?"* That one calm question filters out most hype instantly.',
      },
    ],
    keyTakeaways: [
      'Buying a stock makes you a genuine part-owner of a real business with limited liability.',
      'Shareholders earn in two ways: capital appreciation (rising share price) and cash dividends.',
      'Unlike FDs or bonds (fixed lending interest), equity rewards scale alongside long-term business profits.',
      'Short-term share prices bounce on mood, while long-term prices tend to track growing earnings.',
      'Always evaluate a stock as a real business you would be proud to hold for years.',
    ],
  },
  {
    id: 'm2-ch-02',
    slug: 'm2-02-types-of-stocks',
    moduleId: 'module-2',
    number: 2,
    title: 'Types of Stocks: Size, Style & Sector',
    summary:
      'Just like vehicles range from sturdy family sedans to agile scooters, Indian stocks come in distinct sizes and styles — Large-cap, Mid-cap, Small-cap, Growth, Value, and Dividend.',
    readingTime: '9 min read',
    quizSlug: 'm2-02-types-of-stocks',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'If someone asks *"Do you like stocks?"*, that is a bit like asking *"Do you like movies?"* — a calm historical drama feels totally different from a wild action thriller! Stocks are the exact same: a giant established bank behaves very differently from a young Rs. 1,200 crore specialty manufacturer.',
      },
      {
        type: 'illustration',
        key: 'm2-2',
        caption: 'SEBI groups Indian listed companies neatly by market-cap rank: Top 100 (Large-cap), 101–250 (Mid-cap), and 251+ (Small-cap).',
      },
      { type: 'heading', level: 2, text: '1. Grouping stocks by company size (Market Cap)' },
      {
        type: 'table',
        caption: 'SEBI’s official market-cap categories for Indian equities',
        headers: ['Category', 'Market-Cap Rank', 'Typical Personality', 'Short-Term Swings'],
        rows: [
          ['Large-Cap', 'Top 100 companies', 'Household giants, strong cash reserves & long history', 'Relatively calmer'],
          ['Mid-Cap', 'Ranks 101 to 250', 'Growing challengers with solid business models', 'Moderate to high'],
          ['Small-Cap', 'Rank 251 onwards', 'Younger, faster-changing niche companies', 'High (sharp highs & deep dips!)'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Analogy: The cricket squad of your portfolio',
        body: 'Think of **Large-caps** as experienced test captains who anchor the innings calmly. **Mid-caps** are energetic all-rounders hitting steady boundaries. **Small-caps** are fearless young finishers — thrilling when they click, yet they can also get bowled out fast during tough conditions!',
      },
      { type: 'heading', level: 2, text: '2. Grouping stocks by investing style' },
      {
        type: 'table',
        caption: 'Growth vs Value vs Dividend vs Blue-Chip stocks',
        headers: ['Style', 'What Makes It Special', 'Who Usually Likes It'],
        rows: [
          ['Growth Stocks', 'Sales & profits expanding fast (e.g. 20%+ yearly); reinvests cash', 'Patient long-term wealth builders'],
          ['Value Stocks', 'Solid business temporarily trading below fair estimated worth', 'Bargain hunters who read financials carefully'],
          ['Dividend Stocks', 'Mature, cash-rich firms paying regular yearly cash dividends', 'Investors liking steady passive payouts'],
          ['Blue-Chip Stocks', 'Trusted, decades-old market leaders with clean balance sheets', 'Beginners seeking calmer core holdings'],
        ],
      },
      { type: 'heading', level: 2, text: '3. Defensive vs Cyclical sectors' },
      {
        type: 'callout',
        variant: 'definition',
        title: 'Defensive vs Cyclical — easy everyday test',
        body: '**Defensive** sectors sell things people buy even in slow economies — toothpaste, medicines, electricity (FMCG, Pharma, Utilities). **Cyclical** sectors boom when the economy flies and slow down during recessions — cars, steel, cement, real estate, and luxury travel.',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Should I buy ONLY small-caps because they can double faster?" — Careful! In tough downturns, small-caps can also drop 40%–60% much faster than large-caps. Beginners almost always sleep better starting with mostly large-cap / Nifty 50 exposure.',
          '"Does a high market cap mean the share price is high?" — Not at all! Market cap = Share price × total number of shares.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Healthy mix mindset',
        body: 'You never need to pick just one label! Many calm Indian investors anchor their core with steady **large-caps & index funds**, add a thoughtful sprinkle of **mid-caps**, and keep **small-caps** small until they build experience.',
      },
    ],
    keyTakeaways: [
      'SEBI classifies Indian stocks by market-cap rank: Top 100 = Large-cap, 101–250 = Mid-cap, 251+ = Small-cap.',
      'Large-caps are generally steadier; mid- and small-caps offer higher growth potential alongside sharper drops.',
      'Growth stocks reinvest profits for expansion; Value stocks trade at relative discounts; Dividend stocks pay regular cash.',
      'Defensive sectors (FMCG, Pharma) stay steadier in slowdowns; Cyclicals (Auto, Metals, Real Estate) swing with the economy.',
      'Never chase small-caps blindly — match stock categories calmly to your own risk comfort.',
    ],
  },
  {
    id: 'm2-ch-03',
    slug: 'm2-03-essential-stock-fundamentals',
    moduleId: 'module-2',
    number: 3,
    title: 'Essential Fundamentals: P/E, P/B, Book Value, Face Value & YoY Growth',
    summary:
      'Think of fundamental ratios like checking the mileage, age, and service history before buying a car — here is every key metric in warm, crystal-clear rupee math.',
    readingTime: '12 min read',
    quizSlug: 'm2-03-essential-stock-fundamentals',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'You would never pay Rs. 15 lakh for a used car just because the seller said *"Bro, trust me, it’s red and fast!"* You would check its engine condition, kilometres driven, service history, and fair price. Evaluating a stock works the exact same way — **fundamental ratios** are simply quick health-check gauges that help you tell a fairly priced gem apart from an overpriced hype train.',
      },
      {
        type: 'illustration',
        key: 'm2-3',
        caption: 'Five foundational numbers decode almost any stock page: Face Value, Book Value, P/E Ratio, P/B Ratio, and YoY Growth.',
      },
      { type: 'heading', level: 2, text: 'Part 1: Face Value vs Book Value vs Market Price' },
      {
        type: 'table',
        caption: 'Three very different rupee numbers people mix up all the time',
        headers: ['Metric', 'Plain-English Meaning', 'Simple Rupee Example'],
        rows: [
          ['Face Value (Par)', 'Original "label value" printed when the company began (used for splits & dividend %)', 'Usually Rs. 10, Rs. 5, Rs. 2, or Rs. 1'],
          ['Book Value (per share)', 'Company’s net worth (Assets − Liabilities) divided by total shares', 'Rs. 1,000 crore net worth ÷ 10 crore shares = Rs. 100'],
          ['Market Price', 'Live price buyers & sellers agree on right now on NSE/BSE', 'Say Rs. 350 per share today'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Watch out for "100% Dividend" headlines!',
        body: 'When a company announces a **"100% dividend"**, beginners often cheer thinking they get 100% of the Rs. 1,000 share price back! Wait — dividend % is calculated on **Face Value**, NOT market price! If Face Value is **Rs. 2**, a 100% dividend is simply **Rs. 2 per share** — not Rs. 1,000!',
      },
      { type: 'heading', level: 2, text: 'Part 2: Earnings Per Share (EPS) & P/E Ratio' },
      {
        type: 'callout',
        variant: 'definition',
        title: 'EPS (Earnings Per Share) & P/E (Price-to-Earnings Ratio)',
        body: '**EPS** = Total annual net profit ÷ Total number of shares (how many rupees of profit each single share earned!). **P/E Ratio** = Share Price ÷ EPS — telling you **how many rupees investors are willing to pay for every Rs. 1 of annual profit**.',
      },
      {
        type: 'paragraph',
        text: 'Let us make that super tangible! Imagine **Chai House Ltd** trades at **Rs. 200** per share and earns **Rs. 10** of profit per share each year (EPS = Rs. 10). Its **P/E Ratio** is Rs. 200 ÷ Rs. 10 = **20x**. That means you are paying Rs. 20 for every Rs. 1 of yearly earnings — roughly like buying a thriving little shop priced at 20 years of its current profit (if profit never grew).',
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'High P/E doesn’t always mean "bad" (and low P/E isn’t always "cheap"!)',
        body: 'Investors happily pay a higher P/E (say 35x–50x) for fast-growing, clean consumer or tech brands whose profits may double in 3–4 years. Meanwhile, a struggling company with shrinking sales might look "cheap" at P/E 6x — sometimes called a **value trap**! Always compare a stock’s P/E against **its own industry peers** and **its own 5-year history**.',
      },
      { type: 'heading', level: 2, text: 'Part 3: P/B Ratio (Price-to-Book Ratio)' },
      {
        type: 'callout',
        variant: 'definition',
        title: 'P/B Ratio = Share Price ÷ Book Value per Share',
        body: 'If a company has a **Book Value of Rs. 100** per share and trades at **Rs. 250**, its **P/B ratio is 2.5x**. P/B is especially loved for **banks, NBFCs, insurance firms, and asset-heavy businesses** (like steel or power plants) whose main value sits inside real loans, cash, or factories on the balance sheet.',
      },
      { type: 'heading', level: 2, text: 'Part 4: YoY Growth & three bonus health checks' },
      {
        type: 'table',
        caption: 'Everyday growth & quality checks on any stock screener',
        headers: ['Metric', 'How to Read It Simply', 'Healthy Rule of Thumb'],
        rows: [
          ['YoY Growth', 'Year-over-Year change vs the SAME quarter last year (removes seasonal quirks!)', 'Steady positive sales & profit growth (e.g. 10%–20%+)'],
          ['ROE (Return on Equity)', 'Net Profit ÷ Shareholders’ Equity — how smartly owners’ money works', 'Often 15%+ consistently is strong for non-banks'],
          ['Debt-to-Equity (D/E)', 'Total Borrowings ÷ Equity — how heavy the loan burden is', 'Under 1.0 is generally calmer (banks differ naturally)'],
          ['Dividend Yield', '(Annual Dividend per Share ÷ Market Price) × 100', 'Bonus cash check (e.g. 2%–4% on mature dividend payers)'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Putting it all together: comparing two fictional biscuit companies',
        body: '**CrispBite:** Price Rs. 400, EPS Rs. 20 (**P/E 20x**), Book Value Rs. 100 (**P/B 4x**), **YoY Profit Growth +18%**, ROE **22%**, D/E **0.1** (almost debt-free!). **OldCrumb:** Price Rs. 120, EPS Rs. 15 (**P/E 8x**), Book Value Rs. 150 (**P/B 0.8x**), **YoY Profit Growth −8%** (shrinking!), ROE **7%**, D/E **2.4** (heavy loans!). Even though OldCrumb looks "cheaper" on P/E and P/B, CrispBite is growing fast with tiny debt — ratios tell a *story*, never just one isolated number!',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Why use YoY instead of comparing this quarter to last quarter?" — Seasons matter! An ice-cream brand always sells way more in April–June than January–March. Comparing Q1 this year vs Q1 last year (**YoY**) keeps the comparison fair!',
          '"Can a loss-making company have a P/E ratio?" — Usually shown as N/A or negative because EPS is below zero — you have to check revenue growth, cash runway, and path to profitability instead.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Don’t memorize — just keep this checklist handy',
        body: 'No single ratio wins on its own! Look for a **harmonious trio**: steady positive **YoY sales & profit growth**, manageable **debt (D/E)**, and a **reasonable P/E or P/B** compared to similar businesses.',
      },
    ],
    keyTakeaways: [
      'Face Value is the nominal par value (used for splits & dividend %); Book Value is net worth per share; Market Price is the live exchange price.',
      'P/E Ratio (Price ÷ EPS) shows how many rupees you pay per Rs. 1 of annual profit — always compare within the same sector.',
      'P/B Ratio (Price ÷ Book Value) measures price against balance-sheet net worth — especially useful for banks and asset-heavy firms.',
      'YoY (Year-over-Year) growth compares performance against the same period last year to avoid misleading seasonal swings.',
      'Combine ratios together (YoY growth + ROE + low Debt-to-Equity + fair P/E & P/B) rather than chasing one lonely number.',
    ],
  },
  {
    id: 'm2-ch-04',
    slug: 'm2-04-how-mutual-funds-work',
    moduleId: 'module-2',
    number: 4,
    title: 'How Mutual Funds Work',
    summary:
      'Don’t have time to track 50 company balance sheets every weekend? See how mutual funds let thousands of everyday Indians pool money together inside one clean, SEBI-regulated basket.',
    readingTime: '9 min read',
    quizSlug: 'm2-04-how-mutual-funds-work',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Suppose you and 99 friends love biryani, yet nobody wants to buy huge bags of basmati, saffron, spices, and hire a chef for one single meal. What if everyone chips in Rs. 200 into one shared pot, hires a skilled chef, and enjoys a feast together? **A mutual fund works the exact same way — just with stocks, bonds, or gold instead of biryani!**',
      },
      {
        type: 'illustration',
        key: 'm2-4',
        caption: 'Investors pool small amounts into a SEBI-regulated fund managed by professionals who spread the money across dozens of companies.',
      },
      { type: 'heading', level: 2, text: 'The four key words inside every mutual fund' },
      {
        type: 'table',
        caption: 'Decoding mutual fund basics in plain English',
        headers: ['Term', 'What It Means', 'Friendly Example'],
        rows: [
          ['AMC (Fund House)', 'SEBI-registered company running the schemes', 'Manages the fund, research & compliance'],
          ['Fund Manager', 'Experienced professional picking & balancing holdings', 'Decides what % sits in banks, IT, pharma, etc.'],
          ['NAV (Net Asset Value)', 'Per-unit price of the mutual fund basket', 'Total fund value ÷ total units issued'],
          ['Expense Ratio', 'Small yearly fee deducted quietly to run the fund', 'e.g. 0.2% (Direct Index) vs 1.8% (Regular Active)'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Biggest mutual fund myth: "Is Rs. 15 NAV cheaper than Rs. 400 NAV?"',
        body: '**NO — they behave identically if holdings match!** Suppose both **Fund A (NAV Rs. 15)** and **Fund B (NAV Rs. 400)** buy the exact same Nifty 50 basket and rise **10%** in a year. Put **Rs. 15,000** into each: Fund A gives you 1,000 units moving to Rs. 16.50 = **Rs. 16,500**. Fund B gives you 37.5 units moving to Rs. 440 = **Rs. 16,500**! Exact same rupees earned — NAV alone NEVER tells you if a fund is cheap or expensive.',
      },
      { type: 'heading', level: 2, text: 'Direct vs Regular plans (save lakhs over time!)' },
      {
        type: 'table',
        caption: 'Direct vs Regular — same fund, same manager, different fee!',
        headers: ['Feature', 'Direct Plan', 'Regular Plan'],
        rows: [
          ['Who sells it?', 'Directly from AMC / no-commission platforms', 'Via distributors/agents earning ongoing commission'],
          ['Expense Ratio', 'Noticeably lower (keeps more return for YOU)', 'Higher (commission paid out of your returns yearly!)'],
          ['Portfolio & Fund Manager', '100% identical', '100% identical'],
        ],
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'Growth vs IDCW (formerly Dividend) option',
        body: 'In the **Growth** option, profits stay quietly invested inside the fund so **compounding works at full power** (best for most long-term wealth builders!). In **IDCW** (Income Distribution cum Capital Withdrawal), the fund periodically pays cash out of your own fund value — interrupting compounding and often triggering extra taxes.',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Do I need Rs. 50,000 to start a mutual fund?" — Nope! Many Indian funds let you start SIPs with as little as **Rs. 100 or Rs. 500 per month**.',
          '"Is a mutual fund guaranteed safe from losses?" — Equity mutual funds still move with the stock market! Diversification protects you from *one single company* failing, though broad market dips remain normal.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Smart default choice for most beginners',
        body: 'Whenever buying a mutual fund yourself, look for **Direct Plan · Growth Option**. Same exact portfolio, lower yearly fee, uninterrupted compounding!',
      },
    ],
    keyTakeaways: [
      'A mutual fund pools money from many investors to buy a diversified basket managed by professionals under SEBI rules.',
      'NAV is just the per-unit price — a lower NAV is NOT cheaper than a higher NAV when portfolios match.',
      'Direct Plans carry lower expense ratios than Regular Plans because no distributor commission is deducted annually.',
      'Growth option reinvests gains automatically for compounding; IDCW pays cash out from fund value.',
      'Mutual funds lower single-company risk through instant diversification, even with Rs. 500/month.',
    ],
  },
  {
    id: 'm2-ch-05',
    slug: 'm2-05-types-of-mutual-funds',
    moduleId: 'module-2',
    number: 5,
    title: 'Types of Mutual Funds in India',
    summary:
      'Equity, Debt, Hybrid, ELSS, Flexi-cap, Liquid, Gilt — untangle India’s mutual fund menu quickly so you pick the exact basket that matches your timeline and sleep comfort.',
    readingTime: '10 min read',
    quizSlug: 'm2-05-types-of-mutual-funds',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Walking into a mutual fund menu with 1,500+ schemes feels like opening a restaurant menu with 40 pages! Fortunately, SEBI cleanly sorted every single scheme into simple logical families based on **what sits inside the basket**: stocks (**Equity**), safe loans/bonds (**Debt**), or a blend of both (**Hybrid**).',
      },
      {
        type: 'illustration',
        key: 'm2-5',
        caption: 'Every mutual fund belongs to one of three core families: Equity (long-term growth), Debt (short-term stability), or Hybrid (a mix of both).',
      },
      { type: 'heading', level: 2, text: '1. Equity mutual funds (long-term goals: 5–10+ years)' },
      {
        type: 'table',
        caption: 'Major SEBI equity mutual fund categories',
        headers: ['Sub-Category', 'Where It Invests', 'Risk & Ideal Horizon'],
        rows: [
          ['Large-Cap Fund', 'At least 80% in India’s Top 100 companies', 'High (calmer of equities) · 5+ years'],
          ['Mid-Cap Fund', 'At least 65% in companies ranked 101–250', 'Very High · 7+ years'],
          ['Small-Cap Fund', 'At least 65% in companies ranked 251+', 'Highest swings · 7–10+ years'],
          ['Flexi-Cap Fund', 'Freedom to invest across Large, Mid & Small caps', 'High · 5–7+ years (great all-rounder!)'],
          ['ELSS (Tax Saver)', 'Diversified equity with 3-year lock-in (old tax regime)', 'High · 3-year mandatory lock-in'],
          ['Index Fund', 'Simply mirrors Nifty 50 / Sensex at tiny fee', 'High · 5–10+ years (beginner favourite!)'],
        ],
      },
      { type: 'heading', level: 2, text: '2. Debt & Hybrid funds (short & medium goals)' },
      {
        type: 'table',
        caption: 'Debt (calm lending) and Hybrid (blended) fund categories',
        headers: ['Fund Type', 'What’s Inside', 'Ideal Timeline'],
        rows: [
          ['Liquid Fund', 'Very short-term safe treasury/money-market bills (≤91 days)', 'Emergency fund / days to months'],
          ['Short Duration / Corp Bond', 'High-quality corporate & government bonds (1–3 yrs)', 'Goals 1–3 years away'],
          ['Gilt Fund', 'Government securities (zero default risk, rate sensitive)', 'Longer debt horizon (check rate risk)'],
          ['Aggressive Hybrid', '65%–80% Equity + 20%–35% Debt automatically', 'First-time investors · 4–5+ years'],
          ['Balanced Advantage (BAF)', 'Shifts dynamically between equity & debt based on valuations', 'Smoother ride · 3–5+ years'],
          ['Conservative Hybrid', '75%–90% Debt + 10%–25% Equity', 'Cautious goals · 2–4 years'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Matching three real Indian life goals to the right fund family',
        body: 'Suppose Priya has three goals: **(1) Emergency fund of Rs. 2 lakh** needed anytime → **Liquid Fund / Bank FD**. **(2) Bike / Europe trip of Rs. 3 lakh in 2 years** → **Short-duration Debt Fund / FD** (never volatile equities!). **(3) Retirement or home down payment in 12 years** → **Nifty 50 Index / Flexi-cap Equity Fund**!',
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'Open-ended vs Close-ended mutual funds',
        body: 'Almost all popular funds today are **open-ended** — meaning you can buy or sell units on any business day at that day’s NAV. **Close-ended** funds lock your money for a fixed multi-year term; beginners generally prefer flexible open-ended schemes.',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Should I own 10 different equity mutual funds to be extra diversified?" — Actually, owning too many funds causes **portfolio overlap** (holding the exact same HDFC/TCS/Infosys stocks five times!). Just **2–3 well-chosen funds** usually cover India cleanly.',
          '"Are Sectoral / Thematic funds (e.g. Defence, PSU, IT) good starter funds?" — Usually risky for newcomers because one sector can stay cold for years. Broad diversified funds are much calmer cores!',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Keep it refreshingly simple',
        body: 'Start with **goal date first, fund second**. Once you know *when* you need the rupees, half of the 1,500 schemes vanish automatically and choosing becomes peaceful and clear!',
      },
    ],
    keyTakeaways: [
      'SEBI groups mutual funds into Equity (growth, 5+ yrs), Debt (stability, 0–3 yrs), and Hybrid (balanced mix).',
      'Flexi-cap and Nifty 50 Index funds make calm, diversified core holdings for beginners.',
      'Liquid and Short-duration Debt funds suit emergency money and near-term goals better than volatile stocks.',
      'Owning 10 overlapping funds adds clutter, not safety — 2–3 distinct funds are usually plenty.',
      'Avoid chasing hot sectoral or thematic funds as your core portfolio.',
    ],
  },
];
