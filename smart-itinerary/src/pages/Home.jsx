import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-center items-center">
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-5xl font-bold mb-6 bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">
        Planora
      </h1>

      <p className="text-zinc-400 mb-8 max-w-xl">
        Smart travel itineraries tailored to your mood, budget, and energy.
      </p>

      <button
        onClick={() => navigate("/plan")}
        className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl transition-all duration-300"
      >
        Start Planning
      </button>
    </div>
    </div>
  );
}

export default Home;