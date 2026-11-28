export default function Placeholder({ label = "圖片待補", className = "" }) {
  return <div className={`image-placeholder ${className}`} aria-label={label}><span>{label}</span></div>;
}
