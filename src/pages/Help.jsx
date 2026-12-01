import { useState } from 'react';
import { Link } from 'react-router-dom';

const faqs = [
  ["Request kaise banau?", "New Repair page par form bharo, Request ID mil jayegi."],
  ["Request kaise track karun?", "Track page par Request ID likho."],
  ["Repair me kitna time lagta hai?", "Aam tor par 2-3 din. Status timeline me dekho."],
  ["Request ID bhool gayi?", "Track page par apni list se pick karo."],
  ["Price kaise pata chalega?", "Inspection ke baad status me update aayega."],
  ["Device kab lena hai?", "Jab status 'Ready' ho jaye, tab shop par aa jao."],
];

export default function Help() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>Help / FAQ</h2>
      {faqs.map(([q, a], i) => (
        <div key={i} onClick={() => setOpen(open === i ? null : i)} style={{ border: '1px solid #ddd', padding: '10px', margin: '5px', cursor: 'pointer' }}>
          <b>{q} {open === i ? '▲' : '▼'}</b>
          {open === i && <p>{a}</p>}
        </div>
      ))}
      <br />
      <Link to="/new-repair"><button>New Repair</button></Link>{' '}
      <Link to="/track"><button>Track Request</button></Link>
    </div>
  );
}