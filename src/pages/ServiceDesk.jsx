import { useState } from "react";
import { STAGES } from "../App.jsx";
export default function ServiceDesk({ repairs, setRepairs, onView }){
  const r = repairs[0];
  const [next, setNext] = useState(4);
  const [msg, setMsg] = useState("");
  if(!r) return <p>No repair yet.</p>;
  const save = ()=>{
    setRepairs(repairs.map(x=> x.id===r.id ? {...x, stage:next} : x));
    setMsg("✓ Status updated successfully - Customer tracking is now up to date.");
  };
  return (
    <div>
      <h2>A clear update makes a difference</h2>
      <p><b>{r.device}</b> · {r.id}</p><p>{r.issue}</p>
      <div className="form">
        <p>Current Status: <b>{STAGES[r.stage]}</b></p>
        <label>Next status</label>
        <select value={next} onChange={e=>setNext(Number(e.target.value))}>
          {STAGES.map((s,i)=><option key={s} value={i}>{s}</option>)}
        </select>
        <button type="button" onClick={save}>Save status update</button>
        {msg && <p style={{color:"green"}}>{msg}</p>}
        <button type="button" onClick={onView}>View customer tracking →</button>
      </div>
    </div>
  );
}