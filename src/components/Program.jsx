import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { pieces } from "../data/content.js";
import leaf1 from "../assets/leaf/leaf_1.png";
import wind1 from "../assets/wind/wind_1.png";
import FallingLeaves from "./FallingLeaves.jsx";
import Modal from "./Modal.jsx";

function ScrollableDescription({ text }) {
  const descriptionRef = useRef(null);
  const idleTimerRef = useRef(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [thumb, setThumb] = useState({ height: 0, offset: 0 });

  const updateThumb = (element) => {
    const trackHeight = Math.max(element.clientHeight - 4, 0);
    const maxScroll = element.scrollHeight - element.clientHeight;
    const height = Math.min(
      trackHeight,
      Math.max(24, trackHeight * element.clientHeight / element.scrollHeight),
    );
    const offset = maxScroll > 0
      ? element.scrollTop / maxScroll * (trackHeight - height)
      : 0;
    setThumb({ height, offset });
  };

  useLayoutEffect(() => {
    const element = descriptionRef.current;
    if (element) updateThumb(element);
    return () => window.clearTimeout(idleTimerRef.current);
  }, [text]);

  const handleScroll = (event) => {
    updateThumb(event.currentTarget);
    setIsScrolling(true);
    window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => setIsScrolling(false), 700);
  };

  return (
    <div className={`piece-description-scroll${isScrolling ? " is-scrolling" : ""}`}>
      <div ref={descriptionRef} className="piece-description" onScroll={handleScroll}>
        {text}
      </div>
      <div className="piece-scrollbar" aria-hidden="true">
        <span
          className="piece-scrollbar-thumb"
          style={{ height: `${thumb.height}px`, transform: `translateY(${thumb.offset}px)` }}
        />
      </div>
    </div>
  );
}

export default function Program() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="program" className="program-section section-spacing">
      <h2 className="section-heading">曲目介紹</h2>
      <div className="program-list">
        {pieces.map((piece) => (
          <Fragment key={piece.id}>
            <button
              type="button"
              className={`program-item${piece.id === "spring" ? " program-item-after-intermission" : ""}`}
              aria-label={`查看「${piece.title}」介紹`}
              onClick={() => setSelected(piece)}
            >
              <span className="piece-copy">
                <span className="piece-title">{piece.title}</span>
                <span className="piece-composer">曲 / {piece.composer}</span>
              </span>
              <span className="piece-open-indicator" aria-hidden="true" />
            </button>
            {piece.id === "amei" && (
              <div className="program-intermission" role="separator">
                <span>中場休息</span>
              </div>
            )}
          </Fragment>
        ))}
      </div>
      {selected && (
        <Modal
          title={selected.title}
          className="ensemble-modal piece-modal"
          backdropDecoration={<FallingLeaves />}
          onClose={() => setSelected(null)}
        >
          <div className="ensemble-modal-art" aria-hidden="true">
            <img className="ensemble-modal-wind" src={wind1} alt="" />
            <img className="ensemble-modal-leaf" src={leaf1} alt="" />
          </div>
          <span className="ensemble-modal-accent" />
          <h2>{selected.title}</h2>
          <p className="piece-modal-composer">曲 / {selected.composer}</p>
          <div className="piece-divider" />
          <ScrollableDescription text={selected.description} />
        </Modal>
      )}
    </section>
  );
}
