"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Ride {
  id: string;
  pickup: string;
  dropoff: string;
  type: "instant" | "scheduled";
  scheduledTime?: string;
  passengers: number;
  notes: string;
  estimatedPrice: number;
  status: "requested" | "accepted" | "in-progress" | "completed";
  createdAt: string;
}

export default function BookPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialType = (searchParams.get("type") as "instant" | "scheduled") || "instant";

  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [type, setType] = useState<"instant" | "scheduled">(initialType);
  const [scheduledTime, setScheduledTime] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [notes, setNotes] = useState("");
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Mock estimate based on simple logic
  const estimatedPrice = Math.max(8, Math.round((pickup.length + dropoff.length) * 0.5 + (type === "scheduled" ? 3 : 0) + passengers * 2));

  useEffect(() => {
    if (useCurrentLocation && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPickup(`Current Location (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`);
        },
        () => setError("Could not get location. Please enter address manually.")
      );
    }
  }, [useCurrentLocation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!pickup || !dropoff) {
      setError("Please enter both pickup and dropoff locations.");
      return;
    }
    if (type === "scheduled" && !scheduledTime) {
      setError("Please select a date and time for your scheduled ride.");
      return;
    }

    setSubmitting(true);

    const ride: Ride = {
      id: Date.now().toString(),
      pickup,
      dropoff,
      type,
      scheduledTime: type === "scheduled" ? scheduledTime : undefined,
      passengers,
      notes,
      estimatedPrice,
      status: "requested",
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem("a2b_rides") || "[]");
    existing.unshift(ride);
    localStorage.setItem("a2b_rides", JSON.stringify(existing));

    setTimeout(() => {
      setSubmitting(false);
      router.push(`/rides?new=${ride.id}`);
    }, 800);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold holographic mb-2 text-center">Book Your Ride</h1>
      <p className="text-center text-gray-400 mb-8">Instant hop-on or schedule for later</p>

      <form onSubmit={handleSubmit} className="space-y-6 gold-border rounded-2xl p-6 bg-black/40">
        {/* Type Toggle */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setType("instant")}
            className={`flex-1 py-3 rounded-xl font-semibold transition ${
              type === "instant" ? "gold-button" : "border border-gold/50 text-gold"
            }`}
          >
            Instant
          </button>
          <button
            type="button"
            onClick={() => setType("scheduled")}
            className={`flex-1 py-3 rounded-xl font-semibold transition ${
              type === "scheduled" ? "gold-button" : "border border-gold/50 text-gold"
            }`}
          >
            Scheduled
          </button>
        </div>

        {/* Pickup */}
        <div>
          <label className="block text-sm text-gold mb-1">Pickup Location</label>
          <input
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Enter address or use current location"
            className="w-full bg-black border border-gold/40 rounded-xl px-4 py-3 text-white focus:border-gold outline-none"
            required
          />
          <label className="flex items-center gap-2 mt-2 text-sm text-gray-400">
            <input
              type="checkbox"
              checked={useCurrentLocation}
              onChange={(e) => setUseCurrentLocation(e.target.checked)}
              className="accent-gold"
            />
            Use my current location
          </label>
        </div>

        {/* Dropoff */}
        <div>
          <label className="block text-sm text-gold mb-1">Dropoff Location</label>
          <input
            type="text"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            placeholder="Where to?"
            className="w-full bg-black border border-gold/40 rounded-xl px-4 py-3 text-white focus:border-gold outline-none"
            required
          />
        </div>

        {/* Scheduled Time */}
        {type === "scheduled" && (
          <div>
            <label className="block text-sm text-gold mb-1">Pickup Date & Time</label>
            <input
              type="datetime-local"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full bg-black border border-gold/40 rounded-xl px-4 py-3 text-white focus:border-gold outline-none"
              required
            />
          </div>
        )}

        {/* Passengers */}
        <div>
          <label className="block text-sm text-gold mb-1">Passengers</label>
          <select
            value={passengers}
            onChange={(e) => setPassengers(Number(e.target.value))}
            className="w-full bg-black border border-gold/40 rounded-xl px-4 py-3 text-white focus:border-gold outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "passenger" : "passengers"}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm text-gold mb-1">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Luggage, airport, special requests..."
            rows={3}
            className="w-full bg-black border border-gold/40 rounded-xl px-4 py-3 text-white focus:border-gold outline-none"
          />
        </div>

        {/* Estimate */}
        <div className="bg-gold/10 border border-gold/30 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-400">Estimated fare</p>
          <p className="text-3xl font-bold text-gold">${estimatedPrice}</p>
          <p className="text-xs text-gray-500 mt-1">Final price may vary based on distance, time, and demand</p>
        </div>

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full gold-button py-4 rounded-xl text-lg disabled:opacity-50"
        >
          {submitting ? "Requesting Ride..." : type === "instant" ? "Request Instant Ride" : "Schedule Ride"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        By requesting a ride you agree to our terms. Drivers are independent and background-checked.
      </p>
    </div>
  );
}
