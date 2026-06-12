const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700&family=Barlow:wght@400;500&display=swap');

  .level-card {
    font-family: 'Barlow Condensed', sans-serif;
    background: #111d2c;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 6px;
    padding: 14px 16px 16px;
    width: 200px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
  }

  .level-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.4);
  }

  .level-number {
    font-size: 28px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1;
    margin-top: -4px;
  }

  .level-bar-track {
    width: 100%;
    height: 4px;
    background: rgba(255,255,255,0.1);
    border-radius: 2px;
    overflow: hidden;
    margin-top: 2px;
  }

  .level-bar-fill {
    height: 100%;
    border-radius: 2px;
    background: #f97316;
    transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
  }

  .level-bar-fill::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 6px;
    height: 100%;
    background: rgba(255,255,255,0.5);
    border-radius: 2px;
    filter: blur(1px);
  }

  .level-xp-text {
    font-size: 10px;
    letter-spacing: 0.5px;
    color: rgba(255,255,255,0.3);
    font-family: 'Barlow', sans-serif;
  }
`;

/**
 * LevelCard
 * @param {number} level       - Current level (default 5)
 * @param {number} xp          - Current XP
 * @param {number} xpRequired  - XP required for next level
 */
export default function LevelCard({ level = 5, xp = 320, xpRequired = 1000 }) {
  const progress = Math.min(100, Math.round((xp / xpRequired) * 100));

  return (
    <>
      <style>{styles}</style>
      <div className="level-card">
        <div className="level-label">Level</div>
        <div className="level-number">{level}</div>
        <div className="level-bar-track">
          <div className="level-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="level-xp-text">
          {xp.toLocaleString()} / {xpRequired.toLocaleString()} XP
        </div>
      </div>
    </>
  );
}