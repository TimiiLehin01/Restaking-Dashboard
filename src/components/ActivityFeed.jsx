import React from "react";

export default function ActivityFeed({ items = [] }) {
  return (
    <div>
      <h3>Activity Feed</h3>
      <div className="activity-list" role="log" aria-live="polite">
        {items.length === 0 && (
          <div className="activity-item muted">
            No activity — simulate a stake.
          </div>
        )}
        {items.map((it) => (
          <div key={it.id} className="activity-item">
            {it.text}
          </div>
        ))}
      </div>
    </div>
  );
}
