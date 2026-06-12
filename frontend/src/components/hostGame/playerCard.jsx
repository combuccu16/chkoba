const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@700;800&family=Lexend:wght@700&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap');

  .player-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1.5px solid rgba(255, 255, 255, 0.07);
    background: rgba(255, 255, 255, 0.03);
    transition: all 0.15s;
    min-width: 0;
  }

  .player-card.is-you {
    border-color: #f97316;
    background: rgba(249, 115, 22, 0.08);
    box-shadow: 0 0 12px rgba(249, 115, 22, 0.18);
  }

  .player-card.waiting {
    opacity: 0.45;
    font-style: italic;
  }

  .player-card-inner {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
  }

  .player-card-inner.flipped {
    flex-direction: row-reverse;
  }

  .player-card-avatar {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.05);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
    object-fit: cover;
  }

  .player-card-avatar.is-you {
    border: 1.5px solid #f97316;
  }

  .player-card-name {
    font-family: 'Lexend', sans-serif;
    font-size: 12px;
    font-weight: 700;
    color: rgba(255, 255, 255, 0.65);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .player-card.is-you .player-card-name {
    color: #fff;
  }

  .player-card-seed {
    font-family: 'Epilogue', serif;
    font-size: 13px;
    font-weight: 800;
    color: #f97316;
    flex-shrink: 0;
  }

  .player-card-waiting-seed {
    color: rgba(255, 255, 255, 0.18);
  }

  .player-card-waiting-icon {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.2);
    font-family: 'Material Symbols Outlined';
  }
`;

/**
 * PlayerCard
 * @param {string}  name       - player display name
 * @param {number}  seed       - bracket seed number
 * @param {string}  avatarSrc  - optional avatar image URL
 * @param {boolean} isYou      - highlights as the local player
 * @param {boolean} isWaiting  - shows empty/waiting state
 * @param {boolean} flipped    - mirrors layout for right-side bracket
 */
export  function PlayerCard({
  name = "Player",
  seed,
  avatarSrc,
  isYou = false,
  isWaiting = false,
  flipped = false,
}) {
  const seedEl = seed != null ? (
    <span className={`player-card-seed${isWaiting ? " player-card-waiting-seed" : ""}`}>
      {isWaiting ? "?" : seed}
    </span>
  ) : null;

  const avatar = avatarSrc ? (
    <img
      src={avatarSrc}
      alt={name}
      className={`player-card-avatar${isYou ? " is-you" : ""}`}
    />
  ) : (
    <div className={`player-card-avatar${isYou ? " is-you" : ""}`}>
      {isWaiting
        ? <span className="player-card-waiting-icon">person</span>
        : "🎮"}
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      <div className={`player-card${isYou ? " is-you" : ""}${isWaiting ? " waiting" : ""}`}>
        {/* On flipped (right side), seed goes on the left */}
        {flipped && seedEl}

        <div className={`player-card-inner${flipped ? " flipped" : ""}`}>
          {avatar}
          <span className="player-card-name">
            {isWaiting ? "Waiting..." : `${name}${isYou ? " (Host)" : ""}`}
          </span>
        </div>

        {/* On normal (left side), seed goes on the right */}
        {!flipped && seedEl}
      </div>
    </>
  );
}