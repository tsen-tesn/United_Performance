import { useEffect, useState } from "react";
import leaf1 from "../assets/leaf/leaf_1.png";
import leaf2 from "../assets/leaf/leaf_2.png";
import leaf3 from "../assets/leaf/leaf_3.png";
import leaf4 from "../assets/leaf/leaf_4.png";
import leaf5 from "../assets/leaf/leaf_5.png";

const leaves = [leaf1, leaf2, leaf3, leaf4, leaf5];
const loaderShownKey = "page-loader-shown";

export default function PageLoader() {
  const [leaving, setLeaving] = useState(false);
  const [mounted, setMounted] = useState(() => {
    const navigation = window.performance.getEntriesByType("navigation")[0];
    const isReload = navigation?.type === "reload";
    const hasShown = window.sessionStorage.getItem(loaderShownKey) === "true";
    return isReload || !hasShown;
  });

  useEffect(() => {
    if (!mounted) return undefined;

    window.sessionStorage.setItem(loaderShownKey, "true");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMounted(false);
      return undefined;
    }

    const leaveTimer = window.setTimeout(() => setLeaving(true), 3500);
    const removeTimer = window.setTimeout(() => setMounted(false), 4000);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className={`page-loader ${leaving ? "is-leaving" : ""}`} role="status" aria-label="頁面載入中">
      <div className="page-loader-water" aria-hidden="true">
        <svg className="page-loader-wave page-loader-wave-back" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0 112c180-92 320 92 520 18s330-92 520-4 270 88 400-12v206H0Z" />
        </svg>
        <svg className="page-loader-wave page-loader-wave-front" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0 168c190-86 320 68 510 22s340-96 520-12 280 72 410-14v156H0Z" />
        </svg>
      </div>
      <div className="page-loader-brand">
        <svg className="page-loader-center-leaf" viewBox="0 0 160 190" aria-hidden="true">
          <defs>
            <linearGradient id="loader-leaf-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d8c18a" />
              <stop offset="1" stopColor="#75aa9d" />
            </linearGradient>
            <clipPath id="loader-leaf-vein-clip" clipPathUnits="userSpaceOnUse">
              <path
                transform="rotate(180 80 95)"
                d="M81 10C68 20 48 29 33 45 15 64 12 86 23 106 34 127 56 145 82 172 103 150 126 133 138 110 150 88 147 66 131 47 117 31 98 18 81 10Z"
              />
            </clipPath>
          </defs>
          <g transform="rotate(180 80 95)">
            <path
              className="page-loader-center-leaf-shape"
              d="M81 10C68 20 48 29 33 45 15 64 12 86 23 106 34 127 56 145 82 172 103 150 126 133 138 110 150 88 147 66 131 47 117 31 98 18 81 10Z"
            />
          </g>
          <g className="page-loader-center-leaf-veins" clipPath="url(#loader-leaf-vein-clip)">
            <path d="M80 20c-2 47 2 98 0 148" />
            <path d="M80 57c-4-4-8-8-12-12m12 12c4-4 8-8 12-12M80 85c-7-7-14-13-22-19m22 19c7-7 14-13 22-19M80 115c-11-8-22-16-33-24m33 24c11-8 22-16 33-24M80 145c-12-8-24-16-37-24m37 24c12-8 24-16 37-24" />
          </g>
        </svg>
        <span className="page-loader-title">風行春漾</span>
        <span className="page-loader-caption">風起於微，水漾於宏</span>
      </div>
      <div className="page-loader-leaves" aria-hidden="true">
        {leaves.map((leaf, index) => (
          <img key={leaf} className={`page-loader-leaf page-loader-leaf-${index + 1}`} src={leaf} alt="" />
        ))}
      </div>
    </div>
  );
}
