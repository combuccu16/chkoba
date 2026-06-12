import Hand from "../components/game/hand";
import TableCards from "../components/game/tableCards";
import DrawDeck from "../components/game/drawDeck";
import CapturedPile from "../components/game/capturedPile";
import PlayerInfo from "../components/game/playerInfo";
const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }

  .table-root {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background: radial-gradient(circle, #2d5a27 0%, #1e3d1a 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 32px 48px;
    position: relative;
  }

  /* TOP ROW */
  .table-top {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    position: relative;
  }

  .table-top-center {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 0;
  }

  /* CENTER */
  .table-center {
    flex: 1;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 64px;
    position: relative;
  }

  .table-deck-wrap {
    position: absolute;
    left: 0;
  }

  /* BOTTOM ROW */
  .table-bottom {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    position: relative;
  }

  .table-bottom-center {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 6px;
    transition: transform 0.3s ease;
  }

  .table-bottom-center:hover {
    transform: translateX(-50%) translateY(-8px);
  }
`;

/**
 * GameTable — composes all game components
 *
 * @param {object} opponent  - { name, avatarSrc, level, captures, handCount, pileCount }
 * @param {object} player    - { name, avatarSrc, level, captures, cards: [{rank,suit}], pileCount }
 * @param {Array}  tableCards - [{ rank, suit }]
 * @param {number} deckRemaining
 */
export default function GameTable({
  opponent = {
    name: "Maestro",
    level: 12,
    captures: 14,
    handCount: 3,
    pileCount: 0,
  },
  player = {
    name: "Pro Player",
    level: 24,
    captures: 18,
    pileCount: 3,
    cards: [
      { rank: "8", suit: "diamonds" },
      { rank: "K", suit: "hearts" },
      { rank: "J", suit: "spades" },
    ],
  },
  tableCards = [
    { rank: "7",  suit: "hearts" },
    { rank: "10", suit: "diamonds" },
    { rank: "A",  suit: "spades" },
    { rank: "4",  suit: "diamonds" },
    { rank: "7",  suit: "hearts" },
    { rank: "10", suit: "diamonds" },
    { rank: "A",  suit: "spades" },
    { rank: "4",  suit: "diamonds" },
    { rank: "A",  suit: "spades" },
    { rank: "4",  suit: "diamonds" },
  ],
  deckRemaining = 24,
}) {
  return (
    <>
      <style>{styles}</style>
      <div className="table-root">

        {/* TOP ROW */}
        <div className="table-top">
          {/* Opponent info — top left */}
          <PlayerInfo
            variant="opponent"
            name={opponent.name}
            level={opponent.level}
            captures={opponent.captures}
            avatarSrc={opponent.avatarSrc}
            avatarSize={80}
          />

          {/* Opponent hand — top center */}
          <div className="table-top-center">
            <Hand isHidden count={opponent.handCount} size="md" />
          </div>

          {/* Opponent captured pile — top right */}
          <CapturedPile
            variant="opponent"
            count={opponent.captures}
            pileCount={opponent.pileCount}
          />
        </div>

        {/* CENTER */}
        <div className="table-center">
          {/* Draw deck — absolute left */}
          <div className="table-deck-wrap">
            <DrawDeck remaining={deckRemaining} />
          </div>

          {/* Table cards — center felt */}
          <TableCards cards={tableCards} />
        </div>

        {/* BOTTOM ROW */}
        <div className="table-bottom">
          {/* Player info — bottom left */}
          <PlayerInfo
            variant="player"
            name={player.name}
            level={player.level}
            captures={player.captures}
            avatarSrc={player.avatarSrc}
            avatarSize={96}
          />

          {/* Player hand — bottom center, hoverable */}
          <div className="table-bottom-center">
            <Hand
              cards={player.cards}
              isHidden={false}
              size="lg"
            />
          </div>

          {/* Player captured pile — bottom right */}
          <CapturedPile
            variant="player"
            count={player.captures}
            pileCount={player.pileCount}
            specialCard={"7_dinari"}
          />
        </div>

      </div>
    </>
  );
}