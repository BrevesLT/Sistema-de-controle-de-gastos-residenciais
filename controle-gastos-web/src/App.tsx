import { Routes, Route } from "react-router-dom";
import Pessoas from "./pages/Pessoas";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Pessoas />} />
    </Routes>
  );
}

export default App;