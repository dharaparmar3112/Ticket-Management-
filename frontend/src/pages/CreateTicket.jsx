import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function CreateTicket() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [damageType, setDamageType] = useState("Internal");
  const [priority, setPriority] = useState("Low");
  const [selectedWorkerId, setSelectedWorkerId] = useState("");
  const [error, setError] = useState("");
  const [isPhysicalDamage, setIsPhysicalDamage] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [workers, setWorkers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    if (currentUser.role === "admin") {
      alert("Admins cannot create tickets. Redirecting to admin dashboard.");
      navigate("/admin");
      return;
    }

    const storedWorkers = JSON.parse(localStorage.getItem("workers")) || [];
    setWorkers(storedWorkers);
  }, [navigate]);

  const getCharge = () => {
    if (priority === "Urgency") return 50;
    if (priority === "High") return 30;
    return 0;
  };

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });

  const handleCreate = async () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    if (!desc.trim()) {
      setError("Description is required");
      return;
    }
    if (!address.trim()) {
      setError("Address is required");
      return;
    }
    if (!contact.trim()) {
      setError("Contact number is required");
      return;
    }

    // Get current user
    const user = JSON.parse(localStorage.getItem("currentUser")) || {};

    let photoData = null;
    if (photo) {
      try {
        photoData = await fileToBase64(photo);
      } catch (err) {
        setError("Unable to process photo. Please try again.");
        return;
      }
    }

    const priorityCharge = getCharge();
    const assignedWorker = workers.find((w) => w.id.toString() === selectedWorkerId);
    const workerCharge = assignedWorker
      ? priority === "Urgency"
        ? assignedWorker.rateUrgency
        : priority === "High"
        ? assignedWorker.rateHigh
        : assignedWorker.rateLow
      : 0;

    const totalCharge = priorityCharge + workerCharge;

    const newTicket = {
      id: Date.now(),
      title,
      desc,
      address,
      contact,
      priority,
      assignedWorker: assignedWorker ? assignedWorker.name : "Unassigned",
      workerExpertise: assignedWorker ? assignedWorker.expertise : "N/A",
      workerRate: workerCharge,
      status: "Open",
      createdBy: user.username || "Guest",
      createdAt: new Date().toLocaleDateString(),
      paymentMode: paymentMethod,
      paymentCharge: totalCharge,
      physicalDamage: isPhysicalDamage,
      damagePhoto: photoData,
    };

    const old = JSON.parse(localStorage.getItem("tickets")) || [];
    localStorage.setItem("tickets", JSON.stringify([newTicket, ...old]));

    // Clear form and redirect
    setTitle("");
    setDesc("");
    setAddress("");
    setContact("");
    setPriority("Low");
    setIsPhysicalDamage(false);
    setPhoto(null);
    setPaymentMethod("card");
    setError("");
    navigate("/customer");
  };

  return (
    <div className="main">
      <Navbar setUser={() => {}} />

      <div className="form-page">
        <h2>📝 Create New Ticket</h2>
        <p style={{ color: "var(--text-light)", marginBottom: "30px" }}>
          Submit a support request and get help from our team
        </p>

        {error && (
          <div
            style={{
              background: "rgba(239, 68, 68, 0.1)",
              color: "#ef4444",
              padding: "12px 16px",
              borderRadius: "8px",
              marginBottom: "16px",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            {error}
          </div>
        )}

        <input
          placeholder="Ticket Title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
        />

        <textarea
          placeholder="Describe your issue in detail..."
          value={desc}
          onChange={(e) => {
            setDesc(e.target.value);
            setError("");
          }}
        />

        <input
          placeholder="Your Address"
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            setError("");
          }}
        />

        <input
          placeholder="Contact Number"
          value={contact}
          onChange={(e) => {
            setContact(e.target.value);
            setError("");
          }}
        />

        <div className="mb-3">
          <label className="form-label">Priority</label>
          <select
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">🟢 Low Priority</option>
            <option value="High">🟠 High Priority (Urgent support fee)</option>
            <option value="Urgency">🔴 Urgency (Critical damage, highest fee)</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Assign Worker</label>
          <select
            className="form-select"
            value={selectedWorkerId}
            onChange={(e) => setSelectedWorkerId(e.target.value)}
          >
            <option value="">Select worker (optional)</option>
            {workers.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} ({w.expertise}) - Low ${w.rateLow}, High ${w.rateHigh}, Urgency ${w.rateUrgency}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3 form-check">
          <input
            id="physicalDamage"
            className="form-check-input"
            type="checkbox"
            checked={isPhysicalDamage}
            onChange={(e) => setIsPhysicalDamage(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="physicalDamage">
            I have physical damage and want to upload a photo
          </label>
        </div>

        {isPhysicalDamage && (
          <div className="mb-3">
            <label className="form-label">Upload Photo</label>
            <input
              className="form-control"
              type="file"
              accept="image/*"
              onChange={(e) => {
                setPhoto(e.target.files?.[0] || null);
                setError("");
              }}
            />
          </div>
        )}

        <div className="mb-3">
          <label className="form-label">Payment Method</label>
          <select
            className="form-select"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="card">Card</option>
            <option value="upi">UPI</option>
            <option value="netbanking">Net Banking</option>
          </select>
        </div>

        <div className="mb-3">
          <strong>Estimated service charge: </strong>
          <span>{getCharge() === 0 ? "No charge" : `$${getCharge().toFixed(2)}`}</span>
        </div>

        <button className="btn btn-primary" onClick={handleCreate}>
          Create Ticket
        </button>
      </div>
    </div>
  );
}

export default CreateTicket;