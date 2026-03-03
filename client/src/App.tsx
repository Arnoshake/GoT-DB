import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TreePage from "./pages/TreePage";

export default function App() {
  return (
    <div className="flex h-full flex-col bg-slate-950">
      <Navbar />
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tree" element={<TreePage />} />
          <Route path="/tree/:characterId" element={<TreePage />} />
        </Routes>
      </main>
    </div>
  );
}
