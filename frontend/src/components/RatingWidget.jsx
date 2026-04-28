import { useState, useEffect, useRef } from "react";

const LABELS = {
  1: "Strongly Disagree",
  2: "Disagree",
  3: "Neutral",
  4: "Agree",
  5: "Strongly Agree",
};

function getSessionId() {
  let id = localStorage.getItem("legislens_session");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("legislens_session", id);
  }
  return id;
}

function AggregateBar({ distribution, count }) {
  return (
    <div className="rating-distribution">
      {[5, 4, 3, 2, 1].map((n) => {
        const pct = count > 0 ? Math.round(((distribution[n] || 0) / count) * 100) : 0;
        return (
          <div key={n} className="dist-row">
            <span className="dist-label">{n}</span>
            <div className="dist-bar-track">
              <div className="dist-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="dist-count">{distribution[n] || 0}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function RatingWidget({ billId }) {
  const [aggregate, setAggregate] = useState({ average: null, count: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } });
  const [userRating, setUserRating] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const sessionId = useRef(getSessionId());

  useEffect(() => {
    fetch(`/api/votes/${billId}?sessionId=${sessionId.current}`)
      .then((r) => r.json())
      .then((data) => {
        setAggregate({ average: data.average, count: data.count, distribution: data.distribution });
        setUserRating(data.userRating);
      });
  }, [billId]);

  async function handleVote(rating) {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/votes/${billId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: sessionId.current, rating }),
      });
      const data = await res.json();
      setAggregate({ average: data.average, count: data.count, distribution: data.distribution });
      setUserRating(data.userRating);
      setShowThanks(true);
      setTimeout(() => setShowThanks(false), 3000);
    } finally {
      setSubmitting(false);
    }
  }

  const activeRating = hovered || userRating;

  return (
    <div className="rating-widget">
      <div className="rating-widget-header">
        <h3 className="rating-title">Do you support this bill?</h3>
        {aggregate.count > 0 && (
          <div className="rating-aggregate-summary">
            <span className="rating-avg">{aggregate.average}<span className="rating-avg-denom">/5</span></span>
            <span className="rating-vote-count">{aggregate.count} {aggregate.count === 1 ? "vote" : "votes"}</span>
          </div>
        )}
      </div>

      <div className="rating-buttons" onMouseLeave={() => setHovered(null)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            className={`rating-btn ${activeRating === n ? "rating-btn-active" : ""} ${activeRating && activeRating > n ? "rating-btn-filled" : ""} ${userRating === n ? "rating-btn-voted" : ""}`}
            onClick={() => handleVote(n)}
            onMouseEnter={() => setHovered(n)}
            disabled={submitting}
            aria-label={`Rate ${n} — ${LABELS[n]}`}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="rating-label-row">
        {activeRating ? (
          <span className="rating-hover-label">{LABELS[activeRating]}</span>
        ) : (
          <>
            <span className="rating-edge-label">Strongly Disagree</span>
            <span className="rating-edge-label">Strongly Agree</span>
          </>
        )}
      </div>

      {showThanks && (
        <p className="rating-thanks">✓ Thanks for voting! You rated this bill {userRating}/5.</p>
      )}
      {userRating && !showThanks && (
        <p className="rating-your-vote">Your vote: <strong>{userRating}/5</strong> — {LABELS[userRating]}. Click any number to update.</p>
      )}

      {aggregate.count > 0 && (
        <AggregateBar distribution={aggregate.distribution} count={aggregate.count} />
      )}
    </div>
  );
}
