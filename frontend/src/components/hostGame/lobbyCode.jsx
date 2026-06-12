import { useState } from "react";
const styles = `
.player-count-wrap {
    max-width: 520px;
    margin: 0 auto;
    width: 100%;
    background: rgba(10,15,20,0.7);
    border: 2px solid rgba(255,255,255,0.08);
    border-radius: 14px;
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    backdrop-filter: blur(12px);
  }
  .player-count-label {
    font-family: 'Lexend', sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
  }
  .player-count-buttons { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
  .pc-btn {
    font-family: 'Lexend', sans-serif;
    font-size: 14px;
    font-weight: 700;
    width: 52px; height: 44px;
    border-radius: 10px;
    border: 2px solid transparent;
    cursor: pointer;
    transition: all 0.18s cubic-bezier(0.34,1.56,0.64,1);
    background: rgba(255,255,255,0.06);
    color: rgba(255,255,255,0.45);
  }
  .pc-btn:hover { background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); transform: translateY(-2px); }
  .pc-btn.active {
    background: #f97316;
    color: #fff;
    border-color: #ea6c10;
    box-shadow: 0 4px 16px rgba(249,115,22,0.4);
    transform: translateY(-2px);
  }
`;
 

export function LobbyCode({ code = "CKB-992" }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
    <style>{styles}</style>
    <div className="lobby-code-wrap">
      <span className="lobby-code-label">Lobby Code</span>
      <div className="lobby-code-row">
        <span className="lobby-code-value">{code}</span>
        <button className={`lobby-code-copy${copied ? " copied" : ""}`} onClick={copy} title="Copy">
          <span className="ms">{copied ? "check" : "content_copy"}</span>
        </button>
      </div>
    </div>
    </>
  );
}