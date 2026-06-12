import TopNavigation from '../components/lobby/topNavigation';
import LevelCard from '../components/lobby/levelCardComponent';
import PlayPanel from '../components/lobby/playPannel';
export default function Lobby() {

  return (
    <div style={{ background: '#0a1520', minHeight: '100vh' }}>
      <TopNavigation activeTab="LOBBY" currency={550} onTabChange={console.log} />
      <div style={{marginTop  : "20px" , marginLeft : "15px"}}>

      <LevelCard level={5} xp={320} xpRequired={1000} />
      </div>

      <div style={{ position: 'fixed', bottom: '32px', right: '32px', zIndex: 100 }}>
        <PlayPanel defaultMode="solo" onPlay={null} />
      </div>
    </div>
  );
}