const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@700;800&family=Be+Vietnam+Pro:wght@400;500&display=swap');

  .pinfo-root {
    display: flex;
    align-items: center;
    gap: 14px;
    font-family: 'Be Vietnam Pro', sans-serif;
  }

  .pinfo-avatar-wrap {
    position: relative;
    border-radius: 10px;
    padding: 3px;
    flex-shrink: 0;
  }

  .pinfo-avatar-wrap.player {
    border: 3px solid #ffb77d;
    box-shadow: 0 0 20px rgba(255,183,125,0.4);
    background: #1d2021;
  }

  .pinfo-avatar-wrap.opponent {
    border: 3px solid rgba(183,199,232,0.5);
    background: #1d2021;
  }

  .pinfo-avatar {
    border-radius: 8px;
    object-fit: cover;
    display: block;
  }

  .pinfo-you-badge {
    position: absolute;
    bottom: -8px;
    left: -8px;
    background: #b7c7e8;
    color: #21314b;
    border-radius: 999px;
    padding: 1px 7px;
    font-size: 10px;
    font-weight: 700;
    border: 2px solid #21314b;
    font-family: 'Epilogue', serif;
    letter-spacing: 0.5px;
  }

  .pinfo-role-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    background: #ffb77d;
    color: #4d2600;
    border-radius: 999px;
    width: 26px;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #4d2600;
    font-size: 14px;
  }

  .pinfo-name {
    font-family: 'Epilogue', serif;
    font-size: 20px;
    font-weight: 700;
    color: #e1e3e4;
    line-height: 1.1;
  }

  .pinfo-name.opponent { color: #ffb77d; }

  .pinfo-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
    flex-wrap: wrap;
  }

  .pinfo-level {
    background: #1a2a44;
    color: rgba(183,199,232,0.85);
    font-size: 10px;
    font-weight: 700;
    padding: 2px 9px;
    border-radius: 999px;
    letter-spacing: 1px;
    text-transform: uppercase;
    font-family: 'Epilogue', serif;
  }

  .pinfo-captures {
    font-size: 13px;
    font-weight: 700;
    font-family: 'Epilogue', serif;
  }

  .pinfo-captures.player  { color: #ffb77d; }
  .pinfo-captures.opponent { color: rgba(183,199,232,0.6); }
`;

/**
 * PlayerInfo
 * @param {string} variant    - "player" | "opponent"
 * @param {string} name       - display name
 * @param {string} avatarSrc  - image URL (optional)
 * @param {number} level      - player level
 * @param {number} captures   - number of captured cards
 * @param {number} avatarSize - px size of avatar image (default 88)
 */
export default function PlayerInfo({
  variant = "player",
  name = "Pro Player",
  avatarSrc = "",
  level = 1,
  captures = 0,
  avatarSize = 88,
}) {
  const isPlayer = variant === "player";

  return (
    <>
      <style>{styles}</style>
      <div className="pinfo-root">
        <div className={`pinfo-avatar-wrap ${variant}`}>
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt={name}
              className="pinfo-avatar"
              style={{ width: avatarSize, height: avatarSize }}
            />
          ) : (
            <div
              className="pinfo-avatar"
              style={{
                width: avatarSize,
                height: avatarSize,
                background: isPlayer
                  ? "linear-gradient(135deg,#1a2a44,#2d5986)"
                  : "linear-gradient(135deg,#2d1a44,#5a2d86)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: avatarSize * 0.35,
              }}
            >
              {isPlayer ? "🎮" : "🎭"}
            </div>
          )}

          {isPlayer && <div className="pinfo-you-badge">YOU</div>}

          {!isPlayer && (
            <div className="pinfo-role-badge">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: 14, fontVariationSettings: '"FILL" 0, "wght" 400' }}
              >
                history_edu
              </span>
            </div>
          )}
        </div>

        <div>
          <div className={`pinfo-name ${variant}`}>{name}</div>
          <div className="pinfo-meta">
            <span className="pinfo-level">Level {level}</span>
            <span className={`pinfo-captures ${variant}`}>Captures: {captures}</span>
          </div>
        </div>
      </div>
    </>
  );
}