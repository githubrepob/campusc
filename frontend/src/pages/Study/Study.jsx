import React, { useEffect, useState } from 'react';
import { Navbar } from '../../Components';
import { apiClient } from '../../lib/api-client.js';

export default function Study(){
  const [notes,setNotes] = useState([]);
  const [q,setQ] = useState('');
  useEffect(()=>{ apiClient.get('/api/v1/notes').then(r=>setNotes(r.data.data)); },[]);
  const search=()=> apiClient.get('/api/v1/notes',{ params:{ q } }).then(r=>setNotes(r.data.data));
  const upvote=(id)=> apiClient.post(`/api/v1/notes/${id}/upvote`).then(()=>search());
  return (
    <div>
      <Navbar/>
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Study Materials</h2>
        <div className="flex gap-2 mb-4">
          <input className="input" placeholder="Search topic or tag" value={q} onChange={e=>setQ(e.target.value)} />
          <button className="btn" onClick={search}>Search</button>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {notes.map(n=>(
            <div key={n._id} className="glass p-4 rounded">
              <div className="font-semibold text-white">{n.title}</div>
              <div className="text-sm text-gray-300">{n.subject} • {n.category} • {n.pages} pages</div>
              <div className="text-sm text-gray-300">Upvotes: {n.upvotes}</div>
              <a className="link" href={n.fileUrl} target="_blank" rel="noreferrer">Open PDF</a>
              <button className="ml-3 link" onClick={()=>upvote(n._id)}>Upvote</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
