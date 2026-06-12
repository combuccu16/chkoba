import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700&family=Barlow:wght@400;500&display=swap');

  .nav-root {
    font-family: 'Barlow Condensed', sans-serif;
    background: #0d1b2a;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    height: 56px;
    user-select: none;
  }

  .nav-logo {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.5px;
    color: #f97316;
    text-transform: uppercase;
    white-space: nowrap;
    cursor: pointer;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 100%;
  }

  .nav-link {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.5);
    padding: 0 18px;
    height: 56px;
    display: flex;
    align-items: center;
    cursor: pointer;
    position: relative;
    transition: color 0.2s;
    border: none;
    background: none;
  }

  .nav-link:hover {
    color: rgba(255,255,255,0.85);
  }

  .nav-link.active {
    color: #ffffff;
  }

  .nav-link.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: #f97316;
  }

  .nav-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .nav-currency {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 6px;
    padding: 5px 14px 5px 10px;
    cursor: pointer;
    transition: background 0.2s;
  }

  .nav-currency:hover {
    background: rgba(255,255,255,0.11);
  }

  .nav-currency-icon {
    width: 18px;
    height: 18px;
    background: #f97316;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    color: #fff;
    font-weight: 700;
  }

  .nav-currency-amount {
    font-size: 15px;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: 0.5px;
  }

  .nav-settings {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    cursor: pointer;
    color: rgba(255,255,255,0.5);
    transition: all 0.2s;
    background: transparent;
    border: none;
  }

  .nav-settings:hover {
    background: rgba(255,255,255,0.08);
    color: #fff;
  }

  .nav-avatar {
    width: 40px;
    height: 40px;
    border-radius: 6px;
    overflow: hidden;
    cursor: pointer;
    border: 2px solid rgba(249,115,22,0.5);
    background: linear-gradient(135deg, #1a3a5c, #2d5986);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    transition: border-color 0.2s;
  }

  .nav-avatar:hover {
    border-color: #f97316;
  }
`;

const NAV_LINKS = ["LOBBY", "LOCKER", "ITEM SHOP", "CAREER"];

export default function TopNavigation({ activeTab = "LOBBY", currency = 550, onTabChange }) {
  const [active, setActive] = useState(activeTab);

  const handleTab = (tab) => {
    setActive(tab);
    onTabChange?.(tab);
  };

  return (
    <>
      <style>{styles}</style>
      <nav className="nav-root">
        <div className="nav-logo">Chkobba Hub</div>

        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              className={`nav-link${active === link ? " active" : ""}`}
              onClick={() => handleTab(link)}
            >
              {link}
            </button>
          ))}
        </div>

        <div className="nav-right">
          <div className="nav-currency">
            <div className="nav-currency-icon">◈</div>
            <span className="nav-currency-amount">{currency}</span>
          </div>

          <button className="nav-settings" title="Settings">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </button>

          <div className="nav-avatar" title="Profile">🎮</div>
        </div>
      </nav>
    </>
  );
}