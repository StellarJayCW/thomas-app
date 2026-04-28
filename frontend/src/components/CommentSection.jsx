import { useState } from "react";

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function CommentSection({ billId, comments, onNewComment }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!text.trim()) {
      setError("Please enter a comment before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/comments/${billId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), text: text.trim() }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit comment.");
      }

      const newComment = await res.json();
      onNewComment(newComment);
      setName("");
      setText("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="comment-section">
      <h2 className="section-heading">Public Comments</h2>

      <div className="comment-form-wrapper">
        <h3 className="form-heading">Share Your Thoughts</h3>
        <form className="comment-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="comment-name" className="form-label">
              Your Name <span className="optional-label">(optional)</span>
            </label>
            <input
              id="comment-name"
              type="text"
              className="form-input"
              placeholder="Enter your name or leave blank to post anonymously"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
            />
          </div>
          <div className="form-group">
            <label htmlFor="comment-text" className="form-label">
              Comment <span className="required-label">*</span>
            </label>
            <textarea
              id="comment-text"
              className={`form-textarea ${error ? "form-textarea-error" : ""}`}
              placeholder="What do you think about this bill? How does it affect you or your community?"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (error) setError("");
              }}
              rows={4}
              maxLength={2000}
            />
            {error && <p className="form-error">{error}</p>}
            <p className="char-count">{text.length} / 2000</p>
          </div>
          <button
            type="submit"
            className="submit-btn"
            disabled={submitting}
          >
            {submitting ? "Posting..." : "Post Comment"}
          </button>
          {submitted && (
            <p className="submit-success">✓ Your comment has been posted. Thank you!</p>
          )}
        </form>
      </div>

      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="empty-comments">
            <span className="empty-icon">💬</span>
            <p className="empty-title">Be the first to share your thoughts on this bill.</p>
            <p className="empty-sub">Your comment will appear here after posting.</p>
          </div>
        ) : (
          <>
            <p className="comment-count-label">
              {comments.length} {comments.length === 1 ? "comment" : "comments"}
            </p>
            {[...comments].reverse().map((comment) => (
              <article key={comment.id} className="comment-item">
                <div className="comment-meta">
                  <span className="comment-author">{comment.name}</span>
                  <span className="comment-time">{formatDate(comment.timestamp)}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </article>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
