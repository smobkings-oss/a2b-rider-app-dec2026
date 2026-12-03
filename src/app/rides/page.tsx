"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Ride {
  id: string;
  pickup: string;
  dropoff: string;
  type: "instant" | "scheduled";
  scheduledTime?: string;
  passengers: number;
  notes: string;
  estimatedPrice: number;
  status: string;
  createdAt: string;
}

export default function RidesPage() {
  const [rides, setRides] = useState<Ride[]>([]);
  const searchParams = useSearchParams();
  const newId = searchParams.get("new");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("a2b_rides") || "[]");
    setRides(stored);
  }, []);

  const statusColor = (status: string) => {
    switch (status) {
      case "requested": return "text-yellow-400";
      case "accepted": return "text-blue-400";
      case "in-progress": return "text-green-400";
      case "completed": return "text-gray-400";
      default: return "text-gray-400";
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold holographic">My Rides</h1>
        <Link href="/book" className="gold-button px-6 py-2 rounded-full text-sm">
          + New Ride
        </Link>
      </div>

      {newId && (
        <div className="mb-6 p-4 bg-gold/20 border border-gold rounded-xl text-center">
          <p className="text-gold font-semibold">Ride requested successfully!</p>
          <p className="text-sm text-gray-300">A driver will be matched shortly. (Demo mode)</p>
        </div>
      )}

      {rides.length === 0 ? (
        <div className="text-center py-16 gold-border rounded-2xl">
          <p className="text-xl text-gray-400 mb-4">No rides yet</p>
          <Link href="/book" className="gold-button px-8 py-3 rounded-full inline-block">
            Book Your First Ride
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {rides.map((ride) => (
            <div
              key={ride.id}
              className="gold-border rounded-2xl p-5 bg-black/40 hover:bg-black/60 transition"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className={`text-xs font-semibold uppercase ${statusColor(ride.status)}`}>
                    {ride.status}
                  </span>
                  <span className="ml-2 text-xs text-gray-500">
                    {ride.type === "instant" ? "Instant" : "Scheduled"}
                  </span>
                </div>
                <span className="text-gold font-bold">${ride.estimatedPrice}</span>
              </div>
              <p className="font-medium">{ride.pickup}</p>
              <p className="text-gray-400 text-sm">→ {ride.dropoff}</p>
              {ride.scheduledTime && (
                <p className="text-sm text-gold mt-1">
                  {new Date(ride.scheduledTime).toLocaleString()}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-2">
                {ride.passengers} passenger{ride.passengers > 1 ? "s" : ""} • {new Date(ride.createdAt).toLocaleString()}
              </p>
              {ride.notes && <p className="text-sm text-gray-400 mt-1 italic">"{ride.notes}"</p>}
            </div>
          ))}
        </div>
      )}

      <p className="text-center text-xs text-gray-600 mt-8">
        This is a demo. Rides are stored locally in your browser. Full backend with live driver matching coming soon.
      </p>
    </div>
  );
}
