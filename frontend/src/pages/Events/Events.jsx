import React, { useEffect, useState } from 'react';
import { Navbar } from '../../Components';
import { apiClient } from '../../lib/api-client.js';

export default function EventsPage(){
  const [items,setItems] = useState([]);
  useEffect(()=>{ apiClient.get('/api/v1/events').then(r=>setItems(r.data.data)); },[]);
  return (
    <div>
      <Navbar/>
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Calendar & Events</h2>
        <div className="grid gap-4">
          {items.map(ev=>(
            <div key={ev._id} className="glass p-4 rounded">
              <div className="font-semibold text-white">{ev.title}</div>
              <div className="text-sm text-gray-300">{new Date(ev.startsAt).toLocaleString()} {ev.endsAt? " - "+new Date(ev.endsAt).toLocaleString(): ""}</div>
              <div className="text-sm text-gray-300">Category: {ev.category}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
