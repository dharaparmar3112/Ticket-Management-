import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import Footer from "../components/Footer";
import "../styles/dashboard.css";

function AdminDashboard({ setUser }) {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({ total: 0, open: 0, closed: 0 });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", desc: "", priority: "Low" });

  const [workers, setWorkers] = useState([]);
  const [workerForm, setWorkerForm] = useState({ name: "", type: "AC", rateLow: 10, rateHigh: 20, rateUrgency: 35, address: "", contact: "" });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(stored);

    const total = stored.length;
    const open = stored.filter((t) => t.status === "Open").length;
    const closed = stored.filter((t) => t.status === "Closed").length;

    setStats({ total, open, closed });

    const storedWorkers = JSON.parse(localStorage.getItem("workers")) || [];
    if (storedWorkers.length === 0) {
      const sampleWorkers = [
        { id: Date.now() + 1, name: "Ajay Kumar", expertise: "AC", rateLow: 10, rateHigh: 20, rateUrgency: 35, address: "123 Main St, City", contact: "+1-800-1234" },
        { id: Date.now() + 2, name: "Sneha Verma", expertise: "TV", rateLow: 12, rateHigh: 22, rateUrgency: 40, address: "456 Park Ave, City", contact: "+1-800-5678" },
        { id: Date.now() + 3, name: "Rohan Singh", expertise: "Printer", rateLow: 8, rateHigh: 18, rateUrgency: 30, address: "789 Oak Rd, City", contact: "+1-800-9012" },
      ];
      localStorage.setItem("workers", JSON.stringify(sampleWorkers));
      setWorkers(sampleWorkers);
    } else {
      setWorkers(storedWorkers);
    }
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      const updated = tickets.filter((t) => t.id !== id);
      setTickets(updated);
      localStorage.setItem("tickets", JSON.stringify(updated));
      
      const total = updated.length;
      const open = updated.filter((t) => t.status === "Open").length;
      const closed = updated.filter((t) => t.status === "Closed").length;
      setStats({ total, open, closed });
    }
  };

  const handleWorkerAdd = () => {
    if (!workerForm.name.trim()) {
      alert("Please enter worker name.");
      return;
    }

    const newWorker = {
      id: Date.now(),
      name: workerForm.name,
      expertise: workerForm.type,
      rateLow: Number(workerForm.rateLow),
      rateHigh: Number(workerForm.rateHigh),
      rateUrgency: Number(workerForm.rateUrgency),
      address: workerForm.address,
      contact: workerForm.contact,
    };

    const updatedWorkers = [newWorker, ...workers];
    setWorkers(updatedWorkers);
    localStorage.setItem("workers", JSON.stringify(updatedWorkers));

    setWorkerForm({ name: "", type: "AC", rateLow: 10, rateHigh: 20, rateUrgency: 35, address: "", contact: "" });
  };

  const handleWorkerRemove = (id) => {
    if (window.confirm("Remove this worker?")) {
      const updatedWorkers = workers.filter((w) => w.id !== id);
      setWorkers(updatedWorkers);
      localStorage.setItem("workers", JSON.stringify(updatedWorkers));
    }
  };

  const handleEditStart = (ticket) => {
    setEditingId(ticket.id);
    setEditForm({ 
      title: ticket.title, 
      desc: ticket.desc, 
      priority: ticket.priority || "Low" 
    });
  };

  const handleEditSave = (id) => {
    const updated = tickets.map((t) =>
      t.id === id
        ? { ...t, title: editForm.title, desc: editForm.desc, priority: editForm.priority }
        : t
    );
    setTickets(updated);
    localStorage.setItem("tickets", JSON.stringify(updated));
    setEditingId(null);
  };

  return (
    <div className="layout">
      <div className="main">
        <Navbar setUser={setUser} />

        {/* STATS */}
        <div className="stats">
          <StatsCard title="Total Tickets" value={stats.total} />
          <StatsCard title="Open" value={stats.open} />
          <StatsCard title="Closed" value={stats.closed} />
        </div>

        {/* WORKER MANAGEMENT */}
        <div className="admin-section" style={{ marginBottom: "30px" }}>
          <h3>👷 Worker Management</h3>
          <div className="card" style={{ padding: "20px" }}>
            <div className="row g-3 align-items-end">
              <div className="col-md-3">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  value={workerForm.name}
                  onChange={(e) => setWorkerForm({ ...workerForm, name: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Expertise</label>
                <select
                  className="form-select"
                  value={workerForm.type}
                  onChange={(e) => setWorkerForm({ ...workerForm, type: e.target.value })}
                >
                  <option value="AC">AC</option>
                  <option value="TV">TV</option>
                  <option value="Printer">Printer</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="col-md-1">
                <label className="form-label">Low</label>
                <input
                  type="number"
                  className="form-control"
                  value={workerForm.rateLow}
                  onChange={(e) => setWorkerForm({ ...workerForm, rateLow: e.target.value })}
                />
              </div>
              <div className="col-md-1">
                <label className="form-label">High</label>
                <input
                  type="number"
                  className="form-control"
                  value={workerForm.rateHigh}
                  onChange={(e) => setWorkerForm({ ...workerForm, rateHigh: e.target.value })}
                />
              </div>
              <div className="col-md-1">
                <label className="form-label">Urgency</label>
                <input
                  type="number"
                  className="form-control"
                  value={workerForm.rateUrgency}
                  onChange={(e) => setWorkerForm({ ...workerForm, rateUrgency: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Address</label>
                <input
                  className="form-control"
                  value={workerForm.address}
                  onChange={(e) => setWorkerForm({ ...workerForm, address: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Contact</label>
                <input
                  className="form-control"
                  value={workerForm.contact}
                  onChange={(e) => setWorkerForm({ ...workerForm, contact: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <button className="btn btn-primary" onClick={handleWorkerAdd}>Add Worker</button>
              </div>
            </div>
          </div>

          <div className="table-responsive" style={{ marginTop: "20px" }}>
            <table className="table table-sm align-middle">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Expertise</th>
                  <th>Address</th>
                  <th>Contact</th>
                  <th>Low</th>
                  <th>High</th>
                  <th>Urgency</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {workers.map((w) => (
                  <tr key={w.id}>
                    <td>{w.name}</td>
                    <td>{w.expertise}</td>
                    <td>{w.address || "-"}</td>
                    <td>{w.contact || "-"}</td>
                    <td>${w.rateLow}</td>
                    <td>${w.rateHigh}</td>
                    <td>${w.rateUrgency}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleWorkerRemove(w.id)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ADMIN SECTION */}
        <div className="admin-section">
          <h3>📋 All Tickets (Admin View)</h3>

          {tickets.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-light)" }}>
              <p style={{ fontSize: "18px" }}>No tickets available yet 🚀</p>
            </div>
          ) : (
            <div className="admin-tickets-container">
              <table className="admin-tickets-table">
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>User Address</th>
                    <th>User Contact</th>
                    <th>Priority</th>
                    <th>Charge</th>
                    <th>Photo</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((t) => (
                    <tr key={t.id}>
                      <td className="ticket-id">#{t.id}</td>
                      <td>
                        {editingId === t.id ? (
                          <input
                            type="text"
                            value={editForm.title}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            style={{ width: "100%", padding: "6px" }}
                          />
                        ) : (
                          t.title
                        )}
                      </td>
                      <td>
                        {editingId === t.id ? (
                          <textarea
                            value={editForm.desc}
                            onChange={(e) => setEditForm({ ...editForm, desc: e.target.value })}
                            style={{ width: "100%", padding: "6px", minHeight: "60px" }}
                          />
                        ) : (
                          t.desc.substring(0, 40) + "..."
                        )}
                      </td>
                      <td>{t.address || "-"}</td>
                      <td>{t.contact || "-"}</td>
                      <td>
                        {editingId === t.id ? (
                          <select
                            value={editForm.priority}
                            onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
                            style={{ padding: "6px" }}
                          >
                            <option value="Low">Low</option>
                            <option value="High">High</option>
                            <option value="Urgency">Urgency</option>
                          </select>
                        ) : (
                          <span style={{ fontWeight: "500" }}>{t.priority || "Low"}</span>
                        )}
                      </td>
                      <td>
                        <span style={{ fontWeight: "600" }}>${(t.paymentCharge || 0).toFixed(2)} via {t.paymentMode || "-"}</span>
                      </td>
                      <td>
                        {t.physicalDamage && t.damagePhoto ? (
                          <img src={t.damagePhoto} alt="damage" style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "6px" }} />
                        ) : (
                          "-"
                        )}
                      </td>
                      <td>
                        <span
                          className={`badge ${t.status === "Open" ? "open" : "closed"}`}
                          style={{ padding: "8px 12px" }}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        {editingId === t.id ? (
                          <>
                            <button
                              onClick={() => handleEditSave(t.id)}
                              style={{
                                background: "#86efac",
                                color: "#000",
                                border: "none",
                                padding: "6px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                                marginRight: "6px",
                              }}
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              style={{
                                background: "#e2e8f0",
                                color: "#333",
                                border: "none",
                                padding: "6px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                              }}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEditStart(t)}
                              style={{
                                background: "#c4b5fd",
                                color: "#fff",
                                border: "none",
                                padding: "6px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                                marginRight: "6px",
                              }}
                            >
                              ✏️ Edit
                            </button>
                            <button
                              onClick={() => handleDelete(t.id)}
                              style={{
                                background: "#fca5a5",
                                color: "#fff",
                                border: "none",
                                padding: "6px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                              }}
                            >
                              🗑️ Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default AdminDashboard;