import React, { useEffect, useState } from 'react';
import { Navbar } from '../../Components';
import { apiClient } from '../../lib/api-client.js';

export default function OpportunitiesPage(){
  const [items,setItems] = useState([]);
  useEffect(()=>{ apiClient.get('/api/v1/opportunities').then(r=>setItems(r.data.data)); },[]);
  return (
    <div>
      <Navbar/>
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Micro-Internships & Opportunities</h2>
        <div className="grid gap-4">
          {items.map(o=>(
            <div key={o._id} className="glass p-4 rounded">
              <div className="font-semibold text-white">{o.title} • {o.company}</div>
              <div className="text-sm text-gray-300">Type: {o.type} • Deadline: {o.deadline ? new Date(o.deadline).toLocaleDateString() : '—'}</div>
              <div className="text-sm text-gray-300">Skills: {(o.skills||[]).join(', ')}</div>
              <a className="link" href={o.applyLink} target="_blank" rel="noreferrer">Apply</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
