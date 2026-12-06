import leaf1 from "../assets/leaf/leaf_1.png";
import leaf2 from "../assets/leaf/leaf_2.png";
import leaf3 from "../assets/leaf/leaf_3.png";
import leaf4 from "../assets/leaf/leaf_4.png";
import leaf5 from "../assets/leaf/leaf_5.png";
import wind1 from "../assets/wind/wind_1.png";
import wind2 from "../assets/wind/wind_2.png";
import word0 from "../assets/word/word_0.png";
import word1 from "../assets/word/word_1.png";
import word2 from "../assets/word/word_2.png";
import word3 from "../assets/word/word_3.png";
import word4 from "../assets/word/word4.png";

const leaves = [
  { src: leaf1, className: "leaf-one" },
  { src: leaf2, className: "leaf-two" },
  { src: leaf3, className: "leaf-three" },
  { src: leaf4, className: "leaf-four" },
  { src: leaf5, className: "leaf-five" },
];

const titleWords = [[word1, word2], [word3, word4]];

export default function Home() {
  return (
      <section id="home" className="home-section" aria-label="首頁">
        <div className="hero-art">
          <svg className="hero-waves" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
            {[0, 18, 36, 54, 72].map((offset) => (
              <path
                key={offset}
                d="M-40 185 C 170 10, 360 35, 560 130 S 1000 340, 1480 120"
                transform={`translate(0 ${offset})`}
              />
            ))}
          </svg>
          <img className="hero-wind hero-wind-top" src={wind1} alt="" />
          <img className="hero-wind hero-wind-bottom" src={wind2} alt="" />
          {leaves.map((leaf) => (
            <img
              key={leaf.className}
              className={`hero-leaf ${leaf.className}`}
              src={leaf.src}
              alt=""
            />
          ))}
          <div className="hero-content">
            <p className="hero-subtitle">115-1 北部大專院校聯合公演</p>
            <h1 className="hero-title" aria-label="風行春漾">
              <img className="hero-title-vertical" src={word0} alt="" />
              <span className="hero-title-horizontal" aria-hidden="true">
                {titleWords.map((pair) => (
                  <span className="hero-title-half" key={pair[0]}>
                    {pair.map((word) => <img key={word} src={word} alt="" />)}
                  </span>
                ))}
              </span>
            </h1>
            <p className="hero-tagline">風起於微．水漾於宏</p>
            <div className="event-info" aria-label="演出資訊">
              <p>12/8（二） 18:30 入場｜19:00 開始</p>
              <p>北科學生活動中心 1F 大禮堂</p>
            </div>
          </div>
          <a className="hero-scroll" href="#about">
            <span>探索公演</span>
            <span className="hero-scroll-arrow" aria-hidden="true" />
          </a>
        </div>
      </section>
  );
}
