export default function FallingLeaves() {
  return (
    <div className="falling-leaf-layer" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <svg key={index} className="falling-leaf" viewBox="0 0 24 32">
          <path d="M12 1C8.6 4.9 2.5 11.2 3.5 18.3 4.2 23.1 8.2 28 12 31c4-3 7.6-7.9 8.5-12.8C21.7 11 15.5 4 12 1Z" />
          <path d="M12 29C11.3 20.5 12.3 11 12 3M12 18l-5-5m5 9 5-5" className="falling-leaf-vein" />
        </svg>
      ))}
    </div>
  );
}
