import { Fragment, useState } from "react";
import { pieces } from "../data/content.js";
import Modal from "./Modal.jsx";

function FallingLeaves() {
  return (
    <div className="piece-leaf-layer" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <svg key={index} className="piece-leaf" viewBox="0 0 24 32">
          <path d="M12 1C8.6 4.9 2.5 11.2 3.5 18.3 4.2 23.1 8.2 28 12 31c4-3 7.6-7.9 8.5-12.8C21.7 11 15.5 4 12 1Z" />
          <path d="M12 29C11.3 20.5 12.3 11 12 3M12 18l-5-5m5 9 5-5" className="piece-leaf-vein" />
        </svg>
      ))}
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
          className="piece-modal"
          backdropDecoration={<FallingLeaves />}
          onClose={() => setSelected(null)}
        >
          <h2>{selected.title}</h2>
          <p className="piece-modal-composer">曲 / {selected.composer}</p>
          <div className="piece-divider" />
          <div className="piece-description">{selected.description}</div>
        </Modal>
      )}
    </section>
  );
}
