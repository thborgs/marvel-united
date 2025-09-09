import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import HeroDetail from "./HeroDetail";
import "./styles.css"

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Página inicial */}
        <Route path="/" element={<Home />} />

        {/* Página de detalhes de cada herói */}
        <Route path="/hero/:name" element={<HeroDetail />} />
      </Routes>
    </Router>
  );
}
