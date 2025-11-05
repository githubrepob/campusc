import React, { useEffect, useState } from 'react';
import { Navbar } from '../../Components';
import { apiClient } from '../../lib/api-client.js';

export default function Forum(){
  const [posts,setPosts] = useState([]);
  const [q,setQ] = useState('');
  useEffect(()=>{ apiClient.get('/api/v1/forum').then(r=>setPosts(r.data.data)); },[]);
  const search=()=> apiClient.get('/api/v1/forum',{ params:{ q } }).then(r=>setPosts(r.data.data));
  const upvote=(id)=> apiClient.post(`/api/v1/forum/${id}/upvote`).then(()=>search());
  return (
    <div>
      <Navbar/>
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Community Forum</h2>
        <div className="flex gap-2 mb-4">
          <input className="input" placeholder="Search posts" value={q} onChange={e=>setQ(e.target.value)} />
          <button className="btn" onClick={search}>Search</button>
        </div>
        <div className="grid gap-4">
          {posts.map(p=>(
            <div key={p._id} className="glass p-4 rounded">
              <div className="font-semibold text-white">{p.title}</div>
              <div className="text-sm text-gray-300">Upvotes: {p.upvotes}</div>
              <div className="text-gray-200">{p.content}</div>
              <button className="link mt-2" onClick={()=>upvote(p._id)}>Upvote</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
