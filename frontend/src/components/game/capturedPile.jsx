const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@700&display=swap');

  .pile-root {
    position: relative;
    width: 110px;
    height: 150px;
    cursor: pointer;
  }

  .pile-layer {
    position: absolute;
    inset: 0;
    border-radius: 10px;
    border: 2px solid rgba(255,255,255,0.15);
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
    background-image: url('/images/back.png');
    background-size: cover;
    background-position: center;
    box-shadow: 2px 2px 8px rgba(0,0,0,0.4);
  }

  /* stacked offset — bottom card peeks furthest */
  .pile-layer:nth-child(1) { 
    transform: rotate(-6deg) translate(14px, 10px); 
    opacity: 0.7;
    filter: brightness(0.75);
  }
  .pile-layer:nth-child(2) { 
    transform: rotate(3deg) translate(7px, 5px); 
    opacity: 0.85;
    filter: brightness(0.88);
  }
  .pile-layer:nth-child(3) { 
    transform: rotate(-1deg) translate(0px, 0px);
    box-shadow: 4px 6px 16px rgba(0,0,0,0.55);
  }

  /* hover — fan out */
  .pile-root:hover .pile-layer:nth-child(1) { 
    transform: rotate(-12deg) translate(20px, 8px); 
  }
  .pile-root:hover .pile-layer:nth-child(2) { 
    transform: rotate(6deg) translate(12px, 4px); 
  }
  .pile-root:hover .pile-layer:nth-child(3) { 
    transform: rotate(-2deg) translate(0px, -4px);
    box-shadow: 6px 10px 24px rgba(0,0,0,0.65);
  }

  .pile-label {
    position: absolute;
    bottom: -22px;
    left: 50%;
    transform: translateX(-50%);
    font-family: 'Epilogue', serif;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    white-space: nowrap;
    color: rgba(255,255,255,0.35);
  }
`;
export default function CapturedPile({
  variant = "player",
  count = 0,
  pileCount = 0,
  onClick,
  specialCard = null,
}) {
  return (
    <>
      <style>{styles}</style>
      <div className={`pile-root ${variant}`} onClick={onClick}>

        {/* Bottom layer */}
        <div className="pile-layer" />

        {/* Middle layer */}

        {/* Top layer — special card overrides back image */}
        <div
          className="pile-layer"
          style={specialCard ? {
            backgroundImage: `url('/images/${specialCard}.png')`,
          } : {}}
        />
          <div className="pile-layer" />

        <span className="pile-label">Captured Piles</span>
      </div>
    </>
  );
}