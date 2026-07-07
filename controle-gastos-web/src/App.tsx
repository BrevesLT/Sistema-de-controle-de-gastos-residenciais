import { Routes, Route } from "react-router-dom";
import Pessoas from "./pages/Pessoas";
import Transacoes from "./pages/Transacoes";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="content">
        <Routes>
          <Route path="/" element={<h1>Dashboard</h1>} />
          <Route path="/transacoes" element={<Transacoes />} />
          <Route path="/pessoas" element={<Pessoas />} />
          <Route path="/relatorios" element={<h1>Relatórios</h1>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
