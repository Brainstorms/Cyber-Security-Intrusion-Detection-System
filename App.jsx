import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import PredictionPanel from "./components/PredictionPanel";
import MetricsPanel from "./components/MetricsPanel";
import AttackDistribution from "./components/AttackDistribution";
import FeatureImportance from "./components/FeatureImportance";
import TrafficSimulator from "./components/TrafficSimulator";

const PAGES = {
  prediction: PredictionPanel,
  simulator: TrafficSimulator,
  metrics: MetricsPanel,
  attacks: AttackDistribution,
  features: FeatureImportance,
};

function App() {
  const [page, setPage] = useState("prediction");
  const ActivePage = PAGES[page];

  return (
    <div className="app-layout">
      <Sidebar active={page} onNavigate={setPage} />
      <div className="main-area">
        <Header />
        <main className="content">
          <ActivePage />
        </main>
      </div>
    </div>
  );
}

export default App;
