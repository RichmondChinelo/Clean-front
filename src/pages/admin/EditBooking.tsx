import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { CalendarDays } from "lucide-react";
import { SERVICES, STATES } from "@/lib/constants";

interface Booking {
  _id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  state: string;
  address: string;
  notes: string;
  status: "processing" | "approved" | "declined" | "completed";
  quote?: string;
  reason?: string;
}

const EditBooking = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch the booking
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        const res = await axios.get(`http://localhost:5000/api/bookings/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBooking(res.data);
        setLoading(false);
      } catch (err: any) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load booking");
        setLoading(false);
      }
    };
    fetchBooking();
  }, [id]);

  // Handle form changes
  const updateField = (field: keyof Booking, value: any) => {
    if (!booking) return;
    setBooking({ ...booking, [field]: value });
  };

  // Submit updated booking
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!booking) return;
    setSaving(true);
    setError("");
    try {
      const token = localStorage.getItem("adminToken");
      await axios.put(
        `http://localhost:5000/api/bookings/${id}`,
        booking,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Booking updated successfully!");
      navigate("/admin/bookings");
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to update booking");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center py-12">Loading booking...</p>;
  if (error) return <p className="text-center py-12 text-red-500">{error}</p>;
  if (!booking) return null;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link to="/admin/bookings" className="text-blue-600 hover:underline mb-4 inline-block">
        &larr; Back to Bookings
      </Link>

      <h1 className="text-2xl font-bold mb-6">Edit Booking</h1>

      <form onSubmit={handleSubmit} className="space-y-4 glass p-6 rounded-2xl">
        {/* Name */}
        <div>
          <label className="block font-medium mb-1">Full Name</label>
          <input
            type="text"
            value={booking.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            value={booking.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block font-medium mb-1">Phone</label>
          <input
            type="tel"
            value={booking.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          />
        </div>

        {/* Service */}
        <div>
          <label className="block font-medium mb-1">Service</label>
          <select
            value={booking.service}
            onChange={(e) => updateField("service", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          >
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block font-medium mb-1">Date</label>
          <input
            type="date"
            value={booking.date}
            onChange={(e) => updateField("date", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          />
        </div>

        {/* Time */}
        <div>
          <label className="block font-medium mb-1">Time</label>
          <input
            type="time"
            value={booking.time}
            onChange={(e) => updateField("time", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          />
        </div>

        {/* State */}
        <div>
          <label className="block font-medium mb-1">State</label>
          <select
            value={booking.state}
            onChange={(e) => updateField("state", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          >
            <option value="">Select a state</option>
            {STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Address */}
        <div>
          <label className="block font-medium mb-1">Address</label>
          <input
            type="text"
            value={booking.address}
            onChange={(e) => updateField("address", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block font-medium mb-1">Notes</label>
          <textarea
            value={booking.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            className="w-full p-3 rounded-xl border"
            rows={3}
          />
        </div>

        {/* Status */}
        <div>
          <label className="block font-medium mb-1">Status</label>
          <select
            value={booking.status}
            onChange={(e) => updateField("status", e.target.value)}
            className="w-full p-3 rounded-xl border"
            required
          >
            <option value="processing">Processing</option>
            <option value="approved">Approved</option>
            <option value="declined">Declined</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Quote */}
        <div>
          <label className="block font-medium mb-1">Quote</label>
          <input
            type="text"
            value={booking.quote || ""}
            onChange={(e) => updateField("quote", e.target.value)}
            className="w-full p-3 rounded-xl border"
          />
        </div>

        {/* Reason (for declined) */}
        <div>
          <label className="block font-medium mb-1">Reason (if declined)</label>
          <input
            type="text"
            value={booking.reason || ""}
            onChange={(e) => updateField("reason", e.target.value)}
            className="w-full p-3 rounded-xl border"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full py-4 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2"
        >
          <CalendarDays className="w-5 h-5" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditBooking;