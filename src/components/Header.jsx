import { useState } from "react";
const baseUrl = import.meta.env.BASE_URL;
const links = [
  ["首頁", `${baseUrl}#home`], ["關於我們", `${baseUrl}#about`], ["曲目介紹", `${baseUrl}#program`],
  ["參演學校", `${baseUrl}schools`], ["人員名單", `${baseUrl}team`],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href={`${baseUrl}#home`} onClick={() => setOpen(false)}>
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
