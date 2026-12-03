import { useEffect, useRef } from "react";
export default function Modal({ title, onClose, children, className = "", backdropDecoration = null }) {
  const panelRef = useRef(null);
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", onKeyDown); };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      {backdropDecoration && (
        <div className="modal-backdrop-decoration" aria-hidden="true">
          {backdropDecoration}
        </div>
      )}
      <section
        ref={panelRef}
        tabIndex={-1}
        className={`modal-panel ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {children}
      </section>
    </div>
  );
}
