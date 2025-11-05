import React, { useEffect, useState } from "react";
import { apiClient } from "../../lib/api-client";
import { toast } from "react-hot-toast";

const Communities = () => {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newCommunity, setNewCommunity] = useState({ name: "", description: "" });

  // ✅ Fetch communities
  const fetchCommunities = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get("/api/v1/communities");
      setCommunities(res.data?.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch communities");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Create new community
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newCommunity.name.trim()) return toast.error("Community name required");
    try {
      setCreating(true);
      await apiClient.post("/api/v1/communities", newCommunity);
      toast.success("Community created 🎉");
      setNewCommunity({ name: "", description: "" });
      fetchCommunities();
    } catch (err) {
      toast.error("Failed to create community");
    } finally {
      setCreating(false);
    }
  };

  // ✅ Join community
  const joinCommunity = async (id) => {
    try {
      await apiClient.post(`/api/v1/communities/join/${id}`);
      toast.success("Joined community 🚀");
      fetchCommunities();
    } catch (err) {
      toast.error("Failed to join");
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Communities</h1>

      {/* Create Section */}
      <form onSubmit={handleCreate} className="flex flex-col md:flex-row gap-3 mb-8">
        <input
          type="text"
          placeholder="Community name"
          value={newCommunity.name}
          onChange={(e) => setNewCommunity({ ...newCommunity, name: e.target.value })}
          className="border rounded-lg p-2 flex-1"
        />
        <input
          type="text"
          placeholder="Description"
          value={newCommunity.description}
          onChange={(e) => setNewCommunity({ ...newCommunity, description: e.target.value })}
          className="border rounded-lg p-2 flex-1"
        />
        <button
          type="submit"
          disabled={creating}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {creating ? "Creating..." : "Create"}
        </button>
      </form>

      {/* Display Section */}
      {loading ? (
        <p className="text-center text-gray-500">Loading communities...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {communities.length === 0 ? (
            <p className="text-gray-600 text-center col-span-2">No communities found.</p>
          ) : (
            communities.map((c) => (
              <div
                key={c._id}
                className="p-4 border rounded-lg bg-white shadow-sm hover:shadow-md transition"
              >
                <h3 className="font-semibold text-lg">{c.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{c.description}</p>
                <p className="text-sm text-gray-500">
                  {c.members?.length || 0} members
                </p>
                <button
                  onClick={() => joinCommunity(c._id)}
                  className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Join
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Communities;
