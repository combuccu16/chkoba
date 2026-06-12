import { useState } from "react";
import PlayerCountSelector from "../components/hostGame/playerCounterSelector";
import { TournamentBracket } from "../components/hostGame/tournamentBracket";
import { TournamentHeader } from "../components/hostGame/tournamentHeader";
import { useColyseus } from "../context/colyseusContext.tsx";
import { useNavigate } from "react-router-dom";

const baseStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@700;800;900&family=Lexend:wght@400;700&family=Be+Vietnam+Pro:wght@400;500&family=Material+Symbols+Outlined:wght,FILL@400,0&display=swap');

  .tl-page {
    min-height: 100vh;
    background: radial-gradient(ellipse at 60% 40%, #2d5a27 0%, #1a3d17 50%, #0f2410 100%);
    font-family: 'Be Vietnam Pro', sans-serif;
    color: #e1e3e4;
    display: flex;
    flex-direction: column;
  }

  .tl-main {
    flex: 1;
    padding: 28px 24px 48px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
`;

export function CreateTournamentPage() {
  const [playerCount, setPlayerCount] = useState(2);
  const navigate = useNavigate();
  const { room } = useColyseus();

  const handleStartTournament = () => {
    if (!room) {
      console.error("No room connected");
      return;
    }

    room.send("start_tournament", { playerCount });

    room.state.listen("status", (currentStatus) => {
      if (currentStatus === "TOURNAMENT_SETUP") {
        console.log("Backend updated! Navigating...");
        navigate("/JoinedTournamentPage");
      }
    });
  };

  return (
    <>
      <style>{baseStyles}</style>
      <div className="tl-page">
        <TournamentHeader onAction={handleStartTournament} />
        <main className="tl-main">
          <PlayerCountSelector value={playerCount} onChange={setPlayerCount} />
          <TournamentBracket playerCount={playerCount} />
        </main>
      </div>
    </>
  );
}