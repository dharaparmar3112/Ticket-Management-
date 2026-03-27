function TicketCard({ ticket, onDelete, onEdit, isAdmin, isOwnTicket }) {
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

  return (
    <div className="ticket">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
        <div style={{ flex: 1 }}>
          <h4>{ticket.title}</h4>
          <p>{ticket.desc}</p>
        </div>
        {(isAdmin || isOwnTicket) && (
          <div style={{ display: "flex", gap: "8px", marginLeft: "12px" }}>
            {onEdit && (
              <button className="action-btn edit" onClick={() => onEdit(ticket)}>
                ✏️ Edit
              </button>
            )}
            {onDelete && (
              <button className="action-btn delete" onClick={() => onDelete(ticket.id)}>
                🗑️ Delete
              </button>
            )}
          </div>
        )}
      </div>
      
      <div style={{ display: "flex", gap: "8px", marginTop: "12px", alignItems: "center" }}>
        <span className={`status ${ticket.status === "Open" ? "open" : "closed"}`}>
          {ticket.status}
        </span>
        <span 
          style={{ 
            padding: "4px 8px", 
            borderRadius: "6px", 
            fontSize: "12px", 
            fontWeight: "500",
            backgroundColor: getPriorityColor(ticket.priority),
            color: "#fff"
          }}
        >
          {getPriorityEmoji(ticket.priority)} {ticket.priority}
        </span>
      </div>
    </div>
  );
}

export default TicketCard;