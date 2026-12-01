import { useState } from "react";
export default function NewRepair({ devices, onSubmit, onCancel }){
  const [device, setDevice] = useState(devices[0]?.model || "Dell Inspiron 15");
  const [issue, setIssue] = useState("The screen flickers after startup, especially when I adjust the lid.");
  const [category, setCategory] = useState("Screen / display");
  const submit = (e)=>{
    e.preventDefault();
    onSubmit({ id:"FF-"+Math.floor(1000+Math.random()*9000), device, issue, stage:0, date:"Today" });
  };
  return (
    <form onSubmit={submit} className="form">
      <h2>Let's get your device back on track</h2>
      <label>Device *</label>
      <select value={device} onChange={e=>setDevice(e.target.value)}>{devices.map(d=><option key={d.id} value={d.model}>{d.model}</option>)}</select>
      <label>Problem category *</label>
      <select value={category} onChange={e=>setCategory(e.target.value)}><option>Screen / display</option><option>Battery</option><option>Charging</option><option>Software</option></select>
      <label>Describe the problem *</label>
      <textarea value={issue} onChange={e=>setIssue(e.target.value)} rows={4} />
      <div><button type="submit">Submit repair request →</button><button type="button" onClick={onCancel}>Cancel</button></div>
    </form>
  );
}