import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-gold/20 via-transparent to-black pointer-events-none" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 holographic">
          Hop On. Instantly.
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto">
          Premium rides. Instant pickup or schedule ahead. Transparent pricing. Local to NW Ohio.
        </p>
        <p className="text-lg text-gold mb-12">
          Better pay for drivers. Respect for riders. Tesla fleet powered.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/book?type=instant"
            className="gold-button px-10 py-4 rounded-full text-lg inline-block"
          >
            Book Instant Ride
          </Link>
          <Link
            href="/book?type=scheduled"
            className="border-2 border-gold text-gold px-10 py-4 rounded-full text-lg hover:bg-gold/10 transition inline-block"
          >
            Schedule a Ride
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
          <div className="gold-border rounded-2xl p-6 bg-black/50">
            <h3 className="text-gold text-xl font-semibold mb-2">Instant Hop-On</h3>
            <p className="text-gray-400">Request a ride right now. Nearby drivers matched in seconds.</p>
          </div>
          <div className="gold-border rounded-2xl p-6 bg-black/50">
            <h3 className="text-gold text-xl font-semibold mb-2">Scheduled Rides</h3>
            <p className="text-gray-400">Plan ahead for airports, events, or daily commutes. Reliable and on-time.</p>
          </div>
          <div className="gold-border rounded-2xl p-6 bg-black/50">
            <h3 className="text-gold text-xl font-semibold mb-2">Transparent & Local</h3>
            <p className="text-gray-400">See your price upfront. Serving Toledo, Perrysburg, Findlay, and surrounding areas.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
