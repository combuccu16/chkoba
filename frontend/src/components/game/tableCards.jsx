import Card from "./card";

const styles = `
  .table-cards-root {
    display: grid;
    grid-template-columns: repeat(4, 96px);
    grid-template-rows: repeat(2, auto);
    gap: 14px;
    align-items: center;
    justify-items: center;
    max-height: 320px;
    overflow-y: auto;
    padding-right: 4px;
    scrollbar-width: none;
  }

  .table-cards-root::-webkit-scrollbar {
    display: none;
  }
`;
const DEFAULT_ROTATIONS = [2, -3, 1, -1, 3, -2];

/**
 * TableCards
 * @param {Array} cards - array of { rank, suit, rotate? }
 */
export default function TableCards({ cards = [] }) {
  return (
    <>
      <style>{styles}</style>
      <div className="table-cards-root">
        {cards.map((card, i) => (
          <Card
            key={i}
            rank={card.rank}
            suit={card.suit}
            isHidden={false}
            hoverable={false}
            rotate={card.rotate ?? DEFAULT_ROTATIONS[i % DEFAULT_ROTATIONS.length]}
            size="md"
          />
        ))}
      </div>
    </>
  );
}