import { Routes, Route } from "react-router-dom";
import Pessoas from "./pages/Pessoas";
import Transacoes from "./pages/Transacoes";
import Relatorios from "./pages/Relatorios";
import Sidebar from "./components/Sidebar";

import './App.css';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="content">
        <Routes>
          <Route path="/transacoes" element={<Transacoes />} />
          <Route path="/pessoas" element={<Pessoas />} />
          <Route path="/relatorios" element={<Relatorios />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
