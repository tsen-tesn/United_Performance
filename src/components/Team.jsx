import Ensemble from "./Ensemble.jsx";

export default function Team() {
  return (
    <div id="team">
      <Ensemble />
      <section id="staff" className="section-spacing placeholder-section">
        <h2 className="section-heading">工作人員</h2>
        <div className="pending-content"><p>工作人員名單</p><small>名單資料待補。</small></div>
      </section>
    </div>
  );
}
