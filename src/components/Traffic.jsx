import "./Traffic.css";

export default function Traffic() {
  return (
    <section id="traffic" className="section-spacing traffic-section">
      <h2 className="section-heading">交通資訊</h2>
      <div className="traffic-card">
        <div className="traffic-location">
          <h3>國立臺北科技大學 學生活動中心</h3>
          <p>臺北市大安區忠孝東路三段 1 號</p>
        </div>
        <ul className="traffic-routes">
          <li className="traffic-route">
            <span className="traffic-route-badge traffic-mrt-badge">捷運</span>
            <div>
              <h4>忠孝新生站</h4>
              <p>搭乘板南線或中和新蘆線，從 4 號出口步行進入校園，再依指標前往學生活動中心。</p>
            </div>
          </li>
          <li className="traffic-route">
            <span className="traffic-route-badge traffic-bus-badge">公車</span>
            <div>
              <h4>臺北科技大學站</h4>
              <p>可搭乘 202、205、212、212 直達車、232、262、262 區間車、299、600、605 或忠孝幹線，下車後步行進入校園。</p>
            </div>
          </li>
        </ul>
      </div>
      <div className="traffic-map">
        <iframe
          title="國立臺北科技大學學生活動中心 Google 地圖"
          src="https://maps.google.com/maps?q=%E5%9C%8B%E7%AB%8B%E8%87%BA%E5%8C%97%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%B8%20%E5%AD%B8%E7%94%9F%E6%B4%BB%E5%8B%95%E4%B8%AD%E5%BF%83&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <a
        className="traffic-map-link"
        href="https://share.google/8bG0oS7BiK2xmmj5W"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="在 Google 地圖中開啟國立臺北科技大學學生活動中心"
      >
        在 Google 地圖中開啟 ↗
      </a>
    </section>
  );
}
