import logo from "./logo.svg";
import "./App.css";
import TrafficSignals from "./components/TrafficSignals";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<TrafficSignals />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
