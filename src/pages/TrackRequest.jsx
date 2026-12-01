import { STAGES } from "../App.jsx";
export default function Track({ repairs }){
  const r = repairs[0];
  if(!r) return <p>No repair yet.</p>;
  return (
    <div>
      <h2>Your repair, step by step</h2>
      <p>{r.id} · {r.device} · {r.issue}</p>
      <div className="track-box">
        <p>Current status: <b>{STAGES[r.stage]}</b></p>
        {STAGES.map((s, idx)=>(
          <div key={s} className={`stage ${idx<=r.stage?"done":""} ${idx===r.stage?"current":""}`}>
            <span>{idx+1}</span> <b>{s}</b> {idx===r.stage && <em>← You are here</em>}
          </div>
        ))}
      </div>
      <div className="banner">Wondering what comes next? {r.stage===4 ? "Your device is ready for collection!" : "Staff will update you at every stage."}</div>
    </div>
  );
}