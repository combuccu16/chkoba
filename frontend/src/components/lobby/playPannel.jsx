import { useState } from "react";
import { createRoom, joinRoomByCode } from "../../services/connect";
import { useColyseus } from "../../context/colyseusContext.tsx";
import { useNavigate } from "react-router-dom";
import { Client } from "colyseus.js";
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700&family=Barlow:wght@400;500&display=swap');

  .play-panel {
    font-family: 'Barlow Condensed', sans-serif;
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 280px;
  }

  /* ── Mode selector ── */
  .play-mode-selector {
    background: #111d2c;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 6px 6px 0 0;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
    transition: background 0.2s;
    position: relative;
  }

  .play-mode-selector:hover {
    background: #152436;
  }

  .play-mode-icon {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: rgba(249,115,22,0.15);
    border: 1.5px solid rgba(249,115,22,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: #f97316;
  }

  .play-mode-info {
    flex: 1;
  }

  .play-mode-name {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #ffffff;
  }

  .play-mode-sub {
    font-size: 12px;
    font-weight: 400;
    color: rgba(255,255,255,0.4);
    margin-top: 1px;
  }

  /* ── Expandable CUSTOM PANEL ── */
  .custom-panel {
    background: #0e1622;
    border: 1px solid rgba(255,255,255,0.08);
    border-top: none;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: slideDown 0.2s ease;
  }

  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .custom-btn {
    padding: 10px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: 0.2s;
  }

  .create-btn {
    background: #f97316;
    color: white;
  }

  .create-btn:hover {
    background: #fb8c3a;
  }

  .join-btn {
    background: #1f2a3a;
    color: white;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .join-btn:hover {
    background: #2a3a52;
  }

  .room-input {
    padding: 10px;
    border-radius: 6px;
    border: 1px solid rgba(255,255,255,0.1);
    background: #0b121d;
    color: white;
    outline: none;
  }

  /* ── Play button ── */
  .play-btn {
    background: #f97316;
    border: none;
    border-radius: 0 0 6px 6px;
    height: 58px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: 0.2s;
  }

  .play-btn:hover {
    background: #fb8c3a;
  }

  .play-btn:active {
    transform: scale(0.985);
  }

  .play-btn-label {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 3px;
    color: #fff;
  }
`;

const MODES = [
  { id: "solo", label: "SOLO", sub: "Ranked", icon: "👤" },
  { id: "custom", label: "CUSTOM", sub: "Play with friends", icon: "👥" },
];

export default function PlayPanel({ defaultMode = "solo", onPlay }) {
  const { setRoom } = useColyseus(); 
  const navigate = useNavigate() 
  const [modeIndex, setModeIndex] = useState(
    MODES.findIndex((m) => m.id === defaultMode) ?? 0
  );

  const [showCustom, setShowCustom] = useState(false);
  const [roomCode, setRoomCode] = useState("");

  const mode = MODES[modeIndex];

  const cycleMode = () => {
    const next = (modeIndex + 1) % MODES.length;
    setModeIndex(next);

    // collapse custom panel if leaving custom mode
    if (MODES[next].id !== "custom") {
      setShowCustom(false);
    }
  };

  const handlePlay = () => {
    if (mode.id === "custom") {
      setShowCustom((prev) => !prev);
      return;
    }

    onPlay?.(mode);
  };

const handleCreate = async () => {
  try {
    console.log("Attempting to create room...");
    const room = await createRoom({ targetScore: 21 });

    console.log("ROOM CREATED:", room.id); 
    setRoom(room);

    room.onMessage("joined", (msg) => {
      console.log("JOIN CONFIRMED:", msg);
    });

    console.log("ABOUT TO NAVIGATE"); 
    navigate("/CreateTournamentPage");
  } catch (err) {
    console.error(err);
  }
};
 const handleJoin = async () => {
  try {
    console.log(roomCode)
    if (!roomCode) {
      console.error("Room code required");
      return;
    }

    const room = await joinRoomByCode(roomCode, {
      username: "Player2",
      avatar: "default"
    });

    console.log("JOINED ROOM:", room.id);

    setRoom(room);

    room.onMessage("joined", (msg) => {
      console.log("JOIN CONFIRMED:", msg);
    });

    room.onMessage("player_joined", (msg) => {
      console.log("PLAYER JOINED:", msg);
    });
    navigate("/JoinedTournamentPage");

  } catch (err) {
    console.error(err);
  }
};

  return (
    <>
      <style>{styles}</style>

      <div className="play-panel">

        {/* MODE SELECTOR */}
        <div className="play-mode-selector" onClick={cycleMode}>
          <div className="play-mode-icon">
            <span style={{ fontSize: 18 }}>{mode.icon}</span>
          </div>

          <div className="play-mode-info">
            <div className="play-mode-name">{mode.label}</div>
            <div className="play-mode-sub">{mode.sub}</div>
          </div>
        </div>

        {/* CUSTOM EXPANDABLE PANEL */}
        {showCustom && mode.id === "custom" && (
          <div className="custom-panel">
            <button className="custom-btn create-btn" onClick={handleCreate}>
              Create Room
            </button>

            <input
              className="room-input"
              placeholder="Enter Room Code"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
            />

            <button className="custom-btn join-btn" onClick={handleJoin}>
              Join Room
            </button>
          </div>
        )}

        {/* PLAY BUTTON */}
        <button className="play-btn" onClick={handlePlay}>
          <span className="play-btn-label">PLAY</span>
        </button>

      </div>
    </>
  );
}