import PlannerForm from "../components/PlannerForm";

function Planner() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <h2 className="text-4xl font-bold text-center mb-10 text-white">
        Create Your Trip
      </h2>

      <PlannerForm />
    </div>
  );
}

export default Planner;