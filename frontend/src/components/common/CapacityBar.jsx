import React from "react";

export default function CapacityBar({ current, max }) {
  const percent = max > 0 ? Math.min(100, (current / max) * 100) : 0;

  let barColor = "#4caf50";
  if (percent >= 90) barColor = "#f44336";
  else if (percent >= 70) barColor = "#ff9800";

  return (
    <div className="capacity-bar-wrapper">
      <div className="capacity-bar-track">
        <div
          className="capacity-bar-fill"
          style={{ width: `${percent}%`, backgroundColor: barColor }}
        />
      </div>
      <span className="capacity-bar-label">
        {current} / {max} kg ({percent.toFixed(0)}%)
      </span>
    </div>
  );
}