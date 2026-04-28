import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ImpactCard from "../components/ImpactCard";
import CommentSection from "../components/CommentSection";
import RatingWidget from "../components/RatingWidget";

const STATUS_CONFIG = {
  "Signed into Law": { className: "badge-signed", label: "Signed into Law" },
  "Passed Chamber": { className: "badge-passed", label: "Passed Chamber" },
  "In Committee": { className: "badge-committee", label: "In Committee" },
  "Proposed": { className: "badge-proposed", label: "Proposed" },
};

export default function BillDetail() {
  const { id } = useParams();
  const [bill, setBill] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetch(`/api/bills/${id}`).then((r) => {
        if (!r.ok) throw new Error("Bill not found.");
        return r.json();
      }),
      fetch(`/api/comments/${id}`).then((r) => r.json()),
    ])
      .then(([billData, commentData]) => {
        setBill(billData);
        setComments(commentData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  function handleShare() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  function handleNewComment(comment) {
    setComments((prev) => [...prev, comment]);
  }

  if (loading) {
    return (
      <div className="page-state container">
        <div className="loading-spinner" />
        <p>Loading bill details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-state container">
        <p className="error-message">⚠️ {error}</p>
        <Link to="/" className="back-link">← Back to all bills</Link>
      </div>
    );
  }

  const statusConfig = STATUS_CONFIG[bill.status] || { className: "badge-default", label: bill.status };

  return (
    <div className="bill-detail-page">
      <div className="container">
        <Link to="/" className="back-link">← Back to all bills</Link>

        <article className="bill-detail">
          {/* Bill Header */}
          <header className="bill-header">
            <div className="bill-header-top">
              <span className="bill-number-detail">{bill.number}</span>
              <span className={`status-badge ${statusConfig.className}`}>{statusConfig.label}</span>
            </div>
            <h1 className="bill-detail-title">{bill.title}</h1>
            <div className="bill-meta-row">
              <div className="bill-meta-item">
                <span className="meta-label">Sponsor</span>
                <span className="meta-value">{bill.sponsor}</span>
              </div>
              <div className="bill-meta-item">
                <span className="meta-label">Introduced</span>
                <span className="meta-value">{bill.introduced}</span>
              </div>
              <div className="bill-meta-item">
                <span className="meta-label">Status</span>
                <span className="meta-value">{bill.status}</span>
              </div>
            </div>
            <div className="header-actions">
              <button
                className={`share-btn ${copied ? "share-btn-copied" : ""}`}
                onClick={handleShare}
              >
                {copied ? "✓ Link copied!" : "🔗 Share this bill"}
              </button>
              {bill.sourceUrl && (
                <a
                  href={bill.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="source-btn"
                >
                  📄 Read full bill text ↗
                </a>
              )}
            </div>
          </header>

          {/* Plain English Summary */}
          <section className="bill-section">
            <h2 className="section-heading">Plain English Summary</h2>
            <div className="summary-content">
              {bill.summary.map((paragraph, i) => (
                <p key={i} className="summary-paragraph">{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Real-Life Impact */}
          <section className="bill-section">
            <h2 className="section-heading">Real-Life Impact</h2>
            <p className="section-sub">How this bill affects different groups of people.</p>
            <div className="impact-grid">
              {bill.impacts.map((impact, i) => (
                <ImpactCard
                  key={i}
                  group={impact.group}
                  sentiment={impact.sentiment}
                  description={impact.description}
                />
              ))}
            </div>
          </section>

          {/* Agreement Rating */}
          <section className="bill-section">
            <h2 className="section-heading">Public Agreement Rating</h2>
            <p className="section-sub">Rate your level of support for this bill on a scale of 1–5.</p>
            <RatingWidget billId={bill.id} />
          </section>

          {/* Comments */}
          <CommentSection
            billId={bill.id}
            comments={comments}
            onNewComment={handleNewComment}
          />
        </article>
      </div>
    </div>
  );
}
