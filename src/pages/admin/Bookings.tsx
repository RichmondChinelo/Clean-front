import { useEffect, useState } from "react";
import api from "@/lib/api";
import { getStatusBadgeClasses } from "@/lib/utils";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";

export default function AdminBookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const token = localStorage.getItem("adminToken");

  const fetchBookings = async () => {
    const statusQuery = statusFilter === "All" ? "" : `&status=${statusFilter}`;
    const res = await api.get(`/bookings?page=${page}&limit=8${statusQuery}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setBookings(res.data.bookings);
    setPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchBookings();
  }, [page, statusFilter]);

  const deleteBooking = async (id: string) => {
    if (!window.confirm("Delete this booking?")) return;
    await api.delete(`/bookings/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchBookings();
  };

  const updateStatus = async (id: string, status: string) => {
    await api.patch(`/bookings/${id}`, { status }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchBookings();
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50 font-sans">
      {/* BACK TO DASHBOARD */}
      <button
        onClick={() => window.location.href = "/admin/dashboard"}
        className="flex items-center gap-2 mb-6 text-gray-700 bg-white shadow hover:bg-gray-100 px-4 py-2 rounded-lg transition"
      >
        <ArrowLeftIcon className="w-5 h-5" />
        Back to Dashboard
      </button>

      <h2 className="text-3xl font-bold mb-6 text-gray-900">Bookings Management</h2>

      {/* FILTER */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <select
          className="px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 text-sm shadow-md hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={statusFilter}
          onChange={(e) => {
            setPage(1);
            setStatusFilter(e.target.value);
          }}
        >
          <option value="All">All Statuses</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="declined">Declined</option>
        </select>
      </div>

      {/* BOOKINGS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {bookings.map((b) => (
          <div key={b._id} className="bg-white shadow-lg rounded-xl p-6 flex flex-col justify-between transition hover:shadow-xl">
            {/* Customer Info */}
            <div className="mb-4">
              <div className="font-semibold text-gray-900 text-lg">{b.name}</div>
              <div className="text-gray-500 text-sm">{b.email}</div>
            </div>

            {/* Service & Date */}
            <div className="mb-4 space-y-1">
              <div className="text-gray-700"><span className="font-medium">Service:</span> {b.service}</div>
              <div className="text-gray-700">
                <span className="font-medium">Date:</span> {new Date(b.date).toLocaleDateString()}
                <span className="block text-gray-400 text-sm">{b.time}</span>
              </div>
            </div>

            {/* Status Badge */}
            <div className="mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusBadgeClasses(b.status)}`}>
                {b.status}
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2 mt-auto">
              <select
                value={b.status}
                onChange={(e) => updateStatus(b._id, e.target.value)}
                className="border rounded-lg text-xs shadow-sm hover:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 transition w-full sm:w-auto max-w-full truncate"
              >
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="declined">Declined</option>
              </select>

              <button
                onClick={() => deleteBooking(b._id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg text-xs hover:bg-red-600 transition w-full sm:w-auto"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center mt-8 gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
          className="px-4 py-2 border rounded-lg disabled:opacity-40 hover:bg-gray-100 transition"
        >
          Prev
        </button>

        {[...Array(pages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setPage(index + 1)}
            className={`px-4 py-2 rounded-lg text-sm transition ${
              page === index + 1
                ? "bg-blue-600 text-white shadow"
                : "border text-gray-700 hover:bg-gray-100"
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          disabled={page === pages}
          onClick={() => setPage((prev) => prev + 1)}
          className="px-4 py-2 border rounded-lg disabled:opacity-40 hover:bg-gray-100 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}