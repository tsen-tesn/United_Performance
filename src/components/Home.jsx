import leaf1 from "../assets/leaf/leaf_1.png";
import leaf2 from "../assets/leaf/leaf_2.png";
import leaf3 from "../assets/leaf/leaf_3.png";
import leaf4 from "../assets/leaf/leaf_4.png";
import leaf5 from "../assets/leaf/leaf_5.png";
import wind1 from "../assets/wind/wind_1.png";
import wind2 from "../assets/wind/wind_2.png";
import word0 from "../assets/word/word_0.png";

const leaves = [
  { src: leaf1, className: "leaf-one" },
  { src: leaf2, className: "leaf-two" },
  { src: leaf3, className: "leaf-three" },
  { src: leaf4, className: "leaf-four" },
  { src: leaf5, className: "leaf-five" },
];

export default function Home() {
  return (
      <section id="home" className="home-section" aria-label="首頁">
        <div className="hero-art">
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
              <img src={word0} alt="" />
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
