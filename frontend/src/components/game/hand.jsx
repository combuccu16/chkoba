import Card from "./card";

const styles = `
  .hand-root {
    display: flex;
    align-items: flex-end;
    position: relative;
  }

  .hand-root.player {
    transition: transform 0.3s ease;
  }

  .hand-root.player:hover {
    transform: translateY(-8px);
  }
`;

const ROTATIONS = {
  3: [-10, 0, 10],
  2: [-6,  6],
  1: [0],
  4: [-12, -4, 4, 12],
};

/**
 * Hand
 * @param {Array}   cards      - array of { rank, suit } — ignored when isHidden=true
 * @param {boolean} isHidden   - render card backs (opponent's hand)
 * @param {number}  count      - how many hidden cards to show (used when isHidden=true)
 * @param {string}  size       - "sm" | "md" | "lg"
 * @param {function} onCardClick(index)
 */
export default function Hand({
  cards = [],
  isHidden = false,
  count = 3,
  size = "lg",
  onCardClick,
}) {
  const cardCount = isHidden ? count : cards.length;
  const rotations = ROTATIONS[cardCount] ?? cards.map((_, i) => (i - (cardCount - 1) / 2) * 8);

  // overlap spacing — negative margin pulls cards together
  const overlapPx = size === "lg" ? -40 : size === "md" ? -28 : -20;

  return (
    <>
      <style>{styles}</style>
      <div className={`hand-root${!isHidden ? " player" : ""}`}>
        {Array.from({ length: cardCount }).map((_, i) => {
          const card = isHidden ? {} : (cards[i] ?? {});
          return (
            <Card
              key={i}
              rank={card.rank}
              suit={card.suit}
              isHidden={isHidden}
              hoverable={!isHidden}
              rotate={rotations[i] ?? 0}
              size={size}
              style={i > 0 ? { marginLeft: overlapPx } : {}}
              onClick={() => onCardClick?.(i)}
            />
          );
        })}
      </div>
    </>
  );
}