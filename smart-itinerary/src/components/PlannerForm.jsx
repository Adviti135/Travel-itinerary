import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SliderInput from "./SliderInput";
import ItineraryResult from "./ItineraryResult";
import { useRef, useEffect } from "react";
import LoadingScreen from "./LoadingScreen";

function PlannerForm() {
  const navigate = useNavigate();
  const resultRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [formData, setFormData] = useState({
    destination: "",
    days: 2,
    budget: 10000,
    mood: 50,
    energy: 50,
    hotelType: "3-star",
  });
  useEffect(() => {
  if (itinerary && resultRef.current) {
    resultRef.current.scrollIntoView({ behavior: "smooth" });
}
  }, [itinerary]);
  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]:
      name === "days" || name === "budget" || name === "mood" || name === "energy"
        ? Number(value)
        : value,
  });
};

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch("http://localhost:5000/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    
    if (!response.ok) {
    console.error("Server error:", data);
    return;
    }

    console.log("Frontend received:", data);
    setItinerary(data);
  } catch (error) {
    console.error("Frontend error:", error);
  }

  setLoading(false);
};

  return (
    <>
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto bg-zinc-900 p-8 rounded-2xl shadow-xl border border-zinc-800 space-y-6"
    >
        <div ref={resultRef}>
            <ItineraryResult itinerary={itinerary} />
        </div>
      {/* Destination */}
      <div>
        <label className="block text-sm text-white mb-2">
          Destination
        </label>
        <input
          type="text"
          name="destination"
          placeholder="Enter destination"
          value={formData.destination}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Days */}
      <div>
        <label className="block text-sm text-zinc-400 mb-2">
          Number of Days
        </label>
        <input
          type="number"
          name="days"
          min="1"
          value={formData.days}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Budget Slider */}
      <SliderInput
        label="Budget (₹)"
        name="budget"
        min={2000}
        max={50000}
        value={formData.budget}
        onChange={handleChange}
      />

      {/* Mood Slider */}
      <SliderInput
        label="Mood"
        name="mood"
        min={0}
        max={100}
        value={formData.mood}
        onChange={handleChange}
      />

      {/* Energy Slider */}
      <SliderInput
        label="Energy"
        name="energy"
        min={0}
        max={100}
        value={formData.energy}
        onChange={handleChange}
      />

      {/* Hotel Type */}
      <div>
        <label className="block text-sm text-zinc-400 mb-2">
          Hotel Type
        </label>
        <select
          name="hotelType"
          value={formData.hotelType}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="budget">Budget</option>
          <option value="3-star">3 Star</option>
          <option value="5-star">Luxury</option>
        </select>
      </div>

    {/* Submit Button */}
    <button
        type="submit"
        disabled={loading}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-3 rounded-lg transition flex justify-center items-center gap-2">
        {loading && (
        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
        )}
        {loading ? "Generating..." : "✨ Generate Plan"}
    </button>
  </form>
  </>
);
}

export default PlannerForm;