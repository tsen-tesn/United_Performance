import { useEffect, useRef, useState } from "react";
import concertPhoto from "../assets/concert.png";
import philosophyPhoto from "../assets/philosophy.jpg";
import conductorPhoto from "../assets/conductor.jpg";
const sections = [
  { id: "concert", // test
    label: "公演介紹", 
    detail: `本次公演集結北部六所大專院校國樂社
             共同舉辦「北部大專院校聯合國樂公演」
             國立臺北科技大學　玉虹國樂社
             國立臺北商業大學　嵐軒國樂社
             國立陽明交通大學　咸池國樂社
             臺北醫學大學　　　霏雪國樂社
             國立臺灣科技大學　筑軒國樂社`,
    lastSchool: "國立臺灣海洋大學　絲竹國樂社",
    tone: "concert", 
    imageSide: "left",
    image: concertPhoto },

  { id: "philosophy",
    label: "團體理念",
    detail: `希望匯聚來自不同校園的國樂愛好者，透過音樂交流與跨校合作，讓不同的演奏特在舞台上交會。我們希望藉由這次機會，打破校園之間的界線，串聯各校社團的力量，讓更多人認識國樂、感受國樂的多元樣貌，也為大專國樂社群創造更多交流與展演的可能。`,
    tone: "philosophy",
    imageSide: "right",
    image: philosophyPhoto },

  { id: "conductor",
    label: "指揮介紹",
    name: "賴宥菖",
    tone: "conductor",
    imageSide: "left",
    image: conductorPhoto,
    href: "conductor" },
];
export default function About() {
  const [expanded, setExpanded] = useState(null);
  const [visibleSections, setVisibleSections] = useState([]);
  const aboutSectionRef = useRef(null);

  useEffect(() => {
    const section = aboutSectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setVisibleSections(Array.from(
        section.querySelectorAll(".about-tile"),
        (tile) => tile.dataset.aboutTile,
      ));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting);
      if (visibleEntries.length === 0) return;

      setVisibleSections((current) => Array.from(new Set([
        ...current,
        ...visibleEntries.map((entry) => entry.target.dataset.aboutTile),
      ])));
      visibleEntries.forEach((entry) => observer.unobserve(entry.target));
    }, { threshold: 0.15 });

    section.querySelectorAll(".about-tile").forEach((tile) => observer.observe(tile));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={aboutSectionRef} id="about" className={`about-section ${expanded ? "has-expanded" : ""}`} aria-label="公演介紹">
      {sections.map((section) => (
        <article key={section.id} data-about-tile={section.id} className={`about-tile about-${section.tone} ${visibleSections.includes(section.id) ? "is-visible" : ""} ${expanded === section.id ? "expanded" : ""}`}>
          {section.href ? (
            <a className={`about-summary about-summary-link ${section.imageSide}`} href={`${import.meta.env.BASE_URL}${section.href}`}>
              <img className="about-photo" src={section.image} alt="" />
              <span>
                <span className="about-summary-label">
                  {section.label}
                  <span className="about-conductor-name">{section.name}</span>
                </span>
                <span className="about-summary-indicator" aria-hidden="true" />
              </span>
            </a>
          ) : (
            <>
              <button className={`about-summary ${section.imageSide}`} type="button" aria-expanded={expanded === section.id} aria-controls={`about-detail-${section.id}`} onClick={() => setExpanded((current) => current === section.id ? null : section.id)}>
                <img className="about-photo" src={section.image} alt={section.label} />
                <span>
                  <span className="about-summary-label">{section.label}</span>
                  <span className="about-summary-indicator" aria-hidden="true" />
                </span>
              </button>
              <div id={`about-detail-${section.id}`} className="about-detail-panel" aria-hidden={expanded !== section.id}>
                <div className="about-detail-viewport">
                  <div className="about-detail">
                    {section.detail}
                    {section.lastSchool && (
                      <div className="about-schools-row">
                        <span>{section.lastSchool}</span>
                        <a className="about-schools-link" href={`${import.meta.env.BASE_URL}schools`} tabIndex={expanded === section.id ? undefined : -1}>
                          參演學校 <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </article>
      ))}
    </section>
  );
}
