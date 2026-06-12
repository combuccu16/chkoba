import Lobby from "./pages/lobby";
import GameTable from "./pages/gameTable";
import { JoinedTournamentPage } from "./pages/joinedTournament";
import { CreateTournamentPage } from "./pages/createTournament";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ColyseusProvider } from "./context/colyseusContext.tsx";
function App() {
  return (
    <ColyseusProvider>
  <Router>
    <Routes>
       <Route path="/" element={<Lobby />} />
       <Route path="/game" element={<GameTable />} />
       <Route path="/JoinedTournamentPage" element={<JoinedTournamentPage />} />
       <Route path="/CreateTournamentPage" element={<CreateTournamentPage />} />
    </Routes>
  </Router>
</ColyseusProvider>

  );
}

export default App;
