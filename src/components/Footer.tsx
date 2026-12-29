import React from 'react';
import { Link } from 'react-router-dom';
import { InvestoLogoMark } from './illustrations/InvestoLogoMark';
import { MODULES } from '../data/modules';

export const Footer: React.FC = () => (
  <footer className="site-footer">
    {/* Large light-grey watermark logo overlaid behind footer text in the corner */}
    <div className="footer-watermark" aria-hidden="true">
      <InvestoLogoMark size={240} color="currentColor" />
    </div>

    <div className="container footer-inner">
      <div className="footer-brand-col">
        <Link to="/" className="brand-link">
          <InvestoLogoMark size={26} />
          <span className="brand-wordmark">Money Journey</span>
        </Link>
        <p className="footer-note">
          Calm, structured investing education tailored to the Indian stock market.
          Educational content only — not SEBI-registered investment advice.
        </p>
      </div>

      <div className="footer-links-col">
        <p className="mono-micro footer-heading">MODULES</p>
        <ul>
          {MODULES.map((mod) => (
            <li key={mod.id}>
              {mod.status === 'active' && mod.route ? (
                <Link to={mod.route}>
                  {mod.number}. {mod.title}
                </Link>
              ) : (
                <span className="footer-muted-link">
                  {mod.number}. {mod.title}{' '}
                  <em className="footer-soon">Coming soon</em>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="footer-links-col">
        <p className="mono-micro footer-heading">QUICK START</p>
        <ul>
          <li>
            <Link to="/module-1">Module 1 · Stock Markets (13 Ch)</Link>
          </li>
          <li>
            <Link to="/module-2">Module 2 · Stocks &amp; MFs (10 Ch)</Link>
          </li>
          <li>
            <Link to="/chapters/01-the-need-to-invest">Ch 1 · The Need to Invest</Link>
          </li>
          <li>
            <Link to="/services">Services &amp; Highlights</Link>
          </li>
          <li>
            <Link to="/pricing">Pricing Plans</Link>
          </li>
          <li>
            <Link to="/book-appointment">Book 1-on-1 Appointment</Link>
          </li>
          <li>
            <Link to="/certificate">Certificate Progress</Link>
          </li>
          <li>
            <Link to="/chapters/m2-03-essential-stock-fundamentals">
              M2 Ch 3 · P/E, P/B &amp; Fundamentals
            </Link>
          </li>
        </ul>
      </div>
    </div>

    <div className="container footer-bottom">
      <span className="mono-micro">© {new Date().getFullYear()} Money Journey · Modules 1 &amp; 2</span>
      <span className="mono-micro">All rupee examples use Indian numbering (Rs., lakh, crore)</span>
    </div>
  </footer>
);
