export default function Dashboard({ repairs, onNew, onTrack }){
  const active = repairs.filter(r=>r.stage<5).length;
  const ready = repairs.filter(r=>r.stage===4).length;
  const done = repairs.filter(r=>r.stage===5).length;
  return (
    <div>
      <div className="top"><span>Good morning, Alex</span><button onClick={onNew}>+ New Repair Request</button></div>
      <div className="banner"><h3>One step closer to back-to-normal.</h3><p>Dell Inspiron 15 · FF-1024 · Screen Inspection</p><button onClick={onTrack}>Track this repair →</button></div>
      <div className="cards">
        <div className="card blue"><b>02</b><p>Active repairs</p><small>{active} being repaired right now</small></div>
        <div className="card purple"><b>01</b><p>Ready to collect</p><small>{ready} device ready for you</small></div>
        <div className="card yellow"><b>03</b><p>Completed repairs</p><small>{done} bring back your peace of mind</small></div>
      </div>
      <h3>Recent repair requests</h3>
      {repairs.map(r=>(
        <div key={r.id} className="row"><span>{r.id} - {r.device}</span><span>{r.date}</span><span>{r.issue}</span><button onClick={onTrack}>Track →</button></div>
      ))}
    </div>
  );
}