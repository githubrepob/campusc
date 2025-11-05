import React, { useEffect, useState } from "react";
import apiClient from "../lib/api-client";

export default function NotesList() {
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(()=>{ fetchNotes(); }, []);

  async function fetchNotes() {
    const res = await apiClient.get("/api/v1/notes");
    setNotes(res.data || []);
  }

  async function upvote(id) {
    await apiClient.post(`/api/v1/notes/${id}/upvote`);
    fetchNotes();
  }

  const filtered = notes.filter(n => n.title?.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <input placeholder="Search notes..." value={query} onChange={(e)=>setQuery(e.target.value)} />
      <ul>
        {filtered.map(n=>(
          <li key={n._id}>
            <a href={n.fileUrl} target="_blank" rel="noreferrer">{n.title}</a>
            <span>{n.category}</span>
            <button onClick={()=>upvote(n._id)}>Upvote ({n.upvotes||0})</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function NoteUpload({ onUploaded }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Academic");
  const [file, setFile] = useState(null);

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return alert("Choose a PDF");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("title", title);
    fd.append("category", category);
    try {
      const res = await apiClient.post("/api/v1/notes", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      onUploaded && onUploaded(res.data);
      setTitle(""); setCategory("Academic"); setFile(null);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  }

  return (
    <form onSubmit={handleUpload} className="space-y-2">
      <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" />
      <select value={category} onChange={(e)=>setCategory(e.target.value)}>
        <option>Academic</option>
        <option>Placement</option>
      </select>
      <input type="file" accept="application/pdf" onChange={(e)=>setFile(e.target.files[0])} />
      <button type="submit">Upload Note (earn points)</button>
    </form>
  );
}