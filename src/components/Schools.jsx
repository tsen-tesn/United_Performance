import { useLayoutEffect, useRef, useState } from "react";
import { schools } from "../data/content.js";
import leaf1 from "../assets/leaf/leaf_1.png";
import leaf2 from "../assets/leaf/leaf_2.png";
import leaf3 from "../assets/leaf/leaf_3.png";
import leaf4 from "../assets/leaf/leaf_4.png";
import wind1 from "../assets/wind/wind_1.png";
import wind2 from "../assets/wind/wind_2.png";
import Placeholder from "./Placeholder.jsx";
import FallingLeaves from "./FallingLeaves.jsx";
import Modal from "./Modal.jsx";

function SchoolDescription({ sections }) {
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
  }, [sections]);

  const handleScroll = (event) => {
    updateThumb(event.currentTarget);
    setIsScrolling(true);
    window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => setIsScrolling(false), 700);
  };

  return (
    <div className={`school-description-scroll${isScrolling ? " is-scrolling" : ""}`}>
      <div ref={descriptionRef} className="school-description-body" onScroll={handleScroll}>
        {sections.map(({ title, text }) => (
          <section className="school-description-section" key={title}>
            <h3>{title}</h3>
            <p className="modal-description">{text || "內容待補。"}</p>
          </section>
        ))}
      </div>
      <div className="school-scrollbar" aria-hidden="true">
        <span
          className="school-scrollbar-thumb"
          style={{ height: `${thumb.height}px`, transform: `translateY(${thumb.offset}px)` }}
        />
      </div>
    </div>
  );
}

export default function Schools() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="schools" className={`schools-section section-spacing${selected ? " has-modal" : ""}`}>
      <header className="schools-intro">
        <img className="schools-intro-wind" src={wind1} alt="" />
        <img className="schools-intro-leaf schools-intro-leaf-one" src={leaf1} alt="" />
        <img className="schools-intro-leaf schools-intro-leaf-two" src={leaf3} alt="" />
        <div className="schools-intro-copy">
          <p className="schools-intro-eyebrow">風行春漾・115-1 北部大專院校聯合公演</p>
          <h2 className="schools-intro-title">參演學校</h2>
          <p className="schools-intro-description">來自不同校園的國樂社，在樂聲中相聚。</p>
        </div>
      </header>
      <div className="schools-gallery">
          <div className="schools-gallery-art" aria-hidden="true">
            <img className="schools-gallery-wind schools-gallery-wind-top" src={wind2} alt="" />
            <img className="schools-gallery-wind schools-gallery-wind-bottom" src={wind1} alt="" />
            <img className="schools-gallery-leaf schools-gallery-leaf-one" src={leaf2} alt="" />
            <img className="schools-gallery-leaf schools-gallery-leaf-two" src={leaf4} alt="" />
            <img className="schools-gallery-leaf schools-gallery-leaf-three" src={leaf3} alt="" />
          </div>
          <div className="school-list">
            {schools.map((school, index) => (
              <div className="school-card-item" key={school.id}>
                <button type="button" className="school-card" onClick={() => setSelected(school)} aria-label={`查看${school.name}介紹`}>
                  {school.image ? <img src={school.image} alt={`${school.name}社團照片`} className={`school-card-image${school.id === "sizhu" ? " school-photo-bright" : ""}`} /> : <Placeholder className="school-card-image" label={`${school.name}照片待補`} />}
                  <div className="school-card-info">
                    <h3>{school.name}</h3>
                    <div className="school-card-university-row">
                      <p>{school.university}</p>
                      {school.logo && (
                        <span className="school-card-logo-frame">
                          <img className={`school-card-logo${school.id === "sizhu" ? " school-card-logo-original-color" : ""}`} src={school.logo} alt="" />
                        </span>
                      )}
                    </div>
                  </div>
                </button>
                {index < schools.length - 1 && (
                  <div className="school-card-separator" aria-hidden="true">
                    <span />
                    <img src={leaf2} alt="" />
                    <span />
                  </div>
                )}
              </div>
            ))}
          </div>
      </div>
      {selected && (
        <Modal
          title={`${selected.name}介紹`}
          className="ensemble-modal school-modal"
          backdropDecoration={<FallingLeaves />}
          onClose={() => setSelected(null)}
        >
          <div className="ensemble-modal-art" aria-hidden="true">
            <img className="ensemble-modal-wind" src={wind1} alt="" />
          </div>
          <span className="ensemble-modal-accent" />
          <header className="school-modal-header">
            <h2>{selected.name}</h2>
            <p className="school-modal-university">{selected.university}</p>
          </header>
          {selected.image ? <img className={`school-modal-photo${selected.id === "sizhu" ? " school-photo-bright" : ""}`} src={selected.image} alt={`${selected.name}照片`} /> : <Placeholder className="school-modal-photo" label="社團照片待補" />}
          <div className="school-modal-content">
            <SchoolDescription sections={[
              { title: "社團命名", text: selected.clubNaming },
              { title: "社團介紹", text: selected.description },
              { title: "學校介紹", text: selected.schoolDescription },
            ]} />
          </div>
        </Modal>
      )}
    </section>
  );
}
