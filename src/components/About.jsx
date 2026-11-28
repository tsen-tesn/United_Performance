import { useEffect, useLayoutEffect, useRef, useState } from "react";
import concertPhoto from "../assets/concert.png";
import philosophyPhoto from "../assets/philosophy.jpg";
import conductorPhoto from "../assets/conductor.jpg";
const sections = [
  { id: "concert", 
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
    detail: `希望匯聚來自不同校園的國樂愛好者，透過音樂交流與跨校合作，讓不同的演奏特在舞台上交會。我們希望藉由這次機會，打破校園之間的界線，串聯各校社團的力量，讓更多人認識國樂、感受國樂的多元樣貌，也為大專院校國樂社群創造更多交流與展演的可能。`,
    tone: "philosophy",
    imageSide: "right",
    image: philosophyPhoto },

  { id: "conductor",
    label: "指揮介紹",
    name: "賴宥菖",
    detail: <>
      <h3 className="about-detail-heading">學歷</h3>
      <p className="about-detail-text">{`國立臺灣大學 醫學工程研究所（就讀中）
             國立陽明交通大學 生物醫學工程學系
             臺中市立臺中高工 電機科`}</p>
      <h3 className="about-detail-heading">相關經歷</h3>
      <p className="about-detail-text">{`2026 | 作曲《逐光》國立臺北科技大學校慶曲
             2026 | 指揮及秘書《洄鳴》鴻苑國樂團年度音樂會
             2026 | 指揮《蒼穹之韻》明道藍韻國樂團年度音樂
             2026 | 指揮《染嶼生華》北科與北商聯合期末公演
             2025 | 製作人及行政總監《三胡交響夢》胡琴演奏
             2025 | 二胡協演《臺灣音畫》臺中市國樂團年度音樂
             2024 | 指揮《潮韻山風》鴻苑國樂團年度音樂會
             2024 | 製作人及總召《山之湖・情》胡琴演奏會
             2023 | 音樂總監《響啟》鴻苑國樂團首演音樂會`}</p>
    </>,
    tone: "conductor",
    imageSide: "left",
    image: conductorPhoto },
];
export default function About() {
  const [expanded, setExpanded] = useState(null);
  const [scrollIndicator, setScrollIndicator] = useState(null);
  const [visibleSections, setVisibleSections] = useState([]);
  const aboutSectionRef = useRef(null);
  const conductorDetailRef = useRef(null);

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

  function updateScrollIndicator() {
    const detail = conductorDetailRef.current;
    if (!detail || detail.scrollHeight <= detail.clientHeight) {
      setScrollIndicator(null);
      return;
    }

    const size = Math.max(12, (detail.clientHeight / detail.scrollHeight) * 100);
    const progress = detail.scrollTop / (detail.scrollHeight - detail.clientHeight);
    setScrollIndicator({ size, top: progress * (100 - size) });
  }

  useLayoutEffect(() => {
    if (expanded !== "conductor") return;

    const detail = conductorDetailRef.current;
    updateScrollIndicator();
    const observer = new ResizeObserver(updateScrollIndicator);
    observer.observe(detail);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <section ref={aboutSectionRef} id="about" className={`about-section ${expanded ? "has-expanded" : ""}`} aria-label="公演介紹">
      {sections.map((section) => (
        <article key={section.id} data-about-tile={section.id} className={`about-tile about-${section.tone} ${visibleSections.includes(section.id) ? "is-visible" : ""} ${expanded === section.id ? "expanded" : ""}`}>
          <button className={`about-summary ${section.imageSide}`} type="button" aria-expanded={expanded === section.id} aria-controls={`about-detail-${section.id}`} onClick={() => setExpanded((current) => current === section.id ? null : section.id)}>
            <img className="about-photo" src={section.image} alt={section.label} />
            <span>
              <span className="about-summary-label">
                {section.label}
                {section.name && expanded === section.id && (
                  <span className="about-conductor-name">{section.name}</span>
                )}
              </span>
              <span className="about-summary-indicator" aria-hidden="true" />
            </span>
          </button>
          <div id={`about-detail-${section.id}`} className="about-detail-panel" aria-hidden={expanded !== section.id}>
            <div className="about-detail-viewport">
              <div
                ref={section.id === "conductor" ? conductorDetailRef : undefined}
                className="about-detail"
                tabIndex={section.id === "conductor" && expanded === section.id ? 0 : undefined}
                onScroll={section.id === "conductor" ? updateScrollIndicator : undefined}
              >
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
              {section.id === "conductor" && expanded === section.id && scrollIndicator && (
                <div className="about-scroll-track" aria-hidden="true">
                  <div
                    className="about-scroll-thumb"
                    style={{ height: `${scrollIndicator.size}%`, top: `${scrollIndicator.top}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
