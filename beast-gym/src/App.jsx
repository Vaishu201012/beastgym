import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CoachDetailPage from "./pages/CoachDetailPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/coach" element={<CoachDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
