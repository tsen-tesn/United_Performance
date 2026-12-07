import { credits } from "../data/content.js";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top"><span className="footer-brand"><b aria-hidden="true"><span>風</span></b> 風行春漾</span><span>風行春漾 · 115-1 北部大專院校聯合公演</span></div>
      <div className="credit-block"><h3>主辦單位</h3>{credits.hosts.map((name) => <p key={name}>{name}</p>)}</div>
      <div className="credit-block"><h3>指導單位</h3>{credits.advisors.map((name) => <p key={name}>{name}</p>)}</div>
      <div className="credit-block"><h3>贊助單位</h3>{credits.sponsors.map((name) => <p key={name}>{name}</p>)}</div>
      <p className="footer-attribution">© 網站設計與製作｜沃斯多媒體影像工作室</p>
    </footer>
  );
}
