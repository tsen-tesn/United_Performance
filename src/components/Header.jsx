import { useState } from "react";
const links = [
  ["首頁", "/#home"], ["關於我們", "/#about"], ["曲目介紹", "/#program"],
  ["參演學校", "/schools"], ["人員名單", "/team"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/#home" onClick={() => setOpen(false)}>
          <span className="brand-seal">風</span><span>風行春漾</span>
        </a>
        <button type="button" className={`menu-toggle ${open ? "is-open" : ""}`} aria-label={open ? "關閉選單" : "開啟選單"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen((value) => !value)}>
          <span /><span /><span />
        </button>
      </div>
      {open && <nav id="main-navigation" className="menu-panel" aria-label="主要導覽">{links.map(([text, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{text}</a>)}</nav>}
    </header>
  );
}
