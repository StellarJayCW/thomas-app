import { Link } from "react-router-dom";

const STATUS_CONFIG = {
  "Signed into Law": { className: "badge-signed", label: "Signed into Law" },
  "Passed Chamber": { className: "badge-passed", label: "Passed Chamber" },
  "In Committee": { className: "badge-committee", label: "In Committee" },
  "Proposed": { className: "badge-proposed", label: "Proposed" },
};

function MiniRating({ votes }) {
  if (!votes || votes.count === 0) return null;
  const filled = Math.round(votes.average);
  return (
    <span className="card-rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`card-pip ${n <= filled ? "card-pip-filled" : ""}`} />
      ))}
      <span className="card-rating-text">{votes.average}/5 ({votes.count})</span>
    </span>
  );
}

export default function BillCard({ bill }) {
  const statusConfig = STATUS_CONFIG[bill.status] || { className: "badge-default", label: bill.status };

  return (
    <Link to={`/bill/${bill.id}`} className="bill-card-link">
      <article className="bill-card">
        <div className="bill-card-header">
          <span className="bill-number">{bill.number}</span>
          <span className={`status-badge ${statusConfig.className}`}>{statusConfig.label}</span>
        </div>
        <h2 className="bill-card-title">{bill.title}</h2>
        <p className="bill-card-summary">{bill.oneLiner}</p>
        <div className="bill-card-footer">
          <span className="bill-sponsor">Sponsor: {bill.sponsor}</span>
          <div className="card-footer-right">
            <MiniRating votes={bill.votes} />
            <span className="bill-comment-count">
              💬 {bill.commentCount === 1 ? "1 comment" : `${bill.commentCount} comments`}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
