import { useEffect, useRef } from "react";
export default function Modal({ title, onClose, children, className = "", backdropDecoration = null, showCloseButton = true }) {
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKeyDown);
    (showCloseButton ? closeRef.current : panelRef.current)?.focus();
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", onKeyDown); };
  }, [onClose, showCloseButton]);
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      {backdropDecoration && (
        <div className="modal-backdrop-decoration" aria-hidden="true">
          {backdropDecoration}
        </div>
      )}
      <section
        ref={panelRef}
        tabIndex={showCloseButton ? undefined : -1}
        className={`modal-panel ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {showCloseButton && <button ref={closeRef} type="button" className="modal-close" aria-label="關閉視窗" onClick={onClose}>×</button>}
        {children}
      </section>
    </div>
  );
}
