import { PlayerCard } from "./playerCard";
import { useEffect , useState } from "react";
import { getSortedPlayers } from "../../services/connect.js";
import { useColyseus } from "../../context/colyseusContext.tsx"
const styles = `
  .bracket-wrap {
    width: 100%;
    background: rgba(10,15,20,0.55);
    border: 2px solid rgba(255,255,255,0.07);
    border-radius: 18px;
    padding: 80px 40px;
    backdrop-filter: blur(10px);
    box-sizing: border-box;
    overflow-x: auto;
    display: block; 
    text-align: center;
  }

  .bracket-inner {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 100%;
    margin: 0 auto;
    padding: 20px;
    gap: 40px; /* Space between columns since connectors are gone */
  }

  .bracket-col {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    min-width: 180px;
    align-self: stretch;
    gap: 16px;
  }

  /* ── CENTER TROPHY ── */
  .final-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    width: 140px;
  }

  .final-trophy {
    width: 90px; height: 90px;
    border-radius: 16px;
    border: 2px solid rgba(249,115,22,0.4);
    background: radial-gradient(circle, rgba(249,115,22,0.15) 0%, rgba(0,0,0,0.4) 100%);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 25px rgba(249,115,22,0.1);
  }

  .bracket-wrap::-webkit-scrollbar { height: 8px; }
  .bracket-wrap::-webkit-scrollbar-thumb { background: #f97316; border-radius: 10px; }
`;

function RecursiveLeft({ count, players = [] }) {

  const isFinalStage = count === 1;
  const currentColumn = (
    <div className="bracket-col">
      {Array.from({ length: count }).map((_, i) => (
        <PlayerCard key={i} {...(players[i] || { isWaiting: true })} />
      ))}
    </div>
  );

  if (isFinalStage) return currentColumn;

  return (
    <>
      {currentColumn}
      <RecursiveLeft count={count / 2} players={[]} />
    </>
  );
}

function RecursiveRight({ count, players = [] }) {
  const isFinalStage = count === 1;
  const currentColumn = (
    <div className="bracket-col">
      {Array.from({ length: count }).map((_, i) => (
        <PlayerCard key={i} {...(players[i] || { isWaiting: true })} flipped />
      ))}
    </div>
  );

  if (isFinalStage) return currentColumn;

  return (
    <>
      <RecursiveRight count={count / 2} players={[]} />
      {currentColumn}
    </>
  );
}

export function TournamentBracket({playerCount ,  room }) {
  const [livePlayers, setLivePlayers] = useState([]);

  useEffect(() => {
    if (!room) return;

    const handleSync = (state) => {
      if (!state?.players) return;
      const sorted = getSortedPlayers(state.players, room.sessionId);
      setLivePlayers(sorted);
    };

    room.onStateChange(handleSync);

    room.onStateChange.once((state) => {
      if (state?.players) {
        state.players.onAdd = () => handleSync(room.state);
        state.players.onRemove = () => handleSync(room.state);
      }
    });

    if (room.state) handleSync(room.state);

    return () => {
      room.onStateChange.remove(handleSync);
      if (room.state?.players) {
        room.state.players.onAdd = undefined;
        room.state.players.onRemove = undefined;
      }
    };
  }, [room]);

  const half = playerCount / 2;

  // Build left and right slot arrays, filled with real players or empty
  const leftPlayers = Array.from({ length: half }, (_, i) => livePlayers[i] || { isWaiting: true });
  const rightPlayers = Array.from({ length: half }, (_, i) => livePlayers[half + i] || { isWaiting: true });

  return (
    <>
      <style>{styles}</style>
      <div className="bracket-wrap">
        <div className="bracket-inner">
          <RecursiveLeft count={half} players={leftPlayers} />
          <div className="final-center">
            <div className="final-trophy">🏆</div>
          </div>
          <RecursiveRight count={half} players={rightPlayers} />
        </div>
      </div>
    </>
  );
}