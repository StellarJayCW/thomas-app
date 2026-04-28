const SENTIMENT_CONFIG = {
  positive: { indicator: "🟢", label: "Positive impact", className: "impact-positive" },
  negative: { indicator: "🔴", label: "Negative impact", className: "impact-negative" },
  mixed: { indicator: "🟡", label: "Mixed impact", className: "impact-mixed" },
};

const GROUP_ICONS = {
  "Taxpayers": "💰",
  "High Earners": "🏛️",
  "Medicaid": "🏥",
  "SNAP": "🛒",
  "Border": "🚧",
  "Immigrants": "🌎",
  "Military": "🎖️",
  "Federal Workers": "🏢",
  "Americans": "🇺🇸",
  "Education": "📚",
  "University": "🎓",
  "Smaller Tech": "💡",
  "Big Tech": "🖥️",
  "Children": "👨‍👩‍👧",
  "State": "🏛️",
  "Creators": "🎬",
  "AI Companies": "🤖",
  "Civil Liberties": "⚖️",
  "Retired Teachers": "📖",
  "Firefighters": "🚒",
  "Social Security": "📊",
  "Current Workers": "👷",
};

function getIcon(group) {
  for (const [key, icon] of Object.entries(GROUP_ICONS)) {
    if (group.includes(key)) return icon;
  }
  return "👥";
}

export default function ImpactCard({ group, sentiment, description }) {
  const config = SENTIMENT_CONFIG[sentiment] || SENTIMENT_CONFIG.mixed;
  const icon = getIcon(group);

  return (
    <div className={`impact-card ${config.className}`}>
      <div className="impact-card-header">
        <span className="impact-icon">{icon}</span>
        <div className="impact-meta">
          <h3 className="impact-group">{group}</h3>
          <span className="impact-sentiment">
            {config.indicator} {config.label}
          </span>
        </div>
      </div>
      <p className="impact-description">{description}</p>
    </div>
  );
}
