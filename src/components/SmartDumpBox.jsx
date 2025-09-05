import React, { useState } from "react";
import "../css/SmartDumpBox.css";

export default function SmartDumpBox({ items = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const renderItem = (item, index) => {
    if (typeof item === "string") {
      if (item.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
        // Image URL
        return <img src={item} alt={`item-${index}`} className="sdb-image" />;
      } else {
        // Treat as iframe URL
        return (
          <iframe
            src={item}
            title={`iframe-${index}`}
            className="sdb-iframe"
            allowFullScreen
          />
        );
      }
    }
    // React element
    return <div className="sdb-element">{item}</div>;
  };

  if (items.length === 0) {
    return <div className="sdb-empty">No items to display</div>;
  }

  return (
    <div className="smart-dumpbox">
      <button className="sdb-btn left" onClick={prev}>
        ◀
      </button>
      <div className="sdb-content">{renderItem(items[currentIndex], currentIndex)}</div>
      <button className="sdb-btn right" onClick={next}>
        ▶
      </button>
    </div>
  );
}
