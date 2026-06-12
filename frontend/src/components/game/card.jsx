// import "@fontsource/epilogue/700.css"; // assumes you have this or use Google Fonts

const SUIT_ICONS = {
  hearts:   { icon: "favorite",  color: "#c0392b" },
  diamonds: { icon: "diamond",   color: "#888" },
  spades:   { icon: "spa",       color: "#1a2a44" },
  clubs:    { icon: "spa",       color: "#1a2a44" },
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@700;800&family=Material+Symbols+Outlined:wght,FILL@400,1&display=swap');

  .card-root {
    font-family: 'Epilogue', serif;
    position: relative;
    border-radius: 10px;
    border: 2.5px solid #fff;
    background: #e8e8e8;
    display: flex;
    flex-direction: column;
    padding: 6px 8px;
    box-sizing: border-box;
    filter: drop-shadow(3px 4px 3px rgba(0,0,0,0.55));
    transition: transform 0.18s ease, box-shadow 0.18s ease;
    cursor: pointer;
    user-select: none;
    flex-shrink: 0;
  }

  .card-root.face-down {
    background: repeating-linear-gradient(
      45deg,
      #1a2a44,
      #1a2a44 5px,
      #21314b 5px,
      #21314b 10px
    );
    border-color: rgba(183,199,232,0.3);
    cursor: default;
  }

  .card-root.hoverable:hover {
    transform: translateY(-20px) scale(1.05);
    z-index: 50;
    filter: drop-shadow(6px 10px 6px rgba(0,0,0,0.7));
  }

  .card-corner {
    display: flex;
    flex-direction: column;
    align-items: center;
    line-height: 1;
  }

  .card-corner.bottom {
    transform: rotate(180deg);
    margin-top: auto;
  }

  .card-rank {
    font-size: inherit;
    font-weight: 700;
    line-height: 1;
  }

  .card-suit-sm {
    font-size: 14px;
    font-variation-settings: "FILL" 1, "wght" 400;
  }

  .card-center {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card-suit-lg {
    font-variation-settings: "FILL" 1, "wght" 400;
  }

  .card-back-pattern {
    position: absolute;
    inset: 6px;
    border-radius: 6px;
    border: 1px solid rgba(183,199,232,0.2);
    pointer-events: none;
  }
`;

/**
 * Card
 * @param {string}  rank       - "A","2"..."10","J","Q","K"
 * @param {string}  suit       - "hearts" | "diamonds" | "spades" | "clubs"
 * @param {boolean} isHidden   - face-down if true
 * @param {boolean} hoverable  - lift on hover
 * @param {number}  rotate     - rotation in degrees
 * @param {object}  style      - extra inline styles for the root
 * @param {string}  size       - "sm" | "md" | "lg"
 * @param {function} onClick
 */
const SIZES = {
  sm: { width: 72,  height: 100, rankFontSize: 13, centerFontSize: 32 },
  md: { width: 96,  height: 140, rankFontSize: 16, centerFontSize: 44 },
  lg: { width: 120, height: 176, rankFontSize: 20, centerFontSize: 60 },
};

export default function Card({
  rank = "A",
  suit = "hearts",
  isHidden = false,
  hoverable = false,
  rotate = 0,
  style = {},
  size = "md",
  onClick,
}) {
  const suitMeta = SUIT_ICONS[suit] ?? SUIT_ICONS.hearts;
  const dim = SIZES[size] ?? SIZES.md;

  const rootStyle = {
    width: dim.width,
    height: dim.height,
    transform: `rotate(${rotate}deg)`,
    fontSize: dim.rankFontSize,
    color: suitMeta.color,
    ...style,
  };

  return (
    <>
      <style>{styles}</style>
      <div
        className={`card-root${isHidden ? " face-down" : ""}${hoverable ? " hoverable" : ""}`}
        style={rootStyle}
        onClick={onClick}
      >
        {isHidden ? (
          <div className="card-back-pattern" />
        ) : (
          <>
            <div className="card-corner">
              <span className="card-rank">{rank}</span>
              <span className="material-symbols-outlined card-suit-sm">{suitMeta.icon}</span>
            </div>
            <div className="card-center">
              <span
                className="material-symbols-outlined card-suit-lg"
                style={{ fontSize: dim.centerFontSize }}
              >
                {suitMeta.icon}
              </span>
            </div>
            <div className="card-corner bottom">
              <span className="card-rank">{rank}</span>
              <span className="material-symbols-outlined card-suit-sm">{suitMeta.icon}</span>
            </div>
          </>
        )}
      </div>
    </>
  );
}