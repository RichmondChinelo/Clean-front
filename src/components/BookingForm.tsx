import { useState } from "react";
import { saveBooking, Booking } from "@/lib/bookingStore";
import { STATES, SERVICES } from "@/lib/constants";

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState<Booking>({
    name: "",
    email: "",
    phone: "",
    state: "",
    address: "",
    service: "",
    squareFootage: undefined,
    bedrooms: undefined,
    bathrooms: undefined,
    kitchens: undefined,
    livingAreas: undefined,
    floors: undefined,
    date: "",
    time: "",
    notes: "",
  });

  const update = (field: keyof Booking, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Ensure proper types and non-empty fields
      await saveBooking({
        ...form,
        squareFootage: form.squareFootage ? Number(form.squareFootage) : undefined,
        bedrooms: form.bedrooms ? Number(form.bedrooms) : undefined,
        bathrooms: form.bathrooms ? Number(form.bathrooms) : undefined,
        kitchens: form.kitchens ? Number(form.kitchens) : undefined,
        livingAreas: form.livingAreas ? Number(form.livingAreas) : undefined,
        floors: form.floors ? Number(form.floors) : undefined,
        state: form.state || "",
        service: form.service || "",
      });

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        state: "",
        address: "",
        service: "",
        squareFootage: undefined,
        bedrooms: undefined,
        bathrooms: undefined,
        kitchens: undefined,
        livingAreas: undefined,
        floors: undefined,
        date: "",
        time: "",
        notes: "",
      });
    } catch (err) {
      console.error(err);
      setError("Failed to submit booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none";
  const labelClass = "block text-sm font-medium mb-1";

  if (submitted) {
    return (
      <section id="booking" className="section-padding">
        <div className="max-w-lg mx-auto text-center bg-white shadow-lg rounded-3xl p-12">
          <div className="text-6xl mb-6">🎉</div>
          <h3 className="text-2xl font-bold mb-3">
            Booking Confirmed Successfully!
          </h3>
          <p className="text-gray-600 mb-6">
            We’ll contact you shortly to confirm the details.
          </p>

          <button
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: "",
                email: "",
                phone: "",
                state: "",
                address: "",
                service: "",
                squareFootage: undefined,
                bedrooms: undefined,
                bathrooms: undefined,
                kitchens: undefined,
                livingAreas: undefined,
                floors: undefined,
                date: "",
                time: "",
                notes: "",
              });
            }}
            className="mt-4 px-6 py-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Book Another
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="section-padding">
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Book Cleaning Service</h2>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name */}
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className={labelClass}>Phone</label>
            <input
              className={inputClass}
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              required
            />
          </div>

          {/* State Dropdown */}
          <div>
            <label className={labelClass}>State</label>
            <select
              className={`${inputClass} appearance-none`}
              value={form.state}
              onChange={(e) => update("state", e.target.value)}
              required
            >
              <option value="">Select State</option>
              {STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Address */}
          <div>
            <label className={labelClass}>Address</label>
            <input
              className={inputClass}
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
              required
            />
          </div>

          {/* Service Dropdown */}
          <div>
            <label className={labelClass}>Service Type</label>
            <select
              className={`${inputClass} appearance-none`}
              value={form.service}
              onChange={(e) => update("service", e.target.value)}
              required
            >
              <option value="">Select Service</option>
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Square Footage */}
          <div>
            <label className={labelClass}>Square Footage (sq ft / sqm)</label>
            <input
              type="number"
              className={inputClass}
              value={form.squareFootage ?? ""}
              onChange={(e) => update("squareFootage", e.target.value)}
            />
          </div>

          {/* Bedrooms */}
          <div>
            <label className={labelClass}>Bedrooms</label>
            <input
              type="number"
              className={inputClass}
              value={form.bedrooms ?? ""}
              onChange={(e) => update("bedrooms", e.target.value)}
            />
          </div>

          {/* Bathrooms */}
          <div>
            <label className={labelClass}>Bathrooms</label>
            <input
              type="number"
              className={inputClass}
              value={form.bathrooms ?? ""}
              onChange={(e) => update("bathrooms", e.target.value)}
            />
          </div>

          {/* Kitchens */}
          <div>
            <label className={labelClass}>Kitchens</label>
            <input
              type="number"
              className={inputClass}
              value={form.kitchens ?? ""}
              onChange={(e) => update("kitchens", e.target.value)}
            />
          </div>

          {/* Living Areas */}
          <div>
            <label className={labelClass}>Living Areas</label>
            <input
              type="number"
              className={inputClass}
              value={form.livingAreas ?? ""}
              onChange={(e) => update("livingAreas", e.target.value)}
            />
          </div>

          {/* Floors */}
          <div>
            <label className={labelClass}>Floors</label>
            <input
              type="number"
              className={inputClass}
              value={form.floors ?? ""}
              onChange={(e) => update("floors", e.target.value)}
            />
          </div>

          {/* Date */}
          <div>
            <label className={labelClass}>Date</label>
            <input
              type="date"
              className={inputClass}
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              required
            />
          </div>

          {/* Time */}
          <div>
            <label className={labelClass}>Time</label>
            <input
              type="time"
              className={inputClass}
              value={form.time}
              onChange={(e) => update("time", e.target.value)}
              required
            />
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label className={labelClass}>Notes</label>
            <textarea
              className={inputClass}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {loading ? "Submitting..." : "Submit Booking"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}