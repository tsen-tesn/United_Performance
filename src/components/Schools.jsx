import { useState } from "react";
import { schools } from "../data/content.js";
import Placeholder from "./Placeholder.jsx";
import Modal from "./Modal.jsx";
export default function Schools() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="schools" className="schools-section section-spacing">
      <h2 className="section-heading">參演學校</h2>
      <div className="school-list">
        {schools.map((school) => (
          <button type="button" key={school.id} className="school-card" onClick={() => setSelected(school)} aria-label={`查看${school.name}介紹`}>
            {school.image ? <img src={school.image} alt={`${school.name}社團照片`} className={`school-card-image${school.id === "sizhu" ? " school-photo-bright" : ""}`} /> : <Placeholder className="school-card-image" label={`${school.name}照片待補`} />}
            <div className="school-card-info"><h3>{school.name}</h3><p>{school.university}</p></div>
          </button>
        ))}
      </div>
      {selected && <Modal title={`${selected.name}介紹`} className="school-modal" onClose={() => setSelected(null)}>
        <div className="school-modal-header">
          <h2>{selected.university}</h2>
          <p className="school-modal-university">{selected.name}</p>
          {selected.logo && <img className="school-modal-logo" src={selected.logo} alt={`${selected.name} Logo`} />}
        </div>
        {selected.image ? <img className={`school-modal-photo${selected.id === "sizhu" ? " school-photo-bright" : ""}`} src={selected.image} alt={`${selected.name}照片`} /> : <Placeholder className="school-modal-photo" label="社團照片待補" />}
        <div className="school-modal-content">
          <h3>社團介紹</h3>
          <p className="modal-description">{selected.description}</p>
        </div>
      </Modal>}
    </section>
  );
}
