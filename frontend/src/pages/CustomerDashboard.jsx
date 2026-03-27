import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/dashboard.css";

function CustomerDashboard({ setUser }) {
  const [tickets, setTickets] = useState([]);
  const [username, setUsername] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", desc: "", priority: "Low" });
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [workerFilter, setWorkerFilter] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(stored);

    // Get username from user context or localStorage
    const user = JSON.parse(localStorage.getItem("currentUser")) || {};
    setUsername(user.username || "User");
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      const updated = tickets.filter((t) => t.id !== id);
      setTickets(updated);
      localStorage.setItem("tickets", JSON.stringify(updated));
    }
  };

  const handleEditStart = (ticket) => {
    setEditingId(ticket.id);
    setEditForm({
      title: ticket.title,
      desc: ticket.desc,
      priority: ticket.priority || "Low",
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

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "#f0a3d5";
      case "Urgency":
        return "#fca5a5";
      case "Low":
      default:
        return "#86efac";
    }
  };

  const getPriorityEmoji = (priority) => {
    switch (priority) {
      case "High":
        return "🟠";
      case "Urgency":
        return "🔴";
      case "Low":
      default:
        return "🟢";
    }
  };

  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "Open").length;
  const closed = tickets.filter((t) => t.status === "Closed").length;

  const filteredTickets = tickets.filter((t) => {
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
    if (workerFilter !== "all" && (t.assignedWorker || "Unassigned") !== workerFilter) return false;
    if (query && !t.title.toLowerCase().includes(query.toLowerCase()) && !t.desc.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="page customer-dashboard">
      <Navbar setUser={setUser} />

      {/* WELCOME BANNER */}
      <div className="customer-welcome">
        <h2>👋 Welcome back, {username}!</h2>
        <p>Manage your support tickets and track their status in real-time.</p>
      </div>

      {/* STATS */}
      <div className="stats-row">
        <div className="stat-box">
          <h3>Total Tickets</h3>
          <p>{total}</p>
        </div>

        <div className="stat-box">
          <h3>Open Tickets</h3>
          <p>{open}</p>
        </div>

        <div className="stat-box">
          <h3>Closed Tickets</h3>
          <p>{closed}</p>
        </div>
      </div>

      {/* TICKETS */}
      <div className="ticket-section">
        <h3>📝 My Tickets</h3>

        <div className="row g-2 mb-3">
          <div className="col-sm-12 col-md-3">
            <input className="form-control" placeholder="Search title or desc" value={query}
              onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="col-sm-6 col-md-2">
            <select className="form-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          <div className="col-sm-6 col-md-2">
            <select className="form-select" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
              <option value="all">All Priority</option>
              <option value="Low">Low</option>
              <option value="High">High</option>
              <option value="Urgency">Urgency</option>
            </select>
          </div>
          <div className="col-sm-12 col-md-5">
            <select className="form-select" value={workerFilter} onChange={(e) => setWorkerFilter(e.target.value)}>
              <option value="all">All Workers</option>
              {[...new Set(tickets.map((t) => t.assignedWorker || "Unassigned"))].map((worker) => (
                <option key={worker} value={worker}>{worker}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredTickets.length === 0 ? (
          <p className="empty">No tickets match this filter</p>
        ) : (
          filteredTickets.map((t) => (
            <div key={t.id} className="ticket">
              {editingId === t.id ? (
                <>
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "6px", border: "1px solid var(--border)" }}
                  />
                  <textarea
                    value={editForm.desc}
                    onChange={(e) => setEditForm({ ...editForm, desc: e.target.value })}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "6px", border: "1px solid var(--border)", minHeight: "80px" }}
                  />
                  <select
                    value={editForm.priority}
                    onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "6px", border: "1px solid var(--border)" }}
                  >
                    <option value="Low">🟢 Low Priority</option>
                    <option value="High">🟠 High Priority</option>
                    <option value="Urgency">🔴 Urgency</option>
                  </select>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => handleEditSave(t.id)}
                      style={{
                        background: "#86efac",
                        color: "#000",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "500",
                      }}
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      style={{
                        background: "#e2e8f0",
                        color: "#333",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "500",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "12px" }}>
                    <div style={{ flex: 1 }}>
                      <h4>{t.title}</h4>
                      <p>{t.desc}</p>
                      <div style={{ marginTop: "8px", fontSize: "14px" }}>
                        <small><strong>Address:</strong> {t.address || "-"}</small><br />
                        <small><strong>Contact:</strong> {t.contact || "-"}</small>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "8px", marginLeft: "12px" }}>
                      <button
                        onClick={() => handleEditStart(t)}
                        style={{
                          background: "#c4b5fd",
                          color: "#fff",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                      >
                        ✏️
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
                          fontSize: "12px",
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span className={t.status === "Open" ? "badge open" : "badge closed"}>
                      {t.status}
                    </span>
                    <span
                      style={{
                        padding: "4px 8px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "500",
                        backgroundColor: getPriorityColor(t.priority),
                        color: "#fff",
                      }}
                    >
                      {getPriorityEmoji(t.priority)} {t.priority || "Low"}
                    </span>
                    {t.paymentCharge > 0 && (
                      <span
                        style={{
                          padding: "4px 8px",
                          borderRadius: "6px",
                          fontSize: "12px",
                          fontWeight: "500",
                          backgroundColor: "#fde68a",
                          color: "#92400e",
                        }}
                      >
                        Charge: ${t.paymentCharge.toFixed(2)} via {t.paymentMode}
                      </span>
                    )}
                  </div>

                  {t.physicalDamage && t.damagePhoto && (
                    <div style={{ marginTop: "10px" }}>
                      <p><strong>Damage photo:</strong></p>
                      <img src={t.damagePhoto} alt="Damage Evidence" style={{ width: "100%", maxWidth: "250px", borderRadius: "8px", border: "1px solid var(--border)" }} />
                    </div>
                  )}

                  <div style={{ marginTop: "8px" }}>
                    <small style={{ color: "var(--text-light)" }}>
                      Assigned Worker: {t.assignedWorker || "Unassigned"} ({t.workerExpertise || "N/A"}), worker fee ${t.workerRate || 0}
                    </small>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      <Footer />
    </div>
  );
}

export default CustomerDashboard;