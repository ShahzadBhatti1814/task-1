import { useState } from "react";

const techs = [
  { name:"Ahmed Khan", age:28, exp:"6+ Years", skills:["Mobile","Laptop","Tablet"], devices:3, rating:"4.9 (520 reviews)", status:"Available", img:"https://i.pravatar.cc/150?img=12" },
  { name:"Ayesha Malik", age:26, exp:"6+ Years", skills:["iPhone","Android","Software"], devices:2, rating:"4.8 (410 reviews)", status:"Available", img:"https://i.pravatar.cc/150?img=47" },
  { name:"Bilal Ahmad", age:30, exp:"8+ Years", skills:["Hardware","Display","Battery"], devices:4, rating:"4.7 (380 reviews)", status:"Busy", img:"https://i.pravatar.cc/150?img=33" },
];

export default function Home({ onBook, onDashboard }){
  const [trackId, setTrackId] = useState("");
  const [showTrack, setShowTrack] = useState(true);

  return (
    <div className="home">
      {/* ===== TOP NAVBAR ===== */}
      <header className="navbar">
        <div className="logo">⚙️ FIXFLOW <small>Repair • Track • Trust</small></div>
        <nav>
          <span className="nav-active">🏠 Home</span>
          <span>👥 Technicians</span>
          <span>🔧 Services</span>
          <span>ⓘ About</span>
          <span>✉️ Contact</span>
          <span onClick={onDashboard} style={{cursor:"pointer"}}>▦ Dashboard</span>
        </nav>
        <div className="nav-right">
          <input placeholder="Search technician or device..." />
          <span>🔔<b>3</b></span><img src="https://i.pravatar.cc/60?img=47" className="avatar" />
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-left">
          <h1>Your Trusted<br/><span>Device Repair</span> Partner</h1>
          <p>Professional repair services for all your devices with real-time tracking and expert technicians.</p>
          <p>✅ Expert Technicians &nbsp; ✅ Live Status Updates &nbsp; ✅ Guaranteed Quality</p>
          <div><button onClick={onBook}>Book a Repair →</button><button className="outline">Browse Technicians</button></div>
        </div>
        <div className="track-box">
          <h3>📍 Track Your Repair</h3>
          <p>Enter your IMEI or Repair ID</p>
          <input value={trackId} onChange={e=>setTrackId(e.target.value)} placeholder="e.g. 356789123456701" />
          <button onClick={()=>setShowTrack(true)}>🔍 Track Now</button>
          <p>🟢 Live Updates Available</p>
          {trackId && <p style={{color:"green"}}>Found: #RP-20261121-104 - iPhone 15 - Repairing</p>}
        </div>
      </section>

      {/* ===== FEATURES STRIP ===== */}
      <div className="features">
        <span>📱 All Devices<br/><small>(Phones, Tablets, etc.)</small></span>
        <span>🛡️ Compulsory IMEI<br/><small>Unique ID</small></span>
        <span>👥 Skilled Technicians<br/><small>& Experience</small></span>
        <span>⏱️ Fast & Reliable<br/><small>Service</small></span>
        <span>🎧 24/7 Support<br/><small>Always Here</small></span>
        <span className="priority">✅ Your Device. Our Priority.<br/><small>Repair with Confidence</small></span>
      </div>

      <div className="grid3">
        {/* ===== TECHNICIANS ===== */}
        <div className="card big">
          <h3>👥 Our Expert Technicians</h3>
          <div className="tech-list">
            {techs.map(t=>(
              <div key={t.name} className="tech-card">
                <img src={t.img} /><span className={t.status==="Available"?"green":"orange"}>{t.status}</span>
                <h4>{t.name}</h4>
                <p>Age: {t.age} | Exp: {t.exp}</p>
                <p>Skills: {t.skills.map(s=><i key={s}>{s}</i>)}</p>
                <p>Current Devices: {t.devices}</p>
                <p>⭐ {t.rating}</p>
                <button>View Profile →</button>
              </div>
            ))}
          </div>
        </div>

        {/* ===== LIVE TRACKING ===== */}
        <div className="card dark">
          <h3>📈 Live Repair Tracking <span>View Details →</span></h3>
          <div className="live-flex">
            <img src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200" className="phone-img" />
            <div>
              <span className="inprogress">⚡ In Progress</span>
              <p>Repair ID: <b>#RP-20261121-104</b></p>
              <p>Device: iPhone 15</p>
              <p>IMEI: 356789123456701</p>
              <p>Technician: Ahmed Khan</p>
              <p>✅ Request Submitted - 21 Nov, 10:30 AM</p>
              <p>✅ Assigned to Technician - 21 Nov, 11:00 AM</p>
              <p className="blue">🔵 Repairing - 21 Nov, 02:15 PM</p>
              <p>○ Quality Checking</p>
              <p>○ Completed</p>
            </div>
          </div>
        </div>

        {/* ===== MY DASHBOARD ===== */}
        <div className="card">
          <h3>👤 My Dashboard</h3>
          <div className="profile"><img src="https://i.pravatar.cc/80?img=47" /><div><b>Aneela Khan</b><br/><small>aneela@gmail.com</small></div></div>
          <div className="mini-grid">
            <div className="mini blue">📱 <b>2</b><br/>Devices</div>
            <div className="mini green">🛠️ <b>1</b><br/>Active Repair</div>
            <div className="mini purple">✅ <b>3</b><br/>Completed</div>
            <div className="mini yellow">🔔 <b>2</b><br/>Notifications</div>
          </div>
          <p>📱 My Devices</p><p>🕒 Repair History</p><p>🔔 Notifications <b>2</b></p><p>👤 My Profile</p><p>↪ Logout</p>
          <div className="satisfaction">🏆 <b>100%</b><br/>Customer Satisfaction 👍</div>
        </div>

        {/* ===== LIFECYCLE ===== */}
        <div className="card">
          <h3>👥 Repair Status Lifecycle</h3>
          <div className="lifecycle">
            <span>🕐<br/>Pending</span> → <span>👥<br/>Assigned</span> → <span>🔧<br/>Repairing</span> → <span>✅<br/>Quality Checking</span> → <span>✔️<br/>Completed</span>
          </div>
        </div>

        {/* ===== BANNER ===== */}
        <div className="card banner-card">
          <h2>Professional Repair<br/>for a Better Tomorrow</h2>
          <button>Learn More →</button>
        </div>

        {/* ===== REVIEWS ===== */}
        <div className="card">
          <h3>❝ Customer Reviews <span>View All →</span></h3>
          <p>⭐⭐⭐⭐⭐</p>
          <p>"Excellent service! My phone is working perfectly now."</p>
          <p>- Muhammad Ali</p>
        </div>
      </div>
    </div>
  );
}