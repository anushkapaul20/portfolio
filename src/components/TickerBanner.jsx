import { PORTFOLIO } from '../data/portfolioData';

const TICKER_ITEMS = [
  { text: 'Backend & ML Developer', accent: 'sun' },
  { text: 'IIIT Naya Raipur', accent: 'teal' },
  { text: 'IIIT Hyderabad Research', accent: 'coral' },
  { text: 'Carnegie Mellon University', accent: 'violet' },
  { text: '300+ DSA Problems', accent: 'sun' },
  { text: "Top 15,000 • Google's The Big Code Challenge", accent: 'teal' },
  { text: 'National Semi-Finalist • Flipkart GRiD 8.0', accent: 'coral' },
  { text: 'NTSE Scholar • State Rank 5', accent: 'violet' },
  { text: PORTFOLIO.profile.tagline, accent: 'sun' },
];

export function TickerBanner() {
  return (
    <div
      aria-label="Profile highlights marquee"
      className="relative my-2 overflow-hidden border-y-[3px] border-[#231942] bg-[#231942] py-3 sm:my-4 sm:-rotate-[0.6deg]"
    >
      <div className="ticker-track flex w-max items-center gap-3">
        {[0, 1].map((dup) => (
          <div key={dup} aria-hidden={dup === 1} className="flex items-center gap-3 pr-3">
            {TICKER_ITEMS.map((item, idx) => (
              <span
                key={`${dup}-${idx}`}
                className={`inline-flex items-center gap-2 rounded-full border-2 border-[#231942] px-4 py-1 text-xs font-extrabold whitespace-nowrap sm:text-sm accent-${item.accent}`}
              >
                <span aria-hidden="true" className="text-[11px]">
                  ✦
                </span>
                {item.text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

