import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "@/lib/api";
import { getStatusBadgeClasses } from "@/lib/utils";

interface Booking {
  _id: string;
  status: "processing" | "declined" | "completed";
}

export default function Dashboard() {
  const token = localStorage.getItem("adminToken");

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    total: 0,
    processing: 0,
    declined: 0,
    completed: 0,
  });

  const fetchBookings = async () => {
    if (!token) return;

    try {
      const res = await api.get("/bookings?page=1&limit=100", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = res.data.bookings;

      setBookings(data);

      const total = data.length;
      const processing = data.filter((b: Booking) => b.status === "processing").length;
      const declined = data.filter((b: Booking) => b.status === "declined").length;
      const completed = data.filter((b: Booking) => b.status === "completed").length;

      setStats({
        total,
        processing,
        declined,
        completed,
      });
    } catch (err) {
      console.error("Fetch bookings error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Bookings" value={stats.total} />
        <StatCard title="Processing" value={stats.processing} color="yellow" />
        <StatCard title="Declined" value={stats.declined} color="red" />
        <StatCard title="Completed" value={stats.completed} color="green" />
      </div>

      {/* Table */}
      <h2 className="text-xl font-semibold mb-2">Recent Bookings</h2>

      <table className="min-w-full border border-gray-200 rounded-md">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border-b">Booking ID</th>
            <th className="p-2 border-b">Status</th>
            <th className="p-2 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.slice(0, 5).map((b) => (
            <tr key={b._id} className="hover:bg-gray-50">
              <td className="p-2 border-b">{b._id}</td>

              <td className="p-2 border-b">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusBadgeClasses(
                    b.status
                  )}`}
                >
                  {b.status}
                </span>
              </td>

              <td className="p-2 border-b">
                <Link
                  to={`/admin/bookings/${b._id}/edit`}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4">
        <Link to="/admin/bookings" className="text-blue-600 hover:underline">
          View all bookings
        </Link>
      </div>
    </div>
  );
}

function StatCard({ title, value, color }: any) {
  const colors: any = {
    yellow: "bg-yellow-100",
    green: "bg-green-100",
    red: "bg-red-100",
  };

  return (
    <div className={`${colors[color] || "bg-white"} shadow p-4 rounded`}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}