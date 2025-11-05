import React, { useEffect, useState } from 'react';
import { Navbar } from '../../Components';
import { apiClient } from '../../lib/api-client.js';

export default function HackathonHub(){
  const [items,setItems] = useState([]);
  useEffect(()=>{ apiClient.get('/api/v1/hackathons').then(r=>setItems(r.data.data)); },[]);
  return (
    <div>
      <Navbar/>
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Hackathon Hub</h2>
        <div className="grid gap-4">
          {items.map(h=>(
            <div key={h._id} className="glass p-4 rounded">
              <div className="font-semibold text-white">{h.title}</div>
              <div className="text-sm text-gray-300">{new Date(h.date).toLocaleDateString()}</div>
              <div className="text-gray-200">{h.description}</div>
              <div className="text-sm text-gray-300">Skills: {(h.skills||[]).join(', ')}</div>
              <div className="text-sm"><a className="link" href={h.demoLink} target="_blank">Demo</a> • <a className="link" href={h.githubLink} target="_blank">GitHub</a> • <a className="link" href={h.blogLink} target="_blank">Blog</a></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
