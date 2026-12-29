import type { ChapterItem } from '../types/cms';

/**
 * Module 1 Chapters 8–14: Warm, friendly, beginner-first Indian stock market lessons.
 * Every chapter matches Chapter 1's rich story-driven flow, spot illustration,
 * definition & example callouts, comparison tables, beginner myth Q&A, and calm checklist.
 */
export const CHAPTERS_PART_2: ChapterItem[] = [
  {
    id: 'ch-08',
    slug: '08-commonly-used-jargons',
    moduleId: 'module-1',
    number: 8,
    title: 'Commonly Used Jargons',
    summary:
      'Think of this chapter as a friendly pocket decoder — turning scary-sounding trading app words like Bull, Bear, Bid, Ask, OHLC, Market Cap, and Circuit into plain everyday language.',
    readingTime: '9 min read',
    quizSlug: '08-commonly-used-jargons',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Switch on a business news channel for five minutes and it can feel like everyone is speaking a coded language: *"Bulls broke resistance with strong volume, spread widened near upper circuit!"* Here is the funny truth: almost every single stock market word describes a super simple real-world idea. Once you translate them once, the screen suddenly feels friendly and clear.',
      },
      {
        type: 'illustration',
        key: 'chapter-8',
        caption: 'Everyday market terms are simply short nicknames for mood (Bull/Bear), price (OHLC/Bid-Ask), and size (Market Cap).',
      },
      { type: 'heading', level: 2, text: 'Part 1: Mood & size words (the big picture)' },
      {
        type: 'table',
        caption: 'Pocket decoder — market mood, activity & company size',
        headers: ['Term', 'Plain-English Meaning', 'Easy Mental Picture'],
        rows: [
          ['Bull Market', 'Optimistic phase when prices broadly rise', 'A bull thrusts upward with its horns'],
          ['Bear Market', 'Cautious phase when prices broadly decline', 'A bear swipes downward with its paws'],
          ['Volume', 'Total number of shares traded that day', '12 lakh shares changed hands today'],
          ['Market Cap', 'Share price × total number of shares', 'Rs. 200 × 10 crore shares = Rs. 2,000 crore'],
          ['52-Week High / Low', 'Highest & lowest prices over the last year', 'Quick temperature range of the stock'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Classic trap: Is a Rs. 50 share cheaper than a Rs. 5,000 share?',
        body: 'Definitely NOT! Suppose **Company A** trades at **Rs. 50** with **1,000 crore shares** — its total value (market cap) is **Rs. 50,000 crore**. Suppose **Company B** trades at **Rs. 5,000** with just **1 crore shares** — its total value is **Rs. 5,000 crore** (ten times smaller!). Never judge a stock by its sticker price alone.',
      },
      { type: 'heading', level: 2, text: 'Part 2: Execution words (what you see on the order screen)' },
      {
        type: 'table',
        caption: 'Pocket decoder — daily price & trading terms',
        headers: ['Term', 'Plain-English Meaning', 'Simple Rupee Example'],
        rows: [
          ['OHLC', 'Open, High, Low, Close prices for the day', 'O: Rs. 500 · H: Rs. 512 · L: Rs. 495 · C: Rs. 508'],
          ['Bid Price', 'Highest price a waiting buyer is offering', 'Buyer says: "I will pay Rs. 999.50"'],
          ['Ask (Offer) Price', 'Lowest price a waiting seller will accept', 'Seller says: "Give me Rs. 1,000.00"'],
          ['Bid-Ask Spread', 'Tiny instant gap between Ask and Bid', 'Rs. 1,000.00 − Rs. 999.50 = Rs. 0.50'],
          ['Long / Short', 'Long profits when rising; Short when falling', 'Long-term beginners mostly go Long'],
          ['Upper / Lower Circuit', 'Daily safety speed limit on wild swings', 'Pauses briefly at 5%, 10%, or 20% move'],
        ],
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'Volatility (how bumpy the ride feels)',
        body: '**Volatility** simply measures how sharply a stock swings up and down. A sleepy utility company moving ±1% a week has low volatility; a young startup jumping ±8% in a single afternoon has high volatility. High volatility is not always bad — it just asks for extra patience and smaller position sizes!',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Do I need to memorize 100 jargon words right away?" — Not at all! Knowing just these 10–12 core terms handles 95% of everyday investing conversations.',
          '"Why do stocks sometimes hit Lower Circuit right after bad news?" — Exchanges put speed breakers in place so panicked traders pause, check real filings, and stop wild domino crashes.',
          '"If a stock is at its 52-week high, is it too late?" — Not necessarily! Strong growing businesses often touch new highs as their annual profits keep climbing.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Friendly habit',
        body: 'Whenever someone throws a fancy market acronym at you, pause and ask softly: *"Can you explain that in one everyday rupee example?"* Real experts always explain clearly without hiding behind jargon.',
      },
    ],
    keyTakeaways: [
      'Bull = rising optimism; Bear = falling caution.',
      'OHLC captures a full day’s price journey in four simple numbers: Open, High, Low, Close.',
      'Bid-ask spread measures the tiny instant gap between waiting buyers and waiting sellers.',
      'Share price alone means very little — always compare total Market Cap (price × total shares).',
      'Circuit limits act like safety speed breakers during extreme single-day swings.',
    ],
  },
  {
    id: 'ch-09',
    slug: '09-the-trading-terminal',
    moduleId: 'module-1',
    number: 9,
    title: 'The Trading Terminal',
    summary:
      'Take a calm guided tour of your brokerage app’s order ticket — CNC vs MIS, Market vs Limit orders, Stop-Loss safety nets, and reading Market Depth without any stress.',
    readingTime: '9 min read',
    quizSlug: '09-the-trading-terminal',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'The first time you open a stock order window, it can look intimidating — acronyms everywhere: CNC, MIS, Market, Limit, SL, SL-M, Day, IOC! Take a deep breath: you are not launching a rocket. For calm long-term investing, you only ever need a couple of clean switches.',
      },
      {
        type: 'illustration',
        key: 'chapter-9',
        caption: 'Your calm beginner setup on almost every order ticket: CNC (delivery) + Limit order (exact price control).',
      },
      { type: 'heading', level: 2, text: 'Switch 1: Product type (keeping vs same-day)' },
      {
        type: 'table',
        caption: 'CNC vs MIS — picking the right switch every time',
        headers: ['Switch', 'Full Name', 'When It Makes Sense'],
        rows: [
          ['CNC', 'Cash and Carry', 'Buying shares with full money to hold in your Demat account for days, months, or years!'],
          ['MIS', 'Margin Intraday Square-off', 'Short-term trades opened & closed the same day before ~3:20 PM IST (higher risk/leverage)'],
        ],
      },
      { type: 'heading', level: 2, text: 'Switch 2: Order type (speed vs price control)' },
      {
        type: 'table',
        caption: 'Comparing the four everyday order types',
        headers: ['Order Type', 'What You Are Telling the App', 'Simple Example'],
        rows: [
          ['Market', 'Buy/sell right now at best available price', 'Executes instantly, slight price wiggle possible'],
          ['Limit', 'Buy ONLY at Rs. X or lower (sell at Rs. X or higher)', 'Set Rs. 1,450 — waits politely until matched'],
          ['Stop-Loss (SL)', 'If price hits trigger, place a Limit exit order', 'Trigger Rs. 920, Limit Rs. 915 safety belt'],
          ['SL-M', 'If price hits trigger, exit at Market price', 'Faster exit during sharp drops (check broker rules)'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Example: Peeking at the Top-5 Market Depth window',
        body: 'Imagine a stock shows **Best Bid: Rs. 499.50 (200 shares)** and **Best Ask: Rs. 500.00 (150 shares)**. If you want **10 shares** immediately, a Market order buys from the **Rs. 500.00** seller queue right away. If you place a Limit Buy at **Rs. 499.50**, you sit patiently at the front of the buyer line hoping a seller comes down to Rs. 499.50!',
      },
      { type: 'heading', level: 2, text: 'Your 3-second pre-buy check (prevents silly typos!)' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Double-check the **company name & ticker** (two companies sometimes share very similar names!).',
          'Check **quantity** AND **total rupees** (for example: 10 shares × Rs. 1,200 = Rs. 12,000 — not 100 shares by mistake!).',
          'Confirm **CNC** is selected if you plan to keep the shares overnight or longer.',
        ],
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"What happens if my Limit order never matches by 3:30 PM?" — Nothing bad! Unfilled regular Day orders cancel cleanly at market close and every rupee stays untouched.',
          '"Can I buy shares after 3:30 PM?" — You can place an **AMO (After Market Order)** which politely waits in line to execute when markets open next morning.',
          '"Should I use MIS leverage as a beginner?" — Best skipped while learning! Full-cash CNC delivery teaches calm habits without forced afternoon square-offs.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Golden beginner rule',
        body: 'Stick to **CNC + Limit Order** for your first 20 investments. You will always pay the exact price you intended (or better), sleep peacefully, and never accidentally place a leveraged intraday trade.',
      },
    ],
    keyTakeaways: [
      'Use CNC (Cash and Carry) when buying shares for long-term delivery into your Demat account.',
      'Market orders prioritize instant speed; Limit orders lock in exact price control.',
      'Stop-Loss orders act as automatic seatbelts to help cap downside losses.',
      'Market Depth gives a live peek at top waiting buy and sell queues.',
      'Always double-check company name, quantity, total rupee value, and CNC before tapping Buy.',
    ],
  },
  {
    id: 'ch-10',
    slug: '10-clearing-and-settlement-process',
    moduleId: 'module-1',
    number: 10,
    title: 'Clearing and Settlement Process',
    summary:
      'What happens quietly behind the curtain after you tap Buy? Trace India’s speedy T+1 settlement cycle — one of the fastest in the entire world — right into your Demat locker.',
    readingTime: '8 min read',
    quizSlug: '10-clearing-and-settlement-process',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Ever bought a share on Tuesday morning, opened your Holdings tab, and spotted a cute little **"T1"** badge beside it? Relax — nothing is stuck! That tiny tag simply means your deal matched immediately, and the official settlement team is busy completing the final swap of rupees and share ownership.',
      },
      {
        type: 'illustration',
        key: 'chapter-10',
        caption: 'India operates on a crisp T+1 settlement cycle: Trade happens on T day, official delivery & payout finish the very next working day.',
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'What does T+1 settlement actually mean?',
        body: '**"T"** stands for **Trade Day** — the exact weekday your order matched on NSE or BSE. **"+1"** means **one working trading day later**. Weekends (Saturday/Sunday) and market holidays are politely skipped!',
      },
      { type: 'heading', level: 2, text: 'Your T+1 calendar cheat sheet' },
      {
        type: 'table',
        caption: 'When shares & cash officially settle (assuming no market holidays)',
        headers: ['Trade Execution Day (T)', 'Settlement Day (T+1)', 'What Completes'],
        rows: [
          ['Monday', 'Tuesday', 'Shares hit Demat · seller receives cash'],
          ['Tuesday', 'Wednesday', 'Shares hit Demat · seller receives cash'],
          ['Thursday', 'Friday', 'Shares hit Demat · seller receives cash'],
          ['Friday', 'Next Monday', 'Sat & Sun are skipped cleanly!'],
        ],
      },
      { type: 'heading', level: 2, text: 'Three quiet backstage steps after every Rs. 40,000 trade' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Execution (T Day): You buy 20 shares worth Rs. 40,000 on Tuesday at 11:00 AM. You immediately get a trade confirmation inside your app.',
          'Clearing (Netting Obligations): Instead of settling millions of individual tiny swaps, the Clearing Corporation nets out total rupees owed by each broker and total shares owed across the whole exchange!',
          'Pay-in & Pay-out (T+1 Day): Buyer cash flows smoothly to sellers, and depositories (CDSL/NSDL) deposit all 20 shares permanently into your Demat locker.',
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Why India’s move from T+2 to T+1 made life calmer',
        body: 'Just a few years ago, Indian stocks took two full working days (T+2) to settle — and decades ago, paper certificates took **weeks**! Moving to **T+1** means when you sell **Rs. 50,000** worth of shares, you get usable funds much faster, and the financial system carries far less overnight waiting risk.',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Can a seller take my Rs. 40,000 and refuse to give the shares?" — Never! The Clearing Corporation stands firmly in between with settlement guarantee funds and handles rare short-delivery auctions automatically.',
          '"If I buy on Tuesday, can I check my Contract Note right away?" — Yes! Your broker emails your official Contract Note on the evening of T day itself.',
          '"Why do dividends care about T+1?" — Because your name must sit inside the Demat register on Record Date — which is why buying at least 1 trading day before Ex-date matters (more in Chapter 11!).',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Fun point of pride',
        body: 'India was one of the **very first major economies in the world** to successfully roll out full T+1 equity settlement across the entire market — faster even than many older Western exchanges until recently!',
      },
    ],
    keyTakeaways: [
      'T+1 means cash and shares officially settle one working trading day after Trade Day (T).',
      'Weekends and exchange holidays do not count toward "+1".',
      'Clearing corporations calculate net obligations across brokers and guarantee every settled trade.',
      'Your official Contract Note arrives on the evening of T day summarizing exact price and statutory charges.',
      'Faster T+1 settlement unlocks liquidity sooner and sharply reduces overnight counterparty risk.',
    ],
  },
  {
    id: 'ch-11',
    slug: '11-five-corporate-actions',
    moduleId: 'module-1',
    number: 11,
    title: 'Five Corporate Actions and Their Impact on Stock Prices',
    summary:
      'Wake up one morning to double the shares at half the price? Meet dividends, bonus issues, stock splits, rights offers, and buybacks — with crystal-clear before-and-after rupee tables.',
    readingTime: '10 min read',
    quizSlug: '11-five-corporate-actions',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'One morning you open your portfolio app and blink twice — *"Wait, yesterday I owned 10 shares at Rs. 1,000 each... why do I suddenly have 20 shares at Rs. 500?"* Nothing broke! Companies occasionally reward shareholders or tidy up their share count through official decisions called **corporate actions**. Let us unpack the famous five cleanly so you never get startled.',
      },
      {
        type: 'illustration',
        key: 'chapter-11',
        caption: 'Bonus issues and splits cut the same rupee pizza into more slices. Dividends share real cash profits directly to your bank.',
      },
      { type: 'heading', level: 2, text: 'All five corporate actions side by side' },
      {
        type: 'table',
        caption: 'Quick visual guide to the five corporate actions',
        headers: ['Action', 'Plain-English Idea', 'Impact on Shares / Cash'],
        rows: [
          ['Dividend', 'Sharing annual profit as real cash', 'Rupees deposited straight into your linked bank account'],
          ['Bonus Issue', 'Extra shares issued from reserves (e.g. 1:1)', 'Share count increases; price drops proportionally'],
          ['Stock Split', 'Slicing one Rs. 10 face value share into smaller units (e.g. Rs. 2)', 'More shares, lower per-share price, same total value'],
          ['Rights Issue', 'Inviting current owners to buy extra shares at a discount', 'Option to put in fresh money & keep ownership %'],
          ['Buyback', 'Company repurchases its own shares from shareholders', 'Returns surplus cash & shrinks total share count'],
        ],
      },
      { type: 'heading', level: 2, text: 'Before-and-after rupee math (Rs. 10,000 portfolio)' },
      {
        type: 'table',
        caption: 'Suppose you hold 10 shares at Rs. 1,000 each (Total: Rs. 10,000)',
        headers: ['Scenario', 'New Share Count', 'Approx. Ex-Date Price', 'Total Value'],
        rows: [
          ['1:1 Bonus Issue', '20 shares', 'Rs. 500', 'Rs. 10,000 (unchanged!)'],
          ['1-for-5 Stock Split', '50 shares', 'Rs. 200', 'Rs. 10,000 (unchanged!)'],
          ['Rs. 20 Cash Dividend', '10 shares', '~Rs. 980 + Rs. 200 cash', '~Rs. 10,000 combined'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Why companies do splits or bonuses if total value stays equal',
        body: 'Imagine a great Indian company whose share climbs all the way to **Rs. 10,000**! A beginner wanting to invest Rs. 2,000 cannot even buy one single share. By splitting it 1-for-10 down to **Rs. 1,000**, everyday investors can buy comfortably — boosting trading liquidity while keeping the underlying business just as strong.',
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'Ex-date & Record date (how eligibility works)',
        body: 'The **Record date** is the official snapshot day when the company checks who owns its shares. Because India uses T+1 settlement, simply remember: buy **at least 1 trading day BEFORE the Ex-date** so your shares land on the shareholder list in time!',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Is a 1:1 bonus literally free wealth overnight?" — Not instantly! The share count doubles and the price halves proportionally, just like swapping one Rs. 500 note for five Rs. 100 notes. Over years, though, growing companies often pay bonuses alongside real profit growth.',
          '"Do I HAVE to buy shares offered in a Rights Issue?" — No — it is purely your choice! If you skip it, you simply keep your existing shares (or sometimes sell your temporary rights entitlement).',
          '"Why does a share drop roughly by the dividend amount on Ex-date?" — Because that cash is literally leaving the company’s bank account to enter yours!',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Quick checklist on corporate action day',
        body: 'Never panic if your broker app briefly shows a temporary "-50% drop" on bonus or split morning — Demat systems usually take a few working days to credit the new extra bonus/split shares and adjust your average buy price automatically!',
      },
    ],
    keyTakeaways: [
      'Cash dividends distribute real company profits straight into shareholders’ bank accounts.',
      'Bonus issues and stock splits increase share count while adjusting price proportionally — total value stays roughly the same.',
      'Rights issues let current shareholders subscribe to new shares, usually at a discount to market price.',
      'Share buybacks return surplus cash and reduce total shares outstanding, raising each remaining share’s slice.',
      'Buy at least one trading day before the Ex-date to qualify under India’s T+1 settlement cycle.',
    ],
  },
  {
    id: 'ch-12',
    slug: '12-key-events-and-their-impact-on-markets',
    moduleId: 'module-1',
    number: 12,
    title: 'Key Events and Their Impact on Markets',
    summary:
      'Connect big headline news — RBI interest rates, the Union Budget, inflation prints, monsoons, and quarterly results — to why markets sway calmly or excitedly.',
    readingTime: '8 min read',
    quizSlug: '12-key-events-and-their-impact-on-markets',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Ever caught a TV headline shouting: *"Nifty leaps 400 points after RBI policy!"* or *"Budget pushes infra stocks higher!"*? Stock exchanges do not float inside a quiet vacuum — they mirror real Indian businesses dealing with loans, taxes, shoppers, weather, and growth. A small calendar of recurring events gives investors fresh clues all year.',
      },
      {
        type: 'illustration',
        key: 'chapter-12',
        caption: 'Recurring milestones — Union Budget, RBI MPC rate meetings, and quarterly results — act like seasonal checkups for the economy.',
      },
      { type: 'heading', level: 2, text: 'The five big events on India’s market calendar' },
      {
        type: 'table',
        caption: 'Big macro & corporate events every beginner should recognise',
        headers: ['Event', 'When It Happens', 'Simple Why-It-Matters'],
        rows: [
          ['RBI Monetary Policy (MPC)', 'Every ~2 months', 'Sets repo rate — steering home/car EMIs and business loans'],
          ['Union Budget', 'February 1 yearly', 'Announces taxes, road/rail capex & sector priorities'],
          ['Quarterly Earnings (Q1–Q4)', 'Every 3 months', 'Real report card: sales, profits & management outlook'],
          ['CPI Inflation Print', 'Monthly', 'Tracks household price rise — influencing RBI rate moves'],
          ['Monsoon Forecast (IMD)', 'Summer months', 'Strong rain supports rural income, FMCG & farm demand'],
        ],
      },
      { type: 'heading', level: 2, text: 'Why interest rates act like gravity on stocks' },
      {
        type: 'callout',
        variant: 'example',
        title: 'Example: A 1% rate jump on a Rs. 500 crore factory loan',
        body: 'Imagine an Indian auto-parts company borrowing **Rs. 500 crore** to expand production. If interest rates rise by **1%**, its yearly interest cost rises by roughly **Rs. 5 crore** — leaving slightly less cash for profits or dividends. Meanwhile, higher FD rates look slightly more tempting to cautious savers. That is why markets cheer gentle rate cuts and watch inflation closely!',
      },
      {
        type: 'callout',
        variant: 'definition',
        title: 'Expectation gap (the real secret behind event-day moves)',
        body: 'Big funds constantly estimate outcomes ahead of time. So markets react strongly to **surprises versus expectations** — NOT just raw headlines. A "good" 15% profit jump can still dip if investors had already priced in 25%!',
      },
      { type: 'heading', level: 2, text: 'Common beginner fears (totally normal!)' },
      {
        type: 'list',
        items: [
          '"Should I sell all my stocks the night before the Union Budget?" — Rarely wise! Trying to guess one-day swings often leads to paying taxes and missing rebounds.',
          '"Do I need to read every global news alert daily?" — No. Checking broad economic themes calmly once a month is plenty for long-term investors.',
          '"Can strong quarterly results overcome a noisy headline week?" — Over several years, real growing profits almost always outweigh short-lived news chatter.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'Your calm event-day mindset',
        body: 'Think of event days like watching a weather report: interesting to notice, occasionally bumpy for an afternoon, yet almost never a reason to abandon a well-built long-term journey.',
      },
    ],
    keyTakeaways: [
      'The RBI’s Monetary Policy Committee (MPC) adjusts the repo rate to balance inflation and economic growth.',
      'Higher interest rates generally raise borrowing costs for companies and households.',
      'The Union Budget maps annual government taxes, infrastructure spending, and sector priorities.',
      'Prices react to surprises relative to expectations — not just raw good or bad headlines.',
      'Long-term investors observe big events calmly rather than overtrading emotional event-day swings.',
    ],
  },
  {
    id: 'ch-13',
    slug: '13-getting-started',
    moduleId: 'module-1',
    number: 13,
    title: 'Getting Started',
    summary:
      'Your relaxed, zero-pressure launch checklist: KYC documents, verifying a SEBI-registered broker, placing your first small order, reading a contract note, and staying calm.',
    readingTime: '8 min read',
    quizSlug: '13-getting-started',
    isPlaceholderContent: false,
    body: [
      {
        type: 'paragraph',
        text: 'Take a second to appreciate how far you have come! When you started Chapter 1, words like DRHP, CDSL, T+1, and Free-Float probably sounded intimidating. Now you can explain every single one in plain English over chai. Turning knowledge into action does not require giant bets — just calm, small, steady steps.',
      },
      {
        type: 'illustration',
        key: 'chapter-13',
        caption: 'Start tiny and tidy: KYC docs → SEBI-registered broker → small Rs. 1,000–Rs. 5,000 CNC order → read your first contract note.',
      },
      { type: 'heading', level: 2, text: 'Your simple 4-step launch checklist' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Keep documents ready: PAN card (mandatory), Aadhaar linked to your mobile for OTP, active bank account details, and a clean signature photo.',
          'Pick a verified SEBI-registered broker: Confirm membership with NSE & BSE directly on official sites. Never send cash to a personal UPI ID or messaging group!',
          'Complete online e-Sign KYC: Takes around 10–15 minutes on your phone; accounts usually activate cleanly within 1–2 working days.',
          'Start small & calm: Begin with Rs. 1,000 to Rs. 5,000 (for instance, a broad Nifty 50 index fund/ETF or a tiny CNC Limit order) simply to learn the ropes without stress.',
        ],
      },
      { type: 'heading', level: 2, text: 'What shows up on your first Contract Note?' },
      {
        type: 'table',
        caption: 'Typical charges visible on an Indian equity delivery bill',
        headers: ['Charge Line', 'Who Receives It', 'Quick Explanation'],
        rows: [
          ['Brokerage', 'Your stockbroker', 'Often Rs. 0 for delivery with discount brokers'],
          ['STT', 'Central Government', 'Securities Transaction Tax — small % on trades'],
          ['Stamp Duty', 'State Government', 'Small % charged on buy value'],
          ['Exchange & SEBI Fees', 'NSE/BSE & SEBI', 'Tiny infrastructure fee (fractions of a percent)'],
          ['GST (18%)', 'Government', 'Applied only on brokerage + transaction/SEBI fees'],
        ],
      },
      {
        type: 'callout',
        variant: 'example',
        title: 'Habit that saves beginners thousands of rupees',
        body: 'Before tapping Buy on any stock, type a two-line note in your phone: **"Why I am buying this"** and **"How many years I will hold it."** Six months later, when headlines scream panic or hype, re-reading your own calm note keeps you grounded and prevents emotional mistakes!',
      },
      { type: 'heading', level: 2, text: 'Red flags to walk straight past' },
      {
        type: 'list',
        items: [
          'Anyone promising **"guaranteed 20% monthly returns"** or **"risk-free doubling"** — real equity returns are never guaranteed!',
          'Unsolicited Telegram/WhatsApp groups pushing tiny unknown "penny stocks" — often classic pump-and-dump traps.',
          'Anyone asking for your broker password, Demat PIN, or OTP — never share credentials with anyone.',
        ],
      },
      {
        type: 'callout',
        variant: 'note',
        title: 'You made it through Module 1!',
        body: 'Keep your emergency cushion (6 months of expenses) safely parked and high-interest credit card debt cleared before scaling up equity investments. Pass this final quiz right below to mark Module 1 **100% complete** across all 13 chapters — and watch for Module 2: Technical Analysis coming next!',
      },
    ],
    keyTakeaways: [
      'A valid PAN card is mandatory for SEBI KYC when opening any Indian Demat and trading account.',
      'Always verify SEBI registration and NSE/BSE membership before transferring a single rupee.',
      'Start small (Rs. 1,000–Rs. 5,000) to practice order types, fees, and calm emotions safely.',
      'Read your first contract note once to understand brokerage, STT, GST, stamp duty, and exchange charges.',
      'Write a simple two-line note before every purchase and walk away from any "guaranteed return" promises.',
    ],
  },
];
