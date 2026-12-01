import { useState } from "react";

const slides = [
  { tag:"", title:"FixFlow", sub:"REPAIR. TRACK. RELAX.", desc:"Device care, without the guesswork." },
  { tag:"THE NEED", title:"Less paperwork. More peace of mind.", sub:"", desc:"Clear updates, without the phone calls." },
  { tag:"THE SOLUTION", title:"Every device repair, one clear status.", sub:"", desc:"Customers submit and track. Staff update." },
  { tag:"01 . MY DEVICES", title:"Add a device once.", sub:"", desc:"Ready whenever a repair is needed." },
  { tag:"02 . NEW REPAIR", title:"Request a repair in minutes.", sub:"", desc:"Choose your device, describe the issue." },
  { tag:"03 . TRACK", title:"Follow every stage.", sub:"", desc:"Six clear steps, from submitted to completed." },
  { tag:"04 . SERVICE DESK", title:"Staff move the repair forward.", sub:"", desc:"Choose the next stage, then save." },
  { tag:"05 . COLLECTION", title:"Customers see it right away.", sub:"", desc:"Ready for Collection, no phone calls needed." },
];

export function Onboard({ onStart }){
  const [i, setI] = useState(0);
  const s = slides[i];
  return (
    <div className="splash">
      <p className="splash-tag">{s.tag}</p>
      <h1>{s.title}</h1>
      {s.sub && <p className="splash-sub">{s.sub}</p>}
      <p>{s.desc}</p>
      <div style={{marginTop:30}}>
        {i < slides.length-1
          ? <button onClick={()=>setI(i+1)}>Next →</button>
          : <button onClick={onStart}>Enter FixFlow →</button>}
      </div>
      <p style={{marginTop:40, opacity:.6}}>Interactive prototype · Customer and service desk workspaces</p>
      {i===slides.length-1 && <p>01 SUBMIT → 02 TRACK → 03 COLLECT</p>}
    </div>
  );
}
export default Onboard;