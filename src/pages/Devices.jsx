export default function Devices({ devices }){
  return (
    <div>
      <div className="top"><h2>Good care starts here</h2><button>+ Add Device</button></div>
      <div className="cards">
        {devices.map(d=>(
          <div key={d.id} className={`card ${d.color}`}>
            <div className="device-icon">📱</div>
            <h3>{d.name}</h3><p>{d.model}</p><button>View Details</button>
          </div>
        ))}
      </div>
      <div className="banner"><b>A little preparation makes repairs easier.</b><p>Keep your device model and serial saved, it helps the service team identify the right device.</p></div>
    </div>
  );
}