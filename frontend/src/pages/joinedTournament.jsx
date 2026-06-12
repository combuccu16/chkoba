import { useState } from "react";
import { LobbyCode } from "../components/hostGame/lobbyCode";
import { TournamentBracket } from "../components/hostGame/tournamentBracket";
import { TournamentHeader } from "../components/hostGame/tournamentHeader";
import { useColyseus } from "../context/colyseusContext.tsx";
import { useEffect } from "react";
import { isGameReady } from "../services/connect.js";
import { useNavigate } from "react-router-dom";
const baseStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@700;800;900&family=Lexend:wght@400;700&family=Be+Vietnam+Pro:wght@400;500&family=Material+Symbols+Outlined:wght,FILL@400,0&display=swap');
 
  .ms { font-family: 'Material Symbols Outlined'; font-variation-settings: 'FILL' 0, 'wght' 400; font-size: inherit; line-height: 1; }
 
  .tl-page {
    min-height: 100vh;
    background: radial-gradient(ellipse at 60% 40%, #2d5a27 0%, #1a3d17 50%, #0f2410 100%);
    font-family: 'Be Vietnam Pro', sans-serif;
    color: #e1e3e4;
    display: flex;
    flex-direction: column;
  }
 

  
 
  /* MAIN */
  .tl-main {
  flex: 1;
  padding: 28px 48px 48px; /* ← increase left/right padding from 24px to 48px */
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
 
  /* ── LOBBY CODE ── */
  .lobby-code-wrap {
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
    gap: 10px;
    backdrop-filter: blur(12px);
  }
  .lobby-code-label {
    font-family: 'Lexend', sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
  }
  .lobby-code-row { display: flex; align-items: center; gap: 10px; }
  .lobby-code-value {
    font-family: 'Epilogue', serif;
    font-size: 26px;
    font-weight: 900;
    letter-spacing: 6px;
    color: #f97316;
    background: rgba(0,0,0,0.5);
    border: 1px solid rgba(249,115,22,0.3);
    border-radius: 8px;
    padding: 6px 20px;
  }
  .lobby-code-copy {
    width: 36px; height: 36px;
    background: rgba(249,115,22,0.12);
    border: 1px solid rgba(249,115,22,0.25);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    color: #f97316;
    cursor: pointer;
    transition: all 0.15s;
    font-size: 18px;
  }
  .lobby-code-copy:hover { background: rgba(249,115,22,0.22); }
  .lobby-code-copy.copied { background: rgba(34,197,94,0.15); border-color: rgba(34,197,94,0.3); color: #4ade80; }
 
  

 


`;

export function JoinedTournamentPage() {
  const { room } = useColyseus();
  const [lobbyCode , setLobbyCode] = useState("");
  const [playerCount, setPlayerCount] = useState(2);
  const [gameReady , setGameReady] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    if (!room) return;
    console.log(room , "lala")
    // Read initial state
    setPlayerCount(room.state.playerCount);
    setLobbyCode(room.state.roomCode);
    // Listen for state changes
    room.state.listen("playerCount", (value) => {
      setPlayerCount(value);
    setGameReady(isGameReady(room))
    });
  }, [room]);
 
  const hanldeCreation = () => {
  if (gameReady) {
    room.send("startGame");  
  }
};

  room.state.listen("status", (value) => {
    if (value === "PLAYING") {
      navigate("/game");
    }
  });
  return (
    <>
      <style>{baseStyles}</style>
      <div className="tl-page">
        <TournamentHeader gameReady={gameReady} actionLabel={"Start Game"} onAction={hanldeCreation} ></TournamentHeader>
 
        <main className="tl-main">
          <LobbyCode code={lobbyCode} />
          <TournamentBracket playerCount={playerCount} room={room} />
        </main>
      </div>
    </>
  );
}