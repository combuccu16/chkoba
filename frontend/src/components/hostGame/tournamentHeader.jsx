const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@700;800;900&family=Lexend:wght@400;700&display=swap');

  .tl-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    height: 60px;
    background: rgba(8, 12, 16, 0.93);
    border-bottom: 2px solid #0a0d0f;
    backdrop-filter: blur(8px);
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .tl-header-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .tl-logo {
    font-family: 'Epilogue', serif;
    font-size: 22px;
    font-weight: 900;
    color: #f97316;
    letter-spacing: -0.5px;
  }

  .tl-divider {
    width: 1px;
    height: 28px;
    background: rgba(255, 255, 255, 0.12);
  }

  .tl-title {
    font-family: 'Lexend', sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.4);
  }

  .tl-header-btn {
    font-family: 'Lexend', sans-serif;
    font-size: 12px;
    font-weight: 700;
    padding: 8px 18px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    background: rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.7);
    transition: all 0.15s;
    letter-spacing: 0.5px;
  }

  .tl-header-btn:hover {
    background: rgba(255, 255, 255, 0.13);
    color: #fff;
  }

  .tl-header-btn.danger:hover {
    background: rgba(239, 68, 68, 0.2);
    color: #f87171;
  }
`;

/**
 * TournamentHeader
 * @param {string}   actionLabel  - button label e.g. "Create Tournament" | "Leave Tournament"
 * @param {boolean}  isDanger     - makes the button red on hover
 * @param {function} onAction     - called when the button is clicked
 */
export  function TournamentHeader({
  actionLabel = "Create Tournament",
  isDanger = false,
  onAction,
}) {
  return (
    <>
      <style>{styles}</style>
      <header className="tl-header">
        <div className="tl-header-left">
          <span className="tl-logo">Chkobba Hub</span>
          <div className="tl-divider" />
          <span className="tl-title">Tournament Lobby</span>
        </div>
        <button
          className={`tl-header-btn${isDanger ? " danger" : ""}`}
          onClick={onAction}
        >
          {actionLabel}
        </button>
      </header>
    </>
  );
}