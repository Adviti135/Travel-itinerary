import { motion } from "framer-motion";

function ItineraryResult({ itinerary }) {
  // No itinerary yet
  if (!itinerary) return null;

  // If backend did not return correct structure
  if (!itinerary.days || !Array.isArray(itinerary.days)) {
    console.log("Invalid itinerary format:", itinerary);
    return (
      <div className="mt-6 text-red-400">
        Failed to generate itinerary. Please try again.
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-10 bg-zinc-900 p-6 rounded-xl shadow-xl border border-zinc-800"
    >
      <h2 className="text-2xl font-bold text-white mb-2">
        {itinerary.title}
      </h2>

      <p className="text-zinc-400 mb-6">{itinerary.summary}</p>

      <div className="space-y-4">
        {itinerary.days.map((day) => (
          <div
            key={day.day}
            className="bg-zinc-800 p-4 rounded-lg border border-zinc-700"
          >
            <h3 className="text-purple-400 font-semibold">
              Day {day.day}
            </h3>
            <p className="text-zinc-300 mt-2">{day.plan}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default ItineraryResult;