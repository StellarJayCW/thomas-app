import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BillList from "./pages/BillList";
import BillDetail from "./pages/BillDetail";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<BillList />} />
          <Route path="/bill/:id" element={<BillDetail />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>
            LegisLens &mdash; Making legislation legible for everyone.
            Bill data is for educational purposes.
          </p>
        </div>
      </footer>
    </div>
  );
}
