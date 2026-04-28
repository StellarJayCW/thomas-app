import { useEffect, useState } from "react";
import BillCard from "../components/BillCard";

const STATUS_ORDER = {
  "Signed into Law": 0,
  "Passed Chamber": 1,
  "In Committee": 2,
  "Proposed": 3,
};

export default function BillList() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/bills")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load bills.");
        return res.json();
      })
      .then((data) => {
        const sorted = [...data].sort(
          (a, b) =>
            (STATUS_ORDER[a.status] ?? 99) - (STATUS_ORDER[b.status] ?? 99)
        );
        setBills(sorted);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="page-state container">
        <div className="loading-spinner" />
        <p>Loading bills...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-state container">
        <p className="error-message">⚠️ {error}</p>
      </div>
    );
  }

  return (
    <div className="bill-list-page">
      <div className="container">
        <div className="page-hero">
          <h1 className="page-hero-title">Bills in Focus</h1>
          <p className="page-hero-sub">
            Five bills shaping American life right now — explained in plain English,
            with real-world impact breakdowns and your comments.
          </p>
        </div>
        <div className="bills-grid">
          {bills.map((bill) => (
            <BillCard key={bill.id} bill={bill} />
          ))}
        </div>
      </div>
    </div>
  );
}
