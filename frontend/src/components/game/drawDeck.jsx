const styles = `
  .deck-root {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .deck-stack {
    position: relative;
    width: 88px;
    height: 128px;
  }

  .deck-layer {
    position: absolute;
    width: 88px;
    height: 128px;
    border-radius: 8px;
    background-image: url('/images/back.png');
    background-size: cover;
    background-position: center;
  }

  .deck-layer:nth-child(1) { transform: translate(-4px, 4px); filter: brightness(0.6); }
  .deck-layer:nth-child(2) { transform: translate(-2px, 2px); filter: brightness(0.8); }
  .deck-layer:nth-child(3) { filter: drop-shadow(3px 5px 4px rgba(0,0,0,0.6)); }
`;

export default function DrawDeck({ remaining = 24 }) {
  return (
    <>
      <style>{styles}</style>
      <div className="deck-root">
        <div className="deck-stack">
          <div className="deck-layer" />
          <div className="deck-layer" />
          <div className="deck-layer" />
        </div>
      </div>
    </>
  );
}