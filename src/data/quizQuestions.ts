import type { OptionKey, QuizQuestionItem } from '../types/cms';
import { MODULE_2_QUIZZES } from './module2Quizzes';

/**
 * Quiz Questions CMS Collection.
 * Each chapter has 5 multiple-choice questions (4 options each, 1 correct).
 * Chapters 1 and 2 contain fully tailored questions aligned with the lesson text.
 * Chapters 3–14 contain baseline starter questions marked `isSamplePlaceholder: true`
 * so every quiz route works smoothly and can be swapped with final copy anytime.
 */
export const QUIZ_QUESTIONS: QuizQuestionItem[] = [
  // ---- Chapter 1: The Need to Invest ----
  {
    id: 'q1-1',
    chapterSlug: '01-the-need-to-invest',
    chapterNumber: 1,
    question: 'If your fixed deposit returns 7% in a year and inflation is 6%, what is your approximate real return before tax?',
    optionA: '1%',
    optionB: '13%',
    optionC: '6%',
    optionD: '7%',
    correctOption: 'A',
    explanation: 'Real return subtracts inflation from nominal return: 7% minus 6% equals roughly 1% before tax.',
  },
  {
    id: 'q1-2',
    chapterSlug: '01-the-need-to-invest',
    chapterNumber: 1,
    question: 'What happens to Rs. 50,000 of monthly expenses over 10 years if inflation averages 6% per year?',
    optionA: 'It stays exactly Rs. 50,000',
    optionB: 'It rises to nearly Rs. 89,542',
    optionC: 'It falls to roughly Rs. 28,000',
    optionD: 'It rises to exactly Rs. 56,000',
    correctOption: 'B',
    explanation: 'Because inflation compounds every year, a 6% annual rise pushes Rs. 50,000 to about Rs. 89,542 in 10 years.',
  },
  {
    id: 'q1-3',
    chapterSlug: '01-the-need-to-invest',
    chapterNumber: 1,
    question: 'You invest Rs. 1,00,000 and earn 12% in year one (Rs. 12,000). What does compounding do in year two at the same 12% rate?',
    optionA: 'It earns 12% only on the original Rs. 1,00,000',
    optionB: 'It earns 12% on the full Rs. 1,12,000 balance',
    optionC: 'It locks your profit so no more return is added',
    optionD: 'It doubles your interest rate automatically to 24%',
    correctOption: 'B',
    explanation: 'Compounding calculates future returns on both your original principal and previously earned gains.',
  },
  {
    id: 'q1-4',
    chapterSlug: '01-the-need-to-invest',
    chapterNumber: 1,
    question: 'Which asset class typically offers the lowest liquidity (slowest to convert into cash) among these options?',
    optionA: 'Equity shares on NSE/BSE',
    optionB: 'Gold ETFs',
    optionC: 'Real estate',
    optionD: 'Savings account deposits',
    correctOption: 'C',
    explanation: 'Buying or selling property involves paperwork, brokerage, and time, making real estate far less liquid than listed securities.',
  },
  {
    id: 'q1-5',
    chapterSlug: '01-the-need-to-invest',
    chapterNumber: 1,
    question: 'Which step makes the most sense BEFORE putting surplus money into the stock market?',
    optionA: 'Borrowing money to buy more shares faster',
    optionB: 'Building an emergency fund and clearing high-interest credit card debt',
    optionC: 'Putting 100% of next month’s rent into one trending stock',
    optionD: 'Waiting until you can accurately predict the exact market bottom',
    correctOption: 'B',
    explanation: 'An emergency cushion and clearing costly debt protect you from ever being forced to sell stocks at a bad time.',
  },

  // ---- Chapter 2: Regulators ----
  {
    id: 'q2-1',
    chapterSlug: '02-regulators',
    chapterNumber: 2,
    question: 'Which body is the primary regulator of the Indian stock market, mutual funds, and IPOs?',
    optionA: 'RBI',
    optionB: 'IRDAI',
    optionC: 'SEBI',
    optionD: 'PFRDA',
    correctOption: 'C',
    explanation: 'SEBI (Securities and Exchange Board of India) regulates capital markets, stock exchanges, brokers, mutual funds, and IPOs.',
  },
  {
    id: 'q2-2',
    chapterSlug: '02-regulators',
    chapterNumber: 2,
    question: 'What is the main area overseen by the Reserve Bank of India (RBI)?',
    optionA: 'Life and health insurance policies',
    optionB: 'Banking, currency, and monetary policy',
    optionC: 'Listed company quarterly earnings disclosures',
    optionD: 'National Pension System (NPS) funds',
    correctOption: 'B',
    explanation: 'RBI acts as India’s central bank, overseeing commercial banks, payment systems, currency, and policy interest rates.',
  },
  {
    id: 'q2-3',
    chapterSlug: '02-regulators',
    chapterNumber: 2,
    question: 'Why must a company file a Draft Red Herring Prospectus (DRHP) with SEBI before an IPO?',
    optionA: 'To guarantee retail investors a fixed profit on listing day',
    optionB: 'To disclose financials, risks, and business details transparently',
    optionC: 'To let promoters keep debts hidden until after listing',
    optionD: 'To transfer client cash directly into the broker’s account',
    correctOption: 'B',
    explanation: 'DRHP reviews make sure investors see honest, complete disclosures of risks and finances before bidding.',
  },
  {
    id: 'q2-4',
    chapterSlug: '02-regulators',
    chapterNumber: 2,
    question: 'What is SCORES in the Indian stock market?',
    optionA: 'A daily stock ranking leaderboard for retail traders',
    optionB: 'SEBI’s online portal for lodging and escalating investor grievances',
    optionC: 'A fee charged when opening a Demat account',
    optionD: 'A type of short-term government treasury bill',
    correctOption: 'B',
    explanation: 'SCORES allows investors to formally submit and track unresolved complaints against brokers or listed companies.',
  },
  {
    id: 'q2-5',
    chapterSlug: '02-regulators',
    chapterNumber: 2,
    question: 'Which statement about SEBI’s role is TRUE?',
    optionA: 'SEBI reimburses investors whenever a stock price falls',
    optionB: 'SEBI approves which stocks are guaranteed to double in 5 years',
    optionC: 'SEBI enforces fair rules and disclosure, but market risk stays with the investor',
    optionD: 'SEBI manages personal trading portfolios for beginners',
    correctOption: 'C',
    explanation: 'Regulators ensure fair rules and protect against fraud — they never eliminate normal business or price risk.',
  },
];

// Starter baseline questions for Chapters 3–14 so every single quiz page runs end-to-end.
const STARTER_QUIZ_TOPICS: Array<{
  slug: string;
  num: number;
  items: Array<[string, string, string, string, string, OptionKey, string]>;
}> = [
  {
    slug: '03-financial-intermediaries',
    num: 3,
    items: [
      ['Which entities hold your shares electronically in India?', 'CDSL and NSDL', 'RBI and IRDAI', 'SBI and HDFC only', 'NSE and BSE only', 'A', 'Depositories CDSL and NSDL safely hold your shares in electronic Demat form.'],
      ['What is the primary role of a stockbroker?', 'Print paper share certificates', 'Provide a regulated platform to place buy/sell orders', 'Decide quarterly company profits', 'Insure your portfolio against losses', 'B', 'A SEBI-registered stockbroker routes your orders to exchanges like NSE and BSE.'],
      ['Who guarantees that trades settle even if a buyer or seller defaults?', 'The clearing corporation', 'A newspaper analyst', 'The company promoter', 'A mutual fund distributor', 'A', 'Clearing corporations act as the central counterparty to eliminate default risk.'],
      ['A Depository Participant (DP) connects you to which institution?', 'A depository (CDSL/NSDL)', 'The Income Tax Department', 'A foreign exchange desk', 'An insurance regulator', 'A', 'Your broker usually doubles as a DP, acting as the bridge to your depository account.'],
      ['Where do your surplus uninvested cash and bank transfers originate?', 'Your linked bank account', 'A social media wallet', 'The IPO registrar vault', 'A commodity warehouse', 'A', 'Funds move between your verified linked bank account and your trading ledger.'],
    ],
  },
  {
    slug: '04-the-ipo-markets-part-1',
    num: 4,
    items: [
      ['When a founder sells fresh shares to new investors to raise Rs. 20 crore, what happens to the founder’s ownership percentage?', 'It gets diluted', 'It doubles automatically', 'It turns into a bank loan', 'It disappears completely', 'A', 'Issuing new shares expands the total share count, diluting existing ownership percentage.'],
      ['Who typically invests at the very earliest startup stage before large venture funds?', 'Angel investors', 'Retail IPO bidders', 'Public pension funds', 'Clearing corporations', 'A', 'Angel investors back early-stage companies with smaller initial cheques.'],
      ['Why do mature private companies eventually consider going public?', 'To raise large growth capital and offer liquidity to early backers', 'To avoid disclosing financials', 'To eliminate all competition', 'To fix their share price forever', 'A', 'Listing gives access to broader public capital and lets early investors exit transparently.'],
      ['What is the main difference between debt funding and equity funding?', 'Debt requires interest repayment; equity shares ownership', 'Equity must be repaid every quarter', 'Debt dilutes promoter shareholding', 'There is no difference', 'A', 'Equity gives investors partial ownership; debt is borrowed capital repaid with interest.'],
      ['Before an IPO, a company is generally described as:', 'Privately held', 'Delisted by default', 'A clearing member', 'An index constituent', 'A', 'Until shares list on a public exchange, the company remains privately owned.'],
    ],
  },
  {
    slug: '05-the-ipo-markets-part-2',
    num: 5,
    items: [
      ['What does ASBA stand for in Indian IPO applications?', 'Application Supported by Blocked Amount', 'Automated Stock Brokerage Account', 'Average Share Bidding Allocation', 'Annual SEBI Bond Audit', 'A', 'ASBA safely blocks your IPO bid money inside your bank account until allotment.'],
      ['What is a "cut-off price" bid for retail investors?', 'Agreeing to buy at whatever final issue price is discovered in the band', 'Cancelling your IPO bid after allotment', 'Buying shares at a 50% discount', 'Selling shares before listing day', 'A', 'Bidding at cut-off ensures your retail application remains valid at the final discovered price.'],
      ['Which IPO investor category is typically reserved for everyday individual applicants bidding up to Rs. 2 lakh?', 'Retail Individual Investor (RII)', 'Qualified Institutional Buyer (QIB)', 'Anchor Investor', 'Market Maker', 'A', 'Individuals applying up to Rs. 2 lakh fall under the Retail Individual Investor quota.'],
      ['What does "price band" mean in a book-built IPO?', 'The minimum and maximum price range per share investors can bid within', 'The daily upper circuit after listing', 'The broker commission range', 'The average dividend payout range', 'A', 'A price band (e.g., Rs. 480–Rs. 500) defines the valid range for investor bids.'],
      ['If an IPO is heavily oversubscribed, what happens to blocked money for unallotted retail shares?', 'It is unblocked in your bank account', 'It is kept permanently by the exchange', 'It converts into a fixed deposit', 'It is donated to the regulator', 'A', 'If you do not receive allotment, ASBA releases the blocked amount right back to you.'],
    ],
  },
  {
    slug: '06-the-stock-markets',
    num: 6,
    items: [
      ['When you buy a listed share from another investor on NSE, which market are you using?', 'Secondary market', 'Primary market', 'Grey market only', 'Private equity round', 'A', 'Daily exchange trading between investors takes place in the secondary market.'],
      ['Where does the money go in a fresh IPO issue versus a secondary market trade?', 'To the company in an IPO; to the selling investor in secondary trading', 'To the broker in both cases', 'Always to the government treasury', 'Always back to the company', 'A', 'Companies raise fresh money in the primary market; secondary trades transfer shares between investors.'],
      ['What drives a stock’s price higher or lower minute by minute?', 'Balance of buy and sell orders based on expectations', 'Fixed prices announced each Sunday', 'The number of employees alone', 'A random lottery draw', 'A', 'Continuous supply and demand driven by changing expectations sets the live market price.'],
      ['What does high liquidity in a stock mean?', 'You can buy or sell easily near the current price without big price jumps', 'The company sells beverages', 'The share price never changes', 'Only institutions can buy it', 'A', 'High liquidity means active buyers and sellers keep transaction spreads tight.'],
      ['Which two are India’s primary national stock exchanges?', 'NSE and BSE', 'RBI and SEBI', 'CDSL and NSDL', 'IMPS and UPI', 'A', 'The National Stock Exchange (NSE) and Bombay Stock Exchange (BSE) handle India’s equity trading.'],
    ],
  },
  {
    slug: '07-the-stock-markets-index',
    num: 7,
    items: [
      ['How many companies make up the Nifty 50 index?', '50', '30', '100', '500', 'A', 'Nifty 50 tracks 50 large, liquid Indian companies listed on the NSE.'],
      ['How many companies are included in the BSE Sensex?', '30', '50', '20', '75', 'A', 'Sensex is BSE’s benchmark index representing 30 major listed companies.'],
      ['What does "free-float market capitalisation" exclude?', 'Locked-in shares not readily available for public trading', 'Shares held by retail investors', 'All dividend-paying companies', 'Shares priced above Rs. 1,000', 'A', 'Free-float counts only shares freely tradable on the open market, excluding locked-in promoter holdings.'],
      ['What is the main use of a broad market index for a beginner?', 'Measuring overall market mood and benchmarking portfolio returns', 'Guaranteeing monthly dividends', 'Predicting tomorrow’s exact rupee price', 'Replacing a bank account', 'A', 'Indices work like thermometers showing how the broad market or a sector is performing.'],
      ['Which of these is an example of a sectoral index?', 'Nifty Bank', 'Nifty 500', 'BSE Sensex', 'India VIX', 'A', 'Sectoral indices track companies within one industry such as banking, IT, or pharma.'],
    ],
  },
  {
    slug: '08-commonly-used-jargons',
    num: 8,
    items: [
      ['What does a "bull market" describe?', 'A period of rising optimism and broadly rising share prices', 'A permanently closed exchange', 'A market falling sharply every week', 'Trading strictly in bonds', 'A', 'Bull markets reflect optimism and sustained upward price trends.'],
      ['In OHLC stock data, what do the four letters stand for?', 'Open, High, Low, Close', 'Order, Hold, Limit, Cancel', 'Offer, Hedge, Leverage, Cash', 'Option, Hurdle, Loss, Credit', 'A', 'OHLC summarizes a trading session’s opening, highest, lowest, and closing prices.'],
      ['What is the "bid-ask spread"?', 'The difference between the highest buy offer and lowest sell offer', 'Your annual brokerage statement', 'The gap between two earnings calls', 'A corporate dividend announcement', 'A', 'Spread measures the instant gap between buyers’ best price and sellers’ best price.'],
      ['What does "upper circuit" mean?', 'The maximum upward price move allowed for a stock in a single session', 'A mandatory tax rebate', 'An order placed after market close', 'A bank transfer failure', 'A', 'Circuit limits temporarily curb extreme one-day swings to protect orderly trading.'],
      ['If an investor expects a stock to fall, which term describes selling first to buy back lower?', 'Shorting', 'Compounding', 'Allotment', 'Averaging up', 'A', 'A short position seeks to profit from a price decline rather than a rise.'],
    ],
  },
  {
    slug: '09-the-trading-terminal',
    num: 9,
    items: [
      ['Which order type lets you specify the exact maximum price you are willing to pay?', 'Limit order', 'Market order', 'Blank order', 'Auction-only order', 'A', 'A Limit order executes only at your chosen price or better, giving clear price control.'],
      ['Which product type is used when buying shares to hold for months or years in your Demat account?', 'CNC (Cash and Carry)', 'MIS (Margin Intraday Square-off)', 'Short-only leverage', 'Overnight auction', 'A', 'CNC is for full-payment delivery trades held in your Demat account.'],
      ['What happens if you place a Market order?', 'It executes immediately at the best available price in the order book', 'It waits until the price drops 5%', 'It expires unopened after 10 seconds', 'It guarantees the lowest price of the day', 'A', 'Market orders prioritize fast execution over exact price control.'],
      ['What is the primary purpose of a Stop-Loss order?', 'Limiting downside loss if the price moves against your trade', 'Doubling position size automatically', 'Receiving dividends earlier', 'Skipping exchange settlement fees', 'A', 'Stop-loss triggers an exit once a preset price threshold is crossed.'],
      ['What does the "Market Depth" window show?', 'The top pending buy and sell prices along with share quantities', 'A company’s 10-year tax audit', 'Your friend’s portfolio holdings', 'Global crude oil reserves', 'A', 'Market depth gives a live snapshot of nearby buyer and seller queues.'],
    ],
  },
  {
    slug: '10-clearing-and-settlement-process',
    num: 10,
    items: [
      ['In India’s T+1 equity settlement cycle, what does "T" stand for?', 'The trade execution day', 'The tax filing deadline', 'The transfer fee amount', 'The trading terminal password', 'A', 'T represents the day your trade is executed; T+1 is the next working day.'],
      ['If you buy shares on Tuesday (with Wednesday as a normal trading day), when do they settle under T+1?', 'Wednesday', 'Friday', 'Next Tuesday', 'Immediately within 2 seconds', 'A', 'Under T+1 settlement, shares and funds settle on the very next working day.'],
      ['Why is faster settlement (moving from T+2 to T+1) helpful for investors?', 'It frees up cash faster and lowers counterparty risk', 'It guarantees higher profits', 'It removes brokerage charges entirely', 'It closes stock markets earlier', 'A', 'Shorter settlement cycles improve liquidity and reduce pending obligation risk.'],
      ['Which entity coordinates final share transfer to your Demat account?', 'Depositories (CDSL/NSDL) alongside the clearing corporation', 'The newspaper publishing stock quotes', 'Your mobile network provider', 'An IPO anchor investor', 'A', 'Clearing corporations finalize obligations and instruct depositories to credit shares.'],
      ['Do weekends and exchange holidays count as "+1" days in T+1?', 'No — only working trading days count', 'Yes — Sundays always settle equities', 'Only on the last week of March', 'Only for banking stocks', 'A', 'Settlement counts working business/trading days, skipping weekends and holidays.'],
    ],
  },
  {
    slug: '11-five-corporate-actions',
    num: 11,
    items: [
      ['If a stock priced at Rs. 1,000 undergoes a 1:1 bonus issue, what roughly happens to its share price on the ex-date?', 'It adjusts toward Rs. 500 while your share count doubles', 'It jumps to Rs. 2,000 immediately', 'It drops to zero', 'Neither price nor share count changes', 'A', 'A 1:1 bonus doubles your shares and halves the theoretical per-share price, keeping total value similar.'],
      ['How does a cash dividend reward shareholders?', 'By distributing part of the company’s profits directly to eligible shareholders’ bank accounts', 'By doubling the stock’s face value', 'By merging two rival exchanges', 'By cancelling Demat accounts', 'A', 'Dividends share cash profits directly with investors who hold shares on the record date.'],
      ['In a 1-for-5 stock split (Rs. 10 face value split to Rs. 2), how many shares do you hold if you owned 10 before?', '50 shares', '12 shares', '2 shares', '10 shares', 'A', 'Each old share splits into 5 new shares, so 10 shares become 50 (at roughly one-fifth the price).'],
      ['What is a share buyback?', 'When a company repurchases its own shares from the market or shareholders', 'When investors buy IPO shares on listing day', 'When a broker refunds brokerage fees', 'When an index removes a company', 'A', 'Buybacks return surplus cash to shareholders and reduce the outstanding share count.'],
      ['What does a "rights issue" allow existing shareholders to do?', 'Buy additional new shares from the company, usually at a discount to market price', 'Skip paying taxes on dividends', 'Vote to cancel the stock exchange', 'Force a company to go private', 'A', 'A rights issue gives current shareholders first preference to subscribe to fresh shares.'],
    ],
  },
  {
    slug: '12-key-events-and-their-impact-on-markets',
    num: 12,
    items: [
      ['Which body sets India’s key repo interest rate during monetary policy meetings?', 'RBI Monetary Policy Committee (MPC)', 'SEBI IPO Review Board', 'IRDAI Board', 'CDSL Operations Team', 'A', 'The RBI’s MPC adjusts the repo rate to balance inflation and economic growth.'],
      ['How do rising interest rates generally affect business borrowing costs?', 'Borrowing becomes more expensive', 'Borrowing becomes completely free', 'Interest rates never touch corporate loans', 'All debts are automatically forgiven', 'A', 'Higher policy rates typically translate into higher loan costs for companies and households.'],
      ['Why do stock prices sometimes fall even when a company reports good profit growth?', 'When actual results are still below what the market had already expected', 'Because profits are illegal to report', 'Because NSE automatically halves prices on earnings day', 'Good results always trigger losses', 'A', 'Markets price in expectations ahead of time, so surprises relative to consensus move prices.'],
      ['Which annual government announcement outlines planned taxes, spending, and sector priorities in India?', 'The Union Budget', 'The Daily Closing Bell', 'The DRHP', 'The SCORES Report', 'A', 'The Union Budget details fiscal priorities that can influence sectors like infrastructure, banking, and manufacturing.'],
      ['Which attitude suits a long-term beginner investor on big headline event days?', 'Stay calm, focus on business fundamentals, and avoid reactive overtrading', 'Sell everything before every announcement', 'Invest emergency cash in intraday bets', 'Check prices every 10 seconds', 'A', 'Long-term wealth comes from calm discipline rather than reacting emotionally to single-day headlines.'],
    ],
  },
  {
    slug: '13-getting-started',
    num: 13,
    items: [
      ['Which document is mandatory for KYC when opening an Indian Demat and trading account?', 'PAN card', 'Gym membership card', 'International passport only', 'Electricity bill from another country', 'A', 'A valid PAN card is mandatory for tax tracking and SEBI KYC verification.'],
      ['What is the safest way to verify a stockbroker before transferring funds?', 'Confirm SEBI registration and NSE/BSE membership', 'Pick whoever promises guaranteed returns on messaging apps', 'Choose a broker with no website or disclosures', 'Send cash to a personal savings account', 'A', 'Always use a properly registered broker listed on official exchange and SEBI directories.'],
      ['When placing your very first equity investments while learning, starting with small amounts helps because:', 'It lets you practice order types and emotions without risking core savings', 'It guarantees you beat the Nifty 50 in week one', 'Brokers waive market risk below Rs. 5,000', 'Small trades settle in 10 days', 'A', 'Small, calm steps build real market comfort while protecting your hard-earned savings.'],
      ['Besides the share price itself, what else should beginners notice on a contract note?', 'Brokerage, STT, GST, stamp duty, and exchange charges', 'Only the company’s logo color', 'Weather forecast for Mumbai', 'Nothing else ever applies', 'A', 'Reviewing your contract note teaches you the exact statutory charges on each trade.'],
      ['Why is writing down a simple reason before buying a stock helpful?', 'It keeps your decisions grounded in logic rather than fear or hype', 'It is legally required before clicking Buy', 'It locks the share price permanently', 'It guarantees tax-free returns', 'A', 'A quick note clarifies why you invested and what would actually justify selling later.'],
    ],
  },
];

for (const topic of STARTER_QUIZ_TOPICS) {
  topic.items.forEach(([q, a, b, c, d, correct, exp], idx) => {
    QUIZ_QUESTIONS.push({
      id: `q${topic.num}-${idx + 1}`,
      chapterSlug: topic.slug,
      chapterNumber: topic.num,
      question: q,
      optionA: a,
      optionB: b,
      optionC: c,
      optionD: d,
      correctOption: correct,
      explanation: exp,
      isSamplePlaceholder: true,
    });
  });
}

export function getQuestionsByChapterSlug(slug: string): QuizQuestionItem[] {
  return [...QUIZ_QUESTIONS, ...MODULE_2_QUIZZES].filter(
    (q) => q.chapterSlug === slug
  );
}
