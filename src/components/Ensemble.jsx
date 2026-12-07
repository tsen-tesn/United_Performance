import { useState } from "react";
import {
  bass_ensemble,
  cadre,
  percussion_ensemble,
  plucked_ensemble,
  string_ensemble,
  wind_ensemble,
} from "../data/content.js";
import leaf1 from "../assets/leaf/leaf_1.png";
import leaf2 from "../assets/leaf/leaf_2.png";
import leaf4 from "../assets/leaf/leaf_4.png";
import wind1 from "../assets/wind/wind_1.png";
import wind2 from "../assets/wind/wind_2.png";
import FallingLeaves from "./FallingLeaves.jsx";
import Modal from "./Modal.jsx";

const sections = [
  { id: "pluck", name: "彈撥", instruments: plucked_ensemble },
  { id: "bowed", name: "拉弦", instruments: string_ensemble },
  { id: "wind", name: "吹管", instruments: wind_ensemble },
  { id: "bass", name: "低音", instruments: bass_ensemble },
  { id: "percussion", name: "打擊", instruments: percussion_ensemble },
];

function Roster({ instruments }) {
  return (
    <div className="ensemble-roster">
      {instruments.map(({ id, name, people }) => (
        <section className="ensemble-roster-group" key={id}>
          <h3>{name}</h3>
          <ul className="ensemble-member-list">
            {people.map((person) => <li key={person}>{person}</li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}

function SectionButton({ section, onSelect, children }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(section);
    }
  };

  return (
    <g
      className="ensemble-map-zone"
      role="button"
      tabIndex={0}
      aria-label={`查看${section.name}聲部名單`}
      onClick={() => onSelect(section)}
      onKeyDown={handleKeyDown}
    >
      {children}
    </g>
  );
}

function arcPoint(radius, angle) {
  const radians = angle * Math.PI / 180;
  return {
    x: 350 + radius * Math.cos(radians),
    y: 390 - radius * Math.sin(radians),
  };
}

function arcBandPath(innerRadius, outerRadius, startAngle, endAngle) {
  const direction = startAngle > endAngle ? -1 : 1;
  const angles = [];
  for (let angle = startAngle; direction < 0 ? angle >= endAngle : angle <= endAngle; angle += direction * 2) {
    angles.push(angle);
  }
  if (angles.at(-1) !== endAngle) angles.push(endAngle);

  const outerPoints = angles.map((angle) => arcPoint(outerRadius, angle));
  const innerPoints = [...angles].reverse().map((angle) => arcPoint(innerRadius, angle));
  const points = [...outerPoints, ...innerPoints];
  return `${points.map(({ x, y }, index) => `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")} Z`;
}

function ArcSection({ section, onSelect, bands, labels }) {
  return (
    <SectionButton section={section} onSelect={onSelect}>
      {bands.map(({ inner, outer, start = 180, end = 0 }, index) => (
        <path
          className="ensemble-zone-shape"
          d={arcBandPath(inner, outer, start, end)}
          key={`band-${index}`}
        />
      ))}
      {labels.map(({ x, y }, index) => (
        <text className="ensemble-zone-label" key={`label-${index}`} x={x} y={y}>
          {section.name}
        </text>
      ))}
    </SectionButton>
  );
}

export default function Ensemble() {
  const [selectedSection, setSelectedSection] = useState(null);

  return (
    <section id="ensemble" className="ensemble-section section-spacing">
      <header className="ensemble-heading">
        <h2 className="section-heading">演出團隊</h2>
        <p className="ensemble-intro">點選聲部查看演出人員名單</p>
      </header>

      <div className="ensemble-map-card">
        <div className="ensemble-map-art" aria-hidden="true">
          <img className="ensemble-map-wind" src={wind1} alt="" />
          <img className="ensemble-map-leaf" src={leaf1} alt="" />
        </div>
        <svg
          className="ensemble-map"
          viewBox="0 0 700 440"
          role="group"
          aria-label="演出團隊聲部分布圖"
        >
          <ArcSection
            section={sections[4]}
            onSelect={setSelectedSection}
            bands={[{ inner: 300, outer: 355, start: 140, end: 40 }]}
            labels={[{ x: 350, y: 76 }]}
          />
          <ArcSection
            section={sections[2]}
            onSelect={setSelectedSection}
            bands={[{ inner: 235, outer: 290, start: 140, end: 40 }]}
            labels={[{ x: 350, y: 136 }]}
          />
          <ArcSection
            section={sections[0]}
            onSelect={setSelectedSection}
            bands={[{ inner: 160, outer: 225, start: 140, end: 40 }]}
            labels={[{ x: 350, y: 205 }]}
          />
          <SectionButton section={sections[3]} onSelect={setSelectedSection}>
            <path className="ensemble-zone-shape" d={arcBandPath(245, 355, 145, 180)} />
            <text className="ensemble-zone-label" x="60" y="320">低音</text>
          </SectionButton>
          <SectionButton section={sections[1]} onSelect={setSelectedSection}>
            <path className="ensemble-zone-shape" d={arcBandPath(160, 225, 145, 180)} />
            <path className="ensemble-zone-shape" d={arcBandPath(160, 355, 35, 0)} />
            <text className="ensemble-zone-label" x="170" y="340">拉弦</text>
            <text className="ensemble-zone-label" x="600" y="320">拉弦</text>
          </SectionButton>
          <SectionButton section={sections[0]} onSelect={setSelectedSection}>
            <path className="ensemble-zone-shape" d="M240 300 Q350 195 460 300 L414 385 H286 Z" />
            <text className="ensemble-zone-label" x="350" y="347">彈撥</text>
          </SectionButton>
          <ellipse className="ensemble-conductor" cx="350" cy="420" rx="34" ry="14" />
          <text className="ensemble-conductor-label" x="350" y="450">指揮</text>
        </svg>
      </div>

      <section id="leadership" className="leadership-section">
        <div className="leadership-art" aria-hidden="true">
          <img className="leadership-wind" src={wind2} alt="" />
          <img className="leadership-leaf leadership-leaf-one" src={leaf2} alt="" />
          <img className="leadership-leaf leadership-leaf-two" src={leaf4} alt="" />
        </div>
        <header className="leadership-heading">
          <h2 className="section-heading">幹部團隊</h2>
          <p className="leadership-subtitle">115-1 北部大專院校聯合公演．籌備小組</p>
        </header>
        <div className="cadre-roster" aria-label="幹部名單">
          {cadre.map(({ id, name, people }) => (
            <section className="cadre-roster-group" key={id}>
              <h3>{name}</h3>
              <ul>
                {people.map((person) => <li key={person}>{person}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {selectedSection && (
        <Modal
          title={`${selectedSection.name}聲部名單`}
          className="ensemble-modal"
          backdropDecoration={<FallingLeaves />}
          onClose={() => setSelectedSection(null)}
        >
          <div className="ensemble-modal-art" aria-hidden="true">
            <img className="ensemble-modal-wind" src={wind1} alt="" />
          </div>
          <span className="ensemble-modal-accent" />
          <div className="ensemble-modal-title">
            <img className="ensemble-modal-title-leaf" src={leaf1} alt="" />
            <h2>{selectedSection.name}</h2>
          </div>
          {selectedSection.instruments.some(({ people }) => people.length > 0) ? (
            <Roster instruments={selectedSection.instruments} />
          ) : (
            <div className="ensemble-empty-roster">
              <span className="ensemble-empty-mark" aria-hidden="true">♪</span>
              <p>人員名單整理中</p>
              <small>此聲部的團員資料尚未提供，更新後將在這裡顯示。</small>
            </div>
          )}
        </Modal>
      )}
    </section>
  );
}
