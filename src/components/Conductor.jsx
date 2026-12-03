import conductorPhoto from "../assets/conductor.jpg";

const currentRoles = [
  "國立臺北科技大學 玉虹國樂社：指導老師 / 樂團指揮",
  "臺中高級工業職業學校 鴻苑國樂社：指導老師 / 樂團指揮",
  "國立陽明交通大學 咸池國樂社：顧問 / 比賽團指導",
  "明道中學 藍韻國樂社：胡琴組指導老師",
  "妙聲國樂團：拉弦指導老師",
  "鴻苑國樂團：負責人（立案中）",
  "T.L Studio 一起玩音樂工作室：執行總監 / 創辦人",
  "沃思多媒體影像工作室：主要負責人 / 創辦人",
];

const education = [
  "國立臺灣大學 醫學工程研究所（就讀中）",
  "國立陽明交通大學 生物醫學工程學系",
  "臺中市立臺中高工 電機科",
];

const experienceByYear = [
  {
    year: "2026",
    items: [
      "作曲｜《逐光》國立臺北科技大學校慶曲",
      "指揮及秘書｜《洄鳴》鴻苑國樂團年度音樂會",
      "指揮｜《蒼穹之韻》明道藍韻國樂團年度音樂",
      "指揮｜《染嶼生華》北科與北商聯合期末公演",
    ],
  },
  {
    year: "2025",
    items: [
      "製作人及行政總監｜《三胡交響夢》胡琴演奏",
      "二胡協演｜《臺灣音畫》臺中市國樂團年度音樂",
    ],
  },
  {
    year: "2024",
    items: [
      "指揮｜《潮韻山風》鴻苑國樂團年度音樂會",
      "製作人及總召｜《山之湖・情》胡琴演奏會",
    ],
  },
  {
    year: "2023",
    items: ["音樂總監｜《響啟》鴻苑國樂團首演音樂會"],
  },
];

export default function Conductor() {
  return (
    <section className="conductor-page section-spacing">
      <header className="conductor-hero">
        <div className="conductor-identity">
          <img className="conductor-portrait" src={conductorPhoto} alt="指揮賴宥菖" />
          <div>
            <p className="conductor-eyebrow">風行春漾・115-1 北部大專院校聯合公演</p>
            <h1 className="conductor-name">賴宥菖</h1>
            <p className="conductor-title">指揮・作曲</p>
          </div>
        </div>
        <p className="conductor-bio">
          跨足工程與國樂藝術之青年指揮與作曲家。現任多家國樂團體指導老師與指揮，並創辦「T.L Studio 一起玩音樂工作室」及「沃思多媒體影像工作室」，兼具樂團指揮詮釋、節目製作籌劃、團隊營運與音樂創作全方位能力。受邀為國立臺北科技大學及臺中市立臺中高級工業職業學校等創作國樂合奏作品。
        </p>
      </header>

      <div className="conductor-content">
        <section className="conductor-info-card" aria-labelledby="conductor-current-heading">
          <h2 id="conductor-current-heading">現任</h2>
          <ul className="conductor-list">
            {currentRoles.map((role) => <li key={role}>{role}</li>)}
          </ul>
        </section>

        <section className="conductor-info-card" aria-labelledby="conductor-education-heading">
          <h2 id="conductor-education-heading">學歷</h2>
          <ul className="conductor-list">
            {education.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="conductor-info-card" aria-labelledby="conductor-experience-heading">
          <h2 id="conductor-experience-heading">相關經歷</h2>
          <div className="conductor-experience-list">
            {experienceByYear.map(({ year, items }) => (
              <section className="conductor-experience-group" key={year}>
                <h3>{year}</h3>
                <ul className="conductor-list">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </div>
      <a className="conductor-back-link" href={`${import.meta.env.BASE_URL}#about`}>返回關於我們</a>
    </section>
  );
}
