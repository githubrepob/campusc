import React, { useEffect, useState } from 'react';
import { Navbar } from '../../Components';
import { apiClient } from '../../lib/api-client.js';

export default function TechHelpPage(){
  const [issues,setIssues] = useState([]);
  useEffect(()=>{ apiClient.get('/api/v1/issues').then(r=>setIssues(r.data.data)); },[]);
  return (
    <div>
      <Navbar/>
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Tech Help</h2>
        <div className="grid gap-4">
          {issues.map(i=>(
            <div key={i._id} className="glass p-4 rounded">
              <div className="font-semibold text-white">{i.title}</div>
              <div className="text-sm text-gray-300">{i.status}</div>
              <div className="text-gray-200">{i.details}</div>
              <div className="text-sm text-gray-300">Answers: {i.answers?.length||0}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
