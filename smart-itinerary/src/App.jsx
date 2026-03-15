import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Planner from "./pages/Planner";
import ItineraryView from "./pages/ItineraryView";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plan" element={<Planner />} />
        <Route path="/itinerary" element={<ItineraryView />} />
      </Routes>
    </Router>
  );
}

export default App;