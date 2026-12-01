import { useState } from "react";
import Home from "./pages/Home.jsx";
import Onboard from "./pages/Onboarding.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Devices from "./pages/Devices.jsx";
import NewRepair from "./pages/NewRepair.jsx";
import Track from "./pages/Track.jsx";
import ServiceDesk from "./pages/ServiceDesk.jsx";
import "./index.css";

export const STAGES = ["Submitted","Received","Under Inspection","In Repair","Ready for Collection","Completed"];

export default function App(){
  const [view, setView] = useState("onboard");

  const [devices, setDevices] = useState([
    {id:1, name:"Personal laptop", model:"Dell Inspiron 15", color:"blue"},
    {id:2, name:"Everyday tablet", model:"Samsung Galaxy Tab S9", color:"purple"},
    {id:3, name:"My phone", model:"iPhone 15", color:"yellow"},
  ]);

  const [repairs, setRepairs] = useState([
    {id:"FF-1024", device:"Dell Inspiron 15", issue:"Screen flickers after startup", stage:3, date:"12 Nov 2026"},
    {id:"FF-1023", device:"iPhone 15", issue:"Battery drains fast", stage:5, date:"10 Nov 2026"},
    {id:"FF-1022", device:"Samsung Galaxy Tab S9", issue:"Charging port loose", stage:5, date:"08 Nov 2026"},
  ]);

  // 1. Pehle Onboarding / Splash aayega
  if(view === "onboard") return <Onboard onStart={()=>setView("home")} />;

  // 2. Phir Home wali pic aayegi
  if(view === "home") return <Home onBook={()=>setView("new")} onDashboard={()=>setView("dashboard")} />;

  // 3. Baqi sab pages sidebar ke saath aayenge
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>FIXFLOW</h2>
        <button onClick={()=>setView("home")}>🏠 Home</button>
        <button className={view==="dashboard"?"active":""} onClick={()=>setView("dashboard")}>Dashboard</button>
        <button className={view==="devices"?"active":""} onClick={()=>setView("devices")}>My Devices</button>
        <button className={view==="new"?"active":""} onClick={()=>setView("new")}>New Repair</button>
        <button className={view==="track"?"active":""} onClick={()=>setView("track")}>Track Repair</button>
        <button className={view==="desk"?"active":""} onClick={()=>setView("desk")}>Service Desk</button>
        <div className="user">Alex Morgan<br/><small>alex.morgan@example.com</small></div>
      </aside>

      <main>
        {view==="dashboard" && <Dashboard repairs={repairs} onNew={()=>setView("new")} onTrack={()=>setView("track")} />}
        {view==="devices" && <Devices devices={devices} setDevices={setDevices} />}
        {view==="new" && <NewRepair devices={devices} onSubmit={(r)=>{setRepairs([r,...repairs]); setView("track");}} onCancel={()=>setView("dashboard")} />}
        {view==="track" && <Track repairs={repairs} />}
        {view==="desk" && <ServiceDesk repairs={repairs} setRepairs={setRepairs} onView={()=>setView("track")} />}
      </main>
    </div>
  );
}