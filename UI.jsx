import React from "react";
import { EmptyIcon, CloseIcon } from "./Icons";

export function Card({ children, className = "" }) {
  return <section className={"card " + className}>{children}</section>;
}

export function ProgressBar({ value, max = 100 }) {
  const pct = Math.min(100, Math.max(0, max ? (value / max) * 100 : 0));
  return (
    <div className="progress">
      <div className="progress-bar-inner" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Empty({ text, action }) {
  return (
    <div className="empty">
      <div className="empty-icon-container">
        <EmptyIcon size={32} className="empty-icon-svg" />
      </div>
      <strong>{text}</strong>
      {action}
    </div>
  );
}

export function Modal({ title, children, onClose }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={e => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <CloseIcon size={18} />
          </button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}
