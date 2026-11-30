import { Routes, Route } from "react-router-dom";
import CinematicIntro from "./components/CinematicIntro.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <>
      <CinematicIntro />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}
