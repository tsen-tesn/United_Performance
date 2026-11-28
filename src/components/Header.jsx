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
          <span className="brand-seal" aria-hidden="true">
            <svg className="brand-wind" viewBox="0 0 32 32" fill="none">
              <path d="M5 10h15a3.5 3.5 0 1 0-3.2-5M4 16h21a3 3 0 1 1-3 3M7 22h11" />
            </svg>
          </span>
          <span className="brand-copy">
            <span className="brand-name">風行春漾</span>
            <span className="brand-caption">北部大專聯合國樂公演</span>
          </span>
        </a>
        <button type="button" className={`menu-toggle ${open ? "is-open" : ""}`} aria-label={open ? "關閉選單" : "開啟選單"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen((value) => !value)}>
          <span /><span /><span />
        </button>
      </div>
      {open && (
        <nav id="main-navigation" className="menu-panel" aria-label="主要導覽">
          {links.map(([text, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{text}</a>)}
        </nav>
      )}
    </header>
  );
}
