const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@700&family=Lexend:wght@400;700&display=swap');

  .pc-wrap {
    max-width: 520px;
    margin: 0 auto;
    width: 100%;
    background: rgba(8, 12, 16, 0.65);
    border: 1.5px solid rgba(255, 255, 255, 0.07);
    border-radius: 14px;
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    backdrop-filter: blur(12px);
  }

  .pc-label {
    font-family: 'Lexend', sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.3);
  }

  .pc-buttons {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .pc-btn {
    font-family: 'Lexend', sans-serif;
    font-size: 14px;
    font-weight: 700;
    width: 52px;
    height: 44px;
    border-radius: 10px;
    border: 1.5px solid transparent;
    cursor: pointer;
    transition: all 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);
    background: rgba(255, 255, 255, 0.06);
    color: rgba(255, 255, 255, 0.4);
  }

  .pc-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.8);
    transform: translateY(-2px);
  }

  .pc-btn.active {
    background: #f97316;
    color: #fff;
    border-color: #ea6c10;
    box-shadow: 0 4px 16px rgba(249, 115, 22, 0.4);
    transform: translateY(-2px);
    
  }
`;

const COUNTS = [2, 4, 8, 16, 32];

/**
 * PlayerCountSelector
 * @param {number}   value     - currently selected count
 * @param {function} onChange  - called with new count
 */
export default function PlayerCountSelector({ value = 2, onChange }) {
  return (
    <>
      <style>{styles}</style>
      <div className="pc-wrap">
        <span className="pc-label">Select Number of Players</span>
        <div className="pc-buttons">
          {COUNTS.map((n) => (
            <button
              key={n}
              className={`pc-btn${value === n ? " active" : ""}`}
              onClick={() => onChange?.(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}